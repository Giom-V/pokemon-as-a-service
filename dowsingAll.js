const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  'KTyFXkaYYByaSYxjSI6V',
  'AHTabjMCDMT5TTATjPtV',
  'wIlHmp3F5goYlFPwF80C',
  'uztJ0IBGBxtYDTO1svSu',
  'RkaYvIRelpKOWvJYTGdc',
  'OwZRlbSsfnMfyXPXMWBQ',
  'r6pm5WoRkgqCasvdVkuM',
  'MsLCIljFAVvhAmvhCDiI',
  'fFn0Za2ruHTkYww5piAM',
  'ZARajSGKFqSEv3jqzodX',
  'KcKpFcUSfhTEjmWgJlUS',
];

const active = [{
  badge: 'potw-encounter-meteorite',
  egg: 'potw-173'
}, {
  badge: 'potw-encounter-rocksmash',
  encounter: 'potw-098'
}, {
  badge: 'potw-encounter-surfing',
  encounter: 'potw-073',
}, {
  badge: 'potw-item-leafstone',
  item: 'leafstone',
}, {
  badge: 'potw-item-firestone',
  item: 'firestone',
}, {
  badge: 'potw-item-greatball',
  item: 'greatball',
}, {
  badge: 'potw-item-moonstone',
  item: 'moonstone'
}, {
  badge: 'potw-item-pokeball',
  item: 'pokeball'
}, {
  badge: 'potw-item-safariball',
  item: 'safariball'
}, {
  badge: 'potw-location-cave',
  encounter: 'potw-042',
}, {
  badge: 'potw-item-thunderstone',
  item: 'thunderstone',
}, {
  badge: 'potw-item-waterstone',
  item: 'waterstone',
}];

const shuffle = [
  'RDYwoV8ZGOpBSdrp7vUc', 
  'mKB5KRO0zXgdYRX5IT9u',
  'hDcDXWmJgszg2w01NsYT',
  'Xv6mAuwg9cnNykghYYEl',
  'geEzpCyuSiPxeaVUuCen',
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
