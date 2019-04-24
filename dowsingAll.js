const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  'wldZ4WgLr4vRdV81EuUy',
  'JuTcPGHyTNV8m1USzLW2',
  'wbgCA96EKjY1a9hwZRDn',
  '87DSMUaK2Y7BbB4SAKPK',
  'Nfk3CBfS6BQFxGKWMmFb',
  'LqU51QdJqXWgd2atRQa0',
  'diXv830TosgBZaNTooer',
  'IzkxqBZzozNDXdLHkCwi',
  'iKJ4ixuubyJbHcXyO0fg',
  'xl6TIiGRfC8NtAxul35M',
  'HE23JAorIn8sofX1fJNU',
  'SgXryWWFePeDvUOtxbbW',
  'xS0gmxyvWH0xmdaxAQG5',
  'BwIi0nilgzBsq20qWMkG',
  'cTponHi9jlfCsF9xN6es',
  'oaQ6HSNF25l5PEYEjRa4',
  'YULJ8SYr8RyrNDN83HOt',
];

const active = [
  /*{
  badge: 'potw-encounter-meteorite',
  egg: 'potw-173'
},*/ 
{
  badge: 'potw-encounter-grass',
  encounter: 'potw-108',
}, {
  badge: 'potw-encounter-fishing',
  encounter: 'potw-118',
}, {
  badge: 'potw-encounter-rocksmash',
  encounter: 'potw-074'
}, {
  badge: 'potw-encounter-surfing',
  encounter: 'potw-073',
}, {
  badge: 'potw-location-cave',
  encounter: 'potw-042',
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
}, {
  badge: 'potw-item-greatball',
  item: 'greatball',
}, {
  badge: 'potw-item-safariball',
  item: 'safariball'
}, {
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
}, {
  badge: 'potw-fossil-dome',
  encounter: 'potw-141',
}, {
  badge: 'potw-fossil-helix',
  encounter: 'potw-139',
}, {
  badge: 'potw-item-leftovers',
  encounter: 'potw-143',
}];

const shuffle = [
  'RDYwoV8ZGOpBSdrp7vUc', 
  'Xv6mAuwg9cnNykghYYEl',
  'ZgfdGOEsnr5Xa7DIjFBB',
  'eumLWmbJz5bTJtP3g9d1',
  'fkRVdArfT9Ar6LSBf9UO',
  'geEzpCyuSiPxeaVUuCen',
  'hDcDXWmJgszg2w01NsYT',
  'i6JxFNB0vflDn6EVCzCK',
  'jPtqR5h7bhZCQCWS0qdk',
  'mKB5KRO0zXgdYRX5IT9u',
];

(async function() {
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
    console.log(item)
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
