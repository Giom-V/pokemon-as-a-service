const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

const availability = 0.03;

db.collection("users").get().then(function(querySnapshot) {
    // Read all the data from Firestore to populate CSV
    const csv = [];
    const letsGooglePlayers = new Set();
    querySnapshot.forEach((doc) => {
        if (Math.random() < availability) {
            console.log(doc.data().ldap);
        }
    });
})