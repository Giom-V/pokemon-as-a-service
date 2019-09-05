import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge } from './badge';
import { Transaction } from '@google-cloud/firestore';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue
const Utils = require('./utils')

export type EggGroup = 'Monster' | 'Water 1' | 'Bug' | 'Flying' | 'Field' | 'Fairy' | 'Grass'
  | 'Human-Like' | 'Water 3' | 'Mineral' | 'Amporphus' | 'Water 2' | 'Ditto' | 'Dragon'
  | 'Undiscovered'

export type BreedState = 'MOTHER-LIKE' | 'FATHER-LIKE' | 'INVALID'

function merge(result1: BreedState, result2: BreedState): BreedState {
  if (result1 === 'INVALID' && result2 === 'INVALID') return 'INVALID'
  if (result1 === 'FATHER-LIKE' || result2 === 'FATHER-LIKE') return 'FATHER-LIKE'
  return 'MOTHER-LIKE'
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

interface ItemResponse {
  speciesId?: string,
  hatchTime?: number,
  shiny?: boolean
  itemConsumed: boolean,
}

interface ItemMap {
  [item: string]: (speciesId) => ItemResponse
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
    return {hatchTime: 60 * 60 * 24, itemConsumed: true}
  },
  sunstone: (_) => {
    return {hatchTime: 60 * 60 * 24, itemConsumed: true}
  },
  none: (_) => { return {itemConsumed: false} }
}

interface PokemonDoc {
  eggGroup: EggGroup | EggGroup[],
  eggBase?: string,
  evoLevel?: number,
  evoForm?: string,
}

interface EggDoc {
  laid: number,
  species: string
}

interface DayCareDoc {
  userId: string,
  motherSpeciesId: string,
  fatherSpeciesId: string,
  item: string,
  timestamp: FirebaseFirestore.FieldValue,
  eggProduced?: string,
}

exports.daycare = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid;
  const {speciesId} = data
  const item = data.item || 'none'

  // Check the last time for the player
  const cooldown = 60 * 60 * 8 // 8 Hours
  const userLastSnapshot = await db.collection('dayCare')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'desc')
      .limit(1)
      .get()
  if (userLastSnapshot.docs && userLastSnapshot.docs[0]) {
    const userLastTimestamp = userLastSnapshot.docs[0].data().timestamp.seconds
    const timeDiff = new Date().getTime()/1000 - userLastTimestamp
    const minutes = Math.ceil((cooldown - timeDiff) / 60) // Seconds -> minutes
    if (timeDiff < cooldown) {
      throw new functions.https.HttpsError('failed-precondition', 
        `You've been playing too much. Try again later: ${minutes} minutes difference.`)
    }
  }

  const userRef = db.collection('users').doc(userId)
  const userDoc = await userRef.get()
  let {items, currentBadges} = userDoc.data()
  if (!currentBadges.includes(speciesId)) {
    throw new functions.https.HttpsError('not-found', 'You do not have that Pokemon.')
  }
  if (item && !items.includes(item)) {
    throw new functions.https.HttpsError('not-found', 'You do not have that item.')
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

  if (!father.eggGroup) {
    throw new functions.https.HttpsError('invalid-argument', 'Your Pokemon does not want to leave you')
  }

  const breedResult = compatibleEggGroup(mother.eggGroup, father.eggGroup)
  if (breedResult === 'INVALID') {
      // Insert record
      const record: DayCareDoc = {
        motherSpeciesId,
        fatherSpeciesId: speciesId,
        userId,
        item,
        timestamp: FieldValue.serverTimestamp(),
      }
      await db.collection('dayCare').add(record)

    throw new functions.https.HttpsError('failed-precondition',
      `Your Pokemon is doing well. It doesn't seem to like playing with the others though.`)
  }
  const specials = daycareItems[item](speciesId)
  const eggSpecies = (() => {
    if (breedResult === 'FATHER-LIKE') {
      return speciesId
    }
    return motherSpeciesId
  })()

  // Create an egg
  const egg: EggDoc = {
    laid: new Date().getTime() / 1000,
    species: eggSpecies
  }
  if (specials.speciesId) {
    egg.species = specials.speciesId
  }
  if (specials.hatchTime) {
    egg.laid -= specials.hatchTime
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
    const userDoc = await transaction.get(userRef)
    const {items, eggs} = userDoc.data()
    eggs.push(egg)
    await transaction.update(userRef, {
      eggs, items
    })
  })

  // Insert record
  const record: DayCareDoc = {
    motherSpeciesId,
    fatherSpeciesId: speciesId,
    userId,
    item,
    timestamp: FieldValue.serverTimestamp(),
    eggProduced: egg.species
  }
  await db.collection('dayCare').add(record)

  return {
    html: 'Your Pokemon was playing and something amazing happened. An egg was found! ' +
      'We do not know how it got there, but you should probably hold onto it.'
  }
})
