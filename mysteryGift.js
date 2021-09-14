const badge = 'potw-161'

///
const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

(async () => {
  const ref = await db.collection('hiddenItems').add({
    encounter: badge,
    mystery: true
  })
  const hiddenItemId = ref.id
  console.log(`Granting a MYSTERYGIFT: ${badge} (${hiddenItemId})`)

  const querySnapshot = await db.collection('users').get()

  for (const doc of querySnapshot.docs) {
    // console.log(doc.id);
    if (doc.id.indexOf('npc') > -1) {
      // This is a virtual user, mostly used for testing and GTS
      return;
    }
    // doc.data() is never undefined for query doc snapshots
    const {ldap, currentBadges, settings, hiddenItemsFound} = doc.data();

    if (settings && settings.union) {
      currentBadges.push(badge);
      hiddenItemsFound.push(hiddenItemId);
      await db.collection('users').doc(doc.id).update({
        currentBadges,
        hiddenItemsFound
      })
      console.log(`Updated ${ldap}`)
    }
  }

  console.log('OK')
})()
