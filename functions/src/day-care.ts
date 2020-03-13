import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge } from './badge';
import { SHINY_LIST } from './shiny';
import { SHINY_CHARM } from './game-config';
import { Type } from './battle/matchup';
import { ItemEntry } from './items';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue
const SHINY_RATE = (hiddenItemsFound: string[]) => {
  if (hiddenItemsFound.includes(SHINY_CHARM)) {
    return 3/512
  }
  return 1/512
}

export type EggGroup = 'Monster' | 'Water 1' | 'Bug' | 'Flying' | 'Field' | 'Fairy' | 'Grass'
  | 'Human-Like' | 'Water 3' | 'Mineral' | 'Amporphous' | 'Water 2' | 'Ditto' | 'Dragon'
  | 'Undiscovered'

export type BreedState = 'MOTHER-LIKE' | 'FATHER-LIKE' | 'INVALID'

function merge(result1: BreedState, result2: BreedState): BreedState {
  if (result1 === 'INVALID' && result2 === 'INVALID') return 'INVALID'
  if (result1 === 'FATHER-LIKE' || result2 === 'FATHER-LIKE') return 'FATHER-LIKE'
  return 'MOTHER-LIKE'
}

function getEggBase(eggBase: string | string[]) {
  if (Array.isArray(eggBase)) {
    return eggBase[Math.floor(Math.random() * eggBase.length)]
  }
  return eggBase
}

export function compatibleEggGroup(mother: EggGroup | EggGroup[], father: EggGroup | EggGroup[]): BreedState {
  /*
   *  Pokemon can have either 1 or 2 egg groups.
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

  if (mother === 'Undiscovered' || father === 'Undiscovered') return 'INVALID'
  if (mother === 'Ditto' && father === 'Ditto') return 'INVALID'
  if (mother === 'Ditto') return 'FATHER-LIKE'
  if (father === 'Ditto') return 'MOTHER-LIKE'
  if (mother === father) return 'MOTHER-LIKE'

  return 'INVALID'
}

/**
 * Whether a Pokemon evolves is dependent on its level, divided by a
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
}

interface ItemMap {
  [item: string]: (speciesId) => ItemResponse | Promise<ItemResponse>
}

const DAY_S = 60 * 60 * 24
const WEEK_S = DAY_S * 7
const COOLDOWN_S = 60 * 60 * 1 // 1 Hour

const typeItemEffect = (type: Type) => {
  return async (speciesId) => {
    // TODO Remove this check
    const doc = await db.collection('badges').doc(speciesId).get()
    const pkmn = doc.data() as PokemonDoc
    if (pkmn.type1 === type || pkmn.type2 === type) {
      // Should hatch in 2 days instead of a week
      return {hatchTime: DAY_S * 2, itemConsumed: true}
    }
    return {itemConsumed: false}
  }
}

const daycareItems: ItemMap = {
  seaIncense: (speciesId) => {
    if (speciesId === 'potw-183' || speciesId === 'potw-184') {
      return {speciesId: 'potw-298', itemConsumed: false}
    }
    return {itemConsumed: false}
  },
  laxIncense: (speciesId) => {
    if (speciesId === 'potw-202') {
      return {speciesId: 'potw-360', itemConsumed: false}
    }
    return {itemConsumed: false}
  },
  firestone: (_) => {
    // Hatch in half the time
    return {hatchTime: WEEK_S / 2, itemConsumed: true}
  },
  sunstone: (_) => {
    return {hatchTime: WEEK_S / 2, itemConsumed: true}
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
  none: (_) => { return {itemConsumed: false} }
}

interface PokemonDoc {
  eggGroup: EggGroup | EggGroup[]
  eggBase?: string
  levelAt?: number
  levelTo?: string
  type1: Type
  type2?: Type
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

  const daycare = daycareCollection.docs.map(doc => {
    return {...doc.data(), id: doc.id}
  })

  // Update db
  await userCollection.ref.set({ daycare })
  return { daycare }
}

exports.daycare = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid;
  const {speciesId} = data
  const item = data.heldItem
  let html = ''

  // Check the last time for the player
  const userLastSnapshot = await db.collection('dayCare')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'desc')
      .limit(1)
      .get()
  if (userLastSnapshot.docs && userLastSnapshot.docs[0]) {
    const userLastTimestamp = userLastSnapshot.docs[0].data().timestamp.seconds
    const timeDiff = new Date().getTime()/1000 - userLastTimestamp
    const minutes = Math.ceil((COOLDOWN_S - timeDiff) / 60) // Seconds -> minutes
    if (timeDiff < COOLDOWN_S) {
      throw new functions.https.HttpsError('failed-precondition', 
        `You've been playing too much. Try again later: ${minutes} minutes difference.`)
    }
  }

  const userRef = db.collection('users').doc(userId)
  const userDoc = await userRef.get()
  let {items, currentBadges, eggs, hiddenItemsFound} = userDoc.data()
  if (!currentBadges.includes(speciesId)) {
    throw new functions.https.HttpsError('not-found', 'You do not have that Pokemon.')
  }
  if (item !== undefined) {
    if (!items[item] || items[item] <= 0) {
      throw new functions.https.HttpsError('not-found', 'You do not have that item.')
    }
  }

  // Grab the last player's Pokemon to use as the mother (sans-Ditto)
  const querySnapshot = await db.collection('dayCare')
    .orderBy('timestamp', 'desc')
    .limit(1)
    .get()

  // Swap parent (father -> mother)
  const motherSpeciesId = querySnapshot.docs[0].data().fatherSpeciesId
  const motherDoc = await db.collection('badges').doc(motherSpeciesId).get()
  const fatherDoc = await db.collection('badges').doc(speciesId).get()
  const mother = motherDoc.data() as PokemonDoc
  const father = fatherDoc.data() as PokemonDoc

  const specials = await (async () => {
    if (daycareItems[item]) return await daycareItems[item](speciesId)
    return daycareItems['none'](speciesId)
  })()

  if (specials.levelMultiplier && father.levelAt) {
    // If we have a Widget with our Bulbasaur
    // Then using it:
    //   Bulbasaur (16) - 1/4
    //   Widget.levelMultipler - 0.5
    //   Now, Bulbasaur (8) - 1/2
    father.levelAt *= specials.levelMultiplier
  }

  const performEvolution = willEvolve(father.levelAt)
  if (performEvolution && item !== 'everstone') {
    // Do an evolution quick
    html += 'Your Pokemon evolved!!\n'
    // Insert data back to user doc
    await db.runTransaction(async transaction => {
      const userDoc = await transaction.get(userRef)
      const {currentBadges} = userDoc.data()
      const index = currentBadges.indexOf(speciesId)
      const badge = Badge.toBadge(speciesId)
      const badgeNext = Badge.toBadge(father.levelTo)
      badge.id = badgeNext.id
      currentBadges[index] = Badge.toString(badge)
      await transaction.update(userRef, {
        currentBadges
      })
    })
    if (!father.eggGroup) {
      // This is a Pokemon that has evolved but won't be
      // time-gated by adding an entry in the DayCare collection.
      // We need to document this somewhere, or it will be removed
      // from the Pokedex as per b/151435721.
      // Push to items database as using 'Rare Candy'
      const itemEntry: ItemEntry = {
        item: 'Rare Candy',
        userId,
        offeredPkmn: speciesId,
        timestamp: FieldValue.serverTimestamp(),
      }
      await db.collection('items-history').add(itemEntry)
      // Add to adventure log
      await db.runTransaction(async (transaction) => {
        try {
          itemEntry.timestamp = new Date().getTime()
          await transaction.update(userDoc.ref.collection('adventureLog').doc('itemHistory'), {
            upToDate: true,
            items: FieldValue.arrayUnion(itemEntry)
          })
        } catch (e) {
          console.warn('User does not have an adventure log')
        }
      })
    }
  }

  if (!father.eggGroup) {
    html += 'Your Pokemon quickly returned to you. It did not want to play with others.\n'
    return { html }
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
    if (item) {
      record.item = item
    }
    await db.collection('dayCare').add(record)

    const adventureLog = await db.collection('users').doc(userId)
      .collection('adventureLog').doc('dayCare').get()
    record.timestamp = new Date().getTime()
    if (adventureLog.exists) {
      await adventureLog.ref.update({
        daycare: FieldValue.arrayUnion(record)
      })
    } else {
      await adventureLog.ref.set({
        daycare: await getDayCareHistory(userId)
      })
    }
    return {
      html: html + `Your Pokemon is doing well. It doesn't seem to like playing with the others though.`
    }
  }

  const eggSpecies = (() => {
    if (breedResult === 'FATHER-LIKE') {
      return getEggBase(father.eggBase)
    }
    return getEggBase(mother.eggBase)
  })()

  if (!specials.shiny &&
      SHINY_LIST.includes(eggSpecies) &&
      Math.random() < SHINY_RATE(hiddenItemsFound)) {
    specials.shiny = true
  }

  if (!eggSpecies) {
    console.error(`Egg Species is undefined for ${father.eggBase}, ${mother.eggBase}, ${breedResult}`)
    return {
      html: html + 'Your Pokemon is doing well. It made a friend, but then they got into a fight.'
    }
  }

  // Create an egg
  const egg: EggDoc = {
    hatch: new Date().getTime() / 1000 + WEEK_S,
    species: eggSpecies
  }
  if (specials.speciesId) {
    egg.species = specials.speciesId
  }
  if (specials.hatchTime) {
    egg.hatch = new Date().getTime() / 1000 + specials.hatchTime
  }
  if (specials.itemConsumed) {
    items[item] -= 1
  }
  if (specials.shiny) {
    const badge = Badge.toBadge(eggSpecies)
    badge.shiny = true
    egg.species = Badge.toString(badge)
  }

  // Insert data back to user doc
  await db.runTransaction(async transaction => {
    if (!eggs || !Array.isArray(eggs)) {
      eggs = [egg]
    } else {
      eggs.push(egg)
    }
    await transaction.update(userRef, {
      eggs, items
    })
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
  if (item) {
    record.item = item
  }
  await db.collection('dayCare').add(record)
  
  const adventureLog = await db.collection('users').doc(userId)
      .collection('adventureLog').doc('dayCare').get()
  record.timestamp = new Date().getTime()
  if (adventureLog.exists) {
    await adventureLog.ref.update({
      daycare: FieldValue.arrayUnion(record)
    })
  } else {
    await adventureLog.ref.set({
      daycare: await getDayCareHistory(userId)
    })
  }

  return {
    html: html + 'Your Pokemon was playing and something amazing happened. An egg was found! ' +
      'We do not know how it got there, but you should probably hold onto it.'
  }
})
