import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Transaction } from '@google-cloud/firestore';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;
const Utils = require('./utils')

const tradeEvolutionsMap = {
  'potw-067': {
    badge: 'potw-068',
    name1: 'Machoke',
    name2: 'Machamp',
  },
  'potw-064': {
    badge: 'potw-065',
    name1: 'Kadabra',
    name2: 'Alakazam',
  },
  'potw-075': {
    badge: 'potw-076',
    name1: 'Graveler',
    name2: 'Golem',
  },
  'potw-093': {
    badge: 'potw-094',
    name1: 'Haunter',
    name2: 'Gengar',
  },
}

// Public function
exports.gts_query = functions.https.onRequest(async (request, response) => {
  Utils.middleware(response)
  const {userId} = JSON.parse(request.body)
  const entries = []

  const querySnapshot = await db.collection('gts').where('completed', '==', false).get()

  querySnapshot.forEach(doc => {
    entries.push({
      id: doc.id,
      data: {
        species: doc.data().species,
        lookingFor: doc.data().lookingFor,
        user: userId == doc.data().user ? userId : undefined
      }
    })
  })
  response.status(200).send(entries)
})

exports.gts_history = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const entriesCreated = []
  const entriesCompleted = []

  const userCreated = await db.collection('gts')
    .where('user', '==', userId)
    .where('completed', '==', true)
    .orderBy('timestampInitiated')
    .get()

  userCreated.forEach(doc => {
    const {species, lookingFor, timestampInitiated} = doc.data()
    entriesCreated.push({
      species,
      lookingFor,
      timestampInitiated,
      tradeId: doc.id
    })
  })

  // Now do it for the set of users
  const userCompleted = await db.collection('gts')
    .where('user2', '==', userId)
    .where('completed', '==', true)
    .orderBy('timestampCompleted')
    .get()

  userCompleted.forEach(doc => {
    const {species, lookingFor, timestampCompleted} = doc.data()
    entriesCompleted.push({
      species,
      lookingFor,
      timestampCompleted,
      tradeId: doc.id
    })
  })

  return {
    entriesCreated,
    entriesCompleted
  }
})

exports.gts_upload = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {species, lookingFor} = data

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist')
  }

  const {currentBadges} = doc.data();
  console.log(userId, currentBadges, lookingFor)

  const speciesSearch = await db.collection('badges').where('species', '==', species).get()
  if (speciesSearch.empty) {
    console.error('Offering error')
    throw new functions.https.HttpsError('invalid-argument', `Pokemon ${species} does not exist`)
  }

  const badge = speciesSearch.docs[0].id
  console.log('Creating listing for', badge)
  if (!currentBadges.includes(badge)) {
    console.error('User does not have mon')
    throw new functions.https.HttpsError('invalid-argument', `User does not have Pokemon ${species}`)
  }

  const lookingForSearch = await db.collection('badges').where('species', '==', lookingFor).get()
  if (lookingForSearch.empty) {
    console.error('Looking for error')
    throw new functions.https.HttpsError('invalid-argument', `Pokemon ${species} does not exist`)
  }
  // Create listing
  const docRef = await db.collection('gts').add({
    userId,
    species,
    lookingFor,
    completed: false,
    timestampInitiated: FieldValue.serverTimestamp(),
  })
  return {
    html: `OK ${docRef.id}`
  }
});

exports.gts_trade = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {tradeId} = data
  let userBadges;
  console.log(tradeId, userId);

  // Wrap the entire operation in a single transaction
  await db.runTransaction(async (_) => {
    const currentUserDoc = await db.collection('users').doc(userId).get()
    if (!currentUserDoc.exists) {
      throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
    }

    userBadges = currentUserDoc.data().currentBadges;
    console.log(userBadges);
    const gtsDoc = await db.collection('gts').doc(tradeId).get()
    if (!gtsDoc.exists) {
      throw new functions.https.HttpsError('not-found', 'Trade does not exist');
    }

    const {species, lookingFor, user} = gtsDoc.data();
    console.log(species, lookingFor, user)

    const speciesSearch = await db.collection('badges').where('species', '==', species).get()
    if (!speciesSearch || speciesSearch.empty) {
      throw new functions.https.HttpsError('not-found', 'Offered species does not exist');
    }

    const lookingForSearch = await db.collection('badges').where('species', '==', lookingFor).get()
    if (!lookingForSearch || lookingForSearch.empty) {
      throw new functions.https.HttpsError('not-found', 'Seeking species does not exist');
    }

    // Grant you a badge, remove the previous one
    const currentUserPkmn = lookingForSearch.docs[0].id
    const otherUserPkmn = speciesSearch.docs[0].id
    console.log(currentUserPkmn, otherUserPkmn)

    if (!userBadges.includes(currentUserPkmn)) {
      throw new functions.https.HttpsError('unavailable', 'User does not have this Pokemon');
    }

    userBadges.splice(userBadges.indexOf(currentUserPkmn), 1)
    if (tradeEvolutionsMap[otherUserPkmn]) {
      // Evolve Pokemon first
      userBadges.push(tradeEvolutionsMap[otherUserPkmn].badge)
      console.log('Evolving other Pokemon as it arrives')
    } else {
      userBadges.push(otherUserPkmn)
    }

    // Perform transactions to update the database
    const user1Ref = db.collection('users').doc(userId)
    await db.runTransaction(async (transaction) => {
      return transaction.update(user1Ref, {
        currentBadges: userBadges
      })
    })

    // Grant the other user a badge
    const otherUserDoc = await db.collection('users').doc(user).get()
    const otherUserBadges = otherUserDoc.data().currentBadges;
    otherUserBadges.splice(otherUserBadges.indexOf(otherUserPkmn), 1)

    if (tradeEvolutionsMap[currentUserPkmn]) {
      // Evolve Pokemon first
      otherUserBadges.push(tradeEvolutionsMap[currentUserPkmn].badge)
      console.log('Evolving your Pokemon as it leaves')
    } else {
      otherUserBadges.push(currentUserPkmn)
    }

    // Perform transactions to update the database
    const user2Ref = db.collection('users').doc(user)
    await db.runTransaction(async (transaction) => {
      return transaction.update(user2Ref, {
        currentBadges: otherUserBadges
      })
    })

    // Update the GTS entry to mark as completed
    const tradeIdRef = db.collection('gts').doc(tradeId)
    await db.runTransaction(async (transaction) => {
      return transaction.update(tradeIdRef, {
        // Log this trade for posterity
        timestampCompleted: FieldValue.serverTimestamp(),
        completed: true,
        user2: userId,
      })
    })
  })

  return {
    html: 'Trade completed'
  }
});

exports.gts_cancel = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {tradeId} = data
  console.log(tradeId, userId)

  const gtsDoc = await db.collection('gts').doc(tradeId).get()
  if (!gtsDoc.exists) {
    throw new functions.https.HttpsError('not-found', 'Trade ID not found');
  }

  const {user} = gtsDoc.data();
  if (user !== userId) {
    throw new functions.https.HttpsError('permission-denied', 'Cannot cancel this GTS listing');
  }

  const tradeIdRef = db.collection('gts').doc(tradeId)
  await db.runTransaction(async (transaction) => {
    return transaction.delete(tradeIdRef)
  })
  return {
    html: 'Trade removed'
  }
});
