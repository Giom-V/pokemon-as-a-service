import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge } from './badge';
import * as Utils from './utils'
import * as Sprite from './sprites'
import { Movepool } from './battle-frontier-3';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue

interface MatchupChart {
  [attackingType: string]: {
    Normal: number,
    Fighting: number,
    Flying: number,
    Poison: number,
    Ground: number,
    Rock: number,
    Bug: number,
    Ghost: number,
    Steel: number,
    Fire: number,
    Water: number,
    Grass: number,
    Electric: number,
    Psychic: number,
    Ice: number,
    Dragon: number,
    Dark: number,
    Fairy: number,
  }
}

// - attacking type
//   - defending type: multiplier
const typeMatchup: MatchupChart = {
  Bug: {
    Bug: 1,
    Normal: 1,
    Fighting: 0.5,
    Flying: 0.5,
    Poison: 0.5,
    Ground: 1,
    Rock: 1,
    Ghost: 0.5,
    Steel: 0.5,
    Fire: 0.5,
    Water: 1,
    Grass: 2,
    Electric: 1,
    Psychic: 2,
    Ice: 1,
    Dragon: 1,
    Dark: 2,
    Fairy: 0.5
  },
  Dark: {
    Normal: 1,
    Fighting: 0.5,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 1,
    Bug: 1,
    Ghost: 2,
    Steel: 1,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 2,
    Ice: 1,
    Dragon: 1,
    Dark: 0.5,
    Fairy: 0.5
  },
  Dragon: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 1,
    Bug: 1,
    Ghost: 1,
    Steel: 0.5,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 2,
    Dark: 1,
    Fairy: 0
  },
  Electric: {
    Normal: 1,
    Fighting: 1,
    Flying: 2,
    Poison: 1,
    Ground: 0,
    Rock: 1,
    Bug: 1,
    Ghost: 1,
    Steel: 1,
    Fire: 1,
    Water: 2,
    Grass: 0.5,
    Electric: 0.5,
    Psychic: 1,
    Ice: 1,
    Dragon: 0.5,
    Dark: 1,
    Fairy: 1
  },
  Fairy: {
    Normal: 1,
    Fighting: 2,
    Flying: 1,
    Poison: 0.5,
    Ground: 1,
    Rock: 1,
    Bug: 1,
    Ghost: 1,
    Steel: 0.5,
    Fire: 0.5,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 2,
    Dark: 2,
    Fairy: 1
  },
  Fighting: {
    Normal: 2,
    Fighting: 1,
    Flying: 0.5,
    Poison: 0.5,
    Ground: 1,
    Rock: 2,
    Bug: 0.5,
    Ghost: 0,
    Steel: 2,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 0.5,
    Ice: 2,
    Dragon: 1,
    Dark: 2,
    Fairy: 0.5
  },
  Fire: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 0.5,
    Bug: 2,
    Ghost: 1,
    Steel: 2,
    Fire: 0.5,
    Water: 0.5,
    Grass: 2,
    Electric: 1,
    Psychic: 1,
    Ice: 2,
    Dragon: 0.5,
    Dark: 1,
    Fairy: 1
  },
  Flying: {
    Normal: 1,
    Fighting: 2,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 0.5,
    Bug: 2,
    Ghost: 1,
    Steel: 0.5,
    Fire: 1,
    Water: 1,
    Grass: 2,
    Electric: 0.5,
    Psychic: 1,
    Ice: 1,
    Dragon: 1,
    Dark: 1,
    Fairy: 1
  },
  Ghost: {
    Normal: 0,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 1,
    Bug: 1,
    Ghost: 2,
    Steel: 1,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 2,
    Ice: 1,
    Dragon: 1,
    Dark: 0.5,
    Fairy: 1
  },
  Grass: {
    Normal: 1,
    Fighting: 1,
    Flying: 0.5,
    Poison: 0.5,
    Ground: 2,
    Rock: 2,
    Bug: 0.5,
    Ghost: 1,
    Steel: 0.5,
    Fire: 0.5,
    Water: 2,
    Grass: 0.5,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 0.5,
    Dark: 1,
    Fairy: 1
  },
  Ground: {
    Normal: 1,
    Fighting: 1,
    Flying: 0,
    Poison: 2,
    Ground: 1,
    Rock: 2,
    Bug: 0.5,
    Ghost: 1,
    Steel: 2,
    Fire: 2,
    Water: 1,
    Grass: 0.5,
    Electric: 2,
    Psychic: 1,
    Ice: 1,
    Dragon: 1,
    Dark: 1,
    Fairy: 1
  },
  Ice: {
    Normal: 1,
    Fighting: 1,
    Flying: 2,
    Poison: 1,
    Ground: 2,
    Rock: 1,
    Bug: 1,
    Ghost: 1,
    Steel: 0.5,
    Fire: 0.5,
    Water: 0.5,
    Grass: 2,
    Electric: 1,
    Psychic: 1,
    Ice: 0.5,
    Dragon: 2,
    Dark: 1,
    Fairy: 1
  },
  Normal: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 0.5,
    Bug: 1,
    Ghost: 0,
    Steel: 0.5,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 1,
    Dark: 1,
    Fairy: 1
  },
  Poison: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 0.5,
    Ground: 0.5,
    Rock: 0.5,
    Bug: 1,
    Ghost: 0.5,
    Steel: 0,
    Fire: 1,
    Water: 1,
    Grass: 2,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 1,
    Dark: 1,
    Fairy: 2
  },
  Psychic: {
    Normal: 1,
    Fighting: 2,
    Flying: 1,
    Poison: 2,
    Ground: 1,
    Rock: 1,
    Bug: 1,
    Ghost: 1,
    Steel: 0.5,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 0.5,
    Ice: 1,
    Dragon: 1,
    Dark: 0,
    Fairy: 1
  },
  Rock: {
    Normal: 1,
    Fighting: 0.5,
    Flying: 2,
    Poison: 1,
    Ground: 0.5,
    Rock: 1,
    Bug: 2,
    Ghost: 1,
    Steel: 0.5,
    Fire: 2,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 1,
    Ice: 2,
    Dragon: 1,
    Dark: 1,
    Fairy: 1
  },
  Steel: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 2,
    Bug: 1,
    Ghost: 1,
    Steel: 0.5,
    Fire: 0.5,
    Water: 0.5,
    Grass: 1,
    Electric: 0.5,
    Psychic: 1,
    Ice: 2,
    Dragon: 1,
    Dark: 1,
    Fairy: 2,
  },
  Water: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 2,
    Rock: 2,
    Bug: 1,
    Ghost: 1,
    Steel: 1,
    Fire: 2,
    Water: 0.5,
    Grass: 0.5,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 0.5,
    Dark: 1,
    Fairy: 1
  }
}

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

function matchup(pkmn1, pkmn2) {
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

const validPokemon = [
  'potw-003',
  'potw-006',
  'potw-009',
  'potw-010',
  'potw-012',
  'potw-015',
  'potw-018',
  'potw-020',
  'potw-022',
  'potw-024',
  'potw-026', // 10 Pkmn
  'potw-028',
  'potw-031',
  'potw-034',
  'potw-036',
  'potw-038',
  'potw-040',
  'potw-042',
  'potw-045',
  'potw-047',
  'potw-049', // 20 Pkmn
  'potw-051',
  'potw-053',
  'potw-055',
  'potw-057',
  'potw-059',
  'potw-062',
  'potw-065',
  'potw-068',
  'potw-071', // 30 Pkmn
  'potw-073',
  'potw-076',
  'potw-078',
  'potw-080',
  'potw-082',
  'potw-083',
  'potw-085',
  'potw-087',
  'potw-089',
  'potw-091', // 40 Pkmn
  'potw-094',
  'potw-095',
  'potw-097',
  'potw-099',
  'potw-101',
  'potw-103',
  'potw-105',
  'potw-106',
  'potw-107',
  'potw-108', // 50 Pkmn
  'potw-110',
  'potw-112',
  'potw-113',
  'potw-114',
  'potw-115',
  'potw-117',
  'potw-119',
  'potw-121',
  'potw-122',
  'potw-123', // 60 Pkmn
  'potw-124',
  'potw-125',
  'potw-126',
  'potw-127',
  'potw-128',
  'potw-130',
  'potw-131',
  'potw-134',
  'potw-135',
  'potw-136', // 70 Pkmn
  'potw-137',
  'potw-139',
  'potw-141',
  'potw-142',
  'potw-143',
  'potw-144',
  'potw-145',
  'potw-146',
  'potw-149', // Too popular - 40.85% peak
  // 'potw-150', // Dominates at 98%
  'potw-151', // Dominates at 91%
  'potw-154',
  'potw-157',
  'potw-160',
  'potw-162',
  'potw-164',
  'potw-166',
  'potw-168',
  'potw-169',
  'potw-171', // 90 Pkmn
  'potw-176',
  'potw-178',
  'potw-181',
  'potw-182',
  'potw-184',
  'potw-185',
  'potw-186',
  'potw-189',
  'potw-190',
  'potw-192', // 100 Pkmn
  'potw-193',
  'potw-195',
  'potw-196',
  'potw-197',
  'potw-198',
  'potw-199',
  'potw-200',
  'potw-201',
  'potw-203',
  'potw-205', // 110 Pkmn
  'potw-206',
  'potw-207',
  'potw-208',
  'potw-210',
  'potw-211',
  'potw-212',
  'potw-213',
  'potw-214',
  'potw-215',
  'potw-217', // 120 Pkmn
  'potw-219',
  'potw-221',
  'potw-222',
  'potw-224',
  'potw-225',
  'potw-226',
  'potw-227',
  'potw-229',
  'potw-230',
  'potw-232', // 130 Pkmn
  'potw-233',
  'potw-234',
  'potw-235',
  'potw-237',
  'potw-241',
  'potw-242',
  'potw-243',
  'potw-244',
  'potw-245',
  'potw-248', // 140 Pkmn
  'potw-249',
  'potw-250',
  'potw-251',
]

exports.battle_box = functions.https.onCall(async (data, context) => {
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

  const speciesDoc = await db.collection('badges').doc(species).get()
  const speciesPkmn = speciesDoc.data()
  const opponentDoc = await db.collection('badges').doc(opponent).get()
  const opponentPkmn = opponentDoc.data()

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
  const record = `Your record: ${battleBoxRecord[1]}-${battleBoxRecord[2]}-${battleBoxRecord[3]}`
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

  const userCollectionBattles = await db.collection('users')
    .doc(userId)
    .collection('adventureLog')
    .doc('battleBox')
    .get()

  let boxSnapshotDocs
  if (userCollectionBattles.exists && userCollectionBattles.data().upToDate) {
    boxSnapshotDocs = userCollectionBattles.data().docs
  } else {
    console.log('Need to regenerate battle box history')
    const boxSnapshot = await db.collection('battleBox')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'asc')
      .get()
    boxSnapshotDocs = boxSnapshot.docs.map(doc => doc.data())
    await db.collection('users').doc(userId).collection('adventureLog').doc('battleBox').set({
      docs: boxSnapshot.docs.map(doc => doc.data()),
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

  const record = `Your record: ${battleBoxRecord[1]}-${battleBoxRecord[2]}-${battleBoxRecord[3]}<br>`

  return {
    html,
    record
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
    const doc = await db.collection('badges').doc(topPokemon[i]).get()
    topPokemon[i] = doc.data().species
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
