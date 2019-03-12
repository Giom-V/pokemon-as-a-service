const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

db.collection('users').get().then(querySnapshot => {
    // Read all the data from Firestore to populate CSV
    const hiddenItemsCount = new Map();
    const usersRegistered = querySnapshot.docs.filter(doc => doc.id.indexOf('npc') === -1).length
    let releasedPokemonCount = 0;
    console.log(`${usersRegistered} players\n`)
    querySnapshot.forEach((doc) => {
        // console.log(doc.id);
        if (doc.id.indexOf('npc') > -1) {
            // This is a virtual user, mostly used for testing and GTS
            return;
        }
        // doc.data() is never undefined for query doc snapshots
        const {hiddenItemsFound, releasedBadges} = doc.data();
        if (hiddenItemsFound) {
          hiddenItemsFound.forEach(item => {
            if (hiddenItemsCount.has(item)) {
              hiddenItemsCount.set(item, hiddenItemsCount.get(item) + 1)
            } else {
              hiddenItemsCount.set(item, 1)
            }
          })
        }

        if (releasedBadges) {
          releasedPokemonCount += releasedBadges.length
        }
    })
    const iterator = hiddenItemsCount.entries()
    let entry;
    let hiddenItemSum = 0;
    while (entry = iterator.next()) {
      if (entry.done) break;
      const [key, value] = entry.value
      console.log(key, value)
      hiddenItemSum += value
    }
    console.log('Total', hiddenItemSum)
    console.log()

    db.collection('gts-log').get().then(querySnapshot => {
      console.log(`${querySnapshot.docs.length} legacy trades made`)
    })

    db.collection('gts').where('completed', '==', true).get().then(querySnapshot => {
      console.log(`${querySnapshot.docs.length} trades made`)
    })

    db.collection('items-history').get().then(querySnapshot => {
      console.log(`${querySnapshot.docs.length} items used`)
    })

    console.log(`${releasedPokemonCount} Pokemon released`)
})