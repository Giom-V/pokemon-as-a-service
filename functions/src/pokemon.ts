import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge } from './badge';
import { CLEAR_BELL } from './game-config';
import * as Utils from './utils';
import * as Sprite from './sprites';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;

const ENCOUNTERS_COMMON: readonly string[] = [
  'potw-010',  // Caterpie
  'potw-013',  // Weedle
  'potw-016',  // Pidgey
  'potw-019',  // Rattata
  'potw-021',  // Spearow
  'potw-023',  // Ekans
  'potw-029',  // Nidoran F
  'potw-032',  // Nidoran M
  'potw-039',  // Jigglypuff
  'potw-043',  // Oddish
  'potw-046',  // Paras
  'potw-048',  // Venonat
  'potw-052',  // Meowth
  'potw-054',  // Psyduck
  'potw-056',  // Mankey
  'potw-060',  // Poliwag
  'potw-069',  // Bellsprout
  'potw-086',  // Seel
  'potw-088',  // Grimer
  'potw-090',  // Shellder
  'potw-092',  // Gastly
  'potw-098',  // Krabby
  'potw-100',  // Voltorb
  'potw-102',  // Exeggcute
  'potw-109',  // Koffing
  'potw-118',  // Goldeen
  'potw-129',  // Magikarp
  'potw-133',  // Eevee
  'potw-152',  // Chikorita
  'potw-155',  // Cyndaquil
  'potw-158',  // Totodile
  'potw-161',  // Sentret
  'potw-163',  // Hoothoot
  'potw-165',  // Ledyba
  'potw-167',  // Spinarak
  'potw-177',  // Natu
  'potw-179',  // Mareep
  'potw-183',  // Marill
  'potw-187',  // Hoppip
  'potw-194',  // Wooper
  'potw-204',  // Pineco
  'potw-209',  // Snubbull
  'potw-216',  // Teddiursa
  'potw-218',  // Slugma
  'potw-220',  // Swinub
  'potw-223',  // Remoraid
  'potw-228',  // Houndour
  'potw-231',  // Phanpy
]

const ENCOUNTERS_UNCOMMON: readonly string[] = [
  'potw-001',  // Bulbasaur
  'potw-004',  // Charmander
  'potw-007',  // Squirtle
  'potw-011',  // Metapod
  'potw-014',  // Kakuna
  'potw-017',  // Pidgeotto
  'potw-020',  // Raticate
  'potw-022',  // Fearow
  'potw-024',  // Arbok
  'potw-025',  // Pikachu
  'potw-027',  // Sandshrew
  'potw-035',  // Clefairy
  'potw-037',  // Vulpix
  'potw-044',  // Gloom
  'potw-047',  // Parasect
  'potw-049',  // Venomoth
  'potw-051',  // Dugtrio
  'potw-057',  // Primeape
  'potw-058',  // Growlithe
  'potw-061',  // Poliwhirl
  'potw-063',  // Abra
  'potw-066',  // Machop
  'potw-077',  // Ponyta
  'potw-079',  // Slowpoke
  'potw-081',  // Magnemite
  'potw-084',  // Doduo
  'potw-087',  // Dewgong
  'potw-089',  // Muk
  'potw-092',  // Gastly
  'potw-095',  // Onix
  'potw-096',  // Drowzee
  'potw-099',  // Kingler
  'potw-101',  // Electrode
  'potw-104',  // Cubone
  'potw-110',  // Weezing
  'potw-111',  // Rhyhorn
  'potw-117',  // Seadra
  'potw-153',  // Bayleef
  'potw-156',  // Quilava
  'potw-159',  // Crocnaw
  'potw-162',  // Furret
  'potw-164',  // Noctowl
  'potw-166',  // Ledian
  'potw-178',  // Xatu
  'potw-184',  // Azumarill
  'potw-188',  // Skiploom
  'potw-190',  // Aipom
  'potw-191',  // Sunkern
  'potw-195',  // Quagsire
  'potw-207',  // Gligar
  'potw-210',  // Granbull
  'potw-215',  // Sneasel
  'potw-219',  // Magcargo
  'potw-221',  // Piloswine
  'potw-226',  // Mantine
  'potw-227',  // Skarmory
  'potw-234',  // Stantler
]

const ENCOUNTERS_RARE: readonly string[] = [
  'potw-002',  // Ivysaur
  'potw-003',  // Venusaur
  'potw-005',  // Charmeleon
  'potw-006',  // Charizard
  'potw-008',  // Wartortle
  'potw-009',  // Blastoise
  'potw-012',  // Butterfree
  'potw-015',  // Beedrill
  'potw-018',  // Pidgeot
  'potw-028',  // Sandslash
  'potw-030',  // Nidorina
  'potw-033',  // Nidorino
  'potw-053',  // Persain
  'potw-055',  // Golduck
  'potw-064',  // Kadabra
  'potw-067',  // Machoke
  'potw-070',  // Weepinbell
  'potw-078',  // Rapidash
  'potw-080',  // Slowbro
  'potw-082',  // Magneton
  'potw-083',  // Farfetch'd
  'potw-085',  // Dodrio
  'potw-093',  // Haunter
  'potw-097',  // Hypno
  'potw-105',  // Marowak
  'potw-108',  // Lickitung
  'potw-112',  // Rhydon
  'potw-113',  // Chansey
  'potw-114',  // Tangela
  'potw-119',  // Seaking
  'potw-122',  // Mr. Mime
  'potw-123',  // Scyther
  'potw-124',  // Jynx
  'potw-125',  // Electrabuzz
  'potw-126',  // Magmar
  'potw-130',  // Gyarados
  'potw-137',  // Porygon
  'potw-147',  // Dratini
  'potw-148',  // Dragonair
  'potw-154',  // Meganium
  'potw-157',  // Typhlosion
  'potw-160',  // Feraligatr
  'potw-171',  // Lanturn
  'potw-181',  // Ampharos
  'potw-200',  // Misdreavus
  'potw-202',  // Wobbuffet
  'potw-203',  // Girafarig
  'potw-205',  // Forretress
  'potw-217',  // Ursaring
  'potw-224',  // Octillery
  'potw-229',  // Houndoom
  'potw-232',  // Donphan
  'potw-246',  // Larvitar
]

const ENCOUNTERS_LEGENDARY: readonly string[] = [
  'potw-144',  // Articuno
  'potw-145',  // Zapdos
  'potw-146',  // Moltres
  'potw-149',  // Dragonite
  'potw-243',  // Raikou
  'potw-244',  // Entei
  // Suicune if you have the Clear Bell [in grass]
  'potw-248',  // Tyranitar
]

const ENCOUNTERS_SAFARI: readonly string[] = [
  'potw-029',  // Nidoran F
  'potw-032',  // Nidoran M
  'potw-084',  // Doduo
  'potw-102',  // Exeggcute
  'potw-111',  // Rhyhorn
  'potw-113',  // Chansey
  'potw-114',  // Tangela
  'potw-115',  // Kangaskhan (exclusive)
  'potw-123',  // Scyther
  'potw-127',  // Pinsir (exclusive*)
  'potw-128',  // Tauros (exclusive)
  'potw-147',  // Dratini
]

// Fast Ball
const ENCOUNTERS_WHITE_APRICORN: readonly string[] = [
  'potw-101', // Electrode
  'potw-051', // Dugtrio
  'potw-053', // Persain
  'potw-123', // Scyther
  'potw-064', // Kadabra
  'potw-078', // Rapidash
  'potw-189', // Jumpluff (exclusive)
  'potw-215', // Sneasel
]

// Friend Ball
const ENCOUNTERS_GREEN_APRICORN: readonly string[] = [
  'potw-042', // Golbat
  'potw-133', // Eevee
  'potw-133', // Eevee
  'potw-113', // Chansey
  'potw-025', // Pikachu
  'potw-035', // Clefairy
  'potw-039', // Jigglypuff
  'potw-176', // Togetic (exclusive*)
]

// Heavy Ball
const ENCOUNTERS_BLACK_APRICORN: readonly string[] = [
  'potw-143', // Snorlax
  'potw-130', // Gyarados
  'potw-095', // Onix
  'potw-075', // Graveler
  'potw-149', // Dragonite
  'potw-217', // Ursaring
  'potw-226', // Mantine
  'potw-247', // Pupitar (exclusive)
  'potw-248', // Tyranitar
]

// Level Ball
const ENCOUNTERS_RED_APRICORN: readonly string[] = [
  'potw-012', // Butterfree
  'potw-015', // Beedrill
  'potw-162', // Furret
  'potw-164', // Noctowl
  'potw-166', // Ledian
  'potw-168', // Ariados
  'potw-195', // Quagsire
  'potw-180', // Flaaffy (exclusive)
]

// Love Ball
const ENCOUNTERS_PINK_APRICORN: readonly string[] = [
  'potw-029', // Nidoran F
  'potw-032', // Nidoran M
  'potw-128', // Tauros
  'potw-113', // Chansey
  'potw-124', // Jynx
  'potw-030', // Nidorina
  'potw-033', // Nidorino
  'potw-241', // Miltank (exclusive)
]

// Lure Ball
const ENCOUNTERS_BLUE_APRICORN: readonly string[] = [
  'potw-118', // Goldeen
  'potw-129', // Magikarp
  'potw-158', // Totodile
  'potw-170', // Chinchou (exclusive)
  'potw-211', // Qwilfish (exclusive)
  'potw-222', // Corsola
  'potw-223', // Remoraid
  'potw-226', // Mantine
]

// Moon Ball
const ENCOUNTERS_YELLOW_APRICORN: readonly string[] = [
  'potw-133', // Eevee
  'potw-030', // Nidorina
  'potw-033', // Nidorino
  'potw-035', // Clefairy
  'potw-039', // Jigglypuff
  'potw-198', // Murkrow (exclusive)
  'potw-215', // Sneasel
  'potw-228', // Houndour
]

// Competition ball
const ENCOUNTERS_BUG_CATCHING: readonly string[] = [
  'potw-010', // Caterpie
  'potw-011', // Metapod
  'potw-012', // Butterfree
  'potw-013', // Weedle
  'potw-014', // Kakuna
  'potw-015', // Beedrill
  'potw-046', // Paras
  'potw-048', // Venonat
  'potw-123', // Scyther
  'potw-127', // Pinsir
  'potw-167', // Spinarak
  'potw-168', // Ariados
  'potw-165', // Ledyba
  'potw-166', // Ledian
  'potw-193', // Yanma (exclusive)
  'potw-204', // Pineco
]

const ENCOUNTERS = {
  pokeball: ENCOUNTERS_COMMON,
  greatball: ENCOUNTERS_UNCOMMON,
  ultraball: ENCOUNTERS_RARE,
  masterball: ENCOUNTERS_LEGENDARY,
  safariball: ENCOUNTERS_SAFARI,
  fastball: ENCOUNTERS_WHITE_APRICORN,
  friendball: ENCOUNTERS_GREEN_APRICORN,
  heavyball: ENCOUNTERS_BLACK_APRICORN,
  levelball: ENCOUNTERS_RED_APRICORN,
  loveball: ENCOUNTERS_PINK_APRICORN,
  lureball: ENCOUNTERS_BLUE_APRICORN,
  moonball: ENCOUNTERS_YELLOW_APRICORN,
  competitionball: ENCOUNTERS_BUG_CATCHING,
}

// 5% chance of finding an item
const HOLD_ITEMS = {
  'potw-007': 'blackglasses',
  'potw-012': 'silverpowder',
  'potw-015': 'poisonbarb',
  'potw-022': 'sharpbeak',
  'potw-035': 'moonstone',
  'potw-046': 'tinymushroom',
  'potw-047': 'bigmushroom',
  'potw-051': 'softsand',
  'potw-061': 'kingsrock',
  'potw-064': 'twistedspoon',
  'potw-065': 'twistedspoon',
  'potw-066': 'blackbelt',
  'potw-070': 'leafstone',
  'potw-074': 'everstone',
  'potw-075': 'everstone',
  'potw-076': 'everstone',
  'potw-079': 'kingsrock',
  'potw-081': 'magnet',
  'potw-082': 'magnet',
  'potw-085': 'sharpbeak',
  'potw-088': 'nugget',
  'potw-089': 'nugget',
  'potw-090': 'pearl',
  'potw-095': 'nugget',
  'potw-106': 'protein',
  'potw-107': 'iron',
  'potw-117': 'dragonscale',
  'potw-125': 'thunderstone',
  'potw-126': 'firestone',
  'potw-130': 'waterstone',
  'potw-149': 'dragonfang',
  'potw-173': 'moonstone',
  'potw-184': 'mysticwater',
  'potw-186': 'kingsrock',
  'potw-189': 'miracleseed',
  'potw-191': 'pomeg',
  'potw-198': 'blackglasses',
  'potw-199': 'kingsrock',
  'potw-200': 'spelltag',
  'potw-203': 'kelpsy',
  'potw-208': 'metalcoat',
  'potw-217': 'silkscarf',
  'potw-219': 'hardstone',
  'potw-221': 'nevermeltice',
  'potw-230': 'dragonscale',
  'potw-231': 'pomeg',
  'potw-232': 'pomeg',
  'potw-233': 'upgrade',
  'potw-238': 'kelpsy',
}

const SHINY_RATE = 1/1024
export const SHINY_LIST = [
  'potw-001',  // Bulbasaur
  'potw-002',  // Ivysaur
  'potw-003',  // Venusaur
  'potw-004',  // Charmander
  'potw-005',  // Charmeleon
  'potw-006',  // Charizard
  'potw-007',  // Squirtle
  'potw-008',  // Wartortle
  'potw-009',  // Blastoise
  'potw-025',  // Pikachu
  'potw-026',  // Raichu
  'potw-081',  // Magnemite
  'potw-082',  // Magneton
  'potw-092',  // Gastly
  'potw-093',  // Haunter
  'potw-094',  // Gengar
  'potw-104',  // Cubone
  'potw-105',  // Marowak
  'potw-115',  // Kangaskhan
  'potw-129',  // Magikarp
  'potw-130',  // Gyarados
  'potw-142',  // Aerodactyl
  'potw-163',  // Hoothoot
  'potw-164',  // Noctowl
  'potw-172',  // Pichu
  'potw-200',  // Misdreavus
  'potw-213',  // Shuckle
  'potw-231',  // Phanpy
  'potw-232',  // Donphan
]

interface Egg {
  species: string,
  laid?: number,
  hatch?: number,
}

// Gotta remove the egg, gotta add a new badge
exports.hatch = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {key} = data

  const doc = await db.collection('users').doc(userId).get()

  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist.');
  }
  const {eggs, currentBadges} = doc.data();

  for (let i = 0; i < eggs.length; i++) {
    const egg: Egg = eggs[i]
    if (egg.species != key) continue
    if (egg.laid) {
      const eggDuration = 60 * 60 * 24 * 7; // 1 WEEK
      const age = Math.floor((new Date().getTime()/1000) - egg.laid);
      if (age < eggDuration) {
        throw new functions.https.HttpsError('out-of-range', 'The egg is not moving much.');
      }
    } else if (egg.hatch) {
      if (Math.floor((new Date().getTime()/1000)) < egg.hatch) {
        throw new functions.https.HttpsError('out-of-range', 'The egg is not moving much.');
      }
    }
  
    eggs.splice(i, 1)
    currentBadges.push(egg.species);
    await db.collection('users').doc(userId).update({
      eggs,
      currentBadges
    })
    // Add an item to the items-history collection for stats
    await db.collection('items-history').add({
      userId,
      item: 'incubator',
      target: egg.species,
      timestamp: FieldValue.serverTimestamp()
    })
    const badgesDoc = await db.collection('badges').doc(egg.species).get()
    const {species} = badgesDoc.data();
    const url = Sprite.pkmn(egg.species)
    return {
      html: `<img src="${url}" /><br>Your egg hatched into ${species}!`
    }
  }
  throw new functions.https.HttpsError('not-found', 'You do not have this egg.');
});

interface FunctionThrowData {pokeball: string, duplicates: boolean}

exports.throw = functions.https.onCall(async (data: FunctionThrowData, context) => {
  const userId = context.auth.uid
  const {pokeball, duplicates} = data
  let currentBadges;
  let items;

  // Clone group for function-specific manipulation
  const group = Object.assign([], ENCOUNTERS[pokeball])

  if (!group) {
    throw new functions.https.HttpsError('invalid-argument', `Category of Pokemon ${pokeball} is invalid`);
  }

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }
  currentBadges = doc.data().currentBadges
  items = doc.data().items
  const hiddenItemsFound = doc.data().hiddenItemsFound

  if (!items[pokeball] || items[pokeball] <= 0) {
    console.error('No pokeballs found');
    throw new functions.https.HttpsError('out-of-range', 'No Pokeballs found');
  }
  // Check that the player has not captured too many Pokemon.
  // If they exceed the 1MB doc limit, bad things can happen.
  if (duplicates && currentBadges.length > 750) {
    throw new functions.https.HttpsError('out-of-range',
      'You have caught so many Pokemon, we are worried about them becoming endangered!')
  }

  /* HERE IS WHERE WE CAN INSERT SCENARIO-SPECIFIC POKEMON */
  const now = new Date()
  let guaranteedItem = ''
  const moonStoneEvent = now.getDay() === 1 && now.getHours() > 20
  if (pokeball === 'pokeball') {
    if (moonStoneEvent) {
      // Clefairy are available with a pokeball & moonstone on Monday nights 20:00 - 23:59
      group.push('potw-035')
    }
  } else if (pokeball === 'greatball') {
    if (now.getDay() === 5) { 
      // Lapras are available with a greatball or ultraball on Fridays
      group.push('potw-131')
    }
  } else if (pokeball === 'ultraball') {
    // If the player has won at least once in the Battle Box,
    // Hitmonlee and Hitmonchan are available w/ ultraball.
    const battleBox = await db.collection('battleBox')
      .where('userId', '==', userId)
      .where('result', '==', 1)
      .limit(1)
      .get()
    if (battleBox.docs.length > 0) {
      group.push('potw-106')
      group.push('potw-107')
    }
    if (now.getDay() === 5) { 
      // Lapras are available with a greatball or ultraball on Fridays
      group.push('potw-131')
    }
  } else if (pokeball === 'competitionball') {
    // On Tuesdays and Thursdays, make certain Pokemon more common
    if (now.getDay() === 2 || now.getDay() === 4) {
      group.push('potw-123', 'potw-123', 'potw-123', 'potw-123', 'potw-123',
        'potw-127', 'potw-127', 'potw-127', 'potw-127', 'potw-127',
        'potw-193', 'potw-193', 'potw-193')
      guaranteedItem = 'tinymushroom'
    }
  } else if (pokeball === 'masterball') {
    if (hiddenItemsFound.includes(CLEAR_BELL)) {
      group.push('potw-245')
    }
  }

  // Only make available Pokemon that the player does not currently have
  const availablePokemon = duplicates ? group : group.filter(i => !currentBadges.includes(i))

  if (availablePokemon.length === 0) {
    console.error('No pokemon left to find in this group')
    throw new functions.https.HttpsError('out-of-range',
      'Cannot find any Pokemon. Looks like you have caught them all.');
  }

  let selectedPokemon = availablePokemon[Math.floor(Math.random() * availablePokemon.length)];
  if (!selectedPokemon) {
    throw new functions.https.HttpsError('internal', 'Selected Pokemon does not exist'); 
  }

  // Items tied to specific encountered Pokemon
  if (selectedPokemon === 'potw-035' && moonStoneEvent) {
    guaranteedItem = 'moonstone'
  }

  // Shiny checker
  if (SHINY_LIST.includes(selectedPokemon) && Math.random() < SHINY_RATE) {
    // Oh wow it's a shiny!
    const badge = Badge.toBadge(selectedPokemon)
    badge.shiny = true
    selectedPokemon = Badge.toString(badge)
  }

  // Add to database
  console.log(`Adding ${selectedPokemon}`);
  currentBadges.push(selectedPokemon)

  // Remove current ball from inventory
  console.log(`Remove 1 ${pokeball}`);
  items[pokeball]--;

  // Check for random hidden items
  let holdItem = guaranteedItem // Preload with guaranteed item if available from conditional logic
  if (Math.random() < 0.005) {
    // 0.5% chance to pickup a Pokeball
    holdItem = 'pokeball'
  } else if (Math.random() < 0.0005) {
    // 0.05% chance to pickup a better item
    holdItem = Utils.randomItem([
      'greatball',
      'ultraball',
      'kingsrock',
      'sunstone'
    ])
  }
  // 5% chance to get a hold item
  if (HOLD_ITEMS[selectedPokemon] && Math.random() < 0.05) {
    holdItem = HOLD_ITEMS[selectedPokemon]
  }

  // If the user is suspected to be running a script, they will never get a held item
  if (checkScripting(doc.data().releasedTimes)) {
    holdItem = undefined
  }

  // Add to bag
  if (holdItem) {
    // Hold item!
    if (items[holdItem]) {
      items[holdItem]++
    } else {
      items[holdItem] = 1
    }
  }

  await db.runTransaction(async (transaction) => {
    await transaction.update(doc.ref, {
      currentBadges,
      items
    })
  })

  const url = Sprite.pkmn(selectedPokemon)
  const details = await Utils.getPokemonDetails(selectedPokemon)
  let html = `<img src="${url}" /><br>
    You caught a wild ${details.species}!<br>`
  if (holdItem) {
    html += `<br>It was holding a <strong>${holdItem}</strong>! You placed it in your bag.<br><br>`
  }
  html += `${details.species} was sent to the PC!`
  const pokedex = `${details.species}'s information was added to the Pokedex:<br>
    <em>${details.pokedex}</em>
    `
  return {
    html, pokedex
  }
})

const MAX_LENGTH = 5
const THRESHOLD = 60000 // 1 min
export function checkScripting(releasedTimes) {
  if (releasedTimes && releasedTimes.length >= MAX_LENGTH) {
    const lastReleaseDate = new Date(releasedTimes[MAX_LENGTH - 1])
    const now = new Date()
    if ((lastReleaseDate.getTime() + 1000 * 60 * 60 * 24 * 7) < now.getTime()) {
      return false // This is at least a week old, let them slide
    }
    let avg = (releasedTimes[MAX_LENGTH - 1] - releasedTimes[0]) / (releasedTimes.length - 1)
    if (avg < THRESHOLD) {
      return true
    }
  }
  return false
}

const RELEASE_ULTRA = [ 'potw-003', 'potw-006', 'potw-009', 'potw-012', 'potw-015', 'potw-018', 'potw-028', 'potw-031',
            'potw-034', 'potw-065', 'potw-068', 'potw-071', 'potw-076', 'potw-094', 'potw-113', 'potw-122', 'potw-123', 
            'potw-124', 'potw-125', 'potw-126', 'potw-144', 'potw-145', 'potw-146', 'potw-147', 'potw-148', 'potw-149',
            'potw-150', 'potw-151', 'potw-154', 'potw-157', 'potw-160', 'potw-181', 'potw-189', 'potw-242', 'potw-243',
            'potw-244', 'potw-245', 'potw-248', 'potw-249', 'potw-250', 'potw-251',
          ]

const RELEASE_GREAT = [ 'potw-002', 'potw-005', 'potw-008', 'potw-011', 'potw-014', 'potw-017', 'potw-020', 'potw-022',
            'potw-025', 'potw-026', 'potw-030', 'potw-033', 'potw-037', 'potw-044', 'potw-045', 'potw-047', 'potw-049',
            'potw-053', 'potw-055', 'potw-059', 'potw-062', 'potw-064', 'potw-067', 'potw-070', 'potw-078', 'potw-080',
            'potw-082', 'potw-083', 'potw-085', 'potw-091', 'potw-093', 'potw-097', 'potw-103', 'potw-105', 'potw-106',
            'potw-107', 'potw-108', 'potw-112', 'potw-114', 'potw-115', 'potw-119', 'potw-121', 'potw-130', 'potw-134',
            'potw-135', 'potw-136', 'potw-137', 'potw-138', 'potw-139', 'potw-140', 'potw-141', 'potw-142', 'potw-143',
            'potw-153', 'potw-156', 'potw-159', 'potw-169', 'potw-171', 'potw-176', 'potw-180', 'potw-182', 'potw-185',
            'potw-186', 'potw-188', 'potw-192', 'potw-195', 'potw-196', 'potw-197', 'potw-199', 'potw-205', 'potw-208',
            'potw-210', 'potw-212', 'potw-217', 'potw-219', 'potw-221', 'potw-229', 'potw-230', 'potw-233', 'potw-237',
            'potw-247',
          ]

exports.release = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {pokemon} = data

  return await db.runTransaction(async (t) => {
    const userRef = db.collection('users').doc(userId)
    const doc = await t.get(userRef)
    if (!doc.exists) {
      console.error('User does not exist')
      throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
    }
  
    let {currentBadges, items, releasedBadges} = doc.data()
    const spliceIndex = currentBadges.indexOf(pokemon)
    if (spliceIndex === -1) {
      // The user doesn't actually have this Pokemon
      console.error('User does not have Pokemon')
      throw new functions.https.HttpsError('invalid-argument', 'User does not have Pokemon');
    }  
    if (!releasedBadges) {
      releasedBadges = []
    }
    releasedBadges.push(pokemon)
    currentBadges.splice(spliceIndex, 1)
    let item = 'pokeball'
    if (RELEASE_ULTRA.includes(pokemon)) {
      item = 'ultraball'
    } else if (RELEASE_GREAT.includes(pokemon)) {
      item = 'greatball'
    }

    // ~ Anti-script behavior
    //   To limit the abuse of bots that continually catch and release Pokemon for special
    //   rewards, track the last several times that a Pokemon was released in order to
    //   perform statistical analysis
    let releasedTimes = []
    if (doc.data().releasedTimes && doc.data().releasedTimes.length > MAX_LENGTH) {
      // Perform analysis
      const analysis = checkScripting(doc.data().releasedTimes)
      if (analysis) {
        console.log(`User ${userId} may be using a script to automate releasing`)
        // Randomly do not assign them anything - high% chance
        if (Math.random() < 0.999) {
          item = ''
          console.log('There are consequences for this action')
        }
      }
      // Update array of times
      releasedTimes = doc.data().releasedTimes
      releasedTimes.splice(0, 1)
      releasedTimes.push(new Date().getTime())
    } else if (doc.data().releasedTimes) {
      releasedTimes = doc.data().releasedTimes
      releasedTimes.push(new Date().getTime())
    } else {
      releasedTimes.push(new Date().getTime())
    }

    if (item) {
      if (items[item]) {
        items[item]++
      } else {
        items[item] = 1
      }
    }

    await t.update(userRef, {
      currentBadges,
      items,
      releasedTimes
    })

    const releasedLog = await t.get(userRef.collection('adventureLog').doc('released'))

    const uniqueReleases = new Set()
    if (!releasedLog.exists) {
      releasedBadges.forEach(badge => {
        uniqueReleases.add(badge)
      })
      await t.set(releasedLog.ref, {
        count: releasedBadges.length,
        releasedBadges: Array.from(uniqueReleases)
      })
      // Clear out user reference since we've migrated
      await t.update(userRef, {
        releasedBadges: []
      })
      console.log('Migrated releases to adventure log')
    } else {
      const releasedBadgeSet = releasedLog.data().releasedBadges
      releasedBadgeSet.forEach(badge => {
        uniqueReleases.add(badge)
      })
      uniqueReleases.add(pokemon)
      await t.update(releasedLog.ref, {
        releasedBadges: Array.from(uniqueReleases),
        count: FieldValue.increment(1)
      })
    }

    if (item) {
      return {
        html: `You said good-bye to your Pokemon.
        As you did, you found a ${item} and placed it in your bag.`
      }
    } else {
      return {
        html: `You said good-bye to your Pokemon.`
      }
    }
  })
})
