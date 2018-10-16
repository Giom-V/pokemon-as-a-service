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
            csv.push([
                timestamp.toISOString(),
                ldap,
                badge,
                "Let's Google"
            ])
        }
    });

    // Also read in a current list of members to populate the spreadsheet
    // Right now this can be done from a local CSV file
    const defaultBadges = 'potw-001;;potw-002;;potw-003;;potw-004;;potw-005;;potw-006;;potw-007;;potw-008;;potw-009';
    const fileName = '/usr/local/google/home/fleker/Downloads/pokemon-of-the-week (3).csv';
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
        range: 'Sheet1!A2:D',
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