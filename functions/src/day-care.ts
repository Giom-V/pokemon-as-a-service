import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge, Pokemon } from '../../shared/src/badge3';
import { ItemEntry, ItemEntryAdventureLog } from './items';
import * as Pkmn from '../../shared/src/pokemon'
import { randomItem } from './utils';
import { ItemId } from '../../shared/src/type-item';
import { Users } from './db-types';
import { addPokemon, hasItem, hasPokemonFuzzy, removePokemon } from './users.utils';
import { canBeShiny, generateEgg, mantykeMethod, panchamMethod, compatibleEggGroup, daycareItems } from './day-care.utils';
import {babyProduced} from '../../shared/src/breeding-club'
import { useItem } from '../../shared/src/items-availablity';
import { Globe } from '../../shared/src/locations-list';
import { BadgeId, PokemonId } from '../../shared/src/pokemon/types';
import { OVALCHARM } from '../../shared/src/quests';
import { shinyRate } from './game-config';
import { Ditto } from '../../shared/src/type-pokemon-ids';
import { F } from '../../shared/src/server-types';
import spacetime from 'spacetime';

const db = admin.firestore()

const FieldValue = admin.firestore.FieldValue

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

const DAY_S = 60 * 60 * 24
const WEEK_S = DAY_S * 7
const COOLDOWN_MS = 1000 * 60 * 60 * 1 // 1 Hour
const COOLDOWN_OVAL_MS = 1000 * 60 * 30 * 1 // 30 Min

/**
 * Update form of child in-place

 * @param mother Badge ID for the mother
 * @param child Badge ID of the child
 * @param badge Badge interface for the child
 * @deprecated Use generateEgg
 */
export function updateEggBadge(mother: BadgeId, child: BadgeId, badge: Badge): void {
  const {forms, syncableForms} = Pkmn.get(child)!
  if (forms) {
    // For Pokémon like Shellos, their bred form is based on parent (if valid)
    const motherBadge = Badge.fromLegacy(mother)
    if (motherBadge.personality.form) {
      badge.personality.form = motherBadge.personality.form
    } else {
      const randomForm = randomItem(forms)
      badge.personality.form = randomForm
    }
  }
  if (syncableForms) {
    // For Pokémon like Spinda, their bred form is random
    const randomForm = randomItem(syncableForms)
    badge.personality.form = randomForm
  }
  // No return, update in-place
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
    return { daycare: userCollection.data()!.daycare }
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

export const daycare = functions.https.onCall(async (data: F.Daycare.Req, context): Promise<F.Daycare.Res> => {
  if (!context.auth) {
    throw new functions.https.HttpsError('not-found', '')
  }
  const userId = context.auth!.uid;
  if (!data || !data.species || !data.species[0]) {
    console.error(`Getting bad data sent by ${context.auth!.uid}`)
    throw new functions.https.HttpsError('not-found',
      'No data was provided')
  }
  if (!Array.isArray(data.species)) {
    console.error(`Getting bad data type sent by ${context.auth!.uid}`)
    throw new functions.https.HttpsError('invalid-argument',
      'No array of data.species is being passed')
  }
  const {isPrivate} = data
  const species = data.species.map(x =>
    x.startsWith('potw-') ? Badge.fromLegacy(x) : new Badge(x)
  )
  let {heldItem} = data
  if (typeof heldItem === 'string') heldItem = [heldItem]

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
  if (data.heldItem && !Array.isArray(data.heldItem)) {
    throw new functions.https.HttpsError('failed-precondition',
      'Held Items must be an array')
  }
  let html = ''

  // Check the last time for the player
  const userRef = db.collection('users').doc(userId)
  const user = await db.runTransaction(async transaction => {
    const userDoc = await transaction.get(userRef)
    const user = userDoc.data() as Users.Doc
    const {lastDayCareDate, hiddenItemsFound} = user
    if (lastDayCareDate && !hiddenItemsFound.includes(OVALCHARM)) {
      const timeDiff = Date.now() - lastDayCareDate
      const minutes = Math.ceil((COOLDOWN_MS - timeDiff) / 1000 / 60) // ms -> min
      if (timeDiff < COOLDOWN_MS) {
        throw new functions.https.HttpsError('failed-precondition',
          `You've been playing too much. Try again later: ${minutes} minutes difference.`)
      }
    } else if (lastDayCareDate && hiddenItemsFound.includes(OVALCHARM)) {
      const timeDiff = Date.now() - lastDayCareDate
      const minutes = Math.ceil((COOLDOWN_OVAL_MS - timeDiff) / 1000 / 60) // ms -> min
      if (timeDiff < COOLDOWN_OVAL_MS) {
        throw new functions.https.HttpsError('failed-precondition',
          `You've been playing too much. Try again later: ${minutes} minutes difference.`)
      }
    }

    if (species) {
      if (!hasPokemonFuzzy(user, species.map(x => x.toString()))) {
        throw new functions.https.HttpsError('not-found', `Not found in user: ${species.map(x => x.toString())}`)
      }
    }

    if (typeof heldItem === 'string') heldItem = [heldItem]
    if (heldItem) {
      heldItem.forEach(item => {
        if (!hasItem(user as Users.Doc, item)) {
          throw new functions.https.HttpsError('not-found', `You do not have that item ${item}.`)
        }
      })
    }

    transaction.update(userRef, {lastDayCareDate: Date.now()})
    return userDoc.data() as Users.Doc
  })

  let {hiddenItemsFound} = user

  if (!heldItem) {
    heldItem = ['oran', 'oran'] // I dunno let's just hardcode it
  }
  // Force cast
  let item: ItemId = heldItem[0]

  let father: Badge = species[0]
  let mother: (Badge | undefined) = undefined
  let motherItem: ItemId;
  if (isPrivate) {
    mother = species[0]
    motherItem = heldItem[0]
    father = species[1]
    item = heldItem[1]
  } else {
    // Grab the last player's Pokémon to use as the mother (or father if it's a Ditto)
    const querySnapshot = await db.collection('dayCare')
    .orderBy('timestamp', 'desc')
    .limit(1)
    .get()

    if (querySnapshot.empty) {
      mother = new Badge(Pokemon(Ditto)) // For debugging
    } else {
      // Swap parent (father -> mother)
      mother = Badge.fromLegacy(querySnapshot.docs[0].data().fatherSpeciesId)
    }
  }

  const motherDb = Pkmn.get(mother.toLegacyString())!
  const fatherDb = Pkmn.get(father.toLegacyString())!

  const specials = (() => {
    if (daycareItems[item]) return daycareItems[item]!(father.toLegacyString()!)
    return {itemConsumed: false} // Default
  })()
  const motherSpecials = (() => {
    if (isPrivate && daycareItems[motherItem!]) {
      return daycareItems[motherItem!]!(mother.toLegacyString())
    }
    return {itemConsumed: false} // Default
  })()

  if (specials.levelMultiplier && fatherDb.levelAt) {
    // If we have a Widget with our Bulbasaur
    // Then using it:
    //   Bulbasaur (16) - 1/4
    //   Widget.levelMultipler - 0.5
    //   Now, Bulbasaur (8) - 1/2
    fatherDb.levelAt *= specials.levelMultiplier
  }
  if (motherSpecials.levelMultiplier && motherDb.levelAt) {
    motherDb.levelAt *= motherSpecials.levelMultiplier;
  }

  if (isPrivate) {
    // TODO Need to consolidate this code into a handy function
    // Will also help if it can be isolated and unit tested
    // Mother may also evolve since it's in your collection
    const performEvolution = willEvolve(motherDb.levelAt)
    if (performEvolution && motherItem! !== 'everstone') {
      // Do an evolution quick
      html += 'Your Pokémon evolved!!\n'

      // Use in-game location
      let loc = spacetime()
      const timezone = Globe[user.location ?? 'US-MTV'].timezone
      loc = loc.goto(timezone)
      const hours = loc.hour()

      const evolution = useItem({
        pokemon: user.pokemon || {},
        hours,
        item: 'rarecandy', // We already guarantee evo, so just go with it
        items: user.items as any,
        location: Globe[user.location?? 'US-MTV'],
        target: mother.toString(),
        gyroZ: 0,
      })

      // Insert data back to user doc
      await db.runTransaction(async transaction => {
        const userDoc = await transaction.get(userRef)
        const txnUser = userDoc.data() as Users.Doc
        const {items} = txnUser

        console.log(`Evolve mother ${mother?.toString()} -> ${evolution.output}`)
        console.log(`-- ${mother!.toString()}`)
        removePokemon(txnUser, mother!)
        const evolver = Badge.fromLegacy(evolution.output)
        mother!.id = evolver.id
        console.log(`-- ${mother!.toString()}`)
        addPokemon(txnUser, mother!)
        evolution.others?.forEach(badge => {
          addPokemon(user, Badge.fromLegacy(badge)) // For Shedinja
        })

        await transaction.update(userRef, {
          pokemon: txnUser.pokemon,
          items
        })
      })
      console.log(`-- Updated txnUser`)
      if (!motherDb.eggGroup) {
        // This is a Pokémon that has evolved but won't be
        // time-gated by adding an entry in the DayCare collection.
        // We need to document this somewhere, or it will be removed
        // from the Pokédex as per b/151435721.
        // Push to items database as using 'Rare Candy'
        const itemEntry: ItemEntry = {
          item: 'Rare Candy',
          userId,
          offeredPkmn: mother.toLegacyString(),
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
                  target: mother?.toLegacyString(),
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
          offeredPkmn: mother.toLegacyString(),
          timestamp: Date.now() - DAY_S, // Throw back a day to avoid gate
        }
        await db.collection('items-history').add(itemEntry)
      }
    }
  }

  const performEvolution = willEvolve(fatherDb.levelAt) ||
    mantykeMethod(mother.toLegacyString(), father.toLegacyString()!) ||
    panchamMethod(mother.toLegacyString(), father.toLegacyString()!)
  if (performEvolution && item !== 'everstone') {
    // Do an evolution quick
    html += 'Your Pokémon evolved!!\n'

    // Use in-game location
    let loc = spacetime()
    const timezone = Globe[user.location ?? 'US-MTV'].timezone
    loc = loc.goto(timezone)
    const hours = loc.hour()

    const evolution = useItem({
      pokemon: user.pokemon || {},
      hours,
      item: 'rarecandy', // We already guarantee evo, so just go with it
      items: user.items as any,
      location: Globe[user.location?? 'US-MTV'],
      target: father.toString()!,
      gyroZ: 0,
    })

    // Insert data back to user doc
    await db.runTransaction(async transaction => {
      const userDoc = await transaction.get(userRef)
      const txnUser = userDoc.data() as Users.Doc
      const {items} = txnUser

      console.log(`Evolve father ${father.toString()} -> ${evolution.output}`)
      console.log(`-- ${father.toString()}`)
      removePokemon(txnUser, father)
      const evolver = Badge.fromLegacy(evolution.output)
      father.id = evolver.id
      console.log(`-- ${father.toString()}`)
      addPokemon(txnUser, father)
      evolution.others?.forEach(badge => {
        addPokemon(txnUser, Badge.fromLegacy(badge)) // For Shedinja
      })

      await transaction.update(userRef, {
        pokemon: txnUser.pokemon,
        items
      })
    })
    if (!fatherDb.eggGroup) {
      // This is a Pokémon that has evolved but won't be
      // time-gated by adding an entry in the DayCare collection.
      // We need to document this somewhere, or it will be removed
      // from the Pokédex as per b/151435721.
      // Push to items database as using 'Rare Candy'
      const itemEntry: ItemEntry = {
        item: 'Rare Candy',
        userId,
        offeredPkmn: father.toLegacyString()!,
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
                target: father.toLegacyString()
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
        offeredPkmn: father.toLegacyString()!,
        timestamp: Date.now() - DAY_S, // Throw back a day to avoid gate
      }
      await db.collection('items-history').add(itemEntry)
    }
  }

  if (!fatherDb.eggGroup || isPrivate && !motherDb.eggGroup) {
    await db.runTransaction(async transaction => {
      const user = await transaction.get(userRef)
      const {items} = user.data()!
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

  const breedResult = compatibleEggGroup(motherDb.eggGroup!, fatherDb.eggGroup)
  if (breedResult === 'INVALID') {
    // Insert record
    const record: DayCareDoc = {
      motherSpeciesId: mother.toLegacyString(),
      fatherSpeciesId: father.toLegacyString()!,
      userId,
      evolution: performEvolution,
      timestamp: FieldValue.serverTimestamp(),
    }
    if (item) record.item = item
    if (isPrivate && motherItem!) record.motherItem = motherItem!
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
      const {items} = user.data()!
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

  const eggSpecies = generateEgg(
    mother.toLegacyString(), father.toLegacyString()!,
    breedResult, specials, motherSpecials
  )

  if (!eggSpecies) {
    console.error(`Egg Species is undefined for ${fatherDb.eggBase}, ${motherDb.eggBase}, ${breedResult}`)
    await db.runTransaction(async transaction => {
      const user = await transaction.get(userRef)
      const {items} = user.data()!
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
    let {eggs, items} = user.data()!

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
    const badge = Badge.fromLegacy(egg.species)

    const eggCanBeShiny = canBeShiny(egg.species as BadgeId)
    if (!specials.shiny && !motherSpecials.shiny && eggCanBeShiny.list) {
      // BREEDING CLUB SPECIAL - 3x increase to be shiny in public daycare
      const encounterType = isPrivate ? 'daycare' : 'masuda'
      if (!isPrivate && eggCanBeShiny.club) {
        if ((Math.random() / 3) < shinyRate(encounterType, hiddenItemsFound)) {
          badge.personality.shiny = true
        }
      } else {
        if (Math.random() < shinyRate(encounterType, hiddenItemsFound)) {
          badge.personality.shiny = true
        }
      }
    }

    if (specials.shiny || motherSpecials.shiny) {
      badge.personality.shiny = true
    }
    egg.species = badge.toLegacyString()

    if (!eggs || !Array.isArray(eggs)) {
      eggs = [egg]
    } else {
      eggs.push(egg)
    }

    transaction.update(userRef, { eggs, items, eggsLaid: FieldValue.increment(1) })
    return egg
  })

  // Insert record
  const record: DayCareDoc = {
    motherSpeciesId: mother.toLegacyString(),
    fatherSpeciesId: father.toLegacyString()!,
    userId,
    timestamp: FieldValue.serverTimestamp(),
    evolution: performEvolution,
    eggProduced: egg.species
  }
  if (item) record.item = item
  if (motherItem!) record.motherItem = motherItem!
  const daycareId = await db.collection('dayCare').add(record)

  try {
    const adventureLog = await db.collection('users').doc(userId)
        .collection('adventureLog').doc('dayCare').get()
    record.timestamp = new Date().getTime()
    if (adventureLog.exists) {
      await adventureLog.ref.update({
        daycare: FieldValue.arrayUnion({
          fatherSpeciesId: father.toLegacyString()!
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
    debug: {
      specials,
      ...(isPrivate ? {motherSpecials} : undefined),
      babyProduced,
    },
    debugId: daycareId.id,
    egg,
    evolved: performEvolution,
    html: html + 'Your Pokémon was playing and something amazing happened. An egg was found! ' +
      'We do not know how it got there, but you should probably hold onto it.'
  }
})
