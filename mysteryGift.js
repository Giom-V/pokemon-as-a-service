const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const badge = 'potw-042'
const hiddemItemId = 'Yth8knD5gTyg3swTkgpW'

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

db.collection("users").get().then(function(querySnapshot) {
  querySnapshot.forEach((doc) => {
    // console.log(doc.id);
    if (doc.id.indexOf('npc') > -1) {
      // This is a virtual user, mostly used for testing and GTS
      return;
    }
    // doc.data() is never undefined for query doc snapshots
    const {ldap, currentBadges, settings, hiddenItemsFound} = doc.data();

    if (settings && settings.union) {
      console.log(`Updating ${ldap} with ${badge}`);
      currentBadges.push(badge);
      hiddenItemsFound.push(hiddemItemId);
      db.collection('users').doc(doc.id).update({
        currentBadges,
        hiddenItemsFound
      }).then(() => {
        console.log(`    ${ldap} OK`)
      })
    }
  });
});
