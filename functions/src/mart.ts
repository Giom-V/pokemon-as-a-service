import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const Utils = require('./utils')

const RATES = {
  greatball:  2,
  ultraball:  3,
  masterball: 5,
}

exports.exchange = functions.https.onRequest(async (request, response) => {
  Utils.middleware(response)
  const {type, userId} = JSON.parse(request.body)

  if (!RATES[type]) {
    response.status(404)
    return;
  }

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    response.status(404)
    return;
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
    response.status(200).send({
      html: 'Exchanged'
    })
  } else {
    console.error('Need more Pokeballs')
    response.status(400).send({
      html: 'Need more Pokeballs'
    })
    return;
  }
});
