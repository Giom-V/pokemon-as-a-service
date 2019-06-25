import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const Utils = require('./utils')

interface Rate {
  [key: string]: {
    price: number
    sellFor?: number
    buy: boolean
    sell: boolean
  }
}

export const RATES: Rate = {
  // Pokeballs
  pokeball: {
    price: 1,
    buy: false,
    sell: false
  },
  greatball: {
    price: 3,
    buy: true, sell: true
  },
  safariball: {
    price: 2,
    buy: true, sell: true
  },
  ultraball: {
    price: 8,
    buy: true, sell: true
  },
  masterball: {
    price: 24,
    buy: true, sell: true
  },
  fastball: {
    price: 2,
    buy: false, sell: true
  },
  friendball: {
    price: 2,
    buy: false, sell: true
  },
  heavyball: {
    price: 2,
    buy: false, sell: true
  },
  levelball: {
    price: 2,
    buy: false, sell: true
  },
  loveball: {
    price: 2,
    buy: false, sell: true
  },
  lureball: {
    price: 2,
    buy: false, sell: true 
  },
  moonball: {
    price: 2,
    buy: false, sell: true
  },
  competitionball: {
    price: 2,
    buy: false, sell: true
  },
  // Treasure
  tinymushroom: {
    price: 2,
    buy: false, sell: true
  },
  bigmushroom: {
    price: 3,
    buy: false, sell: true
  },
  nugget: {
    price: 3,
    buy: false, sell: true
  },
  bignugget: {
    price: 4,
    buy: false, sell: true
  },
  pearl: {
    price: 2,
    buy: false, sell: true
  },
  bigpearl: {
    price: 4,
    buy: false, sell: true
  },
  stardust: {
    price: 2,
    buy: false, sell: true
  },
  starpiece: {
    price: 2,
    buy: false, sell: true
  },
  // Hold items
  kingsrock: {
    price: 24,
    sellFor: 24,
    buy: true, sell: true
  },
  metalcoat: {
    price: 24,
    sellFor: 24,
    buy: true, sell: true
  },
  dragonscale: {
    price: 48,
    sellFor: 48,
    buy: true, sell: true
  },
  upgrade: {
    price: 48,
    sellFor: 48,
    buy: true, sell: true
  },
  // Evolutionary items
  firestone: {
    price: 24,
    sellFor: 6,
    buy: false, sell: true
  },
  leafstone: {
    price: 24,
    sellFor: 6,
    buy: false, sell: true
  },
  moonstone: {
    price: 24,
    sellFor: 6,
    buy: false, sell: true
  },
  sunstone: {
    price: 24,
    sellFor: 6,
    buy: false, sell: true
  },
  thunderstone: {
    price: 24,
    sellFor: 6,
    buy: false, sell: true
  },
  waterstone: {
    price: 24,
    sellFor: 6,
    buy: false, sell: true
  },
  everstone: {
    price: 6,
    buy: true,
    sell: true,
  },
  carbos: {
    price: 3,
    buy: false,
    sell: true,
  },
  protein: {
    price: 3,
    buy: false,
    sell: true,
  },
  iron: {
    price: 3,
    buy: false,
    sell: true
  },
  // Berries
  pomeg: {
    price: 60,
    sellFor: 4,
    buy: false, sell: true
  },
  kelpsy: {
    price: 60,
    sellFor: 4,
    buy: false, sell: true
  }
}

exports.exchange = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {type} = data

  if (!RATES[type]) {
    throw new functions.https.HttpsError('invalid-argument', 'Exchange rate is invalid');
  }

  if (!RATES[type].buy) {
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

  if (!RATES[type].sell) {
    throw new functions.https.HttpsError('invalid-argument', 'You cannot do this')
  }

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }

  const price = RATES[type].sellFor ? RATES[type].sellFor : RATES[type].price

  const {items} = doc.data()
  if (items[type] >= 1) {
    items[type] -= 1;
    if (!items.pokeball) {
      items.pokeball = price
    } else {
      items.pokeball += price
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
