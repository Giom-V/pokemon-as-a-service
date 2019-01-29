import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const Utils = require('./utils')

const GROUP = {
  pokeball: 'common',
  greatball: 'uncommon',
  ultraball: 'rare',
  masterball: 'legendary'
}

// Gotta remove the egg, gotta add a new badge
exports.hatch = functions.https.onRequest(async(request, response) => {
  Utils.middleware(response)
  const {key, userId} = JSON.parse(request.body)

  const doc = await db.collection('users').doc(userId).get()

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
  await db.collection('users').doc(userId).update({
    eggs,
    currentBadges
  })
  const badgesDoc = await db.collection('badges').doc(key).get()
  const {species} = badgesDoc.data();
  const url = Utils.getPokemonBadge(key)
  response.status(200).send({
    html: `<img src="${url}" /><br>
      Your egg hatched into ${species}!`
  })
});

exports.throw = functions.https.onRequest(async(request, response) => {
  Utils.middleware(response)
  const {pokeball, userId} = JSON.parse(request.body)
  let currentBadges;
  let items;

  const group = GROUP[pokeball]

  const doc = await db.collection('users').doc(userId).get()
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

  const pokemonDoc = await db.collection('pokemon-categories').doc('pokeballs').collection(group).get()
  if (!pokemonDoc) {
    console.error(`Error, cannot find find data for group ${group} as ${userId}`)
    response.status(404).send({
      html: 'Cannot find any Pokemon'
    })
    return;
  }

  const availablePokemon = pokemonDoc.docs
    .map(i => i.data().badge)
    .filter(i => !currentBadges.includes(i));

  if (availablePokemon.length === 0) {
    console.error('No pokemon left to find in this group')
    response.status(404).send({
      html: 'Cannot find any Pokemon'
    })
    return;
  }

  const selectedPokemon = availablePokemon[Math.floor(Math.random() * availablePokemon.length)];
  if (!selectedPokemon) { response.status(404); return; }
  // Add to database
  console.log(`Adding ${selectedPokemon}`);
  currentBadges.push(selectedPokemon)

  // Remove current ball from inventory
  console.log(`Remove 1 ${pokeball}`);
  items[pokeball]--;

  await db.collection('users').doc(userId).update({
    currentBadges,
    items
  })

  const url = Utils.getPokemonBadge(selectedPokemon)
  const details = await Utils.getPokemonDetails(selectedPokemon)
  response.status(200).send({
    html: `<img src="${url}" /><br>
      You caught a wild ${details.species}!<br>
      ${details.species} was sent to the PC!<br><br>

      ${details.species}'s information was added to the Pokedex:<br>
      <em>${details.pokedex}</em>
      `
  })
})

exports.release = functions.https.onRequest(async (request, response) => {
  Utils.middleware(response)
  const {pokemon, userId} = JSON.parse(request.body)

  const userRef = db.collection('users').doc(userId)
  const doc = await userRef.get()
  if (!doc.exists) {
    response.status(404)
    return;
  }

  let {currentBadges, items, releasedBadges} = doc.data()
  const spliceIndex = currentBadges.indexOf(pokemon)
  if (spliceIndex === -1) {
    // The user doesn't actually have this Pokemon
    response.status(400).send({
      html: 'Pokemon does not exist'
    })
    return
  }  
  if (!releasedBadges) {
    releasedBadges = []
  }
  releasedBadges.push(pokemon)
  currentBadges.splice(spliceIndex, 1)

  const rewardUltra = [
    'potw-003',
    'potw-006',
    'potw-009',
    'potw-012',
    'potw-015',
    'potw-026',
    'potw-031',
    'potw-034',
    'potw-064',
    'potw-071',
    'potw-085',
    'potw-113',
    'potw-125',
    'potw-147',
    'potw-148',
    'potw-149',
  ]

  const rewardGreat = [
    'potw-002',
    'potw-005',
    'potw-008',
    'potw-011',
    'potw-014',
    'potw-017',
    'potw-018',
    'potw-030',
    'potw-033',
    'potw-053',
    'potw-064',
    'potw-080',
    'potw-082',
    'potw-114',
  ]

  let item = 'pokeball'
  if (rewardUltra.includes(pokemon)) {
    item = 'ultraball'
  } else if (rewardGreat.includes(pokemon)) {
    item = 'greatball'
  }

  if (items[item]) {
    items[item]++
  } else {
    items[item] = 1
  }

  await db.runTransaction(async (transaction) => {
    return transaction.update(userRef, {
      currentBadges,
      items,
      releasedBadges,
    })
  })

  response.status(200).send({
    html: `You said good-bye to your Pokemon. As you did, you found a ${item} and placed it in your bag.`
  })
})
