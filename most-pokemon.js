async function main() {
    const admin = require('firebase-admin');

    admin.initializeApp({
        storageBucket: 'pokemon-of-the-week.appspot.com',
        credential: admin.credential.cert(require('./service-key.json'))
    });

    const db = admin.firestore()
    const settings = {timestampsInSnapshots: true};
    db.settings(settings);

    console.log('Collecting data...')

    const snapshot = await db.collection('users').get()
    let maxPokedex = ['Nobody', 0]
    let maxPokemon = ['Nobody', 0]
    let maxReleases = ['Nobody', 0]
    let maxTrades = ['Nobody', 0]
    let maxBattles = ['Nobody', 0]
    for (const doc of snapshot.docs) {
        // console.log('    ', doc.id)
        const {ldap, currentBadges, releasedBadges, battleBoxRecord, pokedex} = doc.data();
        if (pokedex && pokedex.johto > maxPokedex[1]) {
            maxPokedex = [ldap, pokedex.johto]
        }
        if (currentBadges && currentBadges.length > maxPokemon[1]) {
            maxPokemon = [ldap, currentBadges.length]
        }
        if (releasedBadges && releasedBadges.length > maxReleases[1]) {
            maxReleases = [ldap, releasedBadges.length]
        }
        if (battleBoxRecord && battleBoxRecord[1] > maxBattles[1]) {
            maxBattles = [ldap, battleBoxRecord[1]]
        }
        const gtsTrades = await db.collection('users')
            .doc(doc.id)
            .collection('adventureLog')
            .doc('gts')
            .get()

        if (gtsTrades.exists) {
            const {entriesCompleted, entriesCreated} = gtsTrades.data()
            if (entriesCompleted.length + entriesCreated.length > maxTrades[1]) {
                maxTrades = [ldap, entriesCompleted.length + entriesCreated.length]
            }
        }
    }
    console.log('')
    console.log('Max Pokedex (Johto)', maxPokedex)
    console.log('Max Pokemon', maxPokemon)
    console.log('Max Released', maxReleases)
    console.log('Max Trades', maxTrades)
    console.log('Max Battles', maxBattles)
}

(async function() {
    await main()
})()
