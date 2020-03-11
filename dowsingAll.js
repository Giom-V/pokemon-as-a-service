const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '3KRn3auk6hkw7Nw2M55e', // potw-npc-haircutbros          undefined
  '6AXfU4bnQMmwUgNA1NwF', // potw-encounter-egg          undefined
  'Bud4VncFKJm1Oc33RwAp', // potw-item-leafstone          leafstone
  'GahBxV6qlicoD6cqrcAf', // potw-item-thunderstone          thunderstone
  'HSqJly6MCpabccW4TJ6J', // potw-item-moonstone          moonstone
  'KxOQAMky4lMXdmyZzjAu', // potw-item-pokeball          pokeball
  'N3EWyOUIsVJ1D6ZciRO8', // potw-encounter-grass          potw-241
  'SPaVui39aVUDQ5fuQ5iP', // potw-item-pinkapricorn          loveball
  'UMJqBJe9Ce4fF1JpWWBk', // potw-item-firestone          firestone
  'aXqsVm0ZRcHXEsQDQsFr', // potw-encounter-fishing          potw-170
  'aybDOniZyHoIIuHmgSDU', // potw-encounter-headbutt          potw-204
  'bb8PAqt6eO80IEmaVUaW', // potw-encounter-surfing          potw-195
  'cXosLjGKrDa1WewL6ccS', // potw-npc-radio          undefined
  'taTS5p21RiDXRjfBfRB4', // potw-item-waterstone          waterstone
  'xVPeOLmZ1eSiQpqYiAo4', // potw-location-cave          potw-200
  'zlIOpuanEsFh5zzJuzjS', // potw-encounter-rocksmash          potw-074
  
];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-043',
}, {
  badge: 'potw-encounter-fishing',
  encounter: 'potw-117',
}, {
  badge: 'potw-encounter-rocksmash',
  encounter: 'potw-075'
}, {
  badge: 'potw-encounter-surfing',
  encounter: 'potw-121',
}, {
  badge: 'potw-location-cave',
  encounter: 'potw-218',
}, {
  badge: 'potw-encounter-headbutt',
  encounter: 'potw-012'
}, {
  badge: 'potw-encounter-egg',
  egg: 'potw-174'
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
},
// {
//   badge: 'potw-item-competitionball',
//   item: 'competitionball'
// },
{
  badge: 'potw-item-blueapricorn',
  item: 'lureball'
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
  badge: 'potw-235',
  encounter: 'potw-235',
},
{
  badge: 'potw-npc-haircutbros'
},
{
  badge: 'potw-npc-radio',
},
//{
//  badge: 'potw-item-magnettrainpass',
//  encounter: 'potw-079',
//  itemGift: 'kingsrock',
//}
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
