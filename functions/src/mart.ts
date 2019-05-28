import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const Utils = require('./utils')

const RATES = {
  // Pokeballs
  greatball:       3,
  safariball:      2,
  ultraball:       5,
  masterball:      8,
  fastball:        2,
  friendball:      2,
  heavyball:       2,
  levelball:       2,
  loveball:        2,
  lureball:        2,
  moonball:        2,
  competitionball: 2,
  // Treasure
  tinymushroom:    2,
  bigmushroom:     3,
  nugget:          3,
  pearl:           2,
  stardust:        2,
}

exports.exchange = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {type} = data

  if (!RATES[type]) {
    throw new functions.https.HttpsError('invalid-argument', 'Exchange rate is invalid');
  }

  if (type !== 'greatball' && type !== 'ultraball' && type !== 'masterball') {
    throw new functions.https.HttpsError('invalid-argument', 'You cannot do this')
  }

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }

  const {items} = doc.data()
  if (items.pokeball >= RATES[type]) {
    items.pokeball -= RATES[type];
    if (!items[type]) {
      items[type] = 1
    } else {
      items[type] += 1;
    }
    await db.collection('users').doc(userId).update({
      'items': items
    })
    return {
      html: 'Exchanged'
    }
  } else {
    console.error('Need more Pokeballs')
    throw new functions.https.HttpsError('out-of-range', 'Need more Pokeballs');
  }
});

exports.exchange_inverse = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {type} = data

  if (!RATES[type]) {
    throw new functions.https.HttpsError('invalid-argument', 'Exchange rate is invalid');
  }

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }

  const {items} = doc.data()
  if (items[type] >= 1) {
    items[type] -= 1;
    if (!items.pokeball) {
      items.pokeball = RATES[type]
    } else {
      items.pokeball += RATES[type];
    }
    await db.collection('users').doc(userId).update({
      'items': items
    })
    return {
      html: 'Exchanged'
    }
  } else {
    console.error('Need more Pokeballs')
    throw new functions.https.HttpsError('out-of-range', `Need more balls of type ${type}`);
  }
});
