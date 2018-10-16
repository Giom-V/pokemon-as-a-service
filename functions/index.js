const functions = require('firebase-functions');
const admin = require('firebase-admin');
// Initialize Firebase
admin.initializeApp(functions.config().firebase);
const storage = admin.storage().bucket()
const db = admin.firestore()
const settings = {timestampsInSnapshots: true};
db.settings(settings);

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

exports.throw = functions.https.onRequest((request, response) => {
  middleware(response)
  const {pokeball, userId} = JSON.parse(request.body)
  let currentBadges;
  let items;

  const GROUP = {
    pokeball: 'common',
    greatball: 'uncommon',
    ultraball: 'rare',
    masterball: 'legendary'
  }
  const group = GROUP[pokeball]

  db.collection('users').doc(userId).get().then(doc => {
    if (!doc.exists) {
      response.status(404)
      return;
    }

    currentBadges = doc.data().currentBadges
    items = doc.data().items
    if (!items[pokeball] || items[pokeball] <= 0) {
      response.status(400).send({
        html: 'No Pokeballs found'
      })
    }
    return db.collection('pokemon-categories').doc('pokeballs').collection(group).get()
  }).then(querySnapshot => {
    const availablePokemon = querySnapshot.docs
      .map(i => i.data().badge)
      .filter(i => !currentBadges.includes(i));

    if (availablePokemon.length === 0) {
      response.status(400).send({
        html: 'Cannot find any Pokemon'
      })
      return;
    }

    const selectedPokemon = availablePokemon[Math.floor(Math.random() * availablePokemon.length)];
    console.log(`Looking at ${selectedPokemon}`);
    return Promise.resolve(selectedPokemon);
  }).then(selectedPokemon => {
    if (!selectedPokemon) { response.status(400); return; }
    // Add to database
    console.log(`Adding ${selectedPokemon}`);
    currentBadges.push(selectedPokemon)

    // Remove current ball from inventory
    console.log(`Remove 1 ${pokeball}`);
    items[pokeball]--;

    return db.collection('users').doc(userId).update({
      currentBadges,
      items
    }).then(() => {
      return selectedPokemon;
    })
  }).then(selectedPokemon => {
    if (!selectedPokemon) { response.status(400); return; }

    return getPokemonBadge(selectedPokemon).then(url => {
      getPokemonDetails(selectedPokemon).then(details => {
        response.status(200).send({
          html: `<img src="${url}" /><br>
                You caught a wild ${details.species}!<br>
                ${details.species} was sent to the PC!<br><br>

                ${details.species}'s information was added to the Pokedex:<br>
                <em>${details.pokedex}</em>
              `
          })
      });
    })
  })
})

const getPokemonDetails = (key) => {
  return new Promise((resolve, reject) => {
    db.collection('badges').doc(key).get().then(doc => {
      const {species, pokedex} = doc.data();
      resolve({species, pokedex});
    });
  });
}

const getPokemonBadge = (key) => {
  return Promise.resolve(`https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2F${key}.png` +
    `?alt=media&token=cbe2b867-cf92-4719-bff8-33f2d9ddfee7`);
}