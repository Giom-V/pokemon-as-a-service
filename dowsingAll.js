const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '04Ik9ZYCu5qOR4YyMHtv', // potw-location-cave          potw-075
  '8wms06NvcPt99oZbayrz', // potw-npc-radio          undefined
  'B3hiTB3EK9bKl2RIaZTw', // potw-encounter-surfing          potw-195
  'D9ka7fozzBwDwyXvKQST', // potw-npc-haircutbros          undefined
  'FpDkDv9bHqJ91XupNWGt', // potw-encounter-grass          potw-160
  'GakQ4KFDCrYUEoaLTO3W', // potw-item-thunderstone          thunderstone
  'NDl4sU9rh0R7qx9lSgGw', // potw-encounter-headbutt          potw-015
  'OKXFMUt9wO8SFtWXRMUQ', // potw-item-moonstone          moonstone
  'T5DNAwhM5L3Mst5UjqoI', // potw-item-leafstone          leafstone
  'e48EbddPYqQZK8QgB0Te', // potw-item-waterstone          waterstone
  'ik5Ckd4rjD3UBQyuwCKW', // potw-encounter-rocksmash          potw-206
  'mQ3KNaNeEcSVvMVFBMXz', // potw-encounter-egg          undefined
  'mp8Pwk8PM1yxg5BmNYIz', // potw-encounter-fishing          potw-129
  'nNCuKgknFO9cZsq8MVMY', // potw-item-redapricorn          levelball
  'pbWZROhpMqXFOnzWKklb', // potw-item-pokeball          pokeball
  'saz2fEtKXbRLXzdqiERK', // potw-item-firestone          firestone
  'unown-potw-096', // undefined          undefined
];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-232',
}, {
  badge: 'potw-encounter-fishing',
  // encounter: 'potw-116', // Horsea
  // encounter: 'potw-118', // Goldeen
  // encounter: 'potw-120', // Staryu
  // encounter: 'potw-129', // Magikarp
  encounter: 'potw-223', // Remoraid
  // encounter: 'potw-318', // Carvanha
  // encounter: 'potw-339', // Barboach
}, {
  badge: 'potw-encounter-rocksmash',
  // encounter: 'potw-074' // Graveler
  // encounter: 'potw-098' // Krabby
  // encounter: 'potw-206' // Dunsparce
  encounter: 'potw-213' // Shuckle
  // encounter: 'potw-222' // Corsola
}, {
  badge: 'potw-encounter-surfing',
  // encounter: 'potw-072', // Tentacool
  // encounter: 'potw-073', // Tentacruel
  // encounter: 'potw-131', // Lapras
  // encounter: 'potw-195', // Quagsire
  encounter: 'potw-226', // Mantine
  // encounter: 'potw-339', // Barboach
  // encounter: 'potw-341', // Corphish
}, {
  badge: 'potw-location-cave',
  // encounter: 'potw-041', // Zubat
  // encounter: 'potw-042', // Golbat
  // encounter: 'potw-050', // Diglett
  // encounter: 'potw-075', // Graveler
  encounter: 'potw-218', // Slugma
  // encounter: 'potw-220', // Swinub
  // encounter: 'potw-302', // Sableye
  // encounter: 'potw-303', // Mawile
}, {
  badge: 'potw-encounter-headbutt',
  // encounter: 'potw-012' // Butterfree
  // encounter: 'potw-015' // Beedrill
  encounter: 'potw-102' // Exeggcute
  // encounter: 'potw-190' // Aipom
  // encounter: 'potw-204' // Pineco
  // encounter: 'potw-214' // Heracross
}, {
  badge: 'potw-encounter-egg',
  // egg: 'potw-172', // Pichu
  egg: 'potw-173', // Cleffa
  // egg: 'potw-174', // Igglybuff
  // egg: 'potw-175' // Togepi
  // egg: 'potw-236' // Tyrogue
  // egg: 'potw-238' // Smoochum
  // egg: 'potw-239' // Elekid
  // egg: 'potw-240' // Magby
  // egg: 'potw-298', // Azurill
  // egg: 'potw-360', // Wynaut
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
},
{
  // badge: 'potw-item-blackapricorn',
  // item: 'heavyball'
  // badge: 'potw-item-redapricorn',
  // item: 'levelball',
  badge: 'potw-item-pinkapricorn',
  item: 'loveball',
},
{
  badge: 'potw-item-leafstone',
  item: 'leafstone',
}, {
  badge: 'potw-item-firestone',
  item: 'firestone',
}, {
  badge: 'potw-item-moonstone',
  item: 'moonstone'
}, {
  badge: 'potw-item-thunderstone',
  item: 'thunderstone',
}, {
  badge: 'potw-item-waterstone',
  item: 'waterstone',
},
// {
//   badge: 'potw-encounter-weirdtree',
//   encounter: 'potw-185'
// },
{
  badge: 'potw-encounter-nothing',
  encounter: 'potw-352'
},
// {
//   badge: 'potw-235',
//   encounter: 'potw-235',
// },
{
  badge: 'potw-npc-haircutbros'
},
{
  badge: 'potw-npc-radio',
},

{
 badge: 'potw-item-magnettrainpass',
//  encounter: 'potw-042', // Golbat
    // encounter: 'potw-061', // Poliwhirl
    // encounter: 'potw-079', // Slowpoke
    encounter: 'potw-095', // Onix
    // encounter: 'potw-113', // Chansey
    // encounter: 'potw-117', // Seadra
    // encounter: 'potw-123', // Scyther
    // encounter: 'potw-137', // Porygon
    // itemGift: 'kingsrock',
    // itemGift: 'metalcoat',
    // itemGift: 'dragonscale',
    itemGift: 'upgrade',
    magnet: true,
}

// {
//   badge: 'potw-fossil-amber',
//   encounter: 'potw-142',
// },
/*
{
  badge: 'potw-fossil-dome',
  encounter: 'potw-140',
},
*/
/*
{
  badge: 'potw-fossil-helix',
  encounter: 'potw-138',
},
*/
/*
  {
    badge: 'potw-item-leftovers',
    encounter: 'potw-143',
  }
*/
];

const shuffle = [
  'RDYwoV8ZGOpBSdrp7vUc', // Mew truck
  'Xv6mAuwg9cnNykghYYEl', // Fab Mail
  'geEzpCyuSiPxeaVUuCen', // Dream Mail
  'hDcDXWmJgszg2w01NsYT', // Bead Mail
  'mKB5KRO0zXgdYRX5IT9u', // Air Mail
  // Ditto gen 1
  'eumLWmbJz5bTJtP3g9d1',
  'fkRVdArfT9Ar6LSBf9UO',
  'jPtqR5h7bhZCQCWS0qdk',
  'ZgfdGOEsnr5Xa7DIjFBB',
  'i6JxFNB0vflDn6EVCzCK',
  // Ditto gen 2
  '9pMpzklpko0uWo9LxXG6',
  'tv035IHt8ZXhiHbrcL9p',
  'E37CUdJXNmD0EjHmv5BS',
  // Ditto gen 3
  'Wp3NrkugXF5oDtAA2x4R',
  'O6RiCJARLgrlcKFiIF9I',
  'NKWk2SSzfDR1GBuw5Gte',
  's233iymSHWm4HxT3Q2M4', // Squirtbottle
  '36NAlRfdNYXVi0Nh2Xvz', // Pokedoll
  'nYMmUHukrSWQA6dKVhT9', // Lugia
  'acEfMaNcEAbk3ZHOUJUn', // Ho-Oh
  'uKy8bueq7RfB2Ia6akfq', // Celebi
  'anOUNkH5HIfmTJJW0gbU', // Devon Scope
];

(async function() {
  if (process.argv.length > 2) {
    // List instead of computing
    const items = await db.collection('hiddenItems').where('active', '==', true).get()
    for (const doc of items.docs) {
      if (doc.data().keyItem) {
        console.log(doc.id, doc.data().badge, '          ', doc.data().encounter || doc.data().item)
      }
    }
    console.log('---')
    for (const doc of items.docs) {
      if (!doc.data().keyItem) {
        console.log(`'${doc.id}', // ${doc.data().badge}          ${doc.data().encounter || doc.data().item}`)
      }
    }
    return
  }

  const usersSnapshot = await db.collection('users').get()
  const playerSet = []
  usersSnapshot.forEach(doc => {
    playerSet.push(doc.data().ldap)
  })

  console.log('Deactivating old items...')
  for (let i = 0; i < inactive.length; i++) {
    const hiddenId = inactive[i]
    await db.collection('hiddenItems').doc(hiddenId).update({
      active: false
    })
  }
 
  console.log('Activating new items...')
  for (let i = 0; i < active.length; i++) {
    const item = active[i];
    const playerItemSet = []
    for (let j = 0; j < 10; j++) {
      const index = Math.floor(Math.random() * playerSet.length)
      const ldap = playerSet[index]
      playerSet.splice(index, 1) // Remove from set to avoid dupes
      playerItemSet.push(ldap)
    }
    item.active = true
    item.ldaps = playerItemSet
    const response = await db.collection('hiddenItems').add(item)
    console.log(`  ${item.badge}  https://pokemon-of-the-week.firebaseapp.com/dowsing?${response.id}`)
  }

  console.log('Shuffling key items...')
  for (let i = 0; i < shuffle.length; i++) {
    const hiddenId = shuffle[i];
    const ldaps = []
    for (let j = 0; j < 10; j++) {
      const index = Math.floor(Math.random() * playerSet.length)
      const ldap = playerSet[index]
      playerSet.splice(index, 1) // Remove from set to avoid dupes
      ldaps.push(ldap)
    }
    await db.collection('hiddenItems').doc(hiddenId).update({
      ldaps
    })
    console.log(`  ${hiddenId}`)
  }
})()
