const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '0Jm6iDk47WMrWwIOoK0C', // potw-encounter-surfing          potw-195
  '5gBSyDQFecfQnETcscw9', // potw-location-cave          potw-041
  '8jSsItCwxdNfs9N49lXz', // potw-encounter-fishing          potw-116
  'AgyrwUYURj6V9LszmJu0', // potw-npc-haircutbros          undefined
  'D5eGKTD8scYWIIqe63at', // potw-item-leafstone          leafstone
  'GKwLvq2ouW9MEIOVSmuv', // potw-item-moonstone          moonstone
  'Qw6k82H8ZX07lfYQearS', // potw-item-pokeball          pokeball
  'R3xlcvXE4mkU1zfhtztH', // potw-encounter-headbutt          potw-214
  'TSRrA6WFvpkXxmwEjg0c', // potw-item-redapricorn          levelball
  'YGG4SLNyWzEOMgwXtTm3', // potw-encounter-egg          undefined
  'Z2QDSE3NRq7ugIxY7GA8', // potw-encounter-rocksmash          potw-213
  'juwk3MRTnyEBqfYMbN2H', // potw-item-thunderstone          thunderstone
  'ntsvwX5PONKL5sNVF7JO', // potw-item-waterstone          waterstone
  'qFszqGaDOT2a8U8JU0eT', // potw-npc-radio          undefined
  'uANTfsaLqXskWQD0BYjs', // potw-encounter-grass          potw-198
  'unown-potw-087', // undefined          undefined
  'unown-potw-088', // undefined          undefined
  'yFeaaNuvkARfWEF3G9Mc', // potw-item-magnettrainpass          potw-113
  'ylitgqTfSN8S8ss7UwL4', // potw-item-firestone          firestone
  ];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-112',
}, {
  badge: 'potw-encounter-fishing',
  encounter: 'potw-118',
}, {
  badge: 'potw-encounter-rocksmash',
  encounter: 'potw-074'
}, {
  badge: 'potw-encounter-surfing',
  encounter: 'potw-072',
}, {
  badge: 'potw-location-cave',
  encounter: 'potw-042',
}, {
  badge: 'potw-encounter-headbutt',
  encounter: 'potw-012'
}, {
  badge: 'potw-encounter-egg',
  egg: 'potw-175'
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
},
{
  badge: 'potw-item-pinkapricorn',
  item: 'loveball'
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
 encounter: 'potw-116',
 itemGift: 'kingsrock',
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
