// - attacking type
//   - defending type: multiplier
const typeMatchup = {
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
    Grass: 1,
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
    Steel: 2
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
  if (multipler > 1) console.log('It\'s super effective!')
  else if (multipler == 0) console.log('It has no effect...')
  else if (multipler < 1) console.log('It\'s not very effective...')
}

function printMatchLog(pkmn1, pkmn2, turn, hp, damage) {
  const {targetMultiplier, trainerMultiplier} = calculateMultipler(pkmn1, pkmn2, true)
  if (turn == 0) {
    console.log(`Your ${pkmn1.species} used ${pkmn1.move}!`)
    printEffectiveness(targetMultiplier)
    console.log(`Opposing ${pkmn2.species}: ${Math.round(hp)} -> ${Math.round(hp - damage)}!`)
  } else {
    console.log(`Opposing ${pkmn2.species} used ${pkmn2.move}!`)
    printEffectiveness(trainerMultiplier)
    console.log(`Your ${pkmn1.species}: ${Math.round(hp)} -> ${Math.round(hp - damage)}!`)
  }
  console.log('----------')
}

function matchup(pkmn1, pkmn2, debug) {
  const {targetDamage, trainerDamage} = calculateDamage(pkmn1, pkmn2, false)
  // TODO Extract multipliers to its own function to generate text
  let trainerHp = pkmn1.hp * 4
  let targetHp = pkmn2.hp * 4
  let turns = 0
  while (trainerHp > 0 && targetHp > 0 && turns < 50) {
    // Keep attacking until one Pokémon faints
    if (pkmn1.speed >= pkmn2.speed) {
      if (debug) printMatchLog(pkmn1, pkmn2, 0, targetHp, targetDamage)
      targetHp -= targetDamage

      if (targetHp <= 0) {
        if (debug) console.log('Trainer wins')
        return 1
      }

      if (debug) printMatchLog(pkmn1, pkmn2, 1, trainerHp, trainerDamage)
      trainerHp -= trainerDamage
      if (trainerHp <= 0) {
        if (debug) console.log('Opponent wins')
        return 2
      }
    } else {
      if (debug) console.log('The opponent moved first!')
      if (debug) printMatchLog(pkmn1, pkmn2, 1, trainerHp, trainerDamage)
      trainerHp -= trainerDamage
      
      if (trainerHp <= 0) {
        if (debug) console.log('Opponent wins')
        return 2
      }
      
      if (debug) printMatchLog(pkmn1, pkmn2, 0, targetHp, targetDamage)
      targetHp -= targetDamage
      if (targetHp <= 0) {
        if (debug) console.log('Trainer wins')
        return 1
      }
    }
    turns++ // After 50 turns, we call a stalemate
  }
  
  if (debug) console.log('Stalemate! The match ends in a tie.')
  return 3
}

const fs = require('fs');

// Pull Pokémon data from Firebase
const admin = require('firebase-admin');
admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});
const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

(async function() {
if (process.argv.length === 3 && process.argv[2] === 'matchup') {
  // node battle-calc.js matchup
  const validPokemon = [
    'potw-003',
    'potw-006',
    'potw-009',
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
    'potw-149',
    'potw-150', // 80 Pkmn
    'potw-151',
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

  const validPokemonData = []
  for (const pkmn of validPokemon) {
    const doc = await db.collection('badges').doc(pkmn).get()
    validPokemonData.push(doc.data())
  }
  // Initialize spreadsheet
  const {google} = require('googleapis');
  const credentials = JSON.parse(fs.readFileSync('functions/src/sheets-credentials.json', 'utf-8'))
  const token = fs.readFileSync('functions/src/token.json', 'utf-8')
  const {client_secret, client_id, redirect_uris} = credentials.installed;
  const auth = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);
  auth.setCredentials(JSON.parse(token))
  const sheets = google.sheets({version: 'v4', auth});
  // Compute matchups
  const csv = [];
  for (const pkmn1 of validPokemonData) {
    const matchupsCsv = [];
    for (const pkmn2 of validPokemonData) {
      console.log('Matching up', pkmn1.species, 'v', pkmn2.species)
      matchupsCsv.push(matchup(pkmn1, pkmn2))
    }
    csv.push(matchupsCsv)
  }
  // Save to spreadsheet
  const data = []
  data.push({
    range: 'alpha3!B2:EM', // 143 mons max
    values: csv
  })
  const body = {
    data,
    valueInputOption: 'RAW'
  }
  const spreadsheetId = '1iqgNgtUazqqmmuh1ckX8PYfA3MbAElp09ycx_ZWkOKA'
  sheets.spreadsheets.values.batchUpdate({
    spreadsheetId,
    resource: body
  })
} else if (process.argv.length >= 4) {
  // node battle-calc.js potw-003 potw-006 debug
  const badge1 = process.argv[2]
  const doc1 = await db.collection('badges').doc(badge1).get()
  const pkmn1 = doc1.data()
  const badge2 = process.argv[3]
  const doc2 = await db.collection('badges').doc(badge2).get()
  const pkmn2 = doc2.data()

  const result = matchup(pkmn1, pkmn2, process.argv[4])
  if (process.argv[4]) console.log('==========')
  else console.log(result)
} else {
  console.error('Wrong parameters')
}
})()
