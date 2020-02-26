import * as functions from 'firebase-functions'
import { RuntimeOptions } from 'firebase-functions'
import * as admin from 'firebase-admin'
import { SHINY_LIST } from './shiny';
import { MEWTWO, MEW, LUGIA, HO_OH, GS_BALL, SHINY_CHARM } from './game-config';
import { UserDoc, HiddenItemDoc } from './db-types';
import { FieldValue } from '@google-cloud/firestore';
import { google } from 'googleapis';
const bucket = admin.storage().bucket()
const db = admin.firestore();

const fs = require('fs');
const readline = require('readline');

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
    'potw-012-shiny',
    'potw-201-a',
    'potw-201-b',
    'potw-201-c',
    'potw-201-d',
    'potw-201-e',
    'potw-201-f',
    'potw-201-g',
    'potw-201-h',
    'potw-201-i',
    'potw-201-j',
    'potw-201-k',
    'potw-201-l',
    'potw-201-m',
    'potw-201-n',
    'potw-201-o',
    'potw-201-p',
    'potw-201-q',
    'potw-201-r',
    'potw-201-s',
    'potw-201-t',
    'potw-201-u',
    'potw-201-v',
    'potw-201-w',
    'potw-201-x',
    'potw-201-y',
    'potw-201-z',
    ...SHINY_LIST.map(simple => `${simple}-shiny`)
  ]
  for (let i = 1; i <= 251; i++) {
    validBadges.push(`potw-${i.toString().padStart(3, '0')}`)
  }

  const defaultBadgesArray = []
  for (let i = 1; i <= 80; i++) {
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

      let ldapList = new Set()
      for (const badge of currentBadges) {
        if (validBadges.includes(badge)) {
          ldapList.add(badge)
        } else {
          console.warn(`    ${ldap} (${doc.id}) has invalid badge ${badge}`)
        }
      }

      // Add special badges for completing the Pokedex
      if (pokedex && pokedex.kanto === 151) {
        ldapList.add('potw-dex-kanto')
      }
      if (pokedex && pokedex.johto === 100) {
        ldapList.add('potw-dex-johto')
      }

      // Each cell cannot be more than 50K chars (5000 Pkmn?)
      csv.push([
        timestamp.toISOString(),
        ldap,
        Array.from(ldapList).join(';;'),
        'Let\'s Google'
      ])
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
        'Hidden Item'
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
  }).then(async () => {
    const data = [];
    data.push({
      range: 'Sheet1!A2:E',
      values: csv
    });

    const requestBody = {
      data,
      valueInputOption: "RAW"
    };

    const spreadsheetId = '11SNTsdTFwKniZexs6BoDEFC3WANfzByTKbHNiwwzQrk';
    sheets.spreadsheets.values.batchUpdate({
      spreadsheetId,
      requestBody
    }, () => {})
  }).catch(() => {
    throw new Error('Unable to load list of group members');
  })
}

// Run every six hours
exports.admin_sync_cron = functions.pubsub.schedule('0 */6 * * *').onRun(async (_) => {
  try {
    await authorize(require('./sheets-credentials.json'), listMajors);
  } catch (e) {
    throw new Error(e)
  }
  return 'OK ' + new Date().toISOString()
})

function getItemStats(userDocs: FirebaseFirestore.QueryDocumentSnapshot<FirebaseFirestore.DocumentData>[]) {
  const itemMap = new Map()
  userDocs.forEach(user => {
    const {items} = user.data()
    Object.keys(items).forEach(item => {
      if (itemMap.has(item)) {
        itemMap.set(item, itemMap.get(item) + items[item])
      } else {
        itemMap.set(item, items[item])
      }
    })
  })
  return itemMap
}

async function getUserDocStats() {
  // Get all users
  const querySnapshot = await db.collection('users').get()
  // Filter users to only ones that are active
  const registeredUsers = querySnapshot.docs.filter(doc => doc.id.indexOf('npc') === -1)

  const hiddenItemsLength = registeredUsers.map(user => {
    const {hiddenItemsFound} = user.data()
    return hiddenItemsFound.length || 0
  }).reduce((acc, curr) => acc + curr)

  const usersWithPokedex = registeredUsers.filter(user => user.data().pokedex !== undefined)
  const pokedexAvg = usersWithPokedex.map(user => {
    const {pokedex} = user.data()
    return pokedex.kanto + pokedex.johto
  }).reduce((acc, curr) => acc + curr) / usersWithPokedex.length
  // Return
  return {
    noUsers: registeredUsers.length,
    noHiddenItems: hiddenItemsLength,
    pokedexAvg,
    itemMap: getItemStats(registeredUsers),
    userIds: registeredUsers.map(userDoc => userDoc.id)
  }
}

async function getTradeStats() {
  const gtsSnapshot = await db.collection('gts').where('completed', '==', true).get()
  return {
    noTrades: gtsSnapshot.docs.length + 235 /* legacy */
  }
}

async function getReleaseStats(userIds) {
  const releasePromises = userIds.map(async (id) => {
    const releasedSnapshot = await db.collection('users').doc(id)
      .collection('adventureLog')
      .doc('released')
      .get()
    if (releasedSnapshot.exists) {
      return releasedSnapshot.data().count
    }
    return 0
  }) as Promise<number>[]
  const promiseResults = await Promise.all(releasePromises)
  // Summation of results
  return {
    noReleases: promiseResults.reduce((acc, curr) => acc + curr)
  }
}

async function getItemHistoryStats() {
  const itemsHistorySnapshot = await db.collection('items-history').get()
  return {
    noEggs: itemsHistorySnapshot.docs
      .filter(doc => doc.data().item === 'incubator')
      .length,
    noItems: itemsHistorySnapshot.docs.length
  }
}

async function getLotteryStats() {
  const lotterySnapshot = await db.collection('lottery').get()
  let tDraws = 0
  let tMatches = 0
  let tSum = 0
  let tGrandPrizes = 0

  lotterySnapshot.forEach((doc) => {
    const {draws, matches, sum, grandPrizes} = doc.data();
    if (draws) {
      tDraws += draws.length
    }
    if (matches) {
      tMatches += matches
    }
    if (sum) {
      tSum += sum
    }
    if (grandPrizes) {
      tGrandPrizes += grandPrizes
    }
  })
  return {
    tDraws, tMatches, tSum, tGrandPrizes
  }
}

async function getRadioQuizStats() {
  const radioQuizSnapshot = await db.collection('radioQuiz').get()
  let correct = 0
  let wrong = 0
  radioQuizSnapshot.forEach(doc => {
    correct += doc.data().correct
    wrong += doc.data().wrong
  })
  return { correct, wrong }
}

// Run every Wednesday
const adminStatsCronRuntime = {
  timeoutSeconds: 540,
  memory: '1GB'
} as RuntimeOptions
exports.admin_stats_cron = functions.runWith(adminStatsCronRuntime)
    .pubsub.schedule('0 0 */1 * 3').onRun(async _ => {
  try {
    await authorize(require('./sheets-credentials.json'), async auth => {
      const sheets = google.sheets({version: 'v4', auth});
      // go/potw-stats
      const spreadsheetId = '1Z51BqlYXeGizzw-UMSe8CIRO1_m83u66ZB60hUf9heY'
      const overviewData = await getUserDocStats()
      const tradeData = await getTradeStats()
      const releaseStats = await getReleaseStats(overviewData.userIds)
      const itemsData = await getItemHistoryStats()

      // Append to tab "Overview"
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Overview!A1:H1',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Overview!A1:H1',
          values: [[
            /* A2 */ undefined,
            /* B2 */ overviewData.noUsers,
            /* C2 */ tradeData.noTrades,
            /* D2 */ releaseStats.noReleases,
            /* E2 */ itemsData.noItems,
            /* F2 */ overviewData.noHiddenItems,
            /* G2 */ itemsData.noEggs,
            /* H2 */ overviewData.pokedexAvg,
          ]]
        }
      });

      // Append to tab "Total Item Counts"
      const itemStats = overviewData.itemMap
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Total Item Counts!A1:BI',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Total Item Counts!A1:BI',
          values: [[
            // TODO This is verbose and not maintainable. Fix.
            /* A2 */ undefined,
            /* B2 */ itemStats.get('pokeball'),
            /* C2 */ itemStats.get('greatball'),
            /* D2 */ itemStats.get('ultraball'),
            /* E2 */ itemStats.get('masterball'),
            /* F2 */ itemStats.get('safariball'),
            /* G2 */ itemStats.get('waterstone'),
            /* H2 */ itemStats.get('thunderstone'),
            /* I2 */ itemStats.get('firestone'),
            /* J2 */ itemStats.get('moonstone'),
            /* K2 */ itemStats.get('leafstone'),
            /* L2 */ itemStats.get('sunstone'),
            /* M2 */ itemStats.get('kingsrock'),
            /* N2 */ itemStats.get('metalcoat'),
            /* O2 */ itemStats.get('dragonscale'),
            /* P2 */ itemStats.get('upgrade'),
            /* Q2 */ itemStats.get('protein'),
            /* R2 */ itemStats.get('iron'),
            /* S2 */ itemStats.get('carbos'),
            /* T2 */ itemStats.get('stardust'),
            /* U2 */ itemStats.get('pearl'),
            /* V2 */ itemStats.get('nugget'),
            /* W2 */ itemStats.get('tinymushroom'),
            /* X2 */ itemStats.get('bigmushroom'),
            /* Y2 */ itemStats.get('loveball'),
            /* Z2 */ itemStats.get('moonball'),
            /* AA2 */ itemStats.get('lureball'),
            /* AB2 */ itemStats.get('fastball'),
            /* AC2 */ itemStats.get('levelball'),
            /* AD2 */ itemStats.get('heavyball'),
            /* AE2 */ itemStats.get('friendball'),
            /* AF2 */ itemStats.get('competitionball'),
            /* AG2 */ itemStats.get('pomeg'),
            /* AH2 */ itemStats.get('kelpsy'),
            /* AI2 */ itemStats.get('everstone'),
            /* AJ2 */ itemStats.get('charcoal'),
            /* AK2 */ itemStats.get('mysticwater'),
            /* AL2 */ itemStats.get('magnet'),
            /* AM2 */ itemStats.get('hardstone'),
            /* AN2 */ itemStats.get('spelltag'),
            /* AO2 */ itemStats.get('silverpowder'),
            /* AP2 */ itemStats.get('softsand'),
            /* AQ2 */ itemStats.get('blackglasses'),
            /* AR2 */ itemStats.get('poisonbarb'),
            /* AS2 */ itemStats.get('silkscarf'),
            /* AT2 */ itemStats.get('sharpbeak'),
            /* AU2 */ itemStats.get('nevermeltice'),
            /* AV2 */ itemStats.get('miracleseed'),
            /* AW2 */ itemStats.get('twistedspoon'),
            /* AX2 */ itemStats.get('dragonfang'),
            /* AY2 */ itemStats.get('blackbelt'),
            /* AZ2 */ itemStats.get('leek'),
            /* BA2 */ itemStats.get('focusband'),
            /* BB2 */ itemStats.get('luckypunch'),
            /* BC2 */ itemStats.get('thickclub'),
            /* BD2 */ itemStats.get('metalpowder'),
            /* BE2 */ itemStats.get('lightball'),
            /* BF2 */ itemStats.get('scopelens'),
            /* BG2 */ itemStats.get('brightpowder'),
            /* BH2 */ itemStats.get('leftovers'),
          ]]
        }
      })

      // Append to tab "Lottery"
      const lotteryStats = await getLotteryStats()
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Lottery!A1:E1',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Lottery!A1:E1',
          values: [[
            /* A2 */ undefined,
            /* B2 */ lotteryStats.tDraws,
            /* C2 */ lotteryStats.tMatches,
            /* D2 */ lotteryStats.tSum,
            /* E2 */ lotteryStats.tGrandPrizes
          ]]
        }
      });

      // Append to tab "Radio Quiz"
      const radioQuizStats = await getRadioQuizStats()
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Radio Quiz!A1:C1',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Radio Quiz!A1:C1',
          values: [[
            /* A2 */ undefined,
            /* B2 */ radioQuizStats.correct,
            /* C2 */ radioQuizStats.wrong,
          ]]
        }
      });
    })
  } catch (e) {
    throw new Error(e)
  }
  return 'OK ' + new Date().toISOString()
})

// Run every Wednesday
exports.admin_dispense_cron = functions.pubsub.schedule('0 0 */1 * 3').onRun(async (_) => {
  const querySnapshot = await db.collection('users').get()
  const itemUpdatePromises = []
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

    try {
      itemUpdatePromises.push(db.collection('users').doc(doc.id).update({ items }))
    } catch (e) {
      console.error(e)
    }
  }
  await Promise.all(itemUpdatePromises)
  return 'Dispensed Pokeballs'
})

async function getLdapsAndLetter(gmail, subject) {
  const ldapsMap = {}
  const threadRes = await gmail.users.threads.list({ userId: 'me', q: subject })
  if (!threadRes.data.threads) return ldapsMap
  for (let i = 0; i < threadRes.data.threads.length; i++) {
    const id = threadRes.data.threads[i].id
    const thread = await gmail.users.threads.get({ userId: 'me', id })
    const messages = thread.data.messages
    messages.forEach(message => {
      // Get the first valid letter
      if (!message.snippet || !message.snippet.match(/[A-Za-z]/)) {
        return console.error(`No snippet matching for ${message}`)
      }
      const letter = message.snippet.match(/[A-Za-z]/)[0].toLowerCase()
      // Make sure that we are in the correct email, and it's not a similar one
      const msgSubject = message.payload.headers.filter(header => header.name === "Subject")[0].value
      if (!msgSubject.includes(subject)) {
        return
      }
      // Get the LDAP
      const from = message.payload.headers.filter(header => header.name === "From")[0].value
      const ldap = from.match(/([a-z]*)@/)[1]
      console.log(ldap, ':', letter, subject)
      // Set the LDAP to the letter
      if (!!ldap) {
        ldapsMap[ldap] = letter
      }
    })
  }
  return ldapsMap
}

// Run every other day
exports.admin_unown_cron = functions.pubsub.schedule('0 0 */2 * *').onRun(async (_) => {
  // For sprites, see
  //   https://bulbapedia.bulbagarden.net/wiki/User:G50/Sprites/Normal_Front/Template/Unown

  // Core of this function:
  // (Reads through email threads to get the first _letter_ in a given email)
  //   From Fleker <fleker@google.com>  -  "A Pokemon is a cool thing."
  //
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
  const {google} = require('googleapis')

  const credentials = require('./mail-credentials.json')
  const auth = new google.auth.OAuth2(
    credentials.clientId,
    credentials.clientSecret,
    "urn:ietf:wg:oauth:2.0:oob"
  )
  auth.setCredentials(require('./mail-credentials-2.json'))
  const gmail = google.gmail({version: 'v1', auth})

  let output = ''
  const mailingListIds = {  // Update as needed
    //'potw-069': 'Bellsprout',
    //'potw-070': 'Weepinbell',
    // 'potw-071': 'Victreebel',
    // 'potw-072': 'Tentacool',
    // 'potw-073': 'Tentacruel',
    // 'potw-074': 'Geodude',
    // 'potw-075': 'Graveler',
    // 'potw-076': 'Golem',
    // 'potw-077': 'Ponyta',
    // 'potw-078': 'Rapidash',
    'potw-079': 'Slowpoke',
    'potw-080': 'Slowbro',
  }

  for (const [mailingListId, mailingListSubject] of Object.entries(mailingListIds)) {
    // Get Unown from email and store in DB
    const subject = `[Weekly Pokemon] ${mailingListSubject}`
    const ldaps = await getLdapsAndLetter(gmail, subject)
    await db.collection('unown').doc(mailingListId).set(ldaps)
  
    // Create Hidden Item
    const hiddenItemId = `unown-${mailingListId}`
    const hiddenItemDoc = await db.collection('hiddenItems').doc(hiddenItemId).get()
    if (!hiddenItemDoc.exists) {
      await db.collection('hiddenItems').doc(hiddenItemId).create({
        unown: true,
        active: true
      })
    }
    for (const [ldap, form] of Object.entries(ldaps)) {
      // Update user account
      const userDocs = await db.collection('users').where('ldap', '==', ldap).get()
      if (userDocs.docs.length === 0) {
        continue // User DNE
      }
      for (const userDoc of userDocs.docs) {
        if (userDoc.id.startsWith('npc')) continue
        output += mailingListId + ' ' + ldap + ' ' + form + '\n'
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
  }
  console.log('Synced Unown ', output)
  return 'Synced Unown\n' + output
})

// Run the first Wednesday of every month (run all first week)
exports.admin_recycle_legendaries_cron = functions.pubsub.schedule('0 0 1-7 */1 *').onRun(async (_) => {
  // Verify it is Wednesday (3).
  if (new Date().getDay() != 3) return console.error('Today is not Wednesday');

  const users = await db.collection('users').get()
  const promises = []
  for (let i = 0; i < users.docs.length; i++) {
    const doc = users.docs[i]
    let needsUpdate = false
    const {currentBadges, hiddenItemsFound} = doc.data() as UserDoc
    if (!hiddenItemsFound || !currentBadges) continue;

    if (!currentBadges.includes('potw-150') && hiddenItemsFound.includes(MEWTWO)) {
      console.info(`User ${doc.id} got rid of Mewtwo: ${MEWTWO}`)
      needsUpdate = true
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(MEWTWO), 1)
    }
    if (!currentBadges.includes('potw-151') && hiddenItemsFound.includes(MEW)) {
      console.info(`User ${doc.id} got rid of Mew: ${MEW}`)
      needsUpdate = true
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(MEW), 1)
    }
    if (!currentBadges.includes('potw-249') && hiddenItemsFound.includes(LUGIA)) {
      console.info(`User ${doc.id} got rid of Lugia: ${LUGIA}`)
      needsUpdate = true
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(LUGIA), 1)
    }
    if (!currentBadges.includes('potw-250') && hiddenItemsFound.includes(HO_OH)) {
      console.info(`User ${doc.id} got rid of Ho-Oh: ${HO_OH}`)
      needsUpdate = true
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(HO_OH), 1)
    }
    if (!currentBadges.includes('potw-251') && hiddenItemsFound.includes(GS_BALL)) {
      console.info(`User ${doc.id} got rid of Celebi: ${GS_BALL}`)
      needsUpdate = true
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(GS_BALL), 1)
    }

    if (needsUpdate) {
      promises.push(doc.ref.update({ hiddenItemsFound }))
    }
  }
  await Promise.all(promises)
  return `OK, recycled for ${promises.length} users`
})

// Run every Friday
exports.admin_shiny_charm_cron = functions.pubsub.schedule('0 0 * * 5').onRun(async (_) => {
  const users = await db.collection('users').get()
  let pokedexSum = 0
  let pokedexCount = 0

  for (let i = 0; i < users.docs.length; i++) {
    const doc = users.docs[i]
    const {pokedex, ldap, hiddenItemsFound} = doc.data() as UserDoc
    if (pokedex) {
      pokedexSum += pokedex.kanto + pokedex.johto
      pokedexCount++

      if (pokedex.kanto === 151 && pokedex.johto === 100) {
        hiddenItemsFound.push(SHINY_CHARM)
        await db.collection('users').doc(doc.id).update({ hiddenItemsFound })
        console.log(`Gave a shiny charm to ${ldap}@ ${doc.id}`)
      } else if (hiddenItemsFound.includes(SHINY_CHARM)) {
        hiddenItemsFound.splice(hiddenItemsFound.indexOf(SHINY_CHARM), 1)
        await db.collection('users').doc(doc.id).update({ hiddenItemsFound })
        console.log(`Removed a shiny charm from ${ldap}@ ${doc.id}`)
      }
    }
  }

  const avgDex = (pokedexSum / pokedexCount).toFixed(2)
  await db.collection('test').doc('shiny').update({ avgDex })
})

// Run every Wednesday
exports.admin_forbes_cron = functions.pubsub.schedule('0 0 * * 3').onRun(async() => {
  const {RATES} = require('./mart')
  
  const querySnapshot = await db.collection('users').get()
  let priceList = []

  for (let i = 0; i < querySnapshot.docs.length; i++) {
    const {ldap, items} = querySnapshot.docs[i].data()
    if (!items) continue
    let netWorth = 0
    for (const [item, count] of Object.entries(items)) {
      if (RATES[item]) {
        const itemEntry = RATES[item]
        netWorth += itemEntry.price * (count as number)
      } else {
        console.warn(`${item} is priceless!`)
      }
    }
    priceList.push({ldap, netWorth})
  }
  // Sort to get the wealthiest
  const sortedList = priceList.sort((a, b) => {
    return b.netWorth - a.netWorth
  })
  const topTen = sortedList.slice(0, 10)

  await db.collection('test').doc('forbes').set({
    peeps: topTen
  })

  return sortedList.slice(0, 10)
})

// Run every Wednesday
exports.admin_hidden_id_cleanup = functions.pubsub.schedule('0 0 * * 3').onRun(async() => {
  // This function will read in every hidden ID for every user. It will see if that ID should
  // be archived (mystery != true || active != true) and will remove from the user's main doc
  // to an adventure log
  const archiveHiddenItem: {[id: string]: boolean} = {}
  const querySnapshot = await db.collection('users').get()
  let bytesSaved = 0

  for (let i = 0; i < querySnapshot.docs.length; i++) {
    // if (querySnapshot.docs[i].id !== 'veXJXuNwZ7RsUXV6tQqWjboQOy03') continue
    const user = querySnapshot.docs[i].data() as UserDoc
    const {hiddenItemsFound} = user
    if (!hiddenItemsFound) continue
    const hiddenItemsArchive = []
    for (const hiddenItem of hiddenItemsFound) {
      if (!(hiddenItem in archiveHiddenItem)) {
        const hiddenItemDoc = await db.collection('hiddenItems').doc(hiddenItem).get()
        if (hiddenItemDoc.exists) {
          const hiddenItemData = hiddenItemDoc.data()
          archiveHiddenItem[hiddenItem] = !hiddenItemData.active && !hiddenItemData.mystery
          // console.log(hiddenItem,
          //   hiddenItemData.active,
          //   hiddenItemData.mystery, 'Archive', archiveHiddenItem[hiddenItem])
        } else {
          console.warn(`Hidden ID ${hiddenItemDoc.id} does not exist.`)
          archiveHiddenItem[hiddenItem] = false // Just in case
        }
      }
      // console.log(hiddenItem, 'Archive Decision', archiveHiddenItem[hiddenItem])
      if (archiveHiddenItem[hiddenItem]) {
        hiddenItemsArchive.push(hiddenItem)
        hiddenItemsFound.splice(hiddenItemsFound.indexOf(hiddenItem), 1)
      }
    }

    if (hiddenItemsArchive.length > 0) {
      await db.runTransaction(async (transaction) => {
        const userDoc = await transaction.get(querySnapshot.docs[i].ref)
        const adventureLog = await transaction.get(userDoc.ref
          .collection('adventureLog')
          .doc('hiddenItemsFound'))

        const userData = userDoc.data() as UserDoc
        userData.hiddenItemsFound = hiddenItemsFound
        await transaction.update(userDoc.ref, { hiddenItemsFound })
        const createNewAdventureLog = !adventureLog.exists 
            || adventureLog.data().hiddenItemsFound.length === 0
        // Post into adventure log
        if (createNewAdventureLog) {
          // Set
          await transaction.set(adventureLog.ref, {
            hiddenItemsFound: hiddenItemsArchive
          })
        } else {
          // Update
          await transaction.update(adventureLog.ref, {
            hiddenItemsFound: FieldValue.arrayUnion(...hiddenItemsArchive)
          })
        }
      })
      const bytes = hiddenItemsArchive.length * 28 // 1 char ~~ 1 bytes
      console.log(`Archived ${hiddenItemsArchive.length} items for ${user.ldap}@, saving ${bytes} B`)
      bytesSaved += bytes
    }
  }
  const res = `Hidden Item cleanup finished for the week, saving a net ${bytesSaved} bytes`
  console.log(res)
  return res
})
