const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '4njoLkOSS0p62FfInE06', // potw-location-cave          potw-041
  '6ISyiMauelC8zERbMIqQ', // potw-npc-radio          undefined
  'CLHCWYqdEEeH0h2Sa0ij', // potw-encounter-rocksmash          potw-075
  'Cl1fBKwVk76i8ZSTq5XQ', // potw-encounter-fishing          potw-116
  'DauLQOQwtfGX2U4Zj3sT', // potw-location-cave          potw-041
  'KPvO0aYyVzKzu04D6BGw', // potw-encounter-rocksmash          potw-075
  'Tsua6UgPRgZ9vvzxdiTU', // potw-encounter-grass          potw-229
  'XXq9Av3q1gPFukEPYJkk', // potw-item-greenapricorn          friendball
  'aMoY7DVRPmrHQgyNHPU4', // potw-encounter-headbutt          potw-015
  'bkW2yuuLkE7C8sOdqRJi', // potw-encounter-fishing          potw-116
  'c4sRquQ2TwDPJ5WreQt5', // potw-encounter-surfing          potw-195
  'cZFAyZjvl6B4aoWvlODl', // potw-item-moonstone          moonstone
  'hPIn0tFEz4D3thkXTT8p', // potw-encounter-surfing          potw-195
  'iJh5plFCgVTphZCVPKnk', // potw-encounter-weirdtree          potw-185
  'janStolArYxjTTU8pFsV', // potw-item-thunderstone          thunderstone
  'lilCfECLaefmk77YdEb4', // potw-item-leafstone          leafstone
  'mojc58K4DOsixhlAeuAK', // potw-item-firestone          firestone
  'qsfnUoi3949jIjdUMWd2', // potw-encounter-egg          undefined
  'r4pGyUleN5Bm71SFdo1D', // potw-item-waterstone          waterstone
  'sVWIhtFI72UwYzQUXGad', // potw-npc-haircutbros          undefined
  'unown-potw-078', // undefined          undefined
  'ytIbkQ1gO9iwi7u06rPV', // potw-item-pokeball          pokeball
  'zePoeKJhgx1oHcrGd5I2', // potw-encounter-grass          potw-229
  
];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-081',
}, {
  badge: 'potw-encounter-fishing',
  encounter: 'potw-118',
}, {
  badge: 'potw-encounter-rocksmash',
  encounter: 'potw-098'
}, {
  badge: 'potw-encounter-surfing',
  encounter: 'potw-131',
}, {
  badge: 'potw-location-cave',
  encounter: 'potw-042',
}, {
  badge: 'potw-encounter-headbutt',
  encounter: 'potw-102'
}, {
  badge: 'potw-encounter-egg',
  egg: 'potw-236'
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
},
// {
//   badge: 'potw-item-competitionball',
//   item: 'competitionball'
// },
{
  badge: 'potw-item-blackapricorn',
  item: 'heavyball'
},
/*
{
  badge: 'potw-item-greatball',
  item: 'greatball',
},
*/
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
{
  badge: 'potw-encounter-weirdtree',
  encounter: 'potw-185'
},
{
  badge: 'potw-npc-haircutbros'
},
{
  badge: 'potw-npc-radio',
},
// {
//   badge: 'potw-item-magnettrainpass',
//   encounter: 'potw-095',
//   itemGift: 'upgrade',
// }
// {
//   badge: 'potw-item-safariball',
//   item: 'safariball'
// },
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
  's233iymSHWm4HxT3Q2M4', // Squirtbottle
  '36NAlRfdNYXVi0Nh2Xvz', // Pokedoll
  'nYMmUHukrSWQA6dKVhT9', // Lugia
  'acEfMaNcEAbk3ZHOUJUn', // Ho-Oh
  'uKy8bueq7RfB2Ia6akfq', // Celebi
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
