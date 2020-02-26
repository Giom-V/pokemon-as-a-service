const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

const DATE = new Date('2020-02-19');

(async function() {
  const userSnapshot = await db.collection('users').get()
  // Read all the data from Firestore to populate CSV
  const pokemon = new Map();
  const itemMap = new Map();
  const usersRegistered = userSnapshot.docs.filter(doc => doc.id.indexOf('npc') === -1).length
  userSnapshot.forEach((doc) => {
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
        // if (item === 'masterball' && items[item] > 5) {
          // console.log(item, itemMap.get(item), items[item], doc.id)
        // }
      })
  })
  
  console.log('--- Pokemon ---')
  console.log(new Map([...pokemon.entries()].sort()))
  console.log('--- Items ---')
  console.log(itemMap)

  const lotterySnapshot = await db.collection('lottery').get()
  let tDraws = 0
  let tMatches = 0
  let tSum = 0
  let tGrandPrizes = 0

  lotterySnapshot.forEach((doc) => {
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

  // Calculate usage just for the given week
  const battleSnapshot = await db.collection('battleBox')
    .where('timestamp', '>', DATE)
    .get()
  const usage = new Map()

  battleSnapshot.forEach((doc) => {
    const {species} = doc.data();
    if (usage.has(species)) {
      usage.set(species, usage.get(species) + 1)
    } else {
      usage.set(species, 1)
    }
  })

  console.log('--- Battle Box ---')
  console.log(new Map([...usage.entries()].sort()))

  // Calculate usage just for the given week
  const battleStadiumSnapshot = await db.collection('battleStadium')
    .where('timestamp', '>', DATE)
    .get()
  const usageStadium = new Map()

  battleStadiumSnapshot.forEach((doc) => {
    const {species} = doc.data();
    if (!species) return console.warn(`Warning doc id ${doc.id} has no species`)
    species.forEach(specie => {
      if (usageStadium.has(specie)) {
        usageStadium.set(specie, usageStadium.get(specie) + 1)
      } else {
        usageStadium.set(specie, 1)
      }
    })
  })

  console.log('--- Battle Stadium ---')
  console.log(new Map([...usageStadium.entries()].sort()))

  // Calculate usage just for the given week
  const daycareSnapshot = await db.collection('dayCare')
    .where('timestamp', '>', DATE)
    .get()
  const dayCareUsage = new Map()

  daycareSnapshot.forEach((doc) => {
    const {fatherSpeciesId} = doc.data();
    if (dayCareUsage.has(fatherSpeciesId)) {
      dayCareUsage.set(fatherSpeciesId, dayCareUsage.get(fatherSpeciesId) + 1)
    } else {
      dayCareUsage.set(fatherSpeciesId, 1)
    }
  })

  console.log('--- Day Care ---')
  console.log(new Map([...dayCareUsage.entries()].sort()))

  const radioQuizSnapshot = await db.collection('radioQuiz').get()
  let correct = 0
  let wrong = 0
  radioQuizSnapshot.forEach(doc => {
    correct += doc.data().correct
    wrong += doc.data().wrong
  })

  console.log('--- Radio Quiz ---')
  console.log(`  # Correct: ${correct}`)
  console.log(`    # Wrong: ${wrong}`)
})()
