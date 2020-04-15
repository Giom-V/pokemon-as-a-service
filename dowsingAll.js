const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '0dxAKbc6wbmDuOhxA1lq', // potw-item-waterstone          waterstone
'50JtahIDSwJotQue5gXR', // potw-item-greenapricorn          friendball
'6DFa1tIuokm0ryf5mYgB', // potw-encounter-fishing          potw-226
'7azgOOmqdzMqdUQ7cODU', // potw-item-moonstone          moonstone
'AL3nf51arWtPX8z8mg4N', // potw-item-thunderstone          thunderstone
'B6P7rnaaboVNCC036hHB', // potw-235          potw-235
'GVHNSN9rSAzzQuQQsE2R', // potw-npc-haircutbros          undefined
'ObuuFyWokCo9US2ezt6J', // potw-item-firestone          firestone
'OhnOvw0yfkEEj7nc8tkK', // potw-encounter-grass          potw-157  
'SHGb6jzz36SW8p2EvOyd', // potw-item-leafstone          leafstone
'X8clvNrBJobU5DonhFnq', // potw-encounter-headbutt          potw-015
'bSBBHMOF4APW9RGn55S4', // potw-encounter-weirdtree          potw-185
'cAXI7fLNMiFH87w0fESb', // potw-encounter-surfing          potw-073
'cB0YepGJOGeh7Kg1BFX6', // potw-location-cave          potw-042
'dfZSXOBSclBG0sS5fdwc', // potw-encounter-egg          undefined
'gYxWkDwpVahpKVfmLXfS', // potw-encounter-rocksmash          potw-074
'jCQx5sw4Cv9637f2vtOB', // potw-item-pokeball          pokeball
'pJKinj06eNt8l3OnsanX', // potw-npc-radio          undefined
'unown-potw-086', // undefined          undefined
'vBDHd7ERFF8rze1KQVSi', // undefined          potw-086
];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-180',
}, {
  badge: 'potw-encounter-fishing',
  encounter: 'potw-090',
}, {
  badge: 'potw-encounter-rocksmash',
  encounter: 'potw-075'
}, {
  badge: 'potw-encounter-surfing',
  encounter: 'potw-131',
}, {
  badge: 'potw-location-cave',
  encounter: 'potw-218',
}, {
  badge: 'potw-encounter-headbutt',
  encounter: 'potw-102'
}, {
  badge: 'potw-encounter-egg',
  egg: 'potw-173'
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
// {
//   badge: 'potw-encounter-weirdtree',
//   encounter: 'potw-185'
// },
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
 encounter: 'potw-113',
 itemGift: 'dragonscale',
}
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
