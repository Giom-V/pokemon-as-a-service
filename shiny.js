// Expected usage:
//   node shiny.js potw-025 potw-025-shiny

const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

(async function() {
  if (process.argv.length <= 3) {
    console.error('Provide a badge id')
    return
  }
  const badgeId = process.argv[2]
  const newBadgeId = process.argv[3]
  console.log(`Creating a Shiny document for ${badgeId}...`)

  const originalDoc = await db.collection('badges').doc(badgeId).get()

  console.log(`Copying to ${newBadgeId}...`)
  await db.collection('badges').doc(newBadgeId).set(originalDoc.data())
  console.log('OK')
})()