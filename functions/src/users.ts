import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { getTradeHistory } from './gts';
import { Badge } from './badge';
import { getDayCareHistory } from './day-care';
import { UserDoc } from './db-types';
import { POKEDOLL, SHINY_CHARM, CATCH_CHARM_RBY, CATCH_CHARM_GSC } from './quests';
import { genAdventureLog, ItemEntry } from './items';
import { Globe } from './locations-list';

const db = admin.firestore()
require("firebase-functions/lib/logger/compat") // Log compat

export const create_user = functions.https.onCall(async (_, context) => {
  const userId = context.auth.uid
  const email = context.auth.token.email

  if (!email || !email.includes('@google.com')) {
    console.error(`User ${userId} is trying to create an account with ${email}.`)
    // Bye
    await admin.auth().deleteUser(userId)
    throw new functions.https.HttpsError('unauthenticated',
      `Sorry, you cannot do this... :'(`)
  }

  const usersRef = db.collection('users').doc(userId);
  const userDoc = await usersRef.get()
  if (userDoc.exists) {
    throw new functions.https.HttpsError('already-exists',
      'You are not allowed to do this!!! >:|')
  }
  const defaultUser = {
    items: {
      pokeball: 5,
      greatball: 5,
      ultraball: 5,
      safariball: 1,
      lureball: 1,
      moonball: 1,
      levelball: 1,
      heavyball: 1,
      friendball: 1,
      loveball: 1,
      fastball: 1,
      competitionball: 1,
      masterball: 0,
    },
    ldap: email.substring(0, email.indexOf('@google.com')),
    currentBadges: [
      'potw-001',
      'potw-004',
      'potw-007',
    ],
    lastPokeball: Date.now(),
    hiddenItemsFound: [],
    eggs: [],
    location: 'US-MTV',
    settings: {
      pokeindex: false,
      union: false,
      disableRealtime: false,
      disableSyncTeams: false,
    }
  } as UserDoc
  await usersRef.set(defaultUser)

  return {
    html: 'Welcome to the world of Pokemon!'
  }
})

export const settings = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {
    union,
    pokeindex,
    disableRealtime,
    disableSyncTeams,
    flagMart2,
    flagPokedex2,
    flagSearch2,
    flagPicker3,
  } = data

  const usersRef = db.collection('users').doc(userId);
  if (union !== undefined) {
    const doc = await usersRef.get()
    const {currentBadges, hiddenItemsFound} = doc.data()
    await usersRef.update({
      'settings.union': union,
      hiddenItemsFound,
      currentBadges
    })

    return {
      html: 'ok'
    }
  }

  if (pokeindex !== undefined) {
    await usersRef.update({
      'settings.pokeindex': pokeindex
    })

    return {
      html: 'ok'
    }
  }

  if (disableRealtime !== undefined) {
    await usersRef.update({
      'settings.disableRealtime': disableRealtime
    })

    return {
      html: 'ok'
    }
  }

  if (disableSyncTeams !== undefined) {
    await usersRef.update({
      'settings.disableSyncTeams': disableSyncTeams
    })

    return {
      html: 'ok'
    }
  }

  if (flagPokedex2 !== undefined) {
    await usersRef.update({
      'settings.flagPokedex2': flagPokedex2
    })
    return { html: 'ok' }
  }

  if (flagMart2 !== undefined) {
    await usersRef.update({
      'settings.flagMart2': flagMart2
    })
    return { html: 'ok' }
  }

  if (flagSearch2 !== undefined) {
    await usersRef.update({
      'settings.flagSearch2': flagSearch2
    })
    return { html: 'ok' }
  }

  if (flagPicker3 !== undefined) {
    await usersRef.update({
      'settings.flagPicker3': flagPicker3
    })
    return { html: 'ok' }
  }

  throw new functions.https.HttpsError('invalid-argument', 'That is not a valid setting');
})

export const npc = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    // You can't delete a non-existent account
    throw new functions.https.HttpsError('failed-precondition', 'You cannot delete this account')
  }
  const userData = doc.data()
  userData.ldap = ''
  await db.collection('users').doc(`npc-${userId}`).set(userData)
  await db.collection('users').doc(userId).delete()
  await admin.auth().deleteUser(userId)

  return {
    html: 'You have reset your account.'
  }
});

export const user_dowsing = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid

  const doc = await db.collection('users').doc(userId).get()
  const {hiddenItemsFound} = doc.data()

  const hiddenItems = await db.collection('hiddenItems')
    .where('active', '==', true)
    .get()

  const itemsFound = []

  hiddenItems.forEach(snapshot => {
    if (hiddenItemsFound.includes(snapshot.id)) {
      const {badge, keyItem} = snapshot.data()
      if (keyItem) return // Key Items are now separate
      itemsFound.push({
        id: snapshot.id,
        badge,
      })
    }
  })

  return {
    data: itemsFound,
    // Only count regular dowsing items
    totalItemsCount: hiddenItems.docs.filter(item => !item.data().keyItem).length
  }
});

function getBadgeNumber(badge: string): number {
  const b = Badge.toBadge(badge)
  return b.id
}

function insertIntoSet(sets: PokedexSet, badge: string) {
  const id = getBadgeNumber(badge)
  if (id <= 151) {
    sets.kanto.add(id)
  } else if (id <= 251) {
    sets.johto.add(id)
  } else if (id <= 386) {
    sets.hoenn.add(id)
  } else if (id <= 493) {
    sets.sinnoh.add(id)
  } else if (id <= 649) {
    sets.unova.add(id)
  } else if (id <= 721) {
    sets.kalos.add(id)
  } else if (id <= 807) {
    sets.alola.add(id)
  } else if (id <= 809) {
    sets.lost.add(id)
  }
}

interface PokedexSet {
  kanto: Set<number>
  johto: Set<number>
  hoenn: Set<number>
  sinnoh: Set<number>
  unova: Set<number>
  kalos: Set<number>
  alola: Set<number>
  lost: Set<number>
}

export const user_pokedex = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid

  console.log(`${userId} - Init...`)

  const pokemonSet: PokedexSet = {
    kanto: new Set(),
    johto: new Set(),
    hoenn: new Set(),
    sinnoh: new Set(),
    unova: new Set(),
    kalos: new Set(),
    alola: new Set(),
    lost: new Set(),
  }

  const userDoc = await db.collection('users').doc(userId).get()
  if (!userDoc.exists || !userDoc.data()) {
    throw new functions.https.HttpsError('invalid-argument', 'This user does not exist')
  }
  const {currentBadges} = userDoc.data()

  if (currentBadges.length) {
    currentBadges.forEach(badge => {
      insertIntoSet(pokemonSet, badge)
    })
  }

  console.log(`${userId} - CurrentBadges tracked`)

  const releasedDoc = await db.collection('users').doc(userId)
    .collection('adventureLog')
    .doc('released')
    .get()

  if (releasedDoc.exists) {
    const releasedBadges = releasedDoc.data().releasedBadges
    releasedBadges.forEach(badge => {
      insertIntoSet(pokemonSet, badge)
    })
  }

  console.log(`${userId} - Releases tracked`)

  const {entriesCreated, entriesCompleted} = await getTradeHistory(userId)
  if (entriesCompleted) {
    for (const doc of entriesCompleted) {
      const {lookingFor} = doc
      let badgeId = doc.lookingForId
      if (!badgeId && lookingFor) {
        const pokemonLookup = await db.collection('badges')
          .where('species', '==', lookingFor.trim())
          .get()
        if (pokemonLookup.empty) {
          console.error(`Error! LF Species "${lookingFor}" DNE`)
          continue;
        }
        badgeId = pokemonLookup.docs[0].id
      }
      if (badgeId) {
        console.info(`${userId} - Completed for ${badgeId}`)
        insertIntoSet(pokemonSet, badgeId)
      }
    }
  }
  if (entriesCreated) {
    for (const doc of entriesCreated) {
      const {species} = doc
      let badgeId = doc.speciesId
      if (!badgeId && species) {
        const pokemonLookup = await db.collection('badges')
          .where('species', '==', species.trim())
          .get()
        if (pokemonLookup.empty) {
          console.error(`Error! S Species "${species}" DNE`)
          continue;
        }
        badgeId = pokemonLookup.docs[0].id
      } 
      if (badgeId) {
        console.info(`${userId} - Created for ${badgeId}`)
        insertIntoSet(pokemonSet, badgeId)
      }
    }
  } else {
    console.warn('GTS trades will not be factored into the Pokedex computation')
  }

  console.log(`${userId} - GTS entries tracked`)

  const itemsUsed = await db.collection('users')
    .doc(userId)
    .collection('adventureLog')
    .doc('itemHistory')
    .get()

  let itemsUsedArray;
  if (itemsUsed.exists && itemsUsed.data().upToDate) {
    itemsUsedArray = itemsUsed.data().items
  } else {
    const itemsUsedSnapshots = await db.collection('items-history')
      .where('userId', '==', userId)
      .limit(500)
      .get()
    const data: ItemEntry[] = itemsUsedSnapshots.docs.map(doc => doc.data() as ItemEntry)
    itemsUsedArray = genAdventureLog(data)
    await db.collection('users')
      .doc(userId)
      .collection('adventureLog')
      .doc('itemHistory')
      .set({ items: itemsUsedArray, upToDate: true })
  }

  itemsUsedArray.forEach(data => {
    const {target, offeredPkmn, seekingPkmn} = data
    if (target) insertIntoSet(pokemonSet, target)
    if (offeredPkmn) insertIntoSet(pokemonSet, offeredPkmn)
    if (seekingPkmn) insertIntoSet(pokemonSet, seekingPkmn)
  })

  console.log(`${userId} - Item history tracked`)

  const {daycare} = await getDayCareHistory(userId)
  if (daycare && daycare.length) {
    daycare.forEach(momentcare => {
      insertIntoSet(pokemonSet, momentcare.fatherSpeciesId)
    })
  }

  console.log(`${userId} - Daycare tracked`)

  console.log(userId, pokemonSet)

  const kanto = Array.from(pokemonSet.kanto)
  const johto = Array.from(pokemonSet.johto)
  const hoenn = Array.from(pokemonSet.hoenn)
  const sinnoh = Array.from(pokemonSet.sinnoh)
  const unova = Array.from(pokemonSet.unova)
  const kalos = Array.from(pokemonSet.kalos)
  const alola = Array.from(pokemonSet.alola)
  const lost = Array.from(pokemonSet.lost)

  // Update user stats
  try {
    await db.runTransaction(async transaction => {
      const user = await transaction.get(userDoc.ref)
      const {ldap, hiddenItemsFound} = user.data()
      const getShinyCharm =
        kanto.length === 151 &&
        johto.length === 100 &&
        hoenn.length === 135

      console.log(`${userId} - Shiny Charm ${getShinyCharm}`)

      // Shiny Charm Check
      if (getShinyCharm && !hiddenItemsFound.includes(SHINY_CHARM)) {
        hiddenItemsFound.push(SHINY_CHARM)
        console.log(`Gave a shiny charm to ${ldap}@ ${userId}`)
      } else if (!getShinyCharm && hiddenItemsFound.includes(SHINY_CHARM)) {
        hiddenItemsFound.splice(hiddenItemsFound.indexOf(SHINY_CHARM), 1)
        console.log(`Removed a shiny charm from ${ldap}@ ${userId}`)
      }

      // Catch Charm Check RBY -> GSC
      if (kanto.length >= 60 && !hiddenItemsFound.includes(CATCH_CHARM_RBY)) {
        hiddenItemsFound.push(CATCH_CHARM_RBY)
        console.log(`Gave a RED catch charm to ${ldap}@ ${userId}`)
      } else if (kanto.length < 60 && hiddenItemsFound.includes(CATCH_CHARM_RBY)) {
        hiddenItemsFound.splice(hiddenItemsFound.indexOf(CATCH_CHARM_RBY), 1)
        console.log(`Removed a RED catch charm from ${ldap}@ ${userId}`)
      }

      // Catch Charm Check GSC -> RSE
      if (johto.length >= 40 && !hiddenItemsFound.includes(CATCH_CHARM_GSC)) {
        hiddenItemsFound.push(CATCH_CHARM_GSC)
        console.log(`Gave a GSC catch charm to ${ldap}@ ${userId}`)
      } else if (johto.length < 40 && hiddenItemsFound.includes(CATCH_CHARM_GSC)) {
        hiddenItemsFound.splice(hiddenItemsFound.indexOf(CATCH_CHARM_GSC), 1)
        console.log(`Removed a GSC catch charm from ${ldap}@ ${userId}`)
      }

      // Update DB
      console.log(`${userId} - Updating DB entry...`)
      await transaction.update(userDoc.ref, {
        hiddenItemsFound,
        pokedex: {
          kanto: kanto.length,
          johto: johto.length,
          hoenn: hoenn.length,
          sinnoh: sinnoh.length,
          unova: unova.length,
          kalos: kalos.length,
          alola: alola.length,
          lost: lost.length
        }
      })
      console.log(`${userId} - Updated DB entry`)
    })
  } catch (e) {
    console.error(e)
    throw new functions.https.HttpsError('cancelled',
      `Cannot update Pokedex: ${e}`)
  }

  console.log(`${userId} - Updated Pokedex data`)

  return {
    kanto, johto, hoenn, sinnoh, unova, kalos, alola, lost,
  }
})

export const user_adventurelog_clear = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {field} = data
  const validFields = ['battleBox', 'gts', 'itemHistory']
  if (!validFields.includes(field)) {
    throw new functions.https.HttpsError('invalid-argument', 'What are you even doing?')
  }
  await db.collection('users').doc(userId).collection('adventureLog').doc(field).delete()
  return {}
})

export const user_location = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {location} = data
  if (!Globe[location].label) {
    throw new functions.https.HttpsError('not-found',
      `I don't know where ${location} is. Did you find it on a map?`)
  }
  const user = await db.collection('users').doc(userId).get()
  const {hiddenItemsFound} = user.data() as UserDoc
  if (!hiddenItemsFound.includes(POKEDOLL)) {
    throw new functions.https.HttpsError('failed-precondition',
      'You have no way to travel! Perhaps you should find a transit pass.')
  }
  // Update DB
  return await db.collection('users').doc(userId).update({
    location
  })
})

export const notifications_clear = functions.https.onCall(async (_, context) => {
  const userId = context.auth.uid

  return await db.collection('users').doc(userId).update({
    notifications: [],
  })
})
