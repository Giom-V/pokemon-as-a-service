import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { GROUP_BADGE_ID, MAIL_BADGES } from './game-config';
import { LEGENDARY_ITEM_QUESTS, SHINY_CHARM, } from './../../shared/src/quests'
import { HiddenItemDoc, UnownDoc, Users } from './db-types';
import { FieldValue } from '@google-cloud/firestore';
import { google } from 'googleapis';
import * as P from './../../shared/src/type-pokemon'
import { addPokemon, awardItem, calculateNetWorth } from './users.utils'
import {salamander, SalamanderRef} from '@fleker/salamander'
import { RuntimeOptions } from 'firebase-functions';
import { getValidBadges } from './../../shared/src/valid-badges';
import { Potw } from './../../shared/src/badge2'
import {PokemonForm, PokemonId} from './../../shared/src/pokemon/types'
import { optionallyRecycle } from './recycler';
import * as B3 from './../../shared/src/badge3'
import { getAllPokemon } from '../../shared/src/badge-inflate';
import { datastore, get } from '../../shared/src/pokemon';
import tp from '../../shared/src/top-pokemon'
import { sendNotification } from './notifications';
import { isBerryHarvestable, parsePlot } from '../../shared/src/farming';
import { pkmn } from '../../shared/src/sprites';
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
  const token = require('../../token.json')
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
  const token = require('../../token.json')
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
  const csv: any[] = [];
  const letsGooglePlayers = new Set();

  const legendaries = Object.entries(datastore)
    .filter(([key, value]) => value.rarity === 'LEGENDARY' || value.rarity === 'MYTHICAL')
    .map(([key, value]) => key)

  // Function has limited memory, so hold a limited number of users at a time
  const LIMIT = 300
  let lastDoc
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
      const {ldap, momaBadges, settings, pokemon} = doc.data() as Users.Doc
      if (!pokemon) return // Player has no Pokemon!
      const badges = Object.entries(pokemon)
        .filter(([key, c]) => c > 0)
        .map(([key, _]) => key) as PokemonId[]
      letsGooglePlayers.add(`${ldap}@google.com`);
      // Perform backup (async -- don't await (TODO))
      db.collection('backups')
        .doc(new Date().toDateString())
        .collection('users')
        .doc(doc.id)
        .set<Users.Doc>(doc.data() as Users.Doc)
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
        } else if (badge.id < 649) {
          console.warn(`    ${ldap} (${doc.id}) has invalid badge ${badge}`)
        }
      }

      // Add special badges for completing the Pokédex
      momaBadges?.forEach(m => ldapList.add(m))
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
  memory: '1GB'
} as RuntimeOptions
export const admin_sync_cron = functions.runWith(adminSyncCron).pubsub.schedule('0 */23 * * *').onRun(async () => {
  await authorize(require('../../sheets-credentials.json'));
  await db.collection('admin').doc('cron').update({
    adminSyncCron: Date.now()
  })
  // try {
  // } catch (e) {
  //   throw new Error(e)
  // }
  return 'OK ' + new Date().toISOString()
})

// Run every Wednesday
const adminDispenseCron = {
  timeoutSeconds: 540,
  memory: '1GB'
} as RuntimeOptions
export const admin_dispense_cron = functions.runWith(adminDispenseCron).pubsub.schedule('0 0 */1 * 3').onRun(async () => {
  // Function has 1 GB memory, so can hold a limited number of users at a time
  await forEveryUser(['items.pokeball', '<', 200], async (_, ref) => {
    try {
      await db.runTransaction(async t => {
        const doc = await t.get<Users.Doc>(ref)
        const user = doc.data()
        t.update<Users.DbDoc>(ref, {
          'items.pokeball': FieldValue.increment(5),
        })
        if (calculateNetWorth(user) < 1000) {
          // Additional booster for new players
          t.update<Users.DbDoc>(ref, {
            'items.greatball': FieldValue.increment(3)
          })
        }
        if (calculateNetWorth(user) < 100) {
          // Additional booster for new players
          t.update<Users.DbDoc>(ref, {
            'items.ultraball': FieldValue.increment(3)
          })
        }
        sendNotification(user, {
          category: 'ITEM_DISPENSE',
          title: "Here are some PokéBalls on the house.",
          body: 'You can use these to catch more Pokémon.',
          link: '',
          icon: 'images/sprites/items/potw-item-pokeball.png',
        })
        t.update<Users.Doc>(ref, {
          notifications: user.notifications,
        })
      })
    } catch (e) {
      console.error(`Cannot dispense user ${_.ldap}: ${e}`)
    }
  })
  await db.collection('admin').doc('cron').update({
    adminDispenseCron: Date.now()
  })
  return 'Dispensed Poké Balls'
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

  const credentials = require('../../mail-credentials.json')
  const auth = new google.auth.OAuth2(
    credentials.clientId,
    credentials.clientSecret,
    "urn:ietf:wg:oauth:2.0:oob"
  )
  auth.setCredentials(require('../../mail-2-credentials.json'))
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

// Run the first day of each month
const adminRecycleLegendariesCron = {
  timeoutSeconds: 540,
  memory: '2GB'
} as RuntimeOptions
export const admin_recycle_legendaries_cron = functions.runWith(adminRecycleLegendariesCron)
    .pubsub.schedule('0 0 1 */1 *').onRun(async () => {

  let recycles = 0

  await forEveryUser(async (user, ref) => {
    const {ldap} = user
    let {hiddenItemsFound} = user
    const {items} = user
    if (!hiddenItemsFound) return;
    const recycleRes = optionallyRecycle(hiddenItemsFound, getAllPokemon(user), items)
    hiddenItemsFound = recycleRes.hiddenItemsFound
    const needsUpdate = recycleRes.needsUpdate

    // FIXME: It makes little sense to run this query twice,
    // but it allow for data consistency
    if (needsUpdate) {
      try {
        console.info(`Ref ${ref.id} (${ldap}) needs update`)
        console.log('    - fetch')
        const userDoc = await ref.get<Users.Doc>()
        const recycleRes = optionallyRecycle(hiddenItemsFound, getAllPokemon(userDoc.data()), items)
        console.log('    - get hif')
        await ref.update<Users.Doc>({
          hiddenItemsFound: recycleRes.hiddenItemsFound
        })
        console.log('    - complete update')
        // await db.runTransaction(async t => {
        //   console.log('    - fetch')
        //   const userDoc = await t.get<Users.Doc>(ref)
        //   const recycleRes = optionallyRecycle(hiddenItemsFound, getAllPokemon(userDoc.data()), items)
        //   console.log('    - get hif')
        //   await ref.update<Users.Doc>({
        //     hiddenItemsFound: recycleRes.hiddenItemsFound
        //   })
        //   console.log('    - complete update')
        // })
      } catch (e) {
        console.error(`Cannot recycle for ${ldap}: ${e}`)
      }
      console.info(`Ref ${ref.id} (${ldap}) updated`)
      recycles++
    }
  })
  
  console.log(`OK, recycled for ${recycles} users`)
  await db.collection('admin').doc('cron').update({
    adminRecycleLegendariesCron: Date.now()
  })
  return `OK, recycled for ${recycles} users`
})

// Run every Friday, 3am
export const admin_shiny_charm_cron = functions.pubsub.schedule('0 3 * * 5').onRun(async (_) => {
  const users = await db.collection('users').get<Users.Doc>()
  let pokedexSum = 0
  let pokedexCount = 0

  for (let i = 0; i < users.docs.length; i++) {
    const doc = users.docs[i]
    const {pokedex, ldap, hiddenItemsFound} = doc.data()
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
const adminForbesCronRuntime = {
  timeoutSeconds: 540,
  memory: '1GB'
} as RuntimeOptions
export const admin_forbes_cron = functions.runWith(adminForbesCronRuntime)
    .pubsub.schedule('0 0 * * 3').onRun(async() => {
  
  const priceList: any[] = []
  await forEveryUser((user, ref) => {
    const {ldap, items} = user
    if (!items) return
    const netWorth = calculateNetWorth(user)
    priceList.push({ldap, netWorth, id: ref.id})
  })

  // Sort to get the wealthiest
  const sortedList = priceList.sort((a, b) => {
    return b.netWorth - a.netWorth
  })
  const topTen = sortedList.slice(0, 10)

  await db.collection('test').doc('forbes').set({
    peeps: topTen
  })

  await db.collection('admin').doc('cron').update({
    adminForbesCron: Date.now()
  })
  return sortedList.slice(0, 10)
})

// Run every Wednesday
export const admin_hidden_id_cleanup = functions.pubsub.schedule('0 0 * * 3').onRun(async() => {
  // This function will read in every hidden ID for every user. It will see if that ID should
  // be archived (mystery != true || active != true) and will remove from the user's main doc
  // to an adventure log
  const archiveHiddenItem: {[id: string]: boolean} = {}
  const legendaryQuests = LEGENDARY_ITEM_QUESTS.map(q => q.docId)
  let bytesSaved = 0
  
  await forEveryUser(async (user, ref) => {
    const {hiddenItemsFound} = user
    if (!hiddenItemsFound) return
    const hiddenItemsArchive: string[] = []
    for (let i = hiddenItemsFound.length - 1; i >= 0; i--) {
      const hiddenItem = hiddenItemsFound[i]
      if (!(hiddenItem in archiveHiddenItem)) {
        const hiddenItemDoc = await db.collection('hiddenItems').doc(hiddenItem).get<HiddenItemDoc>()
        if (hiddenItemDoc.exists) {
          const hiddenItemData = hiddenItemDoc.data()
          archiveHiddenItem[hiddenItem] = !hiddenItemData.active && !hiddenItemData.mystery
          console.log(hiddenItem, archiveHiddenItem[hiddenItem])
        } else if (legendaryQuests.includes(hiddenItem)) {
          // Do nothing
          archiveHiddenItem[hiddenItem] = false // Just in case
          console.log(hiddenItem, 'legendary')
        } else {
          archiveHiddenItem[hiddenItem] = false // Just in case
          console.log(hiddenItem, 'misc')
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
        const alRef = ref
          .collection('adventureLog')
          .doc('hiddenItemsFound')
        const adventureLog = await transaction.get<any>(alRef)

        user.hiddenItemsFound = hiddenItemsFound
        await transaction.update(ref, { hiddenItemsFound })
        const createNewAdventureLog = !adventureLog.exists 
            || adventureLog.data().hiddenItemsFound.length === 0
        // Post into adventure log
        if (createNewAdventureLog) {
          // Set
          await transaction.set<any>(alRef, {
            hiddenItemsFound: hiddenItemsArchive
          })
        } else {
          // Update
          await transaction.update<any>(alRef, {
            hiddenItemsFound: FieldValue.arrayUnion(...hiddenItemsArchive)
          })
        }
      })
      const bytes = hiddenItemsArchive.length * 28 // 1 char ~~ 1 bytes
      console.log(`Archived ${hiddenItemsArchive.length} items for ${user.ldap}@, saving ${bytes} B`)
      bytesSaved += bytes
    }
  })
  const res = `Hidden Item cleanup finished for the week, saving a net ${bytesSaved} bytes`
  console.log(res)
  await db.collection('admin').doc('cron').update({
    adminHiddenIdCleanup: Date.now()
  })
  return res
})

export const about_info = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('not-found', '')
  }
  const {uid} = context.auth!
  if (!uid) {
    throw new functions.https.HttpsError('not-found', '')
  }

  return {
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
})

type IterativeCallback = (user: Users.Doc, ref: SalamanderRef) => void

/**
 * Run a set of behavior on all users in an iterative approach.
 * This cuts down on in-memory at any given time, as only 300 are acted upon.
 *
 * @param callback Logic to run on a subset of users
 */
export async function forEveryUser(callback: IterativeCallback | any[], altCallback?: IterativeCallback) {
  const rdb = db._raw
  const LIMIT = 150
  let lastDoc: FirebaseFirestore.QueryDocumentSnapshot<FirebaseFirestore.DocumentData>
  while (true) {
    const query = (() => {
      let q = rdb.collection('users') as any
      if (Array.isArray(callback)) {
        // Limit our query before advancing
        q = q.where(callback[0], callback[1], callback[2])
      }
      if (lastDoc!) {
        console.log('New iteration: start after', lastDoc!.id)
        return q
          // .orderBy('ldap')

          .startAfter(lastDoc!)
          .limit(LIMIT)
      } else {
        return q
        .limit(LIMIT)
      }
    })()

    const querySnapshot = await query.get()
    // Update token
    lastDoc = querySnapshot.docs[querySnapshot.docs.length-1];

    for (let i = 0; i < querySnapshot.size; i++) {
      const doc = querySnapshot.docs[i]
      // console.log(doc.id);
      if (doc.id.indexOf('npc') > -1) {
          // This is a virtual user, mostly used for testing and GTS
          continue;
      }
      if (Array.isArray(callback)) {
        await altCallback!(doc.data() as Users.Doc, new SalamanderRef(doc.ref))
      } else {
        await callback(doc.data() as Users.Doc, new SalamanderRef(doc.ref))
      }
    }

    if (querySnapshot.docs.length < LIMIT) {
      break // Exit loop once we've iterated through everyone
    }
  }
}

// Run every Wednesday
const adminNotifyCron = {
  timeoutSeconds: 540,
  memory: '1GB'
} as RuntimeOptions
// Fifteen past every hour
export const admin_notify_cron = functions.runWith(adminNotifyCron).pubsub.schedule('15 */1 * * *').onRun(async () => {
  // Notify when berries are ready
  await forEveryUser(['berryPlots', '>', 0], async (_, ref) => {
    try {
      await db.runTransaction(async t => {
        const doc = await t.get<Users.Doc>(ref)
        const user = doc.data()
        // Only send an explicit notification if not already
        // This means a notification might be outdated by the time the user
        // takes action on it.
        // Right now, as `sendNotification` does both in-app and FCM
        // notifications, we cannot update a notification.
        if (!user.berryPlanted) return
        const hasFarmNotification = user.notifications?.find(n => n.link === '/base/farm')
        if (hasFarmNotification) return
        let plotsReady = 0
        let firstBerry
        user.berryPlanted?.forEach(bp => {
          const parsedPlot = parsePlot(bp)
          if (!parsedPlot) return
          if (!firstBerry) {
            firstBerry = parsedPlot.item
          }
          if (isBerryHarvestable(parsedPlot.item, parsedPlot.harvest, parsedPlot.fertilizer)) {
            plotsReady++
          }
        })
        if (plotsReady === 0) return
        const plotTitle = (() => {
          if (plotsReady === 1) {
            return `is one berry plot`
          }
          return `are ${plotsReady} berry plots`
        })()
        sendNotification(user, {
          category: 'PLAYER_EVENT',
          title: `There ${plotTitle} ready to harvest`,
          body: 'Visit your Berry Farm and see what you have collected.',
          link: '/base/farm',
          icon: `images/sprites/berries/${firstBerry}.png`,
        })
        t.update<Users.Doc>(ref, {
          notifications: user.notifications,
        })
      })
    } catch (e) {
      console.error(`Cannot read user ${_.ldap}: ${e}`)
    }
  })

  // Notify when eggs are ready
  // Cannot query whether there are eggs actively laid
  // (see https://stackoverflow.com/questions/55287819/query-firebase-for-documents-that-contain-an-array-of-length-0)
  // but we can limit to at least anyone who has ever had an egg.
  await forEveryUser(['eggsLaid', '>', 0], async (_, ref) => {
    try {
      await db.runTransaction(async t => {
        const doc = await t.get<Users.Doc>(ref)
        const user = doc.data()
        if (!user.eggs || user.eggs.length === 0) return
        // Only send an explicit notification if not already
        // This means a notification might be outdated by the time the user
        // takes action on it.
        // Right now, as `sendNotification` does both in-app and FCM
        // notifications, we cannot update a notification.
        const hasEggNotification = user.notifications?.find(n => n.link === '/pokemon/eggs')
        if (hasEggNotification) return
        const countHatching = user.eggs.filter(egg => {
          // Don't support `egg.laid`
          if (egg.hatch) {
            return Math.floor((Date.now()/1000)) > egg.hatch
          }
          return false
        }).length
        if (countHatching === 0) return
        const eggTitle = (() => {
          if (countHatching === 1) {
            return `is one egg`
          }
          return `are ${countHatching} eggs`
        })()
        sendNotification(user, {
          category: 'PLAYER_EVENT',
          title: `There ${eggTitle} ready to hatch`,
          body: 'Visit your Eggs page and be ready to welcome them.',
          link: '/pokemon/eggs',
          // Generic egg icon, won't change for Phione-only action
          icon: `images/sprites/potw-egg-g2.png`,
        })
        t.update<Users.Doc>(ref, {
          notifications: user.notifications,
        })
      })
    } catch (e) {
      console.error(`Cannot read user ${_.ldap}: ${e}`)
    }
  })
  await db.collection('admin').doc('cron').update({
    adminNotifyCron: Date.now()
  })
  return 'Notified users of in-game actions'
})

