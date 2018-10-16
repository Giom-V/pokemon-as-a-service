const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

db.collection("users").get().then(function(querySnapshot) {
    // Read all the data from Firestore to populate CSV
    const csv = [];
    const letsGooglePlayers = new Set();
    querySnapshot.forEach((doc) => {
        // console.log(doc.id);
        if (doc.id.indexOf('npc') > -1) {
            // This is a virtual user, mostly used for testing and GTS
            return;
        }
        // doc.data() is never undefined for query doc snapshots
        const {items} = doc.data();
        if (items.pokeball) {
            items.pokeball++
        } else {
            items.pokeball = 1
        }

        db.collection('users').doc(doc.id).update({
            items
        })
    });
})