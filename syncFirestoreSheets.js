const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

const fs = require('fs');
const readline = require('readline');
const {google} = require('googleapis');

// If modifying these scopes, delete token.json.
const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];
const TOKEN_PATH = 'token.json';

// Load client secrets from a local file.
fs.readFile('sheets-credentials.json', (err, content) => {
  if (err) return console.log('Error loading client secret file:', err);
  // Authorize a client with credentials, then call the Google Sheets API.
  authorize(JSON.parse(content), listMajors);
});

/**
 * Create an OAuth2 client with the given credentials, and then execute the
 * given callback function.
 * @param {Object} credentials The authorization client credentials.
 * @param {function} callback The callback to call with the authorized client.
 */
function authorize(credentials, callback) {
  const {client_secret, client_id, redirect_uris} = credentials.installed;
  const oAuth2Client = new google.auth.OAuth2(
      client_id, client_secret, redirect_uris[0]);

  // Check if we have previously stored a token.
  fs.readFile(TOKEN_PATH, (err, token) => {
    if (err) return getNewToken(oAuth2Client, callback);
    oAuth2Client.setCredentials(JSON.parse(token));
    callback(oAuth2Client);
  });
}

/**
 * Get and store new token after prompting for user authorization, and then
 * execute the given callback with the authorized OAuth2 client.
 * @param {google.auth.OAuth2} oAuth2Client The OAuth2 client to get token for.
 * @param {getEventsCallback} callback The callback for the authorized client.
 */
function getNewToken(oAuth2Client, callback) {
  const authUrl = oAuth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: SCOPES,
  });
  console.log('Authorize this app by visiting this url:', authUrl);
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  rl.question('Enter the code from that page here: ', (code) => {
    rl.close();
    oAuth2Client.getToken(code, (err, token) => {
      if (err) return console.error('Error while trying to retrieve access token', err);
      oAuth2Client.setCredentials(token);
      // Store the token to disk for later program executions
      fs.writeFile(TOKEN_PATH, JSON.stringify(token), (err) => {
        if (err) console.error(err);
        console.log('Token stored to', TOKEN_PATH);
      });
      callback(oAuth2Client);
    });
  });
}

/**
 * Prints the names and majors of students in a sample spreadsheet:
 * @see https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit
 * @param {google.auth.OAuth2} auth The authenticated Google OAuth client.
 */
function listMajors(auth) {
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
    'potw-105',
    'potw-113',
    'potw-114',
    'potw-118',
    'potw-123',
    'potw-125',
    'potw-129',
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
  ]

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
        const {ldap, currentBadges} = doc.data();
        letsGooglePlayers.add(`${ldap}@google.com`);
        console.log(`Syncing ${ldap}@ with ${currentBadges.length} badges`);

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
    });

    // Also read in a current list of members to populate the spreadsheet
    // Right now this can be done from a local CSV file
    const defaultBadges = 'potw-001;;potw-002;;potw-003;;potw-004;;potw-005;;potw-006;;potw-007;;potw-008;;potw-009;;potw-010;;potw-011;;potw-012;;potw-013;;potw-014;;potw-015;;potw-016;;potw-017;;potw-018;;potw-019;;potw-020;;potw-021';
    const fileName = '/usr/local/google/home/fleker/Downloads/pokemon-of-the-week (11).csv';
    const groupCsv = fs.readFileSync(fileName, 'utf-8');
    const groupRow = groupCsv.split('\n');
    for (const row of groupRow) {
      const cells = row.split(',');
      const email = cells[0];
      if (email === 'Members for group pokemon-of-the-week' ||
          email === 'Email address') {
            continue;
      }
      if (!letsGooglePlayers.has(email)) {
        console.log(`Syncing ${email} with ${defaultBadges.split(';;').length} badges`);
        csv.push([
          timestamp.toISOString(),
          email,
          defaultBadges,
          "Mailing List"
        ])
      }
    }

    const data = [];
        data.push({
        range: 'Sheet1!A2:E',
        values: csv
    });

    var body = {
        data: data,
        valueInputOption: "RAW"
    };
    const spreadsheetId = '11SNTsdTFwKniZexs6BoDEFC3WANfzByTKbHNiwwzQrk';
    sheets.spreadsheets.values.batchUpdate({
        spreadsheetId: spreadsheetId,
        resource: body
    });
  });
}
