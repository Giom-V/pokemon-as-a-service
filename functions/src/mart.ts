import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const Utils = require('./utils')

interface Rate {
  [key: string]: {
    price: number,
    exchange: 'B' | 'S' | 'BS' // Buy and/or sell
  }
}

const RATES: Rate = {
  // Pokeballs
  greatball: {
    price: 3,
    exchange: 'BS'
  },
  safariball: {
    price: 2,
    exchange: 'BS'
  },
  ultraball: {
    price: 5,
    exchange: 'BS'
  },
  masterball: {
    price: 8,
    exchange: 'BS'
  },
  fastball: {
    price: 2,
    exchange: 'S'
  },
  friendball: {
    price: 2,
    exchange: 'S'
  },
  heavyball: {
    price: 2,
    exchange: 'S'
  },
  levelball: {
    price: 2,
    exchange: 'S'
  },
  loveball: {
    price: 2,
    exchange: 'S'
  },
  lureball: {
    price: 2,
    exchange: 'S' 
  },
  moonball: {
    price: 2,
    exchange: 'S'
  },
  competitionball: {
    price: 2,
    exchange: 'S'
  },
  // Treasure
  tinymushroom: {
    price: 2,
    exchange: 'S'
  },
  bigmushroom: {
    price: 3,
    exchange: 'S'
  },
  nugget: {
    price: 3,
    exchange: 'S'
  },
  bignugget: {
    price: 4,
    exchange: 'S'
  },
  pearl: {
    price: 2,
    exchange: 'S'
  },
  bigpearl: {
    price: 4,
    exchange: 'S'
  },
  stardust: {
    price: 2,
    exchange: 'S'
  },
  starpiece: {
    price: 2,
    exchange: 'S'
  },
  // Hold items
  kingsrock: {
    price: 48,
    exchange: 'BS'
  },
  metalcoat: {
    price: 48,
    exchange: 'BS'
  },
  dragonscale: {
    price: 96,
    exchange: 'BS'
  },
  upgrade: {
    price: 96,
    exchange: 'BS'
  },
}

exports.exchange = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {type} = data

  if (!RATES[type]) {
    throw new functions.https.HttpsError('invalid-argument', 'Exchange rate is invalid');
  }

  if (RATES[type].exchange !== 'B' && RATES[type].exchange !== 'BS') {
    throw new functions.https.HttpsError('invalid-argument', 'You cannot do this')
  }

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }

  const {items} = doc.data()
  if (items.pokeball >= RATES[type].price) {
    items.pokeball -= RATES[type].price;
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

  if (RATES[type].exchange !== 'S' && RATES[type].exchange !== 'BS') {
    throw new functions.https.HttpsError('invalid-argument', 'You cannot do this')
  }

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }

  const {items} = doc.data()
  if (items[type] >= 1) {
    items[type] -= 1;
    if (!items.pokeball) {
      items.pokeball = RATES[type].price
    } else {
      items.pokeball += RATES[type].price;
    }
    await db.collection('users').doc(userId).update({
      'items': items
    })
    return {
      html: 'Exchanged'
    }
  } else {
    console.error('Need more items')
    throw new functions.https.HttpsError('out-of-range', `Need more items of type ${type}`);
  }
});
