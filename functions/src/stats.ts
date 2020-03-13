import * as admin from 'firebase-admin'
import * as functions from 'firebase-functions'
import { RuntimeOptions } from 'firebase-functions'
import {authorize} from './admin'
import { google } from 'googleapis';
import { SHINY_LIST_ALL } from './shiny';

const db = admin.firestore()

const itemColumns = [
  'pokeball', 'greatball', 'ultraball', 'masterball',
  'safariball', 'waterstone', 'thunderstone', 'firestone', 'moonstone',
  'leafstone', 'sunstone', 'kingsrock', 'metalcoat', 'dragonscale',
  'upgrade', 'protein', 'iron', 'carbos',
  'stardust', 'pearl', 'nugget', 'tinymushroom', 'bigmushroom',
  'loveball', 'moonball', 'lureball', 'fastball', 'levelball', 'heavyball',
  'friendball', 'competitionball',
  'pomeg', 'kelpsy',
  'everstone', 'charcoal', 'mysticwater', 'magnet', 'hardstone', 'spelltag',
  'silverpowder', 'softsand', 'blackglasses', 'poisonbarb', 'silkscarf',
  'sharpbeak', 'nevermeltice', 'miracleseed', 'twistedspoon', 'dragonfang',
  'blackbelt',
  'leek', 'focusband', 'luckypunch', 'thickclub', 'metalpowder', 'lightball',
  'scopelens', 'brightpowder', 'leftovers', 'quickclaw', 'amuletcoin',
  'oran', 'sitrus', 'cheri', 'chesto', 'rawst', 'aspear', 'pecha', 'lum',
  'tm-Hyper Beam', 'tr-String Shot',
]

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

const pokeColumns = []
for (let i = 1; i <= 251; i++) {
  pokeColumns.push(`potw-${i.toString().padStart(3, '0')}`)
}
for (let i = 97; i <= 122; i++) {
  // Unown A - Z
  pokeColumns.push(`potw-201-${String.fromCharCode(i)}`)
}

const pokemonFormTypes = ['', '-shiny']
for (let i = 97; i <= 122; i++) {
  // Unown A - Z
  pokemonFormTypes.push(`-${String.fromCharCode(i)}`)
}

function getCurrentBadges(userDocs: FirebaseFirestore.QueryDocumentSnapshot<FirebaseFirestore.DocumentData>[]) {
  const pokeMap = new Map()
  userDocs.forEach(user => {
    const {currentBadges} = user.data()
    currentBadges.forEach(badge => {
      if (pokeMap.has(badge)) {
        pokeMap.set(badge, pokeMap.get(badge) + 1)
      } else {
        pokeMap.set(badge, 1)
      }
    })
  })
  return pokeMap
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
    pokemonMap: getCurrentBadges(registeredUsers),
    userIds: registeredUsers.map(userDoc => userDoc.id)
  }
}

async function getTradeStats(date) {
  const gtsSnapshot = await db.collection('gts')
    .where('completed', '==', true)
    .where('timestampCompleted', '>', date)
    .get()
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

async function getItemHistoryStats(date) {
  const itemsHistorySnapshot = await db.collection('items-history')
    .where('timestamp', '>', date)
    .get()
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

const battleBoxCols = [
  'potw-003', 'potw-006', 'potw-009', 'potw-010', 'potw-012', 'potw-015',
  'potw-018', 'potw-020', 'potw-022', 'potw-024', 'potw-026', 'potw-028',
  'potw-031', 'potw-034', 'potw-036', 'potw-038', 'potw-040', 'potw-042',
  'potw-045', 'potw-047', 'potw-049', 'potw-051', 'potw-053', 'potw-055',
  'potw-057', 'potw-059', 'potw-062', 'potw-065', 'potw-068', 'potw-071',
  'potw-073', 'potw-076', 'potw-078', 'potw-080', 'potw-082', 'potw-083',
  'potw-085', 'potw-087', 'potw-089', 'potw-091', 'potw-094', 'potw-095',
  'potw-097', 'potw-099', 'potw-101', 'potw-103', 'potw-105', 'potw-106',
  'potw-107', 'potw-108', 'potw-110', 'potw-112', 'potw-113', 'potw-114',
  'potw-115', 'potw-117', 'potw-119', 'potw-121', 'potw-122', 'potw-123',
  'potw-124', 'potw-125', 'potw-126', 'potw-127', 'potw-128', 'potw-130',
  'potw-131', 'potw-134', 'potw-135', 'potw-136', 'potw-137', 'potw-139',
  'potw-141', 'potw-142', 'potw-143', 'potw-144', 'potw-145', 'potw-146',
  'potw-149', 'potw-151', 'potw-154', 'potw-157', 'potw-160', 'potw-162',
  'potw-164', 'potw-166', 'potw-168', 'potw-169', 'potw-171', 'potw-176',
  'potw-178', 'potw-181', 'potw-182', 'potw-184', 'potw-185', 'potw-186',
  'potw-189', 'potw-190', 'potw-192', 'potw-193', 'potw-195', 'potw-196',
  'potw-197', 'potw-198', 'potw-199', 'potw-200', 'potw-201', 'potw-203',
  'potw-205', 'potw-206', 'potw-207', 'potw-208', 'potw-210', 'potw-211',
  'potw-212', 'potw-213', 'potw-214', 'potw-215', 'potw-217', 'potw-219',
  'potw-221', 'potw-222', 'potw-224', 'potw-225', 'potw-226', 'potw-227',
  'potw-229', 'potw-230', 'potw-232', 'potw-233', 'potw-234', 'potw-235',
  'potw-237', 'potw-241', 'potw-242', 'potw-243', 'potw-244', 'potw-245',
  'potw-248', 'potw-249', 'potw-250', 'potw-251'
]

async function getBattleBoxStats(after) {
   // Calculate usage just for the given week
  const battleSnapshot = await db.collection('battleBox')
    .where('timestamp', '>', after)
    .get()
  const usage = new Map()

  battleSnapshot.forEach((doc) => {
    const {species} = doc.data();
    if (usage.has(species)) {
      usage.set(species, usage.get(species) + 1)
    } else {
      usage.set(species, 1)
    }
  })
  // Sort
  const battleBoxUsage = new Map([...usage.entries()].sort())
  return {
    battleBoxUsage
  }
}

async function getBattleStadiumStats(after) {
   // Calculate usage just for the given week
  const battleSnapshot = await db.collection('battleStadium')
    .where('timestamp', '>', after)
    .get()
  const usage = new Map()

  battleSnapshot.forEach((doc) => {
    const {species} = doc.data();
    species.forEach(specie => {
      if (usage.has(specie)) {
        usage.set(specie, usage.get(specie) + 1)
      } else {
        usage.set(specie, 1)
      }
    })
  })
  // Sort
  const battleStadiumUsage = new Map([...usage.entries()].sort())
  return {
    battleStadiumUsage
  }
}

async function getDayCareStats(after) {
  // Calculate usage just for the given week
 const dayCareSnapshot = await db.collection('dayCare')
   .where('timestamp', '>', after)
   .get()
 const usage = new Map()

 dayCareSnapshot.forEach((doc) => {
   const {fatherSpeciesId} = doc.data();
   if (usage.has(fatherSpeciesId)) {
     usage.set(fatherSpeciesId, usage.get(fatherSpeciesId) + 1)
   } else {
     usage.set(fatherSpeciesId, 1)
   }
 })
 // Sort
 const dayCareUsage = new Map([...usage.entries()].sort())
 return {
   dayCareUsage
 }
}

// Run every Wednesday
const adminStatsCronRuntime = {
  timeoutSeconds: 540,
  memory: '1GB'
} as RuntimeOptions
exports.admin_stats_cron = functions.runWith(adminStatsCronRuntime)
    .pubsub.schedule('0 0 */1 * 3').onRun(async _ => {

  const AFTER = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7);
  console.log('AFTER', AFTER)

  try {
    await authorize(require('./sheets-credentials.json'), async auth => {
      const sheets = google.sheets({version: 'v4', auth});
      // go/potw-stats
      const spreadsheetId = '1Z51BqlYXeGizzw-UMSe8CIRO1_m83u66ZB60hUf9heY'
      const overviewData = await getUserDocStats()
      console.log('Got overview data')
      const tradeData = await getTradeStats(AFTER)
      console.log('Got trade stats')
      const releaseStats = await getReleaseStats(overviewData.userIds)
      console.log('Got release stats')
      const itemsData = await getItemHistoryStats(AFTER)
      console.log('Got item stats')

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
      console.log('Appended to Overview')

      // FIXME
      // Append to tab "Total Item Counts"
      const itemStats = overviewData.itemMap
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Total Item Counts!A1:BP',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Total Item Counts!A1:BP',
          values: [[
            /* A2 */ undefined,
            ...itemColumns.map(item =>
              itemStats.get(item) || 0
            )
          ]]
        }
      })
      console.log(...itemColumns.map(item =>
        itemStats.get(item) || 0
      ))
      console.log('Appended to Total Item Counts')

      // Append to tab "Total Pokemon Counts"
      const pokemonStats = overviewData.pokemonMap
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Total Pokemon Counts!A1:JR',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Total Pokemon Counts!A1:JR',
          values: [[
            /* A2 */ undefined,
            ...pokeColumns.map(item => {
              let sum = 0
              pokemonFormTypes.forEach(form => {
                if (pokemonStats.has(`${item}${form}`)) {
                  sum += pokemonStats.get(`${item}${form}`)
                }
              })
              return sum
            })
          ]]
        }
      })
      console.log('Appended to Total Pokemon Counts')

      // Append to tab "Day Care"
      const {dayCareUsage} = await getDayCareStats(AFTER)
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Day Care!A1:JR',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Day Care!A1:JR',
          values: [[
            /* A2 */ undefined,
            ...pokeColumns.map(item => {
              let sum = 0
              pokemonFormTypes.forEach(form => {
                if (dayCareUsage.has(`${item}${form}`)) {
                  sum += dayCareUsage.get(`${item}${form}`)
                }
              })
              return sum
            })
          ]]
        }
      })
      console.log('Appended to Day Care')

      // FIXME
      // Append to tab "Shiny Pokemon"
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Shiny Pokemon!A1:BL',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Shiny Pokemon!A1:BL',
          values: [[
            undefined,
            ...SHINY_LIST_ALL.map(item =>
              pokemonStats.get(`${item}-shiny`) || 0
            )
          ]]
        }
      })
      console.log(...SHINY_LIST_ALL.map(item =>
        pokemonStats.get(`${item}-shiny`) || 0
      ))
      console.log('Appended to Shiny Pokemon')

      // Append to tab "Battle Box"
      const {battleBoxUsage} = await getBattleBoxStats(AFTER)
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Battle Box!A1:BL',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Battle Box!A1:BL',
          values: [[
            undefined,
            ...battleBoxCols
              .map(item => {
                let sum = 0
                pokemonFormTypes.forEach(form => {
                  if (battleBoxUsage.has(`${item}${form}`)) {
                    sum += battleBoxUsage.get(`${item}${form}`)
                  }
                })
                return sum
              })
          ]]
        }
      })
      console.log('Appended to Battle Box')

      // Append to tab "Battle Stadium"
      const {battleStadiumUsage} = await getBattleStadiumStats(AFTER)
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Battle Stadium!A1:BL',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Battle Stadium!A1:BL',
          values: [[
            undefined,
            ...battleBoxCols
              .map(item => {
                let sum = 0
                pokemonFormTypes.forEach(form => {
                  if (battleStadiumUsage.has(`${item}${form}`)) {
                    sum += battleStadiumUsage.get(`${item}${form}`)
                  }
                })
                return sum
              })
          ]]
        }
      })
      console.log('Appended to Battle Stadium')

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
      console.log('Appended to Lottery')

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
      })
      console.log('Appended to Radio Quiz')
    })
  } catch (e) {
    throw e
  }
  return 'OK ' + new Date().toISOString()
})
