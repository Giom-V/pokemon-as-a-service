const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '6Fz9UgnnVHJRuTPHvSfr', // potw-encounter-honey          potw-412-plant-male
  'J96Dj3zvV8J8cvievlGW', // potw-npc-haircutbros          undefined
  'LQazdMCxmtGZtvjr6Cbw', // potw-encounter-rocksmash          potw-213
  'N6A7ZSe5VvhzUNKBYrZc', // potw-item-pokeball          pokeball
  'Noc1McpMxqcEHfavnHPj', // potw-npc-radio          undefined
  'QP75nQbQVT3BCXDxXET2', // potw-encounter-egg          undefined
  'WTLqW8l8DtQwQCRBqNbb', // potw-encounter-surfing          potw-341
  'XovMd1yWkNGpgXHUcO83', // potw-encounter-headbutt          potw-190
  'fXoTmUWtiRcGqggbEEjt', // potw-npc-steven          moonstone
  'fw4wUtwj9EaoKnjLaolH', // potw-encounter-fishing          potw-456
  'r61arMey6Jr3i0IeJXLg', // potw-item-whiteapricorn          fastball
  'rkFpSE2LAzDqmU09Z97i', // potw-location-cave          potw-075
  'unown-potw-133', // undefined          undefined
  'unown-potw-134', // undefined          undefined
  'unown-potw-135', // undefined          undefined
  'unown-potw-136', // undefined          undefined
  'yMdckfjKCUgd34j6hXn9', // potw-encounter-grass          potw-363
];

const active = [
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-366', // Clampearl
}, {
  badge: 'potw-encounter-fishing',
  encounter: 'potw-116', // Horsea
  // encounter: 'potw-118', // Goldeen
  // encounter: 'potw-120', // Staryu
  // encounter: 'potw-129', // Magikarp
  // encounter: 'potw-223', // Remoraid
  // encounter: 'potw-318', // Carvanha
  // encounter: 'potw-339', // Barboach
  // encounter: 'potw-456', // Finneon
}, {
  badge: 'potw-encounter-rocksmash',
  // encounter: 'potw-074' // Geodude
  // encounter: 'potw-098' // Krabby
  // encounter: 'potw-206' // Dunsparce
  // encounter: 'potw-213' // Shuckle
  encounter: 'potw-222' // Corsola
}, {
  badge: 'potw-encounter-surfing',
  encounter: 'potw-072', // Tentacool
  // encounter: 'potw-073', // Tentacruel
  // encounter: 'potw-131', // Lapras
  // encounter: 'potw-195', // Quagsire
  // encounter: 'potw-226', // Mantine
  // encounter: 'potw-339', // Barboach
  // encounter: 'potw-341', // Corphish
}, {
  badge: 'potw-location-cave',
  // encounter: 'potw-041', // Zubat
  // encounter: 'potw-042', // Golbat
  // encounter: 'potw-050', // Diglett
  // encounter: 'potw-075', // Graveler
  encounter: 'potw-218', // Slugma
  // encounter: 'potw-220', // Swinub
  // encounter: 'potw-302', // Sableye
  // encounter: 'potw-303', // Mawile
}, {
  badge: 'potw-encounter-headbutt',
  // encounter: 'potw-012' // Butterfree
  // encounter: 'potw-015' // Beedrill
  // encounter: 'potw-102' // Exeggcute
  // encounter: 'potw-190' // Aipom
  encounter: 'potw-204' // Pineco
  // encounter: 'potw-214' // Heracross
}, {
  badge: 'potw-encounter-egg',
  // egg: 'potw-172', // Pichu
  // egg: 'potw-173', // Cleffa
  // egg: 'potw-174', // Igglybuff
  egg: 'potw-175' // Togepi
  // egg: 'potw-236' // Tyrogue
  // egg: 'potw-238' // Smoochum
  // egg: 'potw-239' // Elekid
  // egg: 'potw-240' // Magby
  // egg: 'potw-298', // Azurill
  // egg: 'potw-360', // Wynaut
}, {
  badge: 'potw-encounter-honey',
  // encounter: 'potw-190',
  // encounter: 'potw-214',
  // encounter: 'potw-412-plant-male',
  encounter: 'potw-412-plant-female',
  // encounter: 'potw-415-male',
  // encounter: 'potw-420',
  // encounter: 'potw-446',
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
},
{
  // badge: 'potw-item-whiteapricorn',
  // item: 'fastball',
  badge: 'potw-item-greenapricorn',
  item: 'friendball',
  // badge: 'potw-item-blackapricorn',
  // item: 'heavyball'
  // badge: 'potw-item-redapricorn',
  // item: 'levelball',
  // badge: 'potw-item-pinkapricorn',
  // item: 'loveball',
  // badge: 'potw-item-blueapricorn',
  // item: 'lureball',
  // badge: 'potw-item-yellowapricorn',
  // item: 'moonball',
},
// {
//   badge: 'potw-encounter-weirdtree',
//   encounter: 'potw-185'
// },
// {
//   badge: 'potw-encounter-nothing',
//   encounter: 'potw-352'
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
//   badge: 'potw-fossil-root',
//   encounter: 'potw-345'
// },
// {
//   badge: 'potw-fossil-claw',
//   encounter: 'potw-347'
// },
// {
//   badge: 'potw-fossil-skull',
//   encounter: 'potw-408',
// },
// {
//   badge: 'potw-fossil-armor',
//   encounter: 'potw-410',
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
    // encounter: 'potw-079', // Slowpoke
    // encounter: 'potw-095', // Onix
    // encounter: 'potw-113', // Chansey*
//     // encounter: 'potw-117', // Seadra
//     // encounter: 'potw-123', // Scyther
//     // encounter: 'potw-137', // Porygon
    // itemGift: 'kingsrock',
    // itemGift: 'metalcoat', //*
    // itemGift: 'dragonscale',
    // itemGift: 'upgrade',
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
  '36NAlRfdNYXVi0Nh2Xvz', // Poké Doll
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
  // 'GZejp1VvyFQ9jGAv2fTS', // Spiritomb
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
