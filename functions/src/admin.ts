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
    'potw-001',
    'potw-002',
    'potw-003',
    'potw-004',
    'potw-005',
    'potw-006',
    'potw-007',
    'potw-008',
    'potw-009',
    'potw-010',
    'potw-011',
    'potw-012',
    'potw-013',
    'potw-014',
    'potw-015',
    'potw-016',
    'potw-017',
    'potw-018',
    'potw-019',
    'potw-020',
    'potw-021',
    'potw-022',
    'potw-023',
    'potw-024',
    'potw-025',
    'potw-026',
    'potw-027',
    'potw-028',
    'potw-029',
    'potw-030',
    'potw-031',
    'potw-032',
    'potw-033',
    'potw-034',
    'potw-035',
    'potw-036',
    'potw-037',
    'potw-038',
    'potw-039',
    'potw-040',
    'potw-041',
    'potw-042',
    'potw-043',
    'potw-044',
    'potw-045',
    'potw-046',
    'potw-047',
    'potw-048',
    'potw-049',
    'potw-050',
    'potw-051',
    'potw-052',
    'potw-053',
    'potw-054',
    'potw-055',
    'potw-056',
    'potw-057',
    'potw-058',
    'potw-059',
    'potw-060',
    'potw-061',
    'potw-062',
    'potw-063',
    'potw-064',
    'potw-065',
    'potw-066',
    'potw-067',
    'potw-068',
    'potw-069',
    'potw-070',
    'potw-071',
    'potw-072',
    'potw-073',
    'potw-074',
    'potw-075',
    'potw-076',
    'potw-077',
    'potw-078',
    'potw-079',
    'potw-080',
    'potw-081',
    'potw-082',
    'potw-083',
    'potw-084',
    'potw-085',
    'potw-086',
    'potw-087',
    'potw-088',
    'potw-089',
    'potw-090',
    'potw-091',
    'potw-092',
    'potw-093',
    'potw-094',
    'potw-095',
    'potw-096',
    'potw-097',
    'potw-098',
    'potw-099',
    'potw-100',
    'potw-101',
    'potw-102',
    'potw-103',
    'potw-104',
    'potw-105',
    'potw-106',
    'potw-107',
    'potw-108',
    'potw-109',
    'potw-110',
    'potw-111',
    'potw-112',
    'potw-113',
    'potw-114',
    'potw-115',
    'potw-116',
    'potw-117',
    'potw-118',
    'potw-119',
    'potw-120',
    'potw-121',
    'potw-122',
    'potw-123',
    'potw-124',
    'potw-125',
    'potw-126',
    'potw-127',
    'potw-128',
    'potw-129',
    'potw-130',
    'potw-131',
    'potw-132',
    'potw-133',
    'potw-134',
    'potw-135',
    'potw-136',
    'potw-137',
    'potw-138',
    'potw-139',
    'potw-140',
    'potw-141',
    'potw-142',
    'potw-143',
    'potw-144',
    'potw-145',
    'potw-146',
    'potw-147',
    'potw-148',
    'potw-149',
    'potw-150',
    'potw-151',
    'potw-152',
    'potw-153',
    'potw-154',
    'potw-155',
    'potw-156',
    'potw-157',
    'potw-158',
    'potw-159',
    'potw-160',
    'potw-161',
    'potw-162',
    'potw-163',
    'potw-164',
    'potw-165',
    'potw-166',
    'potw-167',
    'potw-168',
    'potw-169',
    'potw-170',
    'potw-171',
    'potw-172',
    'potw-173',
  ]

  const defaultBadgesArray = [
    'potw-001',
    'potw-002',
    'potw-003',
    'potw-004',
    'potw-005',
    'potw-006',
    'potw-007',
    'potw-008',
    'potw-009',
    'potw-010',
    'potw-011',
    'potw-012',
    'potw-013',
    'potw-014',
    'potw-015',
    'potw-016',
    'potw-017',
    'potw-018',
    'potw-019',
    'potw-020',
    'potw-021',
    'potw-022',
    'potw-023',
    'potw-024',
    'potw-025',
    'potw-026',
    'potw-027',
    'potw-028',
    'potw-029',
    'potw-030',
    'potw-031',
    'potw-032',
    'potw-033',
  ]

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

      for (const badge of currentBadges) {
        if (validBadges.includes(badge)) {
          csv.push([
            timestamp.toISOString(),
            ldap,
            badge,
            "Let's Google",
            doc.id
          ])
        } else {
          console.warn(`    ${ldap} (${doc.id}) has invalid badge ${badge}`)
        }
      }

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
      console.log(contents)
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
    await authorize(require('./sheets-credentials.json'), listMajors);
    response.status(200).send('OK ' + new Date().toISOString())
})

exports.admin_dispense = functions.https.onRequest(async (request, response) => {
  if (request.query.key !== 'TwR5hjaesr53567ADFH') {
    response.status(404).send('Cannot be found')
    return;
  }
  const querySnapshot = await db.collection('users').get()
  for (const doc of querySnapshot.docs) {
    if (doc.id.indexOf('npc') > -1) {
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
