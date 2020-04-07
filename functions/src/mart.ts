import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { ITEMS } from './items-list'

const db = admin.firestore()
const Utils = require('./utils')

exports.exchange = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {type, count} = data

  if (!ITEMS[type]) {
    throw new functions.https.HttpsError('invalid-argument', 'Exchange rate is invalid')
  }

  if (ITEMS[type].buy <= 0) {
    throw new functions.https.HttpsError('invalid-argument', 'You cannot do this')
  }

  return await db.runTransaction(async t => {
    const doc = await t.get(db.collection('users').doc(userId))
    if (!doc.exists) {
      throw new functions.https.HttpsError('invalid-argument', 'User does not exist')
    }

    const {items} = doc.data()
    if (items.pokeball >= ITEMS[type].buy * count) {
      items.pokeball -= ITEMS[type].buy * count
      if (!items[type]) {
        items[type] = count
      } else {
        items[type] += count
      }
      await t.update(doc.ref, { items })
      return {
        html: 'Exchanged'
      }
    } else {
      console.error('Need more Pokeballs')
      throw new functions.https.HttpsError('out-of-range', 'Need more Pokeballs')
    }
  })
});

exports.exchange_inverse = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {type, count} = data

  if (!ITEMS[type]) {
    throw new functions.https.HttpsError('invalid-argument', 'Exchange rate is invalid')
  }

  if (ITEMS[type].sell < count) {
    throw new functions.https.HttpsError('invalid-argument', 'You cannot do this')
  }

  return await db.runTransaction(async t => {
    const doc = await t.get(db.collection('users').doc(userId))
    if (!doc.exists) {
      throw new functions.https.HttpsError('invalid-argument', 'User does not exist')
    }

    const {items} = doc.data()
    if (items[type] >= count) {
      items[type] -= count;
      if (!items.pokeball) {
        items.pokeball = ITEMS[type].sell * count
      } else {
        items.pokeball += ITEMS[type].sell * count
      }
    } else {
      console.error('Need more items')
      throw new functions.https.HttpsError('out-of-range', `Need more items of type ${type}`)
    }
    await t.update(doc.ref, { items })
    return {
      html: 'Exchanged'
    }
  })
})
