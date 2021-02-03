const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

(async function() {
  const querySnapshot = await db.collection('users').get()
  // Read all the data from Firestore to populate CSV
  const hiddenItemsCount = new Map();
  let pokedexSum = 0
  let pokedexCount = 0
  const usersRegistered = querySnapshot.docs.filter(doc => doc.id.indexOf('npc') === -1).length
  let releasedPokemonCount = 0;
  console.log(`${usersRegistered} players\n`)
  for (let i = 0; i < querySnapshot.docs.length; i++) {
    const doc = querySnapshot.docs[i]
    // console.log(doc.id);
    if (doc.id.indexOf('npc') > -1) {
      // This is a virtual user, mostly used for testing and GTS
      continue;
    }
    // doc.data() is never undefined for query doc snapshots
    const {hiddenItemsFound, releasedBadges, pokedex} = doc.data();
    if (hiddenItemsFound) {
      hiddenItemsFound.forEach(item => {
        if (hiddenItemsCount.has(item)) {
          hiddenItemsCount.set(item, hiddenItemsCount.get(item) + 1)
        } else {
          hiddenItemsCount.set(item, 1)
        }
      })
    }

    try {
      const releasedSnapshot = await db.collection('users').doc(doc.id)
        .collection('adventureLog')
        .doc('released')
        .get()
      if (releasedSnapshot.exists) {
        releasedPokemonCount += releasedSnapshot.data().count
      } else if (releasedBadges) {
        releasedPokemonCount += releasedBadges.length
      }
      if (pokedex) {
        pokedexSum += pokedex.kanto + pokedex.johto
        pokedexCount++
      }
    } catch (e) {
      console.error(e)
    }
    // console.log(i, '/', querySnapshot.docs.length)
  }
  const iterator = hiddenItemsCount.entries()
  let entry;
  let hiddenItemSum = 0;
  while (entry = iterator.next()) {
    if (entry.done) break;
    const [key, value] = entry.value
    // console.log(key, value)
    hiddenItemSum += value
  }
  console.log('Hidden items found', hiddenItemSum)
  console.log()

  const gtsLogSnapshot = await db.collection('gts-log').get()
  console.log(`${gtsLogSnapshot.docs.length} legacy trades made`)

  const gtsSnapshot = await db.collection('gts').where('completed', '==', true).get()
  console.log(`${gtsSnapshot.docs.length} trades made`)

  const eggsSnapshot = await db.collection('items-history').where('item', '==', 'incubator').get()
  console.log(`${eggsSnapshot.docs.length} eggs hatched`)

  const itemsHistorySnapshot = await db.collection('items-history').get()
  console.log(`${itemsHistorySnapshot.docs.length} items used`)

  console.log(`${releasedPokemonCount} Pokémon released`)
  console.log(`${pokedexSum / pokedexCount} on average registered in Pokédex`)
})()
