import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import * as Badgex from './../../shared/src/badge'
import { TeamsBadge } from './../../shared/src/badge2';
import * as Utils from './utils'
import { typeMatchup } from './battle/matchup';
import { Movepool } from './battle/movepool';
import { BATTLE_TIERS } from './../../shared/src/battle-tiers';
import { PokemonDoc } from './../../shared/src/pokemon/types'
import * as Pkmn from './../../shared/src/pokemon'
import { RuntimeOptions } from 'firebase-functions';
import * as A from './adventure-log'
import { BadgeId } from './../../shared/src/pokemon/types';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue

interface BattleBoxEntry {
  species: string
  opponent: string
  result: 1 | 2 | 3 | number
  timestamp: FirebaseFirestore.FieldValue | number | FirebaseFirestore.Timestamp,
  userId: string,
  docId?: string
}

// Some people have records ~100 wins / 3 weeks
const BATTLE_BOX_PRIZES = {
  TIER_A: 30,
  a: [
    'pokeball'
  ],
  TIER_B: 60,
  b: [
    'pokeball',
    'tinymushroom',
    'pearl',
    'stardust',
    'carbos',
  ],
  TIER_C: 90,
  c: [
    'pokeball',
    'tinymushroom',
    'pearl',
    'stardust',
    'levelball',
    'friendball',
    'carbos',
  ],
  TIER_D: 150,
  d: [
    'pokeball',
    'greatball',
    'competitionball',
    'tinymushroom',
    'pearl',
    'stardust',
    'sunstone',
    'levelball',
    'friendball',
    'carbos',
  ],
  TIER_E: 210,
  e: [
    'pokeball',
    'greatball',
    'competitionball',
    'ultraball',
    'nugget',
    'bigmushroom',
    'stardust',
    'sunstone',
    'levelball',
    'friendball',
    'carbos',
    'kingsrock',
    'metalcoat',
    'dragonscale',
    'upgrade',
  ],
  TIER_F: 300,
  f: [
    'greatball',
    'competitionball',
    'ultraball',
    'nugget',
    'bigmushroom',
    'stardust',
    'sunstone',
    'levelball',
    'friendball',
    'heavyball',
    'fastball',
    'carbos',
    'kingsrock',
    'metalcoat',
    'dragonscale',
    'upgrade',
  ],
  TIER_G: 400,
  g: [
    'greatball',
    'competitionball',
    'ultraball',
    'nugget',
    'bigmushroom',
    'stardust',
    'sunstone',
    'levelball',
    'friendball',
    'heavyball',
    'fastball',
    'loveball',
    'carbos',
    'kingsrock',
    'metalcoat',
    'dragonscale',
    'upgrade',
  ],
  h: [
    'competitionball',
    'ultraball',
    'nugget',
    'bigmushroom',
    'stardust',
    'sunstone',
    'levelball',
    'friendball',
    'heavyball',
    'fastball',
    'loveball',
    'lureball',
    'moonball',
    'carbos',
    'kingsrock',
    'metalcoat',
    'dragonscale',
    'upgrade',
  ]
}

function calculateMultipler(pkmn1, pkmn2, debug) {
  let targetMultiplier = typeMatchup[pkmn1.type1][pkmn2.type1]
  if (pkmn2.type2) {
    targetMultiplier *= typeMatchup[pkmn1.type1][pkmn2.type2] 
  }

  let trainerMultiplier = typeMatchup[pkmn2.type1][pkmn1.type1]
  if (pkmn1.type2) {
    trainerMultiplier *= typeMatchup[pkmn2.type1][pkmn1.type2]
  }

  return {
    targetMultiplier, trainerMultiplier
  }
}

/*
 * Assume each move will have a base power of 100, with 1.5x STAB
 */
function calculateDamage(pkmn1, pkmn2, debug) {
  let targetDamage;
  const {trainerMultiplier, targetMultiplier} = calculateMultipler(pkmn1, pkmn2, debug)
  if (debug) console.log(pkmn1.type1, pkmn1.type2, pkmn2.type1, pkmn2.type2, targetMultiplier)
  if (pkmn1.spAttack > pkmn1.attack) {
    targetDamage = (pkmn1.spAttack * targetMultiplier / pkmn2.spDefense) * 150
  } else {    
    targetDamage = (pkmn1.attack * targetMultiplier / pkmn2.defense) * 150
  }

  let trainerDamage;
  if (debug) console.log(pkmn1.type1, pkmn1.type2, pkmn2.type1, pkmn2.type2, trainerMultiplier)
  if (pkmn2.spAttack > pkmn2.attack) {
    trainerDamage = (pkmn2.spAttack * trainerMultiplier / pkmn1.spDefense) * 150
  } else {    
    trainerDamage = (pkmn2.attack * trainerMultiplier / pkmn1.defense) * 150
  }
  
  if (debug) console.log(pkmn1.species, targetDamage, pkmn2.species, trainerDamage)
  return {
    targetDamage,
    trainerDamage
  }
}

function printEffectiveness(multipler) {
  if (multipler > 1) return 'It\'s super effective!\n'
  else if (multipler == 0) return 'It has no effect...\n'
  else if (multipler < 1) return 'It\'s not very effective...\n'
  return ''
}

function printMatchLog(pkmn1, pkmn2, turn, hp, damage) {
  const {targetMultiplier, trainerMultiplier} = calculateMultipler(pkmn1, pkmn2, true)
  let matchLog = ''
  if (turn == 0) {
    const label = (() => {
      if (Movepool[pkmn1.move]) return Movepool[pkmn1.move].name
      return pkmn1.move
    })()
    matchLog += `Your ${pkmn1.species} used ${label}!\n`
    matchLog += printEffectiveness(targetMultiplier)
    matchLog += `Opposing ${pkmn2.species}: ${Math.round(hp)} -> ${Math.max(Math.round(hp - damage), 0)}!\n`
  } else {
    const label = (() => {
      if (Movepool[pkmn2.move]) return Movepool[pkmn2.move].name
      return pkmn2.move
    })()
    matchLog += `Opposing ${pkmn2.species} used ${label}!\n`
    matchLog += printEffectiveness(trainerMultiplier)
    matchLog += `Your ${pkmn1.species}: ${Math.round(hp)} -> ${Math.max(Math.round(hp - damage), 0)}!\n`
  }
  matchLog += '\n'
  return matchLog
}

const RESULT_PLAYER_VICTORY = 1
const RESULT_OPPONENT_VICTORY = 2
const RESULT_MATCH_STALEMATE = 3

function matchup(pkmn1: PokemonDoc, pkmn2: PokemonDoc) {
  // Pick first move
  // if (Array.isArray(pkmn1.move)) pkmn1.move = pkmn1.move[0]
  // if (Array.isArray(pkmn2.move)) pkmn2.move = pkmn2.move[0]
  const {targetDamage, trainerDamage} = calculateDamage(pkmn1, pkmn2, false)
  let matchLog = `- (Turn 1) ----------\n`

  let trainerHp = pkmn1.hp * 4
  let targetHp = pkmn2.hp * 4
  let turns = 1
  while (trainerHp > 0 && targetHp > 0 && turns < 20) {
    // Keep attacking until one Pokemon faints
    let playerGoesFirst = pkmn1.speed >= pkmn2.speed
    if (pkmn1.speed === pkmn2.speed) {
      // Random decision in the case of a speed tie
      playerGoesFirst = Math.random() > 0.5
    }
    if (playerGoesFirst) {
      matchLog += printMatchLog(pkmn1, pkmn2, 0, targetHp, targetDamage)
      targetHp -= targetDamage

      if (targetHp <= 0) {
        matchLog += 'You win\n'
        return {
          matchResult: RESULT_PLAYER_VICTORY,
          matchLog,
          trainerHp: trainerHp / (pkmn1.hp * 4),
          targetHp: targetHp / (pkmn2.hp * 4),
        }
      }

      matchLog += printMatchLog(pkmn1, pkmn2, 1, trainerHp, trainerDamage)
      trainerHp -= trainerDamage
      if (trainerHp <= 0) {
        matchLog += 'Opponent wins\n'
        return {
          matchResult: RESULT_OPPONENT_VICTORY,
          matchLog,
          trainerHp: trainerHp / (pkmn1.hp * 4),
          targetHp: targetHp / (pkmn2.hp * 4),
        }
      }
    } else {
      matchLog += 'The opponent moved first!\n'
      matchLog += printMatchLog(pkmn1, pkmn2, 1, trainerHp, trainerDamage)
      trainerHp -= trainerDamage
      
      if (trainerHp <= 0) {
        matchLog += 'Opponent wins\n'
        return {
          matchResult: RESULT_OPPONENT_VICTORY,
          matchLog,
          trainerHp: trainerHp / (pkmn1.hp * 4),
          targetHp: targetHp / (pkmn2.hp * 4),
        }
      }
      
      matchLog += printMatchLog(pkmn1, pkmn2, 0, targetHp, targetDamage)
      targetHp -= targetDamage
      if (targetHp <= 0) {
        matchLog += 'You win\n'
        return {
          matchResult: RESULT_PLAYER_VICTORY,
          matchLog,
          trainerHp: trainerHp / (pkmn1.hp * 4),
          targetHp: targetHp / (pkmn2.hp * 4),
        }
      }
    }
    turns++ // After 20 turns, we call a stalemate.
    // End of turn
    matchLog += `- (Turn ${turns}) ----------\n`
  }
  
  matchLog += 'Stalemate! The match ends in a tie.\n'
  return {
    matchResult: RESULT_MATCH_STALEMATE,
    matchLog,
    trainerHp: trainerHp / (pkmn1.hp * 4),
    targetHp: targetHp / (pkmn2.hp * 4),
  }
}

const validPokemon = BATTLE_TIERS.Traditional

exports.battle_box = functions.https.onCall(async (data, context) => {
  throw new functions.https.HttpsError('failed-precondition',
    'The Battle Box has been closed and taped up.')
})

exports.battle_box_history = functions.https.onCall(async (data, context) => {
  const userId = context.auth!.uid;
  const userSnapshot = await db.collection('users').doc(userId).get()
  const {battleBoxRecord} = userSnapshot.data()!

  const battleBoxHistory = await A.readBattleBox(userId, {limit: 1})

  if (battleBoxHistory.length) {
    return {
      history: battleBoxHistory,
      record: battleBoxRecord,
    }
  }

  // Retroactively generate

  const boxSnapshot = await db.collection('battleBox')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'asc')
      .get()
  const boxSnapshotDocs = boxSnapshot.docs.map(doc => doc.data()) as BattleBoxEntry[]

  await db.runTransaction(async t => {
    for (const doc of boxSnapshotDocs) {
      let timestamp
      if (Number.isInteger(doc.timestamp)) {
        timestamp = doc.timestamp
      } else {
        timestamp = (doc.timestamp as FirebaseFirestore.Timestamp).toMillis()
      }
      await A.updateBattleBox(t, {
        userId,
        battle: {
          opponent: doc.opponent as BadgeId,
          result: doc.result,
          species: doc.species as BadgeId,
          timestamp,
        }
      })
    }
  })


  
    // html += `- Your <img src="${Sprite.pkmn(battle.species)}"/>` +
    //   ` versus <img src="${Sprite.pkmn(battle.opponent)}"/>` +
    //   ` on ${dateString}`
    // if (battle.result === 1) {
    //   html += ` (WIN)`
    // } else if (battle.result === 2) {
    //   html += ` (LOSS)`
    // } else {
    //   html += ` (DRAW)`
    // }
    // html += '<br>'

  const record = (() => {
    if (battleBoxRecord) {
      return `Your record: ` +
        `${battleBoxRecord[1]}-${battleBoxRecord[2]}-${battleBoxRecord[3]}<br>`
    } else {
      return 'No records found'
    }
  })()

  return {
    history: [],
    record: battleBoxRecord,
  }
})

exports.battle_box_leaderboard = functions.https.onRequest(async (_, response) => {
  Utils.middleware(response)
  const leaderboards = await db.collection('battleBox').doc('record').get()
  const {topPokemon, topWins, topWinsWeekly, topRatio} = leaderboards.data()!
  response.status(200).send({
    topPokemon,
    topWins,
    topWinsWeekly,
    topRatio
  })
})

// Potentially expensive operation: O(2*N). Call sparingly.
const allSettled = require('promise.allsettled')
const battleBoxCaterpieRuntime = {
  timeoutSeconds: 120,
  memory: '1GB'
} as RuntimeOptions
exports.battle_box_caterpie = functions.runWith(battleBoxCaterpieRuntime)
    .https.onRequest(async (req, res) => {
  Utils.middleware(res)
  const dbx = admin.firestore()
  const allUsers = await dbx.collection('users').get()
  console.log('Analyzing', allUsers.docs.length, 'entries')
  const userPromises: any[] = []
  for (const user of allUsers.docs) {
    const promise = (async () => {
      const history = await user.ref.collection('adventureLog').doc('battleBox').get()
      let comboCount = 0
      let maxCount = 0
      for (const battle of history.data()!.docs) {
        if (Badgex.Badge.toBadge(battle.species).id === 10) { // Caterpie
          comboCount++
          if (comboCount > maxCount) {
            maxCount = comboCount
          }
        } else {
          comboCount = 0
        }
      }
      if (maxCount >= 256) { // Caterpie achievement
        console.log(user.data().ldap, maxCount)
        return user.data().ldap
      }
    })()
    userPromises.push(promise)
  }
  const results = await allSettled(userPromises)
  const filteredResults = results
    .filter(x => x.status === 'fulfilled')
    .map(x => x.value)
  console.log('Narrowed to', filteredResults.length, 'entries')
  res.status(200).send(filteredResults.join('\n'))
})

// Run at midnight every Wednesday
exports.battle_box_leaderboard_cron = functions.pubsub.schedule('0 0 * * 3').onRun(async (_) => {
  const today = new Date()
  const min = today.getTime() - (1000 * 60 * 60 * 24 * 7) // Calculated weekly

  console.log(`Obtaining all the battles taking place after ` + 
    `${new Date(min).toISOString()}`)

  const battleSnapshot = await db.collection('battleBox')
    .where('timestamp', '>', new Date(min))
    .get()
  console.log(`Found ${battleSnapshot.docs.length} entries`)

  const usage = new Map()
  const winsWeekly = new Map()

  battleSnapshot.forEach((doc) => {
    const {species, result, userId} = doc.data() as BattleBoxEntry;
    if (usage.has(species)) {
      usage.set(species, usage.get(species) + 1)
    } else {
      usage.set(species, 1)
    }
    if (result === RESULT_PLAYER_VICTORY) {
      if (winsWeekly.has(userId)) {
        winsWeekly.set(userId, winsWeekly.get(userId) + 1)
      } else {
        winsWeekly.set(userId, 1)
      }
    }
  })

  usage[Symbol.iterator] = function* () {
    yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
  }

  const topPokemon = [...usage]
    .slice(0, 5)
    .map(entry => entry[0])

  for (let i = 0; i < topPokemon.length; i++) {
    const {species} = Pkmn.get(topPokemon[i])!
    topPokemon[i] = species
  }

  winsWeekly[Symbol.iterator] = function* () {
    yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
  }

  const topWinsWeekly = [...winsWeekly]
    .slice(0, 5)
    .map(entry => { return {uid: entry[0], wins: entry[1] }})

  for (let i = 0; i < topWinsWeekly.length; i++) {
    const doc = await db.collection('users').doc(topWinsWeekly[i].uid).get()
    topWinsWeekly[i]['ldap'] = doc.data()!.ldap
  }

  // Save this step
  await db.collection('battleBox').doc('record').update({
    topPokemon,
    topWinsWeekly
  })
  console.log(topPokemon, topWinsWeekly)

  const recordWins = new Map()
  const recordRatio = new Map()

  recordWins[Symbol.iterator] = function* () {
    yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
  }
  recordRatio[Symbol.iterator] = function* () {
    yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
  }

  const userSnapshot = await db.collection('users').get()
  userSnapshot.forEach((doc) => {
    const {battleBoxRecord, ldap} = doc.data()
    if (!battleBoxRecord) return
    recordWins.set(ldap, battleBoxRecord[1])
    const sum = battleBoxRecord[1] + battleBoxRecord[2] + battleBoxRecord[3]
    if (sum > 100) {
      // Only for 100+ battles
      recordRatio.set(ldap, battleBoxRecord[1] / sum)
    }
  })

  const topWins = [...recordWins]
    .slice(0, 5)
    .map(entry => { return {ldap: entry[0], wins: entry[1]} })
  const topRatio = [...recordRatio]
    .slice(0, 5)
    .map(entry => { return {ldap: entry[0], percent: entry[1]} })

  // Save
  await db.collection('battleBox').doc('record').update({
    topWins,
    topRatio,
  })

  return {
    topPokemon,
    topWinsWeekly,
    topWins,
    topRatio,
  }
})
