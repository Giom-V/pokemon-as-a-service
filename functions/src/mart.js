const functions = require('firebase-functions');
const Utils = require('./utils')

exports.exchange = functions.https.onRequest((request, response) => {
  Utils.middleware(response)
  const {type, userId} = JSON.parse(request.body)

  const RATES = {
    greatball: 2,
    ultraball: 3,
    masterball:5
  }

  if (!RATES[type]) {
    response.status(404)
    return;
  }

  db.collection('users').doc(userId).get().then(doc => {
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
      db.collection('users').doc(userId).update({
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
  })
});
