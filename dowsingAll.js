const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '6WXch63wQoL8eWvjtlG5',
  '7Vcv8vYwv62R3zTY17So',
  '8AZrxfMNZJBvrio0Icar',
  '9wXYACP26OYvdqfWjErD',
  'a7L36lQLzXDkdvKFAmBK',
  'ba1y4mXeu1cMiTaT1SwR',
  'cvGgZQX7sApneFWY4W3O',
  'ePi0Sj7OervkE5FmdWiS',
  'eoxmoJx0lZh5B2iXZkLx',
  'fgNQP1pmzGCJYIGG19Uu',
  'j4oz1xzrBeUTrSZbjPoc',
  'kL2MUHL9q94xtwmdkDo6',
  'pWS0NwfAJELhOuG5gHMr',
  'qoZGUjYefSSeISWBRMD3',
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
  encounter: 'potw-118',
}, {
  badge: 'potw-encounter-rocksmash',
  encounter: 'potw-079'
}, {
  badge: 'potw-encounter-surfing',
  encounter: 'potw-061',
}, {
  badge: 'potw-location-cave',
  encounter: 'potw-095',
}, {
  badge: 'potw-encounter-headbutt',
  encounter: 'potw-190'
}, {
  badge: 'potw-encounter-egg',
  egg: 'potw-236'
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
}, {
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
/*
{
  badge: 'potw-encounter-weirdtree',
  encounter: 'potw-185'
},
*/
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
