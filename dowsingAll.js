const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '1q8zvUBbq8Y89m2GVXkl',
  '3T7zSQoCQCR8emn2AeU5',
  '4XrqWgDxAH6StDQErsOF',
  'BCatnpL9kjzSw62HKVUu',
  'CNyUEv75A3upOkrF6ivJ',
  'G8TqCLh5xWEgRhImOBh8',
  'J0LVi30RN3xgUgQOzYVU',
  'SwFlygYT92fGEekzFuyF',
  'UqGUcDHSbqP7Vb3qhkFA',
  'V1pVblO3rHesUJW33RFS',
  'XXWmwRulf4AjjUkw4tIk',
  'aAXuWJxHBzJ9yoVR0nL0',
  'dGXYPGtRR6sWDPbZ0N8B',
  'gUVjd0bTKrX9MsRCBax9',
  'mZNrUBlZwlHzTjn1V71X',
  'n1KTHXSxu13CuIwcl0Kb',
  // 'radioquiztest',
  'v4S4xfgBsFtwLstPWPjW',
  'vOHRMdGoVPmN777HRT8E',
];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
// {
//   badge: 'potw-encounter-grass',
//   encounter: 'potw-216',
// }, {
//   badge: 'potw-encounter-fishing',
//   encounter: 'potw-120',
// }, {
//   badge: 'potw-encounter-rocksmash',
//   encounter: 'potw-074'
// }, {
//   badge: 'potw-encounter-surfing',
//   encounter: 'potw-226',
// }, {
//   badge: 'potw-location-cave',
//   encounter: 'potw-041',
// }, {
//   badge: 'potw-encounter-headbutt',
//   encounter: 'potw-204'
// }, {
//   badge: 'potw-encounter-egg',
//   egg: 'potw-173'
// }, {
//   badge: 'potw-item-pokeball',
//   item: 'pokeball'
// }, {
//   badge: 'potw-item-competitionball',
//   item: 'competitionball'
// }, 
{
  badge: 'potw-item-pinkapricorn',
  item: 'loveball'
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
/*
{
  badge: 'potw-item-safariball',
  item: 'safariball'
},
*/
/*
{
  badge: 'potw-fossil-dome',
  encounter: 'potw-141',
},
*/
/*
{
  badge: 'potw-fossil-helix',
  encounter: 'potw-139',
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
];

(async function() {
  if (process.argv.length > 2) {
    // List instead of computing
    const items = await db.collection('hiddenItems').where('active', '==', true).get()
    for (const doc of items.docs) {
      console.log(doc.id, doc.data().badge, '          ', doc.data().encounter || doc.data().item)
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
