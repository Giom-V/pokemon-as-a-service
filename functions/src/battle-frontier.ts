import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge } from './badge';
import * as Utils from './utils'
import * as Sprite from './sprites'
import { typeMatchup } from './battle/matchup';
import { Movepool } from './battle/movepool';
import { BATTLE_TIERS } from './battle-tiers';
import { PokemonDoc } from './pokemon/types'
import * as Pkmn from './pokemon'
import { RuntimeOptions } from 'firebase-functions';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue

interface BattleBoxEntry {
  species: string
  opponent: string
  result: 1 | 2 | 3 | number
  timestamp: FirebaseFirestore.FieldValue | number,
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
  if (Array.isArray(pkmn1.move)) pkmn1.move = pkmn1.move[0]
  if (Array.isArray(pkmn2.move)) pkmn2.move = pkmn2.move[0]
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
  const userId = context.auth.uid;
  const {species} = data
  if (!Badge.containsSpecies(validPokemon, species)) {
    throw new functions.https.HttpsError('failed-precondition', `${species} is not allowed to compete.`)
  }
  // Check the last time for the player
  const cooldown = 60 * 60 // 1 Hour
  const userLastSnapshot = await db.collection('battleBox')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'desc')
      .limit(1)
      .get()
  if (userLastSnapshot.docs && userLastSnapshot.docs[0]) {
    const userLastTimestamp = userLastSnapshot.docs[0].data().timestamp.seconds
    const timeDiff = new Date().getTime()/1000 - userLastTimestamp
    const minutes = Math.ceil((cooldown - timeDiff) / 60) // Seconds -> minutes
    if (timeDiff < cooldown) {
      throw new functions.https.HttpsError('failed-precondition', 
        `You've been playing too much. Try again later: ${minutes} minutes difference.`)
    }
  }

  const userDoc = await db.collection('users').doc(userId).get()
  let {battleBoxRecord, items, currentBadges} = userDoc.data()
  if (!currentBadges.includes(species)) {
    throw new functions.https.HttpsError('not-found', 'You do not have that Pokemon.')
  }

  // Grab the last player's Pokemon to use as your opponent
  const querySnapshot = await db.collection('battleBox')
    .orderBy('timestamp', 'desc')
    .limit(1)
    .get()
  const lastMatch = querySnapshot.docs[0]
  const opponent = lastMatch.data().species

  const speciesPkmn = Pkmn.get(species)
  const opponentPkmn = Pkmn.get(opponent)

  if (speciesPkmn.move === 'Transform' && opponentPkmn.move === 'Transform') {
    // The move fails!
    speciesPkmn.move = 'Struggle'
    opponentPkmn.move = 'Struggle'
  } else if (speciesPkmn.move === 'Transform') {
    // Transform
    speciesPkmn.type1 = opponentPkmn.type1
    speciesPkmn.type2 = opponentPkmn.type2
    speciesPkmn.hp = opponentPkmn.hp
    speciesPkmn.attack = opponentPkmn.attack
    speciesPkmn.defense = opponentPkmn.defense
    speciesPkmn.spAttack = opponentPkmn.spAttack
    speciesPkmn.spDefense = opponentPkmn.spDefense
    speciesPkmn.speed = opponentPkmn.speed
    speciesPkmn.move = opponentPkmn.move
  } else if (opponentPkmn.move === 'Transform') {
    // Transform
    opponentPkmn.type1 = speciesPkmn.type1
    opponentPkmn.type2 = speciesPkmn.type2
    opponentPkmn.hp = speciesPkmn.hp
    opponentPkmn.attack = speciesPkmn.attack
    opponentPkmn.defense = speciesPkmn.defense
    opponentPkmn.spAttack = speciesPkmn.spAttack
    opponentPkmn.spDefense = speciesPkmn.spDefense
    opponentPkmn.speed = speciesPkmn.speed
    opponentPkmn.move = speciesPkmn.move
  }

  const match = matchup(speciesPkmn, opponentPkmn)

  if (!battleBoxRecord) {
    // Need to generate this value first
    battleBoxRecord = [0, 0, 0, 0]
    const userBattleBoxRecord = await db.collection('battleBox')
      .where('userId', '==', userId)
      .get()
    for (const battle of userBattleBoxRecord.docs) {
      const data = battle.data()
      battleBoxRecord[data.result]++
    }
  }
  battleBoxRecord[match.matchResult]++

  // Create a new match DB entry
  const battleBoxEntry: BattleBoxEntry = {
    userId,
    timestamp: FieldValue.serverTimestamp(),
    species,
    opponent,
    result: match.matchResult
  }
  const battleBoxRef = await db.collection('battleBox').add(battleBoxEntry)

  let prize
  if (match.matchResult === RESULT_PLAYER_VICTORY) {
    // Award a prize to the user based on their total win count
    const userWins = battleBoxRecord[1]

    if (userWins < BATTLE_BOX_PRIZES.TIER_A) {
      prize = Utils.randomItem(BATTLE_BOX_PRIZES.a)
    } else if (userWins < BATTLE_BOX_PRIZES.TIER_B) {
      prize = Utils.randomItem(BATTLE_BOX_PRIZES.b)
    } else if (userWins < BATTLE_BOX_PRIZES.TIER_C) {
      prize = Utils.randomItem(BATTLE_BOX_PRIZES.c)
    } else if (userWins < BATTLE_BOX_PRIZES.TIER_D) {
      prize = Utils.randomItem(BATTLE_BOX_PRIZES.d)
    } else if (userWins < BATTLE_BOX_PRIZES.TIER_E) {
      prize = Utils.randomItem(BATTLE_BOX_PRIZES.e)
    } else if (userWins < BATTLE_BOX_PRIZES.TIER_F) {
      prize = Utils.randomItem(BATTLE_BOX_PRIZES.f)
    } else if (userWins < BATTLE_BOX_PRIZES.TIER_G) {
      prize = Utils.randomItem(BATTLE_BOX_PRIZES.g)
    } else if (userWins >= BATTLE_BOX_PRIZES.TIER_G) {
      prize = Utils.randomItem(BATTLE_BOX_PRIZES.h)
    }
    if (items[prize]) {
      items[prize]++
    } else {
      items[prize] = 1
    }
  }
  await db.collection('users').doc(userId).update({ battleBoxRecord, items })

  // As a temporary measure, invalidate the adventureLog
  try {
    battleBoxEntry['docId'] = battleBoxRef.id
    // FieldValue.serverTimestamp() cannot be used inside of an array.
    battleBoxEntry['timestamp'] = new Date().getTime()
    console.log('Add to adventure log for', userId, battleBoxEntry)
    await db.collection('users').doc(userId).collection('adventureLog').doc('battleBox').update({
      upToDate: true,
      docs: FieldValue.arrayUnion(battleBoxEntry)
    })
  } catch (e) {
    console.warn('Battle frontier - User does not have an adventure log', e)
  }

  // Present value & log to user
  const record = (() => {
    if (battleBoxRecord) {
      return `Your record: ` +
        `${battleBoxRecord[1]}-${battleBoxRecord[2]}-${battleBoxRecord[3]}`
    } else {
      return 'No records set'
    }
  })()
  return {
    match,
    species,
    opponent,
    prize,
    record
  }
})

exports.battle_box_history = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid;
  const userSnapshot = await db.collection('users').doc(userId).get()
  const {battleBoxRecord} = userSnapshot.data()
  const speciesUsed: number[] = []

  const userCollectionBattles = await db.collection('users')
    .doc(userId)
    .collection('adventureLog')
    .doc('battleBox')
    .get()

  let boxSnapshotDocs
  if (userCollectionBattles.exists && userCollectionBattles.data().upToDate) {
    boxSnapshotDocs = userCollectionBattles.data().docs
  } else {
    console.log(`Need to regenerate battle box history for ${userId}`)
    console.log(`Record: ${battleBoxRecord}`)
    const boxSnapshot = await db.collection('battleBox')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'asc')
      .get()
    boxSnapshotDocs = boxSnapshot.docs.map(doc => doc.data())
    if (boxSnapshotDocs.length > 500) {
      // We can only afford to limited number in Firestore
      // Get most recent 500
      boxSnapshotDocs.splice(0, boxSnapshotDocs.length - 500)
    }
    console.log(`Need to log ${boxSnapshotDocs.length} entries`)
    await db.collection('users').doc(userId).collection('adventureLog').doc('battleBox').set({
      docs: boxSnapshotDocs,
      upToDate: true
    })
  }

  let html = ''
  // Move from old->new  =>  new->old
  for (const battle of boxSnapshotDocs.reverse()) {
    let dateString;
    if (battle.timestamp._seconds) {
      // Type of Timestamp
      dateString = new Date(battle.timestamp._seconds * 1000).toDateString()
    } else if (battle.timestamp) {
      // Type of Number
      dateString = new Date(battle.timestamp).toDateString()
    }
    if (!battle.timestamp) {
      console.warn('Something went weird with the battle timestamp',
        battle,
        userCollectionBattles.data().upToDate,
        userId)
    }
    const speciesId = Badge.toBadge(battle.species).id
    speciesUsed.push(speciesId)

    html += `- Your <img src="${Sprite.pkmn(battle.species)}"/>` +
      ` versus <img src="${Sprite.pkmn(battle.opponent)}"/>` +
      ` on ${dateString}`
    if (battle.result === 1) {
      html += ` (WIN)`
    } else if (battle.result === 2) {
      html += ` (LOSS)`
    } else {
      html += ` (DRAW)`
    }
    html += '<br>'
  }

  const record = (() => {
    if (battleBoxRecord) {
      return `Your record: ` +
        `${battleBoxRecord[1]}-${battleBoxRecord[2]}-${battleBoxRecord[3]}<br>`
    } else {
      return 'No records found'
    }
  })()

  return {
    html,
    record,
    speciesUsed
  }
})

exports.battle_box_leaderboard = functions.https.onRequest(async (_, response) => {
  Utils.middleware(response)
  const leaderboards = await db.collection('battleBox').doc('record').get()
  const {topPokemon, topWins, topWinsWeekly, topRatio} = leaderboards.data()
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
  const userPromises = []
  for (const user of allUsers.docs) {
    const promise = (async () => {
      const history = await user.ref.collection('adventureLog').doc('battleBox').get()
      let comboCount = 0
      let maxCount = 0
      for (const battle of history.data().docs) {
        if (Badge.toBadge(battle.species).id === 10) { // Caterpie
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
    const {species} = Pkmn.get(topPokemon[i])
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
    topWinsWeekly[i]['ldap'] = doc.data().ldap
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
