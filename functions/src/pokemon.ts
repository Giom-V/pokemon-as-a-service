import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const Utils = require('./utils')

const GROUP = {
  pokeball: 'common',
  greatball: 'uncommon',
  ultraball: 'rare',
  masterball: 'legendary',
  safariball: 'safari',
}

// Gotta remove the egg, gotta add a new badge
exports.hatch = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {key} = data

  const doc = await db.collection('users').doc(userId).get()

  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }
  const {eggs, currentBadges} = doc.data();
  if (!eggs[key]) {
    throw new functions.https.HttpsError('not-found', 'Egg is missing');
  }

  const eggDuration = 60 * 60 * 24 * 10;
  const age = Math.floor((new Date().getTime()/1000) - eggs[key].laid.seconds);
  if (age < eggDuration) {
    throw new functions.https.HttpsError('out-of-range', 'The egg is not moving much.');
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
  return {
    html: `<img src="${url}" /><br>
      Your egg hatched into ${species}!`
  }
});

exports.throw = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {pokeball} = data
  let currentBadges;
  let items;

  const group = GROUP[pokeball]

  if (!group) {
    throw new functions.https.HttpsError('invalid-argument', `Category of Pokemon ${group} is invalid`);
  }

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }
  currentBadges = doc.data().currentBadges
  items = doc.data().items

  if (!items[pokeball] || items[pokeball] <= 0) {
    console.error('No pokeballs found');
    throw new functions.https.HttpsError('out-of-range', 'No Pokeballs found');
  }

  const pokemonDoc = await db.collection('pokemon-categories').doc('pokeballs').collection(group).get()
  if (!pokemonDoc) {
    console.error(`Error, cannot find find data for group ${group} as ${userId}`)
    throw new functions.https.HttpsError('out-of-range', 'Cannot find any Pokemon');
  }

  const availablePokemon = pokemonDoc.docs
    .map(i => i.data().badge)
    .filter(i => !currentBadges.includes(i));

  if (availablePokemon.length === 0) {
    console.error('No pokemon left to find in this group')
    throw new functions.https.HttpsError('out-of-range', 'Cannot find any Pokemon');
  }

  const selectedPokemon = availablePokemon[Math.floor(Math.random() * availablePokemon.length)];
  if (!selectedPokemon) { 
    throw new functions.https.HttpsError('internal', 'Selected Pokemon does not exist'); 
  }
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
  return {
    html: `<img src="${url}" /><br>
      You caught a wild ${details.species}!<br>
      ${details.species} was sent to the PC!<br><br>

      ${details.species}'s information was added to the Pokedex:<br>
      <em>${details.pokedex}</em>
      `
  }
})

exports.release = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {pokemon} = data

  const userRef = db.collection('users').doc(userId)
  const doc = await userRef.get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }

  let {currentBadges, items, releasedBadges} = doc.data()
  const spliceIndex = currentBadges.indexOf(pokemon)
  if (spliceIndex === -1) {
    // The user doesn't actually have this Pokemon
    throw new functions.https.HttpsError('invalid-argument', 'User does not have Pokemon');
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
    'potw-124',
    'potw-125',
    'potw-126',
    'potw-144',
    'potw-145',
    'potw-146',
    'potw-147',
    'potw-148',
    'potw-149',
    'potw-150',
    'potw-151',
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
    'potw-060',
    'potw-064',
    'potw-080',
    'potw-082',
    'potw-113',
    'potw-114',
    'potw-115',
    'potw-130',
    'potw-134',
    'potw-135',
    'potw-136',
    'potw-137',
    'potw-138',
    'potw-139',
    'potw-140',
    'potw-141',
    'potw-142',
    'potw-143',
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

  return {
    html: `You said good-bye to your Pokemon. As you did, you found a ${item} and placed it in your bag.`
  }
})
