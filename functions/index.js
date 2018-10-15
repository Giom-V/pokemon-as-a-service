const functions = require('firebase-functions');
const admin = require('firebase-admin');
// Initialize Firebase
admin.initializeApp(functions.config().firebase);
const db = admin.firestore()
const settings = {timestampsInSnapshots: true};
db.settings(settings);
const {bucket} = admin.storage()

const middleware = (res) => {
  res.set('Access-Control-Allow-Origin', "*")
  res.set('Access-Control-Allow-Methods', 'POST')
}

// Gotta remove the egg, gotta add a new badge
exports.hatch = functions.https.onRequest((request, response) => {
  middleware(response)
  const {key, userId} = JSON.parse(request.body)

  db.collection('users').doc(userId).get().then(doc => {
    if (!doc.exists) {
      response.status(404).send({
        html: 'Egg is missing'
      });
      return;
    }
    const {eggs, currentBadges} = doc.data();
    if (!eggs[key]) {
      response.status(404).send({
        html: 'Egg is missing'
      });
      return;
    }
    const eggDuration = 60 * 60 * 24 * 10;
    const age = Math.floor((new Date().getTime()/1000) - eggs[key].laid.seconds);
    if (age < eggDuration) {
      response.status(200).send({
        html: 'Egg is not moving much.'
      })
      return;
    }

    delete eggs[key]
    currentBadges.push(key);
    db.collection('users').doc(userId).update({
      eggs,
      currentBadges
    }).then(() => {
      db.collection('badges').doc(key).get().then(doc => {
        const {species} = doc.data();
        getPokemonBadge(key).then(url => {
          response.status(200).send({
            html: `<img src="${url}" /><br>
            Your egg hatched into ${species}!`
          })
        });
      });
    })
  });
});

exports.exchange = functions.https.onRequest((request, response) => {
  middleware(response)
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
      items[type] += 1;
      db.collection('users').doc(userId).update({
        'items': items
      })
      response.status(200).send({
        html: 'Exchanged'
      })
    } else {
      response.status(400).send({
        html: 'Need more Pokeballs'
      })
      return;
    }
  })
});

const getPokemonBadge = (key) => {
  const pathRef = bucket.ref(`badges/${key}.png`);
  return pathRef.getDownloadURL();
}