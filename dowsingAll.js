const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '6EtLPqOIYEjsliY2uzcx', // potw-encounter-rocksmash          potw-074
  'AVFvAZoBtyZ2IMbmWwu6', // potw-encounter-weirdtree          potw-185
  'CzLwgOvSzxkNSCjy0Y60', // potw-item-thunderstone          thunderstone
  'E3Q4P1MqKLHU5i8R0JrE', // potw-encounter-headbutt          potw-012
  'EWuxXie8jL5hDwbSW3JM', // potw-npc-haircutbros          undefined
  'F7h0fV9ISyfW1nqH6EEB', // potw-item-pokeball          pokeball
  'FNoGjJPCayGikvu7cZem', // potw-location-cave          potw-042
  'Hk3s4uOvUSwM6RGoEx2a', // potw-item-moonstone          moonstone
  'K7VQgzPYkVBr8iqu1KKM', // potw-encounter-fishing          potw-118
  'NKWk2SSzfDR1GBuw5Gte', // potw-258-ditto          potw-132
  'NoV4tmwzJHOA4iPocxnX', // potw-item-leafstone          leafstone
  'O6RiCJARLgrlcKFiIF9I', // potw-255-ditto          potw-132
  'QKx3YsYTGJob5HbB6uPZ', // potw-item-firestone          firestone
  'U6lopmX1B0Qg0xq2uM6n', // potw-item-waterstone          waterstone
  'Wp3NrkugXF5oDtAA2x4R', // potw-252-ditto          potw-132
  'fL3NkKt7EiRNVfAZKIki', // potw-encounter-surfing          potw-072
  'saYVK0cWKXXZSvFbzY6R', // potw-encounter-grass          potw-112
  't3LmhVrrg3Bt8PaAfso2', // potw-npc-radio          undefined
  'unown-potw-089', // undefined          undefined
  'v21CDKhAY8nugwcGxABe', // potw-encounter-egg          undefined
  'wW9b6oEAzOYG3bPH2QaW', // potw-item-pinkapricorn          loveball
];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-247',
}, {
  badge: 'potw-encounter-fishing',
  // encounter: 'potw-116', // Horsea
  // encounter: 'potw-118', // Goldeen
  encounter: 'potw-120', // Staryu
  // encounter: 'potw-129', // Magikarp
}, {
  badge: 'potw-encounter-rocksmash',
  // encounter: 'potw-074' // Graveler
  encounter: 'potw-075' // Graveler
}, {
  badge: 'potw-encounter-surfing',
  // encounter: 'potw-072', // Tentacool
  encounter: 'potw-073',
  // encounter: 'potw-131', // Lapras
  // encounter: 'potw-195', // Quagsire
}, {
  badge: 'potw-location-cave',
  // encounter: 'potw-041', // Zubat
  // encounter: 'potw-042', // Golbat
  encounter: 'potw-218',
}, {
  badge: 'potw-encounter-headbutt',
  // encounter: 'potw-012' // Butterfree
  encounter: 'potw-015' // Beedrill
  // encounter: 'potw-102' // Exeggcute
  // encounter: 'potw-214' // Heracross
}, {
  badge: 'potw-encounter-egg',
  // egg: 'potw-175' // Togepi
  egg: 'potw-236' // Tyrogue
  // egg: 'potw-238' // Smoochum
  // egg: 'potw-239' // Elekid
  // egg: 'potw-240' // Magby
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
},
{
  badge: 'potw-item-blueapricorn',
  item: 'lureball'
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
// {
//  badge: 'potw-item-magnettrainpass',
//  encounter: 'potw-116',
//  itemGift: 'kingsrock',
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
