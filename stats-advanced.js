const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

db.collection('users').get().then(querySnapshot => {
    // Read all the data from Firestore to populate CSV
    const pokemon = new Map();
    const itemMap = new Map();
    const usersRegistered = querySnapshot.docs.filter(doc => doc.id.indexOf('npc') === -1).length
    querySnapshot.forEach((doc) => {
        // console.log(doc.id);
        if (doc.id.indexOf('npc') > -1) {
            // This is a virtual user, mostly used for testing and GTS
            return;
        }
        // doc.data() is never undefined for query doc snapshots
        const {currentBadges, items} = doc.data();
        currentBadges.forEach(badge => {
          if (pokemon.has(badge)) {
            pokemon.set(badge, pokemon.get(badge) + 1)
          } else {
            pokemon.set(badge, 1)
          }
        })
        Object.keys(items).forEach(item => {
          if (itemMap.has(item)) {
            itemMap.set(item, itemMap.get(item) + items[item])
          } else {
            itemMap.set(item, items[item])
          }
          if (item === 'masterball' && items[item] > 5) {
            console.log(item, itemMap.get(item), items[item], doc.id)
          }
        })
    })
    
    console.log('--- Pokemon ---')
    console.log(new Map([...pokemon.entries()].sort()))
    console.log('--- Items ---')
    console.log(itemMap)
})

db.collection('lottery').get().then(querySnapshot => {
  let tDraws = 0
  let tMatches = 0
  let tSum = 0
  let tGrandPrizes = 0

  querySnapshot.forEach((doc) => {
    const {draws, matches, sum, grandPrizes} = doc.data();
    if (draws) {
      tDraws += draws.length
    }
    if (matches) {
      tMatches += matches
    }
    if (sum) {
      tSum += sum
    }
    if (grandPrizes) {
      tGrandPrizes += grandPrizes
    }
  })

  console.log('--- Lottery ---')
  console.log(`${tDraws} tickets drawn`)
  console.log(`${tMatches} tickets matched`)
  console.log(`${tSum} eq. points awarded`)
  console.log(`${tGrandPrizes} grand prizes awarded`)
})

db.collection('battleBox').get().then(querySnapshot => {
  const usage = new Map()

  querySnapshot.forEach((doc) => {
    const {species} = doc.data();
    if (usage.has(species)) {
      usage.set(species, usage.get(species) + 1)
    } else {
      usage.set(species, 1)
    }
  })

  console.log('--- Battle Box ---')
  console.log(new Map([...usage.entries()].sort()))
})
