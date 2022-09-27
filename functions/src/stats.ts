import * as admin from 'firebase-admin'
import * as functions from 'firebase-functions'
import { RuntimeOptions } from 'firebase-functions'
import {authorizeLegacy} from './admin'
import { google } from 'googleapis';
import { SHINY_LIST_ALL } from '../../shared/src/shiny';
import { BATTLE_TIERS } from '../../shared/src/battle-tiers';
import { getAllPokemon } from '../../shared/src/badge-inflate';
import { Users } from './db-types';

const db = admin.firestore()

const itemColumns = [
  'pokeball', 'greatball', 'ultraball', 'masterball',
  'safariball', 'waterstone', 'thunderstone', 'firestone', 'moonstone',
  'leafstone', 'sunstone', 'kingsrock', 'metalcoat', 'dragonscale',
  'upgrade', 'protein', 'iron', 'carbos',
  'stardust', 'pearl', 'bigpearl', 'starpiece', 'nugget',
  'tinymushroom', 'bigmushroom', 'redshard', 'greenshard', 'blueshard', 'yellowshard', 'heartscale',
  'loveball', 'moonball', 'lureball', 'fastball', 'levelball', 'heavyball',
  'friendball', 'competitionball',
  'premierball', 'diveball', 'netball', 'nestball', 'luxuryball', 'repeatball',
  'pomeg', 'kelpsy',
  'everstone', 'charcoal', 'mysticwater', 'magnet', 'hardstone', 'spelltag',
  'silverpowder', 'softsand', 'blackglasses', 'poisonbarb', 'silkscarf',
  'sharpbeak', 'nevermeltice', 'miracleseed', 'twistedspoon', 'dragonfang',
  'blackbelt',
  'leek', 'focusband', 'luckypunch', 'thickclub', 'metalpowder', 'lightball',
  'scopelens', 'brightpowder', 'leftovers', 'quickclaw', 'amuletcoin',
  'oran', 'sitrus', 'cheri', 'chesto', 'rawst', 'aspear', 'pecha', 'lum',
  'leppa', 'persim',
  'seaincense', 'laxincense',
  'raidpass', 'wishingpiece',
  'expcandyxs', 'expcandys', 'expcandym', 'expcandyl', 'expcandyxl', 'rarecandy',
  'prismscale', 'deepseatooth', 'deepseascale',
  'tm-Hyper Beam', 'tr-String Shot',
]

function getItemStats(userDocs: FirebaseFirestore.QueryDocumentSnapshot<FirebaseFirestore.DocumentData>[]) {
  const itemMap = new Map()
  userDocs.forEach(user => {
    const {items} = user.data()
    Object.keys(items).forEach(item => {
      if (itemMap.has(item)) {
        itemMap.set(item, parseInt(itemMap.get(item)) + parseInt(items[item]))
      } else {
        itemMap.set(item, parseInt(items[item]))
      }
    })
  })
  return itemMap
}

const pokeColumns: string[] = []
for (let i = 1; i <= 386; i++) {
  pokeColumns.push(`potw-${i.toString().padStart(3, '0')}`)
}
for (let i = 97; i <= 122; i++) {
  // Unown A - Z
  pokeColumns.push(`potw-201-${String.fromCharCode(i)}`)
}
pokeColumns.push('potw-201-!', 'potw-201-?')

const pokemonFormTypes = ['', '-shiny', '-var1', '-shiny-var1']
for (let i = 97; i <= 122; i++) {
  // Unown A - Z
  pokemonFormTypes.push(`-${String.fromCharCode(i)}`)
}
pokemonFormTypes.push('-!', '-?')

function getPlayerBadges(userDocs: FirebaseFirestore.QueryDocumentSnapshot<FirebaseFirestore.DocumentData>[]) {
  const pokeMap = new Map()
  userDocs.forEach(user => {
    const playerBadges = getAllPokemon(user.data() as Users.Doc)
    playerBadges.forEach(badge => {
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
    pokemonMap: getPlayerBadges(registeredUsers),
    userIds: registeredUsers.map(userDoc => userDoc.id)
  }
}

async function getTradeStats(date) {
  const gtsSnapshot = await db.collection('gts')
    .where('completed', '==', true)
    .where('timestampCompleted', '>', date)
    .get()
  return {
    noTrades: gtsSnapshot.docs.length
  }
}

async function getRaidStats(date) {
  const raidSnapshot = await db.collection('raids')
    .where('state', '==', 1)
    .where('timestamp', '>', date)
    .get()
  return {
    noRaids: raidSnapshot.docs.length
  }
}

async function getReleaseStats(userIds) {
  const releasePromises = userIds.map(async (id) => {
    const releasedSnapshot = await db.collection('users').doc(id)
      .collection('adventureLog')
      .doc('released')
      .get()
    if (releasedSnapshot.exists) {
      return releasedSnapshot.data()!.count
    }
    return 0
  }) as Promise<number>[]
  const promiseResults = await Promise.all(releasePromises)
  // Summation of results
  return {
    noReleases: promiseResults.reduce((acc, curr) => acc + curr)
  }
}

async function getItemHistoryStats(date: Date) {
  const itemsHistorySnapshot = await db.collection('items-history')
    .where('timestamp', '>', date)
    .get()
  console.log('Complete item history get')
  return {
    noEggs: itemsHistorySnapshot.docs
      .filter(doc => doc.data().item === 'incubator')
      .length,
    noItems: itemsHistorySnapshot.docs.length
  }
}

async function getLotteryStats() {
  const lotterySnapshot: Promise<FirebaseFirestore.DocumentSnapshot<FirebaseFirestore.DocumentData>>[] = []
  for (let i = 0; i < 7; i++) {
    // Add each day of last week
    const date = new Date(Date.now() - 1000 * 60 * 60 * 24 * i)
    const lottoDbId = date.toISOString().substr(0, 10)
    lotterySnapshot.push(db.collection('lottery').doc(lottoDbId).get())
  }
  const lotteryData = await Promise.all(lotterySnapshot)
  let tDraws = 0
  let tMatches = 0
  let tSum = 0
  let tGrandPrizes = 0
  const wauSet = new Set()

  lotteryData.forEach((doc) => {
    const {draws, matches, sum, grandPrizes} = doc.data()!;
    if (draws) {
      tDraws += draws.length
      draws.forEach(draw => {
        wauSet.add(draw)
      })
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
    tDraws, tMatches, tSum, tGrandPrizes, wauSet,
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

const battleBoxCols = BATTLE_TIERS.Traditional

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
  memory: '2GB'
} as RuntimeOptions
exports.admin_stats_cron = functions.runWith(adminStatsCronRuntime)
    .pubsub.schedule('0 0 */1 * 3').onRun(async _ => {

  const AFTER = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7);
  console.log('AFTER', AFTER)

  try {
    await authorizeLegacy(require('./sheets-credentials.json'), async auth => {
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
      const raidData = await getRaidStats(AFTER)
      console.log('Got raid stats')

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
            /* I2 */ raidData.noRaids,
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
              (pokemonStats.get(`${item}-shiny`) || 0) +
              (pokemonStats.get(`${item}-shiny-var1`) || 0) +
              (pokemonStats.get(`${item}-shiny-var2`) || 0)
            )
          ]]
        }
      })
      console.log('Appended to Shiny Pokemon')

      // Append to tab "Battle Box"
      // const {battleBoxUsage} = await getBattleBoxStats(AFTER)
      // await sheets.spreadsheets.values.append({
      //   spreadsheetId,
      //   range: 'Battle Box!A1:BL',
      //   valueInputOption: 'USER_ENTERED',
      //   requestBody: {
      //     range: 'Battle Box!A1:BL',
      //     values: [[
      //       undefined,
      //       ...battleBoxCols.eligible
      //         .map(item => {
      //           let sum = 0
      //           pokemonFormTypes.forEach(form => {
      //             if (battleBoxUsage.has(`${item}${form}`)) {
      //               sum += battleBoxUsage.get(`${item}${form}`)
      //             }
      //           })
      //           return sum
      //         })
      //     ]]
      //   }
      // })
      // console.log('Appended to Battle Box')

      // Append to tab "Battle Stadium"
      const {battleStadiumUsage} = await getBattleStadiumStats(AFTER)
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Battle Stadium!A1:JR',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Battle Stadium!A1:JR',
          values: [[
            undefined,
            ...pokeColumns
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
        range: 'Lottery!A1:F1',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          range: 'Lottery!A1:F1',
          values: [[
            /* A2 */ undefined,
            /* B2 */ lotteryStats.tDraws,
            /* C2 */ lotteryStats.tMatches,
            /* D2 */ lotteryStats.tSum,
            /* E2 */ lotteryStats.tGrandPrizes,
            /* F2 */ lotteryStats.wauSet.size,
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
