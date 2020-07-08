import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { ITEMS, BAZAAR, BAZAAR_CLOSED, BAZAAR_SOLDOUT } from './items-list'

const db = admin.firestore()
const Utils = require('./utils')

exports.exchange = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {type} = data
  const count = parseInt(data.count)
  if (!Number.isInteger(count)) {
    throw new functions.https.HttpsError('failed-precondition',
      `You cannot do this`)
  }

  if (!ITEMS[type]) {
    throw new functions.https.HttpsError('invalid-argument',
      'Exchange rate is invalid')
  }

  if (ITEMS[type].buy <= 0) {
    throw new functions.https.HttpsError('invalid-argument',
      'You cannot buy this item')
  }

  if (count < 0) {
    throw new functions.https.HttpsError('invalid-argument',
      'Nice try')
  }

  return await db.runTransaction(async t => {
    const doc = await t.get(db.collection('users').doc(userId))
    if (!doc.exists) {
      throw new functions.https.HttpsError('invalid-argument',
        'User does not exist')
    }

    const {items} = doc.data()
    if (items.pokeball >= ITEMS[type].buy * count) {
      items.pokeball -= ITEMS[type].buy * count
      if (!items[type]) {
        items[type] = count
      } else {
        items[type] += count
      }
      // Get a free Premier Ball if you buy 10+ balls
      if (ITEMS[type].category === 'balls' && count >= 10) {
        const premier = Math.floor(count / 10)
        if (!items.premierball) {
          items.premierball = premier
        } else {
          items.premierball += premier
        }
      }
      await t.update(doc.ref, { items })
      return {
        html: 'Exchanged'
      }
    } else {
      console.error('Need more Pokeballs')
      throw new functions.https.HttpsError('out-of-range',
        'Need more Pokeballs')
    }
  })
});

// Exchange in certain circumstances
exports.exchange_bazaar = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {type, bazaarId} = data
  let count = parseInt(data.count)
  if (!Number.isInteger(count)) {
    throw new functions.https.HttpsError('failed-precondition',
      `You cannot do this`)
  }

  if (!ITEMS[type] || !BAZAAR[bazaarId]) {
    throw new functions.https.HttpsError('invalid-argument',
      'Exchange rate is invalid')
  }

  const {currency, maxItems} = BAZAAR[bazaarId]
  if (maxItems) {
    count = Math.min(count, maxItems) // Limit the actual number
    console.log('Limit count to', count)
  }

  const {rate} = BAZAAR[bazaarId].items.filter(item => item.name === type)[0]
  if (rate <= 0) {
    throw new functions.https.HttpsError('invalid-argument',
      `You cannot buy this item, rate of ${rate}`)
  }

  if (count < 0) {
    throw new functions.https.HttpsError('invalid-argument',
      'Nice try')
  }

  return await db.runTransaction(async t => {
    const doc = await t.get(db.collection('users').doc(userId))
    if (!doc.exists) {
      throw new functions.https.HttpsError('invalid-argument',
        'User does not exist')
    }

    const {items} = doc.data()

    const openState = BAZAAR[bazaarId].isOpen(Date.now(), items)
    if (openState === BAZAAR_CLOSED) {
      throw new functions.https.HttpsError('invalid-argument',
        'This stall has closed')
    }

    if (openState === BAZAAR_SOLDOUT) {
      throw new functions.https.HttpsError('invalid-argument',
        'This stall has sold all of its goods')
    }

    if (items[type] >= maxItems) {
      throw new functions.https.HttpsError('invalid-argument',
        `There are no more ${type} for sale`)
    }

    if (items[type]) {
      // If I want '3' items, own '8', and max is '10'
      // Get '2' only
      // min(10 - 8, 3)
      count = Math.min(maxItems - items[type], count)
      console.log('Limit count more to', maxItems, type, items[type], count)
    }

    if (items[currency] >= rate * count) {
      items[currency] -= rate * count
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
      console.error(`Need more ${currency}`)
      throw new functions.https.HttpsError('out-of-range',
        `Need more ${currency}`)
    }
  })
});

exports.exchange_inverse = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {type} = data
  const count = parseInt(data.count)
  if (!Number.isInteger(count)) {
    throw new functions.https.HttpsError('failed-precondition',
      `You cannot do this`)
  }

  if (!ITEMS[type]) {
    throw new functions.https.HttpsError('invalid-argument',
      'Exchange rate is invalid')
  }

  if (ITEMS[type].sell <= 0) {
    throw new functions.https.HttpsError('invalid-argument',
      'You cannot sell this item')
  }

  if (count < 0) {
    throw new functions.https.HttpsError('invalid-argument',
      'Nice try')
  }

  return await db.runTransaction(async t => {
    const doc = await t.get(db.collection('users').doc(userId))
    if (!doc.exists) {
      throw new functions.https.HttpsError('invalid-argument',
        'User does not exist')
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
      throw new functions.https.HttpsError('out-of-range',
        `Need more items of type ${type}`)
    }
    await t.update(doc.ref, { items })
    return {
      html: 'Exchanged'
    }
  })
})
