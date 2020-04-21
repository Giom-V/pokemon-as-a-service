const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  'EJWA3DoPL1I6Fcs5XSja', // potw-npc-haircutbros          undefined
  'EyFABQpb4D3s2wB91YCA', // potw-item-blackapricorn          heavyball
  'J5p2AJ3AIIES5FtQXI2J', // potw-encounter-surfing          potw-131
  'MXVsjvSIv9FAjBt7RiZd', // potw-item-moonstone          moonstone
  'PtwVlyplqj3EjcoGOi79', // potw-235          potw-235
  'UglIgHXiPGDrJwcdS8Pl', // potw-encounter-grass          potw-180
  'UqjHYwUPemTptAS6Rpaq', // potw-encounter-headbutt          potw-102
  'Wom9ImA18bhy2S0mCF0y', // potw-item-leafstone          leafstone
  'ZIWLHfJamBKgNaeNEKie', // potw-npc-radio          undefined
  'ZwaAT3XJ9h3chNFdlDTF', // potw-location-cave          potw-218
  'aj4OSJPRDv9QcXUHg8hv', // potw-item-firestone          firestone
  'bMgwdZ4t3S1bCjZ67TlE', // potw-encounter-egg          undefined
  'cmtY6Rg7vd7qy8la5q18', // potw-encounter-fishing          potw-090
  'jMahZPNQCGqqeIUY3kgi', // potw-item-thunderstone          thunderstone
  'oGi5r6TbX0wXOSTI54jP', // potw-encounter-rocksmash          potw-075
  'vpfd0E3iEY558wnn7cCt', // potw-item-waterstone          waterstone
  'xRIVDOmB9Ho1FCUgneSs', // potw-item-pokeball          pokeball
  ];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-198',
}, {
  badge: 'potw-encounter-fishing',
  encounter: 'potw-116',
}, {
  badge: 'potw-encounter-rocksmash',
  encounter: 'potw-213'
}, {
  badge: 'potw-encounter-surfing',
  encounter: 'potw-195',
}, {
  badge: 'potw-location-cave',
  encounter: 'potw-041',
}, {
  badge: 'potw-encounter-headbutt',
  encounter: 'potw-214'
}, {
  badge: 'potw-encounter-egg',
  egg: 'potw-174'
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
},
{
  badge: 'potw-item-redapricorn',
  item: 'levelball'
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
{
  badge: 'potw-encounter-weirdtree',
  encounter: 'potw-185'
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
// {
//  badge: 'potw-item-magnettrainpass',
//  encounter: 'potw-113',
//  itemGift: 'dragonscale',
// }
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
