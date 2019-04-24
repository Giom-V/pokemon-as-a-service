import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
const bucket = admin.storage().bucket()
const db = admin.firestore();

const fs = require('fs');
const readline = require('readline');
const {google} = require('googleapis');

// If modifying these scopes, delete token.json.
const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

/**
 * Create an OAuth2 client with the given credentials, and then execute the
 * given callback function.
 * @param {Object} credentials The authorization client credentials.
 * @param {function} callback The callback to call with the authorized client.
 */
async function authorize(credentials, callback) {
  const {client_secret, client_id, redirect_uris} = credentials.installed;
  const oAuth2Client = new google.auth.OAuth2(
      client_id, client_secret, redirect_uris[0]);

  return await getNewToken(oAuth2Client, callback);
}

/**
 * Get and store new token after prompting for user authorization, and then
 * execute the given callback with the authorized OAuth2 client.
 * @param {google.auth.OAuth2} oAuth2Client The OAuth2 client to get token for.
 * @param {getEventsCallback} callback The callback for the authorized client.
 */
async function getNewToken(oAuth2Client, callback) {
  const authUrl = oAuth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: SCOPES,
  });
  const token = require('./token.json')
  oAuth2Client.setCredentials(token)
  await callback(oAuth2Client)
}

/**
 * Prints the names and majors of students in a sample spreadsheet:
 * @see https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit
 * @param {google.auth.OAuth2} auth The authenticated Google OAuth client.
 */
async function listMajors(auth) {
  const sheets = google.sheets({version: 'v4', auth});

  const timestamp = new Date();

  const validBadges = [
    'potw-201-a',
  ]
  for (let i = 1; i <= 251; i++) {
    validBadges.push(`potw-${i.toString().padStart(3, '0')}`)
  }

  const defaultBadgesArray = []
  for (let i = 1; i <= 36; i++) {
    defaultBadgesArray.push(`potw-${i.toString().padStart(3, '0')}`)
  }

  const defaultBadges = defaultBadgesArray.join(';;')

  const querySnapshot = await db.collection("users").get()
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
      const {ldap, currentBadges, pokedex} = doc.data();
      letsGooglePlayers.add(`${ldap}@google.com`);
      // console.log(`Syncing ${ldap}@ with ${currentBadges.length} badges`);

      let ldapList = []
      for (const badge of currentBadges) {
        if (validBadges.includes(badge)) {
          ldapList.push(badge)
        } else {
          console.warn(`    ${ldap} (${doc.id}) has invalid badge ${badge}`)
        }
      }
      csv.push([
        timestamp.toISOString(),
        ldap,
        ldapList.join(';;'),
        "Let's Google",
        doc.id
      ])

      // Add special badges for completing the Pokedex
      if (pokedex && pokedex.kanto === 151) {
        csv.push([
          timestamp.toISOString(),
          ldap,
          'potw-dex-kanto',
          "Let's Google",
          doc.id
        ])
      }
  });

  const hiddenItemsSnapshot = await db.collection('hiddenItems')
    .where('active', '==', true)
    .get()
  hiddenItemsSnapshot.forEach(doc => {
    const {badge, ldaps} = doc.data()
    if (!badge) return
    if (!ldaps) {
      console.error(`No LDAPs exist for ${doc.id}`)
      return
    }
    ldaps.forEach(ldap => {
      csv.push([
        timestamp.toISOString(),
        ldap,
        badge,
        'Hidden Item',
        doc.id
      ])  
    })
  })

  // Also read in a current list of members to populate the spreadsheet
  // Right now this can be done from Firebase-hosted CSV file added manaully
  const fileName = 'pokemon-of-the-week (11).csv';
  return new Promise((resolve, reject) => {
    bucket.file(fileName).download(function(err, contents) {
      if (err) {
        throw err
      }
      // console.log(contents)
      const groupCsv = contents.toString('utf8')
      const groupRow = groupCsv.split('\n');
      for (const row of groupRow) {
        const cells = row.split(',');
        const email = cells[0];
        if (email === 'Members for group pokemon-of-the-week' ||
            email === 'Email address') {
              continue;
        }
        if (!letsGooglePlayers.has(email)) {
          // console.log(`Syncing ${email} with ${defaultBadgesArray.length} badges`);
          csv.push([
            timestamp.toISOString(),
            email,
            defaultBadges,
            "Mailing List"
          ])
        }
      }
      resolve()
    });
  }).then(() => {
    const data = [];
        data.push({
        range: 'Sheet1!A2:E',
        values: csv
    });

    const body = {
        data: data,
        valueInputOption: "RAW"
    };

    const spreadsheetId = '11SNTsdTFwKniZexs6BoDEFC3WANfzByTKbHNiwwzQrk';
    sheets.spreadsheets.values.batchUpdate({
        spreadsheetId: spreadsheetId,
        resource: body
    });
  })
}

exports.admin_sync = functions.https.onRequest(async (request, response) => {
    // Load client secrets
    if (request.query.key !== 'Xk56') {
      response.status(404).send('Cannot be found')
      return;
    }
    try {
      await authorize(require('./sheets-credentials.json'), listMajors);
    } catch (e) {
      response.status(500).send(e)
    }
    response.status(200).send('OK ' + new Date().toISOString())
})

exports.admin_dispense = functions.https.onRequest(async (request, response) => {
  if (request.query.key !== 'TwR5hjaesr53567ADFH') {
    response.status(404).send('Cannot be found')
    return;
  }
  const querySnapshot = await db.collection('users').get()
  for (const doc of querySnapshot.docs) {
    if (doc.id.startsWith('npc')) {
      // This is a virtual user, mostly used for testing and GTS
      continue;
    }
    const {items} = doc.data();
    if (items.pokeball) {
      items.pokeball++
    } else {
      items.pokeball = 1
    }
    if (isNaN(items.greatball)) {
      console.warn('  User has NaN Greatballs')
      items.greatball = 1
    }
    if (items.greatball < 0) {
      console.warn('  User has -n Greatballs')
      items.greatball = 0
    }
    if (isNaN(items.ultraball)) {
      console.warn('  User has NaN Ultraballs')
      items.ultraball = 1
    }
    if (items.ultraball < 0) {
      console.warn('  User has -n Ultraballs')
      items.ultraball = 0
    }
    if (isNaN(items.masterball)) {
      console.warn('  User has NaN Masterballs')
      items.masterball = 1
    }
    if (items.masterball < 0) {
      console.warn('  User has -n Masterballs')
      items.masterball = 0
    }

    await db.collection('users').doc(doc.id).update({
      items
    })
  }
  response.status(200).send('Dispensed Pokeballs')
})

exports.admin_unown = functions.https.onRequest(async (request, response) => {
  // For sprites, see
  //   https://bulbapedia.bulbagarden.net/wiki/User:G50/Sprites/Normal_Front/Template/Unown

  // Core of this function:
  //   * unown
  //     - potw-034 (Mailing list Pokemon)
  //       - fleker (ldap): 'a' (First letter used in their response)
  //
  // This function needs to take all of the Unown fields and create a hidden item if needed
  //   * hiddenItems
  //     - unown-potw-034
  //
  // This function then scans each LDAP and looks up their hidden items
  //   * users
  //     - <userId>
  //       - currentBadges: [...]
  //       - hiddenItemsFound: [...]
  //
  // If the user doesn't have that hidden item checked, assign them an unown as the badge
  //   currentBadges.push(`potw-201-${form}`)
  //   hiddenItemsFound.push('unown-potw-034')
  //   await userDoc.update({ currentBadges, hiddenItemsFound })
  //
  // This function will run periodically
  let output = ''
  const currentMailingListId = 'potw-034' // Update as needed
  const hiddenItemId = `unown-${currentMailingListId}`
  const unownDoc = await db.collection('unown').doc(currentMailingListId).get()
  const ldaps = unownDoc.data()
  const hiddenItemDoc = await db.collection('hiddenItems').doc(hiddenItemId).get()
  if (!hiddenItemDoc.exists) {
    await db.collection('hiddenItems').doc(hiddenItemId).create({
      unown: true
    })
  }
  for (const [ldap, form] of Object.entries(ldaps)) {
    // console.log(currentMailingListId, ldap, form)
    const userDocs = await db.collection('users').where('ldap', '==', ldap).get()
    if (userDocs.docs.length === 0) {
      continue // User DNE
    }
    for (const userDoc of userDocs.docs) {
      if (userDoc.id.startsWith('npc')) continue
      output += currentMailingListId + ' ' + ldap + ' ' + form + '\n'
      const {hiddenItemsFound, currentBadges} = userDoc.data()
      if (!hiddenItemsFound.includes(hiddenItemId)) {
        hiddenItemsFound.push(hiddenItemId)
        currentBadges.push(`potw-201-${form}`)
        output += 'Update ' + userDoc.id
        await db.collection('users').doc(userDoc.id).update({
          currentBadges,
          hiddenItemsFound
        })
      }
    }
  }
  response.status(200).send('Synced Unown\n' + output)
})
