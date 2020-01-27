const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '1HEs6WiTFbdJCL55U8qn', // potw-item-leafstone            leafstone
  '4zqWerUvKrwX4jqZ3Zz8', // potw-item-waterstone            waterstone
  '5zOoah9ERvQAwPO1VWC3', // potw-encounter-headbutt            potw-102
  'BeXSKnfGf5BVPYtjZa1e', // potw-encounter-grass            potw-096
  'FJYtWxfsZfOhB1MGyLUl', // potw-npc-haircutbros            undefined
  'LordZFssig5eazyfvdPP', // potw-item-magnettrainpass            potw-113
  'SYzplNJtkVRHxKQwJYhh', // potw-encounter-egg            undefined
  'SnZrhswvR3SxlT7Bwufd', // potw-encounter-rocksmash            potw-075
  'ZygZijLrg0ZFRJ3I7Okf', // potw-item-pinkapricorn            loveball
  'eH42C71syeOwVNVP74rq', // potw-encounter-fishing            potw-118
  'eO0xLSiHAljVMOxYMwNB', // potw-item-firestone            firestone
  'eq29s3o6iHRdkl5guRzZ', // potw-npc-radio            undefined
  'hT2OrxnCiDb2bUFEwlJj', // potw-item-thunderstone            thunderstone
  't68s3MF3r539QOTcYNvA', // potw-location-cave            potw-041
  'tfRIYZrHDn2ZBuH0zjhL', // potw-item-pokeball            pokeball
  'unown-potw-071', // undefined            undefined
  'unown-potw-072', // undefined            undefined
  'unown-potw-073', //undefined            undefined
  // 'unown-potw-074', //undefined            undefined
  'xzUQCpiUfs0QfFElnrNz', // potw-encounter-surfing            potw-131
  'yYS5kG92rnkQwrIWly6Y', // potw-item-moonstone            moonstone
];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-123',
}, {
  badge: 'potw-encounter-fishing',
  encounter: 'potw-129',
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
  encounter: 'potw-214'
}, {
  badge: 'potw-encounter-egg',
  egg: 'potw-172'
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
// {
//   badge: 'potw-encounter-weirdtree',
//   encounter: 'potw-185'
// },
{
  badge: 'potw-npc-haircutbros'
},
{
  badge: 'potw-npc-radio',
},
{
  badge: 'potw-item-magnettrainpass',
  encounter: 'potw-079',
  itemGift: 'upgrade',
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
        console.log(doc.id, doc.data().badge, '          ', doc.data().encounter || doc.data().item)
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
