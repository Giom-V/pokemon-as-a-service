const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  'ETpysK5tZoTT1Y35JcQA', // potw-npc-steven          moonstone
  'G9M5OsEynnwCRCvz2aFI', // potw-npc-radio          undefined
  'OLdLsDYJyEWd6cGAV4Q1', // potw-encounter-egg          undefined
  'UPDAb9COsbGLjvuRuhqB', // potw-encounter-weirdtree          potw-185
  'Xox10vSXIKPNiP2gHXGC', // potw-encounter-headbutt          potw-102
  'Z8Htbv2Yoa116gHFd39T', // potw-location-cave          potw-041
  'bZFxgXbpWECjrPW9kMMI', // potw-item-magnettrainpass          potw-079
  'hcBpz8gNHa6SUxdfCAUH', // potw-encounter-grass          potw-358
  'mxQFc3F75ogFoXVNJs4m', // potw-encounter-fishing          potw-120
  'sPvBC3DOPZeqSk9dIL1I', // potw-item-pokeball          pokeball
  'ubwELyp6tw2sekRcK5Ae', // potw-item-magnettrainpass          potw-079
  'unown-potw-109', // undefined          undefined
  'unown-potw-110', // undefined          undefined
  'v5SLI2EXwbnlWrQjXish', // potw-encounter-rocksmash          potw-074
  'wYUgc4KFvFbHE0Vw4gKf', // potw-item-blackapricorn          heavyball
  'xLpxsfgSD7FE5WcvFjUL', // potw-encounter-surfing          potw-131
  'xcC8ByJfn3YtZkDLXSKT', // potw-npc-haircutbros          undefined
];

// Cycle apricorn items weekly
// Cycle eggs weekly
// Start cycling Johto mons
// Once Johto lands, stop with leftovers, fossils, safariball
// Retire greatball, add sunstone
const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-277', // Swellow
}, {
  badge: 'potw-encounter-fishing',
  // encounter: 'potw-116', // Horsea
  // encounter: 'potw-118', // Goldeen
  // encounter: 'potw-120', // Staryu
  encounter: 'potw-129', // Magikarp
  // encounter: 'potw-223', // Remoraid
  // encounter: 'potw-318', // Carvanha
  // encounter: 'potw-339', // Barboach
}, {
  badge: 'potw-encounter-rocksmash',
  // encounter: 'potw-074' // Geodude
  encounter: 'potw-098' // Krabby
  // encounter: 'potw-206' // Dunsparce
  // encounter: 'potw-213' // Shuckle
  // encounter: 'potw-222' // Corsola
}, {
  badge: 'potw-encounter-surfing',
  // encounter: 'potw-072', // Tentacool
  // encounter: 'potw-073', // Tentacruel
  // encounter: 'potw-131', // Lapras
  encounter: 'potw-195', // Quagsire
  // encounter: 'potw-226', // Mantine
  // encounter: 'potw-339', // Barboach
  // encounter: 'potw-341', // Corphish
}, {
  badge: 'potw-location-cave',
  // encounter: 'potw-041', // Zubat
  encounter: 'potw-042', // Golbat
  // encounter: 'potw-050', // Diglett
  // encounter: 'potw-075', // Graveler
  // encounter: 'potw-218', // Slugma
  // encounter: 'potw-220', // Swinub
  // encounter: 'potw-302', // Sableye
  // encounter: 'potw-303', // Mawile
}, {
  badge: 'potw-encounter-headbutt',
  // encounter: 'potw-012' // Butterfree
  // encounter: 'potw-015' // Beedrill
  // encounter: 'potw-102' // Exeggcute
  encounter: 'potw-190' // Aipom
  // encounter: 'potw-204' // Pineco
  // encounter: 'potw-214' // Heracross
}, {
  badge: 'potw-encounter-egg',
  // egg: 'potw-172', // Pichu
  // egg: 'potw-173', // Cleffa
  // egg: 'potw-174', // Igglybuff
  // egg: 'potw-175' // Togepi
  egg: 'potw-236' // Tyrogue
  // egg: 'potw-238' // Smoochum
  // egg: 'potw-239' // Elekid
  // egg: 'potw-240' // Magby
  // egg: 'potw-298', // Azurill
  // egg: 'potw-360', // Wynaut
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
},
{
  // badge: 'potw-item-whiteapricorn',
  // item: 'fastball',
  // badge: 'potw-item-greenapricorn',
  // item: 'friendball',
  // badge: 'potw-item-blackapricorn',
  // item: 'heavyball'
  badge: 'potw-item-redapricorn',
  item: 'levelball',
  // badge: 'potw-item-pinkapricorn',
  // item: 'loveball',
  // badge: 'potw-item-blueapricorn',
  // item: 'lureball',
  // badge: 'potw-item-yellowapricorn',
  // item: 'moonball',
},
{
  badge: 'potw-encounter-weirdtree',
  encounter: 'potw-185'
},
{
  badge: 'potw-encounter-nothing',
  encounter: 'potw-352'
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
//   badge: 'potw-fossil-root',
//   encounter: 'potw-345'
// },
// {
//   badge: 'potw-fossil-claw',
//   encounter: 'potw-347'
// },
{
  badge: 'potw-npc-steven',
  item: 'leafstone',
  // item: 'firestone',
  // item: 'waterstone',
  // item: 'thunderstone',
  // item: 'sunstone',
  // item: 'moonstone',
},
// {
//  badge: 'potw-item-magnettrainpass',
//  encounter: 'potw-042', // Golbat
    // encounter: 'potw-061', // Poliwhirl
    // encounter: 'potw-079', // Slowpoke!
//     // encounter: 'potw-095', // Onix
//     // encounter: 'potw-113', // Chansey
//     // encounter: 'potw-117', // Seadra
//     // encounter: 'potw-123', // Scyther
//     // encounter: 'potw-137', // Porygon
    // itemGift: 'kingsrock',
    // itemGift: 'metalcoat',
    // itemGift: 'dragonscale',
    // itemGift: 'upgrade', // !
    // magnet: true,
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
  'anOUNkH5HIfmTJJW0gbU', // Devon Scope
  'oscgmHCCtAgoVD15KG1e', // Kyogre
  'vf0sLO0DvvXFDvb23mlf', // Groudon
  'ggJHm8iE2YI0bxlyXxjo', // Regice
  '4rIca77rI58p349pgWEK', // Regirock
  'u77F1gEHfRe5kbMN5hP5', // Registeel
  'KT67Urw7EtzXitZ4KFa0', // Rayquaza
  'BZNDy1Hccc6xO03MdStA', // Jirachi
  'Xv1vMdFBFFqitJNgmPrU', // Deoxys
  'BillPRwi517H2SsXdXk6', // Deoxys-A
  'aCSab2jD3CkpIKUqmMp7', // Deoxys-D
  'xdDzQkmHNctK2tLbGwd7', // Deoxys-S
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
    const {ldap} = doc.data()
    if (ldap) {
      playerSet.push(doc.data().ldap)
    }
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
