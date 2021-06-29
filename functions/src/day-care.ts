import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge, IBadge } from './shared/badge';
import { SHINY_LIST } from './shared/shiny';
import * as Club from './shared/breeding-club';
import {SHINY_CHARM} from './shared/quests'
import { EggGroup, Type } from './shared/pokemon/types';
import { ItemEntry, ItemEntryAdventureLog } from './items';
import * as Pkmn from './shared/pokemon'
import { randomItem } from './utils';
import * as P from './shared/type-pokemon'
import { ItemId } from './shared/type-item';
import { UserDoc, Users } from './db-types';
import { MoveId } from './shared/type-move';
import { hasItem } from './users.utils';

const db = admin.firestore()

const FieldValue = admin.firestore.FieldValue
const SHINY_RATE = (hiddenItemsFound: string[], isPrivate: boolean) => {
  // Masuda method - Breeding with other players increases shiny odds
  // Otherwise it goes back to standard 1/1024
  const privateDiv = !isPrivate ? 1 : 2
  if (hiddenItemsFound.includes(SHINY_CHARM)) {
    return 3/512 / privateDiv
  }
  return 1/512 / privateDiv
}

export type BreedState = 'MOTHER-LIKE' | 'FATHER-LIKE' | 'INVALID'

function merge(result1: BreedState, result2: BreedState): BreedState {
  if (result1 === 'INVALID' && result2 === 'INVALID') return 'INVALID'
  if (result1 === 'FATHER-LIKE' || result2 === 'FATHER-LIKE') return 'FATHER-LIKE'
  return 'MOTHER-LIKE'
}

function getEggBase(eggBase: P.BadgeId | P.BadgeId[]): P.BadgeId {
  if (Array.isArray(eggBase)) {
    return randomItem(eggBase)
  }
  return eggBase
}

export function compatibleEggGroup(mother: EggGroup | EggGroup[], father: EggGroup | EggGroup[]): BreedState {
  /*
   *  Pokémon can have either 1 or 2 egg groups.
   *  The flow is:
   *    mother[] <-> father[]
   *    mother[0] <-> father[]    mother[1] <-> father[]
   *    mother[0] <-> father[0]   mother[0] <-> father[1]   mother[1] <-> father[0] ...
   */

  if (Array.isArray(mother)) {
    return merge(compatibleEggGroup(mother[0], father), compatibleEggGroup(mother[1], father))
  }

  if (Array.isArray(father)) {
    return merge(compatibleEggGroup(mother, father[0]), compatibleEggGroup(mother, father[1]))
  }

  if (mother === undefined || father === undefined) return 'INVALID'

  if (mother === 'Undiscovered' || father === 'Undiscovered') return 'INVALID'
  if (mother === 'Ditto' && father === 'Ditto') return 'INVALID'
  if (mother === 'Ditto') return 'FATHER-LIKE'
  if (father === 'Ditto') return 'MOTHER-LIKE'
  if (mother === father) return 'MOTHER-LIKE'

  return 'INVALID'
}

// Subset of DayCareDoc
export interface DayCareAdventureLog {
  fatherSpeciesId: string
}

export const genAdventureLog = (docs: DayCareDoc[]) => {
  // Design it to be in a single doc
  // Primarily this is used for Pokédex registration,
  //   so no other information needs to be here
  const fatherDocSet = new Set<DayCareAdventureLog>()
  docs.forEach(doc => {
    fatherDocSet.add({
      fatherSpeciesId: doc.fatherSpeciesId
    })
  })
  const adventureDoc = {
    daycare: [...fatherDocSet]
  }
  return adventureDoc
}

/**
 * Whether a Pokémon evolves is dependent on its level, divided by a
 * particular ratio. What should this ratio be?
 *
 * Bulbasaur evolves at level 16.
 * We should have the odds of Bulbasaur evolving be 1/4, that is RATIO = 0.25
 *
 * Bulbasaur (16) - 1/4
 * Caterpie (7)   - ~1/2
 * Dragonair (55) - ~1/14
 *
 */
const RATIO = 0.25
function willEvolve(levelAt?: number): boolean {
  if (!levelAt) return false
  return Math.random() < (1/levelAt/RATIO)
}

interface ItemResponse {
  speciesId?: string,
  hatchTime?: number,
  shiny?: boolean,
  levelMultiplier?: number,
  itemConsumed: boolean,
  eggConsumed?: boolean,
}

type ItemMap = {
  [item in ItemId]?: (speciesId: P.BadgeId) => ItemResponse
}

const DAY_S = 60 * 60 * 24
const WEEK_S = DAY_S * 7
const COOLDOWN_MS = 1000 * 60 * 60 * 1 // 1 Hour

const typeItemEffect = (type: Type) => {
  return (speciesId: P.BadgeId): ItemResponse => {
    const pkmn = Pkmn.get(speciesId)
    if (pkmn.type1 === type || pkmn.type2 === type) {
      // Should hatch in 2 days instead of a week
      return {hatchTime: DAY_S * 2, eggConsumed: true, itemConsumed: false}
    }
    return {itemConsumed: false}
  }
}

/**
 * Candy balance rationale
 *   Each candy reduces the `levelAt` field by a certain amount
 *   This should make levelup easier
 *
 * |           | Caterpie (7) | Bulbasaur (16) | Croconaw (30) |  Larvesta (59) |
 * | --        |    4/7 ~ 1/2 |     4/16 = 1/4 |    4/30 ~ 1/9 |    4/59 ~ 1/15 |
 * | XS (0.75) | 4/5.25 ~ 3/4 |     4/12 = 1/3 |  4/22.5 ~ 1/6 | 4/44.25 ~ 1/10 |
 * |  S (0.5)  |    4/3.5 > 1 |      4/8 = 1/2 |    4/15 ~ 2/7 |   4/29.5 ~ 1/7 |
 * |  M (0.33) |            1 |    4/5.3 ~ 3/4 |    4/10 ~ 2/5 |   4/19.7 ~ 1/5 |
 * |  L (0.25) |            1 |              1 |   4/7.5 ~ 1/2 |  4/14.75 ~ 2/7 |
 * | XL (0.15) |            1 |              1 |   4/4.5 ~ 8/9 |  4/11.8 ~ 9/20 |
 *
 * @param levelMultiplier Ratio to decrease multiplication chance
 */
const expcandy = (levelMultiplier: number, stage: number) => {
  return (speciesId: P.BadgeId): ItemResponse => {
    const pkmn = Pkmn.get(speciesId)
    if (pkmn.levelAt) {
      return {
        itemConsumed: true,
        eggConsumed: true,
        hatchTime: WEEK_S - DAY_S * stage,
        levelMultiplier
      }
    }
    return {itemConsumed: false}
  }
}

export const daycareItems: ItemMap = {
  seaincense: (speciesId) => {
    const id = Badge.toSimpleString(speciesId)
    if (id === P.Marill || id === P.Azumarill) {
      return {speciesId: P.Azurill, itemConsumed: false}
    }
    return {itemConsumed: false}
  },
  laxincense: (speciesId) => {
    const id = Badge.toSimpleString(speciesId)
    if (id === P.Wobbuffet) {
      return {speciesId: P.Wynaut, itemConsumed: false}
    }
    return {itemConsumed: false}
  },
  rockincense: (speciesId) => {
    const id = Badge.toSimpleString(speciesId)
    if (id === P.Sudowoodo) {
      return {speciesId: P.Bonsly, itemConsumed: false}
    }
    return {itemConsumed: false}
  },
  oddincense: (speciesId) => {
    const id = Badge.toSimpleString(speciesId)
    if (id === P.Mr_Mime) {
      return {speciesId: P.Mime_Jr, itemConsumed: false}
    }
    return {itemConsumed: false}
  },
  fullincense: (speciesId) => {
    const id = Badge.toSimpleString(speciesId)
    if (id === P.Snorlax) {
      return {speciesId: P.Munchlax, itemConsumed: false}
    }
    return {itemConsumed: false}
  },
  roseincense: (speciesId) => {
    const id = Badge.toSimpleString(speciesId)
    if (id === P.Roselia || id === P.Roserade) {
      return {speciesId: P.Budew, itemConsumed: false}
    }
    return {itemConsumed: false}
  },
  pureincense: (speciesId) => {
    const id = Badge.toSimpleString(speciesId)
    if (id === P.Chimecho) {
      return {speciesId: P.Chingling, itemConsumed: false}
    }
    return {itemConsumed: false}
  },
  luckincense: (speciesId) => {
    const id = Badge.toSimpleString(speciesId)
    if (id === P.Chansey || id === P.Blissey) {
      return {speciesId: P.Happiny, itemConsumed: false}
    }
    return {itemConsumed: false}
  },
  waveincense: (speciesId) => {
    const id = Badge.toSimpleString(speciesId)
    if (id === P.Mantine) {
      return {speciesId: P.Mantyke, itemConsumed: false}
    }
    return {itemConsumed: false}
  },

  firestone: () => {
    // Hatch in half the time
    return {hatchTime: WEEK_S / 2, itemConsumed: false, eggConsumed: true}
  },
  sunstone: () => {
    return {hatchTime: WEEK_S / 2, itemConsumed: false, eggConsumed: true}
  },
  blackbelt: typeItemEffect('Fighting'),
  blackglasses: typeItemEffect('Dark'),
  dragonfang: typeItemEffect('Dragon'),
  hardstone: typeItemEffect('Rock'),
  miracleseed: typeItemEffect('Grass'),
  mysticwater: typeItemEffect('Water'),
  nevermeltice: typeItemEffect('Ice'),
  softsand: typeItemEffect('Ground'),
  silkscarf: typeItemEffect('Normal'),
  silverpowder: typeItemEffect('Bug'),
  spelltag: typeItemEffect('Ghost'),
  charcoal: typeItemEffect('Fire'),
  magnet: typeItemEffect('Electric'),
  poisonbarb: typeItemEffect('Poison'),
  sharpbeak: typeItemEffect('Flying'),
  metalcoat: typeItemEffect('Steel'),
  twistedspoon: typeItemEffect('Psychic'),
  expcandyxs: expcandy(0.75, 1),
  expcandys: expcandy(0.5, 1),
  expcandym: expcandy(0.33, 2),
  expcandyl: expcandy(0.25, 2),
  expcandyxl: expcandy(0.15, 3),
  rarecandy: expcandy(0.04, 3),
}

// In this function we assume that the egg groups align
export function getEggMoveVariation(mother: string, father: string) {
  // The output of this should be the correct badge ID for a variation,
  // if applicable.
  // Match the father's moves against the mother's novelMoves.
  // If there's a match, attach that variant to the baby badge.
  const motherPkmn = Pkmn.get(mother)
  const fatherPkmn = Pkmn.get(father)
  const motherBadge = Badge.toBadge(mother)
  const fatherBadge = Badge.toBadge(father)
  if (!motherPkmn.novelMoves) {
    return undefined // No variation
  }
  if (fatherBadge.variant === 0 || motherBadge.variant === 0) {
    // Ignore var0
    return undefined // No variation
  }
  const variation = (() => {
    for (const [index, moves] of motherPkmn.novelMoves.entries()) {
      // Check each of father's moves
      const fatherMoves = fatherPkmn.move as MoveId[] // Cast
      for (const move of fatherMoves) {
        if (moves.includes(move)) {
          return index
        }
      }
    }
    return undefined
  })()
  if (variation === undefined || variation === 0) {
    return undefined
  }
  // This baby is going to be a variation
  // const badge = Badge.toBadge(baby)
  // badge.variant = variation
  // return Badge.toString(badge)
  return variation
}

/**
 * Update form of child in-place

 * @param mother Badge ID for the mother
 * @param child Badge ID of the child
 * @param badge Badge interface for the child
 * @deprecated Use generateEgg
 */
export function updateEggBadge(mother: P.BadgeId, child: P.BadgeId, badge: IBadge): void {
  const {forms, syncableForms} = Pkmn.get(child)
  if (forms) {
    // For Pokémon like Shellos, their bred form is based on parent (if valid)
    const motherBadge = Badge.toBadge(mother)
    if (motherBadge.form) {
      badge.form = motherBadge.form
    } else {
      const randomForm = randomItem(forms)
      badge.form = randomForm
    }
  }
  if (syncableForms) {
    // For Pokémon like Spinda, their bred form is random
    const randomForm = randomItem(syncableForms)
    badge.form = randomForm
  }
  // No return, update in-place
}

export function mantykeMethod(mother: P.BadgeId, father: P.BadgeId) {
  if (mother === P.Remoraid && father === P.Mantyke) {
    return true
  }
  return false
}

export function generateEgg(motherId: P.BadgeId, fatherId: P.BadgeId, breedResult: BreedState, specials: ItemResponse, motherSpecials?: ItemResponse) {
  const mother = Pkmn.get(motherId)
  const father = Pkmn.get(fatherId)
  const babyId = (() => {
    if (motherSpecials && motherSpecials.speciesId) {
      return motherSpecials.speciesId
    }
    if (specials.speciesId) {
      return specials.speciesId
    }
    if (breedResult === 'FATHER-LIKE') {
      return getEggBase(father.eggBase as P.BadgeId)
    }
    return getEggBase(mother.eggBase as P.BadgeId)
  })()

  const baby = Pkmn.get(babyId)
  const babyBadge = Badge.toBadge(babyId)

  // Compute the egg move variation here
  babyBadge.variant = getEggMoveVariation(motherId, fatherId)

  const {forms, syncableForms} = baby
  if (forms) {
    // For Pokémon like Shellos, their bred form is based on parent (if valid)
    const motherBadge = Badge.toBadge(motherId)
    if (motherBadge.form && forms.includes(motherBadge.form)) {
      babyBadge.form = motherBadge.form
    } else {
      const randomForm = randomItem(forms)
      babyBadge.form = randomForm
    }
  }
  else if (syncableForms) {
    // For Pokémon like Spinda, their bred form is random
    const randomForm = randomItem(syncableForms)
    babyBadge.form = randomForm
  }

  if (baby.gender) {
    // Give them a random gender if possible
    babyBadge.gender = randomItem(baby.gender)
  }
  return Badge.toString(babyBadge)
}

export function canBeShiny(egg: P.BadgeId) {
  const inShinyList = Badge.containsExactSpecies(SHINY_LIST, Badge.toSimpleString(egg))
  const inClubList = Badge.containsExactSpecies(Club.babyProduced, Badge.toSimpleString(egg))
  return {
    list: inShinyList || inClubList,
    club: inClubList,
  }
}

interface EggDoc {
  hatch: number
  species: string
}

interface DayCareDoc {
  userId: string
  motherSpeciesId: string
  fatherSpeciesId: string
  item?: string
  motherItem?: string
  timestamp: FirebaseFirestore.FieldValue | number
  eggProduced?: string
  evolution?: boolean
}

export async function getDayCareHistory(userId) {
  // Either get from adventure log or populate from collection
  const userCollection = await db.collection('users').doc(userId)
    .collection('adventureLog').doc('dayCare').get()

  if (userCollection.exists) {
    return { daycare: userCollection.data().daycare }
  }

  const daycareCollection = await db.collection('dayCare')
    .where('userId', '==', userId)
    .orderBy('timestamp', 'asc')
    .get()

  const entries = daycareCollection.docs.map(doc => doc.data()) as DayCareDoc[]

  const daycare = genAdventureLog(entries)

  // Update db
  await userCollection.ref.set({ daycare })
  return { daycare }
}

interface DaycareParams {
  species: P.BadgeId[]
  heldItem: ItemId | ItemId[],
  isPrivate: boolean
}

exports.daycare = functions.https.onCall(async (data: DaycareParams, context) => {
  const userId = context.auth.uid;
  if (!data) {
    throw new functions.https.HttpsError('not-found',
      'No data was provided')
  }
  const {species, isPrivate} = data
  let {heldItem} = data
  let speciesId: P.BadgeId
  if (!species) {
    throw new functions.https.HttpsError('invalid-argument',
      `Public day care requires Pokémon, found nothing`)
  }
  if (species.length !== 1 && !isPrivate) {
    throw new functions.https.HttpsError('invalid-argument',
      `Public day care requires 1 Pokémon, found ${species.length}`)
  }
  if (species.length !== 2 && isPrivate) {
    throw new functions.https.HttpsError('invalid-argument',
      `Private day care requires 2 Pokémon, found ${species.length}`)
  }
  // TODO(b/188996208): enforce heldItem as array and check length
  let html = ''

  // Check the last time for the player
  const userRef = db.collection('users').doc(userId)
  const user = await db.runTransaction(async transaction => {
    const userDoc = await transaction.get(userRef)
    const {lastDayCareDate} = userDoc.data() as UserDoc
    if (lastDayCareDate) {
      const timeDiff = Date.now() - lastDayCareDate
      const minutes = Math.ceil((COOLDOWN_MS - timeDiff) / 1000 / 60) // ms -> min
      if (timeDiff < COOLDOWN_MS) {
        throw new functions.https.HttpsError('failed-precondition',
          `You've been playing too much. Try again later: ${minutes} minutes difference.`)
      }
    }
    transaction.update(userRef, {lastDayCareDate: Date.now()})
    return userDoc.data() as UserDoc
  })

  let {currentBadges, hiddenItemsFound} = user
  if (species) {
    species.forEach(specie => {
      if (!currentBadges.includes(specie)) {
        throw new functions.https.HttpsError('not-found', `You do not have that Pokémon ${specie}`)
      }
    })
    speciesId = species[0] // Compat
  }

  if (typeof heldItem === 'string') heldItem = [heldItem]
  if (heldItem) {
    heldItem.forEach(item => {
      if (!hasItem(user as Users.Doc, item)) {
        throw new functions.https.HttpsError('not-found', `You do not have that item ${item}.`)
      }
    })
  } else {
    heldItem = ['oran', 'oran'] // I dunno let's just hardcode it
  }
  // Force cast
  let item: ItemId = heldItem[0]

  let motherSpeciesId: P.BadgeId;
  let motherItem: ItemId;
  if (isPrivate) {
    motherSpeciesId = species[0]
    motherItem = heldItem[0]
    speciesId = species[1]
    item = heldItem[1]
  } else {
    // Grab the last player's Pokémon to use as the mother (or father if it's a Ditto)
    const querySnapshot = await db.collection('dayCare')
    .orderBy('timestamp', 'desc')
    .limit(1)
    .get()

    if (querySnapshot.empty) {
      motherSpeciesId = P.Ditto // For debugging
    } else {
      // Swap parent (father -> mother)
      motherSpeciesId = querySnapshot.docs[0].data().fatherSpeciesId
    }
  }

  const mother = Pkmn.get(motherSpeciesId)
  const father = Pkmn.get(speciesId)

  const specials = (() => {
    if (daycareItems[item]) return daycareItems[item](speciesId)
    return {itemConsumed: false} // Default
  })()
  const motherSpecials = (() => {
    if (isPrivate && daycareItems[motherItem]) {
      return daycareItems[motherItem](motherSpeciesId)
    }
    return {itemConsumed: false} // Default
  })()

  if (specials.levelMultiplier && father.levelAt) {
    // If we have a Widget with our Bulbasaur
    // Then using it:
    //   Bulbasaur (16) - 1/4
    //   Widget.levelMultipler - 0.5
    //   Now, Bulbasaur (8) - 1/2
    father.levelAt *= specials.levelMultiplier
  }
  if (motherSpecials.levelMultiplier && mother.levelAt) {
    mother.levelAt *= motherSpecials.levelMultiplier;
  }

  if (isPrivate) {
    // TODO Need to consolidate this code into a handy function
    // Will also help if it can be isolated and unit tested
    // Mother may also evolve since it's in your collection
    const performEvolution = willEvolve(mother.levelAt)
    if (performEvolution && motherItem !== 'everstone') {
      // Do an evolution quick
      html += 'Your Pokémon evolved!!\n'
      // Insert data back to user doc
      await db.runTransaction(async transaction => {
        const userDoc = await transaction.get(userRef)
        const {currentBadges, items} = userDoc.data()
        const index = currentBadges.indexOf(motherSpeciesId)
        const badge = Badge.toBadge(motherSpeciesId)
        const badgeNext = (() => {
          if (typeof mother.levelTo === 'string') {
            return Badge.toBadge(mother.levelTo)
          }
          return Badge.toBadge(randomItem(mother.levelTo))
        })()

        // Nincada evolution logic
        if (badge.id === 290) { // Nincada
          if (items.pokeball > 0) {
            items.pokeball--
            const shedinja = Badge.toBadge(Badge.toString(badge))
            shedinja.id = 292 // Shedinja
            currentBadges.push(Badge.toString(shedinja)) // Add Shedinja
          }
        }

        badge.id = badgeNext.id
        currentBadges[index] = Badge.toString(badge)
        transaction.update(userRef, {
          currentBadges, items
        })
      })
      if (!mother.eggGroup) {
        // This is a Pokémon that has evolved but won't be
        // time-gated by adding an entry in the DayCare collection.
        // We need to document this somewhere, or it will be removed
        // from the Pokédex as per b/151435721.
        // Push to items database as using 'Rare Candy'
        const itemEntry: ItemEntry = {
          item: 'Rare Candy',
          userId,
          offeredPkmn: motherSpeciesId,
          timestamp: FieldValue.serverTimestamp(),
        }
        await db.collection('items-history').add(itemEntry)
        // Add to adventure log
        try {
          await db.runTransaction(async (transaction) => {
            try {
              transaction.update(userRef.collection('adventureLog').doc('itemHistory'), {
                upToDate: true,
                items: FieldValue.arrayUnion({
                  timestamp: Date.now(),
                  item: 'rarecandy',
                  target: motherSpeciesId,
                } as ItemEntryAdventureLog)
              })
            } catch (e) {
              console.warn('User does not have an adventure log')
            }
          })
        } catch (e) {
          console.warn('Cannot post to itemHistory AL', e)
        }
      } else {
        // This is a Pokémon that has evolved and needs to be logged
        const itemEntry: ItemEntry = {
          item: 'Rare Candy',
          userId,
          offeredPkmn: motherSpeciesId,
          timestamp: Date.now() - DAY_S, // Throw back a day to avoid gate
        }
        await db.collection('items-history').add(itemEntry)
      }
    }
  }

  const performEvolution = willEvolve(father.levelAt) || mantykeMethod(motherSpeciesId, speciesId)
  if (performEvolution && item !== 'everstone') {
    // Do an evolution quick
    html += 'Your Pokémon evolved!!\n'
    // Insert data back to user doc
    await db.runTransaction(async transaction => {
      const userDoc = await transaction.get(userRef)
      const {currentBadges, items} = userDoc.data()
      const index = currentBadges.indexOf(speciesId)
      const badge = Badge.toBadge(speciesId)
      const badgeNext = (() => {
        if (typeof father.levelTo === 'string') {
          return Badge.toBadge(father.levelTo)
        }
        return Badge.toBadge(randomItem(father.levelTo))
      })()

      // Nincada evolution logic
      if (badge.id === 290) { // Nincada
        if (items.pokeball > 0) {
          items.pokeball--
          const shedinja = Badge.toBadge(Badge.toString(badge))
          shedinja.id = 292 // Shedinja
          currentBadges.push(Badge.toString(shedinja)) // Add Shedinja
        }
      }

      badge.id = badgeNext.id
      currentBadges[index] = Badge.toString(badge)
      transaction.update(userRef, {
        currentBadges, items
      })
    })
    if (!father.eggGroup) {
      // This is a Pokémon that has evolved but won't be
      // time-gated by adding an entry in the DayCare collection.
      // We need to document this somewhere, or it will be removed
      // from the Pokédex as per b/151435721.
      // Push to items database as using 'Rare Candy'
      const itemEntry: ItemEntry = {
        item: 'Rare Candy',
        userId,
        offeredPkmn: speciesId,
        timestamp: FieldValue.serverTimestamp(),
      }
      await db.collection('items-history').add(itemEntry)
      // Add to adventure log
      try {
        await db.runTransaction(async (transaction) => {
          try {
            transaction.update(userRef.collection('adventureLog').doc('itemHistory'), {
              upToDate: true,
              items: FieldValue.arrayUnion({
                timestamp: Date.now(),
                item: 'rarecandy',
                target: speciesId
              } as ItemEntryAdventureLog)
            })
          } catch (e) {
            console.warn('User does not have an adventure log')
          }
        })
      } catch (e) {
        console.warn('Cannot post to itemHistory AL (2)', e)
      }
    } else {
      // This is a Pokémon that has evolved and needs to be logged
      const itemEntry: ItemEntry = {
        item: 'Rare Candy',
        userId,
        offeredPkmn: speciesId,
        timestamp: Date.now() - DAY_S, // Throw back a day to avoid gate
      }
      await db.collection('items-history').add(itemEntry)
    }
  }

  if (!father.eggGroup || isPrivate && !mother.eggGroup) {
    await db.runTransaction(async transaction => {
      const user = await transaction.get(userRef)
      const {items} = user.data()
      if (specials.itemConsumed) {
        items[item]--
      }
      if (motherSpecials.itemConsumed) {
        items[motherItem]--
      }
      transaction.update(userRef, { items })
    })
    html += 'Your Pokémon quickly returned to you. It did not want to play with others.\n'
    return {
      html,
      debug: {specials, ...(isPrivate ? {motherSpecials} : undefined)},
      evolution: performEvolution,
    }
  }

  const breedResult = compatibleEggGroup(mother.eggGroup, father.eggGroup)
  if (breedResult === 'INVALID') {
    // Insert record
    const record: DayCareDoc = {
      motherSpeciesId,
      fatherSpeciesId: speciesId,
      userId,
      evolution: performEvolution,
      timestamp: FieldValue.serverTimestamp(),
    }
    if (item) record.item = item
    if (isPrivate && motherItem) record.motherItem = motherItem
    await db.collection('dayCare').add(record)

    try {
      const adventureLog = await db.collection('users').doc(userId)
        .collection('adventureLog').doc('dayCare').get()
      record.timestamp = new Date().getTime()
      if (adventureLog.exists) {
        try {
          await adventureLog.ref.update({
            daycare: FieldValue.arrayUnion(record)
          })
        } catch (e) {
          html += `Cannot update adventure log: ${e}<br>`
        }
      } else {
        try {
          await adventureLog.ref.set({
            daycare: await getDayCareHistory(userId)
          })
        } catch (e) {
          html += `Cannot set adventure log: ${e}<br>`
        }
      }
    } catch (e) {
      console.warn('Cannot post to daycare AL', e)
    }
    await db.runTransaction(async transaction => {
      const user = await transaction.get(userRef)
      const {items} = user.data()
      if (specials.itemConsumed) {
        items[item]--
      }
      if (motherSpecials.itemConsumed) {
        items[motherItem]--
      }
      transaction.update(userRef, { items })
    })
    return {
      evolution: performEvolution,
      debug: {specials, ...(isPrivate ? {motherSpecials} : undefined)},
      html: html + `Your Pokémon is doing well. It doesn't seem to like playing with the others though.`
    }
  }
  // INJECT HERE

  const eggSpecies = generateEgg(motherSpeciesId, speciesId, breedResult, specials, motherSpecials)

  if (!eggSpecies) {
    console.error(`Egg Species is undefined for ${father.eggBase}, ${mother.eggBase}, ${breedResult}`)
    await db.runTransaction(async transaction => {
      const user = await transaction.get(userRef)
      const {items} = user.data()
      if (specials.itemConsumed) {
        items[item]--
      }
      if (motherSpecials.itemConsumed) {
        items[motherItem]--
      }
      transaction.update(userRef, { items })
    })
    return {
      debug: {specials, ...(isPrivate ? {motherSpecials} : undefined)},
      evolution: performEvolution,
      html: html + 'Your Pokémon is doing well. It made a friend, but then they got into a fight.'
    }
  }

  // Insert data back to user doc
  const egg = await db.runTransaction(async transaction => {
    const user = await transaction.get(userRef)
    let {eggs, items} = user.data()

    // Create an egg
    const egg: EggDoc = {
      hatch: new Date().getTime() / 1000 + WEEK_S,
      species: eggSpecies
    }
    // choose one item for egg hatch time
    if (specials.hatchTime) {
      egg.hatch = new Date().getTime() / 1000 + specials.hatchTime
      specials.eggConsumed = true
      motherSpecials.eggConsumed = false
    }
    if (motherSpecials.hatchTime) {
      if (!specials.hatchTime || motherSpecials.hatchTime < specials.hatchTime) {
        egg.hatch = new Date().getTime() / 1000 + motherSpecials.hatchTime
        motherSpecials.eggConsumed = true
        specials.eggConsumed = false
      }
    }
    if (specials.eggConsumed || specials.itemConsumed) {
      items[item]--
    }
    if (motherSpecials.eggConsumed || motherSpecials.itemConsumed) {
      items[motherItem]--
    }
    const badge = Badge.toBadge(egg.species)

    const eggCanBeShiny = canBeShiny(egg.species as P.BadgeId)
    if (!specials.shiny && !motherSpecials.shiny && eggCanBeShiny.list) {
      // BREEDING CLUB SPECIAL - 3x increase to be shiny in public daycare
      if (!isPrivate && eggCanBeShiny.club) {
        if ((Math.random() / 6) < SHINY_RATE(hiddenItemsFound, isPrivate)) {
          badge.shiny = true
        }
      } else {
        if (Math.random() < SHINY_RATE(hiddenItemsFound, isPrivate)) {
          badge.shiny = true
        }
      }
    }

    if (specials.shiny || motherSpecials.shiny) {
      badge.shiny = true
    }
    egg.species = Badge.toString(badge)

    if (!eggs || !Array.isArray(eggs)) {
      eggs = [egg]
    } else {
      eggs.push(egg)
    }

    transaction.update(userRef, { eggs, items })
    return egg
  })

  // Insert record
  const record: DayCareDoc = {
    motherSpeciesId,
    fatherSpeciesId: speciesId,
    userId,
    timestamp: FieldValue.serverTimestamp(),
    evolution: performEvolution,
    eggProduced: egg.species
  }
  if (item) record.item = item
  if (motherItem) record.motherItem = motherItem
  const daycareId = await db.collection('dayCare').add(record)

  try {
    const adventureLog = await db.collection('users').doc(userId)
        .collection('adventureLog').doc('dayCare').get()
    record.timestamp = new Date().getTime()
    if (adventureLog.exists) {
      await adventureLog.ref.update({
        daycare: FieldValue.arrayUnion({
          fatherSpeciesId: speciesId
        })
      })
    } else {
      await adventureLog.ref.set({
        daycare: await getDayCareHistory(userId)
      })
    }
  } catch (e) {
    console.warn('Cannot post to daycare AL (2)', e)
  }

  return {
    debug: {specials, ...(isPrivate ? {motherSpecials} : undefined)},
    debugId: daycareId.id,
    egg,
    evolved: performEvolution,
    html: html + 'Your Pokémon was playing and something amazing happened. An egg was found! ' +
      'We do not know how it got there, but you should probably hold onto it.'
  }
})
