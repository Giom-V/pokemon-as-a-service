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
        if (isNaN(items.greatball)) {
            console.warn('  User has NaN Great Balls')
            items.greatball = 1
        }
        if (items.greatball < 0) {
            console.warn('  User has -n Great Balls')
            items.greatball = 0
        }
        if (isNaN(items.ultraball)) {
            console.warn('  User has NaN Ultra Balls')
            items.ultraball = 1
        }
        if (items.ultraball < 0) {
            console.warn('  User has -n Ultra Balls')
            items.ultraball = 0
        }
        if (isNaN(items.masterball)) {
            console.warn('  User has NaN Master Balls')
            items.masterball = 1
        }
        if (items.masterball < 0) {
            console.warn('  User has -n Master Balls')
            items.masterball = 0
        }

        db.collection('users').doc(doc.id).update({
            items
        })
    });
})
