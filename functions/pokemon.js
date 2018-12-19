const functions = require('firebase-functions');
const Utils = require('./utils')

// Gotta remove the egg, gotta add a new badge
exports.hatch = functions.https.onRequest((request, response) => {
  Utils.middleware(response)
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
        Utils.getPokemonBadge(key).then(url => {
          response.status(200).send({
            html: `<img src="${url}" /><br>
            Your egg hatched into ${species}!`
          })
        });
      });
    })
  });
});

exports.throw = functions.https.onRequest((request, response) => {
  Utils.middleware(response)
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
      console.error('No pokeballs found');
      response.status(400).send({
        html: 'No Pokeballs found'
      })
      return;
    }
    return db.collection('pokemon-categories').doc('pokeballs').collection(group).get()
  }).then(querySnapshot => {
    if (!querySnapshot) {
      console.error(`Error, cannot find find data for group ${group} as ${userId}`)
      response.status(400).send({
        html: 'Cannot find any Pokemon'
      })
      return;
    }
    const availablePokemon = querySnapshot.docs
      .map(i => i.data().badge)
      .filter(i => !currentBadges.includes(i));

    if (availablePokemon.length === 0) {
      console.error('No pokemon left to find in this group')
      response.status(400).send({
        html: 'Cannot find any Pokemon'
      })
      return;
    }

    const selectedPokemon = availablePokemon[Math.floor(Math.random() * availablePokemon.length)];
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

    return Utils.getPokemonBadge(selectedPokemon).then(url => {
      Utils.getPokemonDetails(selectedPokemon).then(details => {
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
