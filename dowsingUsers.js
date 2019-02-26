const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// If a hiddenItem key is provided as a command-line argument, 10 players will be automatically
// stored in the database as /hiddenItems/{key}/ldaps
//
// Otherwise this tool prints out a bunch of LDAPs randomly

if (process.argv.length > 2) {
    const key = process.argv[2]
    console.log(`Generate names for /hiddenItems/${key}`)
    const ldaps = []
    db.collection("users").get().then(function(querySnapshot) {
        // Read all the data from Firestore to populate CSV
        const csv = [];
        const letsGooglePlayers = new Set();
        querySnapshot.forEach((doc) => {
            if (Math.random() < 0.05 && ldaps.length < 10) {
                ldaps.push(doc.data().ldap)
            }
        });
    }).then(() => {
        console.log('Obtained ldaps', ldaps)
        db.collection('hiddenItems').doc(key).update({
            ldaps
        })
    })
} else {
    console.log('No command line args found')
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
}