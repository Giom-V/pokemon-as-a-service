const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '1phL6j2KEo1eCHPF2CSr', // potw-encounter-surfing          potw-131
  '21H0Kh6ATSAcMlSCr5bN', // potw-item-thunderstone          thunderstone
  '5SMkxp3osfdyKg71IPU3', // potw-item-magnettrainpass          potw-095
  '5wntWEAIrSMo1vO3CGhO', // potw-item-blackapricorn          heavyball
  'FLf6MrqOIW63aExN7itz', // potw-encounter-egg          undefined
  'GpTKOZTz2JVUWW54Gz0q', // potw-encounter-fishing          potw-118
  'HNJ8QojvPe5HqMHuV9QP', // potw-npc-haircutbros          undefined
  'MLAtk5N8JaA5SDmwTC1y', // potw-location-cave          potw-042
  'MUTuGngsYET9QqrRHADd', // potw-item-firestone          firestone
  'YVsu0z09SZO5FuSeJJoy', // potw-item-pokeball          pokeball
  'cEyzSa0NrMVyFsTBepis', // potw-item-leafstone          leafstone
  'gua7MH991OR8f2VTNhYa', // potw-encounter-headbutt          potw-102
  'otC4RMBrvMwBkouIxKSy', // potw-item-moonstone          moonstone
  'qnAIdIQwnzxgSsjXdXSn', // potw-npc-radio          undefined
  's3iYTFALSYdpXgnH6hjY', // potw-encounter-rocksmash          potw-098
  'unown-potw-079', // undefined          undefined
  'vPEPsvBAe8M4KAH4FOxS', // potw-item-waterstone          waterstone
  'zaDO04oMowyIwKR9ZUjR', // potw-encounter-grass          potw-081
];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-113',
}, {
  badge: 'potw-encounter-fishing',
  encounter: 'potw-147',
}, {
  badge: 'potw-encounter-rocksmash',
  encounter: 'potw-213'
}, {
  badge: 'potw-encounter-surfing',
  encounter: 'potw-131',
}, {
  badge: 'potw-location-cave',
  encounter: 'potw-095',
}, {
  badge: 'potw-encounter-headbutt',
  encounter: 'potw-164'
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
  badge: 'potw-item-redapricorn',
  item: 'levelball'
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
  itemGift: 'kingsrock',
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
