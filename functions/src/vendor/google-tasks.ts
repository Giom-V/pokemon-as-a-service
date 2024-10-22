import * as functions from 'firebase-functions'
import { GROUP_BADGE_ID, MAIL_BADGES } from '../platform/game-config';
import { HiddenItemDoc, UnownDoc, Users } from '../db-types';
import { google } from 'googleapis';
import * as P from './../../../shared/src/gen/type-pokemon'
import { addPokemon } from '../users.utils'
import { RuntimeOptions } from 'firebase-functions';
import { getValidBadges } from '../../../shared/src/valid-badges';
import { Potw } from '../../../shared/src/badge2'
import {PokemonForm, PokemonId} from '../../../shared/src/pokemon/types'
import * as B3 from '../../../shared/src/badge3'
import { datastore, get } from '../../../shared/src/pokemon';
import { myPokemon } from '../../../shared/src/badge-inflate';
import tp from '../../../shared/src/gen/top-pokemon'
import { sendNotification } from '../notifications';
import { pkmn } from '../../../shared/src/sprites';
import {salamander} from '@fleker/salamander'

const admin = require('firebase-admin')
const bucket = admin.storage().bucket()
const db = salamander(admin.firestore())

// If modifying these scopes, delete token.json.
// const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

/**
 * Create an OAuth2 client with the given credentials, and then execute the
 * given callback function.
 * @param {Object} credentials The authorization client credentials.
 * @param {function} callback The callback to call with the authorized client.
 */
export async function authorize(credentials) {
  const {client_secret, client_id, redirect_uris} = credentials.installed;
  const oAuth2Client = new google.auth.OAuth2(
      client_id, client_secret, redirect_uris[0]);

  return await getNewToken(oAuth2Client);
}

export async function authorizeLegacy(credentials, callback) {
  const {client_secret, client_id, redirect_uris} = credentials.installed;
  const oAuth2Client = new google.auth.OAuth2(
      client_id, client_secret, redirect_uris[0]);
  // Get new token
  const token = require('../../../token.json')
  oAuth2Client.setCredentials(token)
  return await callback(oAuth2Client)
}

/**
 * Get and store new token after prompting for user authorization, and then
 * execute the given callback with the authorized OAuth2 client.
 * @param {google.auth.OAuth2} oAuth2Client The OAuth2 client to get token for.
 * @param {getEventsCallback} callback The callback for the authorized client.
 */
async function getNewToken(oAuth2Client) {
  const token = require('../../../token.json')
  oAuth2Client.setCredentials(token)
  await syncBadgesToSheet(oAuth2Client)
}

/**
 * Prints the names and majors of students in a sample spreadsheet:
 * @see https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit
 * @param {google.auth.OAuth2} auth The authenticated Google OAuth client.
 */
async function syncBadgesToSheet(auth) {
  const sheets = google.sheets({version: 'v4', auth});

  const timestamp = new Date();

  const validBadges = getValidBadges()

  const defaultBadgesArray: string[] = []
  for (let i = 1; i <= GROUP_BADGE_ID; i++) {
    defaultBadgesArray.push(`potw-${i.toString().padStart(3, '0')}`)
  }

  const defaultBadges = defaultBadgesArray.join(';;')

  // Read all the data from Firestore to populate CSV
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const csv: any[] = [];
  const letsGooglePlayers = new Set();

  const legendaries = Object.entries(datastore)
    .filter(([, value]) => value.rarity === 'LEGENDARY' || value.rarity === 'MYTHICAL')
    .map(([key]) => key)

  // Function has limited memory, so hold a limited number of users at a time
  const LIMIT = 450
  let lastDoc
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const querySnapshot = await (async () => {
      if (lastDoc) {
        return await db._raw.collection('users')
          .orderBy('ldap')
          .limit(LIMIT)
          .startAfter(lastDoc)
          .get()
      } else {
        return await db._raw.collection('users')
          .orderBy('ldap')
          .limit(LIMIT)
          .get()
      }
    })()
    // Update token
    lastDoc = querySnapshot.docs[querySnapshot.docs.length-1];

    querySnapshot.forEach((doc) => {
      // console.log(doc.id);
      if (doc.id.indexOf('npc') > -1) {
          // This is a virtual user, mostly used for testing and GTS
          return;
      }
      // doc.data() is never undefined for query doc snapshots
      const {ldap, customBadges, settings, pokemon} = doc.data() as Users.Doc
      if (!pokemon) return // Player has no Pokemon!
      const badges = [...myPokemon(pokemon)]
        .filter(([, c]) => c > 0)
        .map(([key]) => key) as PokemonId[]
      letsGooglePlayers.add(`${ldap}@google.com`);
      // Perform backup (async -- don't await (TODO))
      if (JSON.stringify(doc.data()).length < 1_000_000) {
        try {
          db.collection('backups')
            .doc(new Date().toDateString())
            .collection('users')
            .doc(doc.id)
            .set<Users.Doc>(doc.data() as Users.Doc)
        } catch (e) {
          console.error(`Cannot backup user ${doc.id}`, e)
        }
      } else {
        console.error(`Cannot backup user ${doc.id}: too much data`)
      }
        // Check settings
      // if (settings && settings.disableSyncTeams) {
      //   // User said explicitly to turn off this feature
      //   return
      // }
      if (!badges || !Array.isArray(badges)) {
        console.error(`User ${ldap} (${doc.id}) has broken getAllPokemon`)
        return
      }

      const ldapList = new Set()
      for (const badgeId of badges) {
        const badge = new B3.Badge(badgeId)
        badge.personality.gender = '' // No gender badges?
        const legacy = badge.toLegacyString()
        const dbl = get(legacy)!.key
        const isLegend = legendaries.includes(dbl)
        const sprite = badge.toSprite()
        if (validBadges.includes(badge.toSprite())) {
          if (settings) {
            if (settings.teamsSync === 'ALL' || settings.teamsSync === undefined) {
              ldapList.add(sprite)
            } else if (settings.teamsSync == 'SHINY' && badge.personality.shiny) {
              ldapList.add(sprite)
            } else if (settings.teamsSync === 'LEGENDARY' && isLegend) {
              ldapList.add(sprite)
            } else if (settings.teamsSync === 'SHINY_LEGENDARY' && badge.personality.shiny && isLegend) {
              ldapList.add(sprite)
            } else if (settings.teamsSync === 'RARE' && tp.c10Arr.includes(sprite)) {
              ldapList.add(sprite)
            } else if (settings.teamsSync === 'FAVORITE' && badge.defaultTags?.includes('FAVORITE')) {
              ldapList.add(sprite)
            } // else teamsSync === 'NONE' which we don't need logic to handle.
          }
        }
      }

      // Add special badges for completing the Pokédex
      customBadges?.forEach(m => ldapList.add(m))
      /*
 
      */
      // Each cell cannot be more than 50K chars (5000 Pkmn?)
      csv.push([
        timestamp.toISOString(),
        ldap,
        Array.from(ldapList).join(';;'),
        'Let\'s Google'
      ])
    });

    if (querySnapshot.docs.length < LIMIT) {
      break // Exit loop once we've iterated through everyone
    }
  }

  const hiddenItemsSnapshot = await db.collection('hiddenItems')
    .where('active', '==', true)
    .get<HiddenItemDoc>()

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
  console.info(`Processed ${letsGooglePlayers.size} players`)

  // Also read in a current list of members to populate the spreadsheet
  // Right now this can be done from Firebase-hosted CSV file added manaully
  const fileName = 'pokemon-of-the-week.csv';
  await new Promise((resolve) => {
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
            email.substring(0, email.length - 11),
            // ldap@google.com
            // ^^^^
            defaultBadges,
            "Mailing List"
          ])
        }
      }
      console.info(`Processed ${groupRow.length} mailing list rows`)
      resolve(0)
    });
  }).then(async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any[] = [];
    data.push({
      range: 'Sheet1!A2:E',
      values: csv
    });
    console.info(`Inserting CSV with ${csv.length} rows.`)

    const requestBody = {
      data,
      valueInputOption: "RAW"
    };

    const spreadsheetId = '11SNTsdTFwKniZexs6BoDEFC3WANfzByTKbHNiwwzQrk';
    // eslint-disable-next-line no-async-promise-executor
    await new Promise(async (res) => {
      await sheets.spreadsheets.values.batchUpdate({
        spreadsheetId,
        requestBody
      }, () => {
        res({})
      })
    })
  }).catch(() => {
    throw new Error('Unable to load list of group members');
  })
}

// Run every day roughly
const adminSyncCron = {
  timeoutSeconds: 540,
  memory: '2GB'
} as RuntimeOptions
export const admin_sync_cron = functions.runWith(adminSyncCron).pubsub.schedule('0 */23 * * *').onRun(async () => {
  await authorize(require('../../../sheets-credentials.json'));
  await db.collection('admin').doc('cron').update({
    adminSyncCron: Date.now()
  })
  // try {
  // } catch (e) {
  //   throw new Error(e)
  // }
  return 'OK ' + new Date().toISOString()
})


async function getLdapsAndLetter(gmail, subject) {
  const ldapsMap = {}
  const threadRes = await gmail.users.threads.list({ userId: 'me', q: `subject:"${subject}"`})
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
      const letter = (() => {
        const alpha = message.snippet.match(/[A-Za-z]/)[0].toLowerCase()
        if (message.snippet.includes('!') && Math.random() < 0.17) {
          // 1/6 chance
          return '!' // potw-201-!
        }
        if (message.snippet.includes('?') && Math.random() < 0.17) {
          // 1/6 chance
          return '?' // potw-201-?
        }
        return alpha
      })()
      // Make sure that we are in the correct email, and it's not a similar one
      const msgSubject = message.payload.headers.filter(header => header.name === "Subject")[0].value
      if (!msgSubject.includes(subject)) {
        return
      }
      // Get the LDAP
      const from = message.payload.headers.filter(header => header.name === "From")[0].value
      const ldap = from.match(/([a-z]*)@/)[1]
      // eslint-disable-next-line no-extra-boolean-cast
      if (!!ldap) {
        console.log(ldap, ':', letter, subject)
        // Set the LDAP to the letter
        ldapsMap[ldap] = letter
      }
    })
  }
  console.log('Complete map gen')
  return ldapsMap
}

/**
 * Run every other day or so
 * For sprites, see
 *   https://bulbapedia.bulbagarden.net/wiki/User:G50/Sprites/Normal_Front/Template/Unown
 *
 * Core of this function:
 * (Reads through email threads to get the first _letter_ in a given email)
 *   From Fleker <fleker@google.com>  -  "A Pokémon is a cool thing."
 * 
 *   * unown
 *     - potw-034 (Mailing list Pokémon)
 *       - fleker (ldap): 'a' (First letter used in their response)
 * 
 * This function needs to take all of the Unown fields and create a hidden item if needed
 *   * hiddenItems
 *     - unown-potw-034
 * 
 * This function then scans each LDAP and looks up their hidden items
 *   * users
 *     - (userId)
 *       - pokemon: {...}
 *       - hiddenItemsFound: [...]
 * 
 * If the user doesn't have that hidden item checked, assign them an unown as the badge
 *   addPokemon(user, `potw-201-${form}`)
 *   hiddenItemsFound.push('unown-potw-034')
 *   await userDoc.update({ pokemon, hiddenItemsFound })
 * 
 * This function will run periodically
 *
 */
export const admin_unown_cron = functions.pubsub.schedule('0 0 */3 * *').onRun(async () => {
  const {google} = require('googleapis')

  const credentials = require('../../../mail-credentials.json')
  const auth = new google.auth.OAuth2(
    credentials.clientId,
    credentials.clientSecret,
    "urn:ietf:wg:oauth:2.0:oob"
  )
  auth.setCredentials(require('../../../mail-2-credentials.json'))
  const gmail = google.gmail({version: 'v1', auth})

  let output = ''
  
  for (const [mailingListId, mailingListSubject] of Object.entries(MAIL_BADGES)) {
    // Get Unown from email and store in DB
    const subject = `[Weekly Pokémon] ${mailingListSubject}`
    const ldaps = await getLdapsAndLetter(gmail, subject)
    try {
      console.log('Get ldaps', Object.keys(ldaps).length)
      console.log(`/unown/${mailingListId}/`)
      await db.collection('unown').doc(mailingListId).set(ldaps)
      console.log('Set ldaps')
    } catch (e) {
      console.error(e)
      return
    }
  
    // Create Hidden Item
    const hiddenItemId = `unown-${mailingListId}`
    const hiddenItemDoc = await db.collection('hiddenItems').doc(hiddenItemId).get<HiddenItemDoc>()
    if (!hiddenItemDoc.exists) {
      await db.collection('hiddenItems').doc(hiddenItemId).create<UnownDoc>({
        unown: true,
        active: true,
      })
    }
    for (const [ldap, form] of Object.entries(ldaps)) {
      // Update user account
      try {
        await db.runTransaction(async () => {
          const userDocs = await db.collection('users').where('ldap', '==', ldap).get<Users.Doc>()
          if (userDocs.docs.length === 0) {
            return // User DNE
          }
            
          for (const userDoc of userDocs.docs) {
            if (userDoc.id.startsWith('npc')) continue
            output += mailingListId + ' ' + ldap + ' ' + form + '\n'
            const user = userDoc.data()
            const {hiddenItemsFound} = user
            if (!hiddenItemsFound.includes(hiddenItemId)) {
              hiddenItemsFound.push(hiddenItemId)
              const awardedUnown = Potw(P.Unown, {form: form as PokemonForm})
              const awardedUnownBadge = B3.Badge.create(awardedUnown)
              awardedUnownBadge.personality.pokeball = 'cherishball'
              addPokemon(user, awardedUnownBadge)
              console.info(`Update ${userDoc.id}`)
              // These accounts are crashing the cron.
              // They are seeing Firebase index issues.
              if ([
                'lfIHP8QAnwRRiJ0mA36goKx6f3J3',
              ].includes(userDoc.id)) continue

              await sendNotification(user, {
                title: 'You have received a rare Pokémon',
                category: 'PLAYER_EVENT',
                icon: pkmn(awardedUnownBadge.toSprite()),
                body: `An ${awardedUnownBadge.toLabel()} was deposited in your PC`,
                link: `/pokemon/collection`,
              })
              db.collection('users').doc(userDoc.id).update<Users.Doc>({
                pokemon: user.pokemon,
                hiddenItemsFound,
                notifications: user.notifications,
              })
            }
          }
        })
      } catch (e) {
        console.warn(`User ${ldap} has too many Pokemon to update`, e)
      }
    }
  }
  console.log('Synced Unown ', output)
  await db.collection('admin').doc('cron').update({
    adminUnownCron: Date.now()
  })
  return 'Synced Unown\n' + output
})

export const verifyUserEmail = (email?: string) => {
  return email && email.includes('@google.com')
}

export const obtainUsernameFromEmail = (email?: string) => {
  if (!email) throw new Error('Cannot parse undefined email')
  return email.substring(0, email.indexOf('@google.com'))
}

export const aboutInfo = {
  bugs: {
    url: 'https://buganizer.corp.google.com/issues?q=status:open%20componentid:554511',
    label: 'Buganizer component'
  },
  contact: {
    email: 'felker+pokemonoftheweek@google.com',
    label: 'Googler Nick',
    chatmisc: 'https://mail.google.com/chat/u/0/#chat/space/AAAAY8kfga8',
    chatraid: 'https://mail.google.com/chat/u/0/#chat/space/AAAA9pHq-00',
  },
  guide: {
    url: 'https://sites.google.com/corp/google.com/pokemon-lets-google/'
  },
  mailing: {
    url: 'http://g/pokemon-of-the-week'
  },
  templates: {
    location: 'https://b.corp.google.com/issues/new?component=554511&template=1397489',
    variants: 'https://b.corp.google.com/issues/new?component=554511&template=1505676',
    moves: 'https://b.corp.google.com/issues/new?component=554511&template=1505883',
    achievements: 'https://b.corp.google.com/issues/new?component=554511&template=1505547',
    events: 'https://b.corp.google.com/issues/new?component=554511&template=1663185',
  },
  quests: {
    Chonkorita: 'http://go/chonkorita',
  }
}
