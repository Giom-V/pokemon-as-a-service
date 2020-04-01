import { UserDoc, LocationDoc } from "./db-types";
import { CLEAR_BELL, SHINY_CHARM, CATCH_CHARM_RBY, CATCH_CHARM_GSC } from "./game-config";
import { season, location_cron } from "./location";

export const moonstoneEvent = () => {
  const now = new Date()
  return now.getDay() === 1 && now.getHours() >= 20
}

export const bugcatchingContest = () => {
  const now = new Date()
  return now.getDay() === 2 || now.getDay() === 4
}

const enableGsc = (user: UserDoc) => {
  return user.hiddenItemsFound.includes(CATCH_CHARM_RBY)
}

const enableRse = (user: UserDoc) => {
  return user.hiddenItemsFound.includes(CATCH_CHARM_GSC)
}

const ENCOUNTERS_COMMON = (user: UserDoc, now: Date, location?: LocationDoc) => {
  const johto = enableGsc(user)
  const list = [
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
    'potw-090',  // Shellder
    'potw-100',  // Voltorb
    'potw-102',  // Exeggcute
    'potw-109',  // Koffing
    'potw-118',  // Goldeen
    'potw-129',  // Magikarp
    'potw-133',  // Eevee
  ]

  if (johto) {
    list.push(
      'potw-152',  // Chikorita
      'potw-155',  // Cyndaquil
      'potw-158',  // Totodile
      'potw-161',  // Sentret
      'potw-163',  // Hoothoot
      'potw-165',  // Ledyba
      'potw-167',  // Spinarak
      'potw-177',  // Natu
      'potw-183',  // Marill
      'potw-194',  // Wooper
      'potw-209',  // Snubbull
      'potw-216',  // Teddiursa
      'potw-218',  // Slugma
      'potw-220',  // Swinub
      'potw-223',  // Remoraid
      'potw-228',  // Houndour
      'potw-231',  // Phanpy
    )
  }

  if (moonstoneEvent()) {
    // Clefairy are available with a pokeball & moonstone on Monday nights 20:00 - 23:59
    list.push('potw-035', 'potw-035', 'potw-035', 'potw-035', 'potw-035')
  }

  if (now.getMonth() === 11) {
    // Holiday bird in December
    list.push('potw-225', 'potw-225')
  }

  if (location) {
    if (location.forecast === 'Sandstorm' && johto) {
      list.push('potw-207', 'potw-207') // Gligar
    }
    if (location.region === 'Mediterranean') {
      list.push('potw-098', 'potw-098') // Krabby
    }
    if (location.region === 'North America' && johto) {
      list.push('potw-204', 'potw-204') // Pineco
    }
    if (location.terrain === 'Forest' && johto) {
      list.push('potw-234', 'potw-234') // Stantler
    }
    if (location.terrain === 'Rainforest' && johto) {
      list.push('potw-190', 'potw-190') // Aipom
    }
    if (location.terrain === 'Mountain') {
      list.push('potw-081', 'potw-081') // Magnemite
    }
    if (location.terrain === 'Oceanic') {
      list.push('potw-086', 'potw-086') // Seel
    }
    if (location.terrain === 'Grasslands' && johto) {
      list.push('potw-179', 'potw-179') // Mareep
    }
    if (location.terrain === 'Gardens' && johto) {
      list.push('potw-187', 'potw-187') // Hoppip
    }
    if (location.terrain === 'Urban') {
      list.push('potw-088', 'potw-088') // Grimer
    }
  }

  return {
    list,
    guaranteedItem: (species) => {
      if (species === 'potw-035' && moonstoneEvent()) {
        return 'moonstone'
      }
      return ''
    }
  }
}

const ENCOUNTERS_UNCOMMON = (user, now: Date, location?: LocationDoc) => {
  const johto = enableGsc(user)
  const list = [
    'potw-001',  // Bulbasaur
    'potw-004',  // Charmander
    'potw-007',  // Squirtle
    'potw-011',  // Metapod
    'potw-014',  // Kakuna
    'potw-017',  // Pidgeotto
    'potw-020',  // Raticate
    'potw-022',  // Fearow
    'potw-025',  // Pikachu
    'potw-027',  // Sandshrew
    'potw-035',  // Clefairy
    'potw-037',  // Vulpix
    'potw-047',  // Parasect
    'potw-049',  // Venomoth
    'potw-051',  // Dugtrio
    'potw-057',  // Primeape
    'potw-058',  // Growlithe
    'potw-061',  // Poliwhirl
    'potw-063',  // Abra
    'potw-066',  // Machop
    'potw-077',  // Ponyta
    'potw-081',  // Magnemite
    'potw-084',  // Doduo
    'potw-089',  // Muk
    'potw-092',  // Gastly
    'potw-095',  // Onix
    'potw-096',  // Drowzee
    'potw-099',  // Kingler
    'potw-101',  // Electrode
    'potw-104',  // Cubone
    'potw-111',  // Rhyhorn
    'potw-117',  // Seadra
  ]

  if (johto) {
    list.push(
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
      'potw-221',  // Piloswine
      'potw-227',  // Skarmory
      'potw-234',  // Stantler
    )
  }

  if (now.getDay() === 5) {
    // Lapras are available with a greatball or ultraball on Fridays
    list.push('potw-131')
  }
  if (location) {
    if (location.forecast === 'Cloudy') {
      list.push('potw-044', 'potw-044') // Gloom
    }
    if (location.forecast === 'Heat Wave' && johto) {
      list.push('potw-219', 'potw-219') // Magcargo
    }
    if (location.forecast === 'Fog') {
      list.push('potw-110', 'potw-110') // Weezing
    }
    if (location.forecast === 'Thunderstorm') {
      list.push('potw-082', 'potw-082') // Magneton
    }
    if (location.forecast === 'Fog') {
      list.push('potw-147', 'potw-147') // Dratini
    }
    if (location.forecast === 'Cloudy') {
      list.push('potw-055', 'potw-055') // Golduck
    }
    if (location.region === 'Africa / Middle East') {
      list.push('potw-024', 'potw-024') // Arbok
    }
    if (location.region === 'Pacific Islands') {
      list.push('potw-053', 'potw-053') // Persian
    }
    if (location.region === 'South America') {
      list.push('potw-079', 'potw-079') // Slowpoke
    }
    if (location.region === 'Asia') {
      list.push('potw-119', 'potw-119') // Seaking
    }
    if (location.terrain === 'Oceanic') {
      list.push('potw-087', 'potw-087') // Dewgong
    }
    if (location.terrain === 'Desert') {
      list.push('potw-028', 'potw-028') // Sandslash
    }
    if (location.terrain === 'Forest') {
      list.push('potw-083', 'potw-083') // Farfetch'd
    }
    if (location.terrain === 'Tropical') {
      list.push('potw-012', 'potw-012') // Butterfree
    }
    if (location.terrain === 'Oceanic' && johto) {
      list.push('potw-226', 'potw-226') // Mantine
    }
  }
  return {
    list,
    guaranteedItem: () => ''
  }
}

const ENCOUNTERS_RARE = (user: UserDoc, now: Date, location?: LocationDoc) => {
  const johto = enableGsc(user)
  const list = [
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
    'potw-053',  // Persian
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
    'potw-130',  // Gyarados
    'potw-137',  // Porygon
    'potw-147',  // Dratini
    'potw-148',  // Dragonair
  ]

  if (johto) {
    list.push(
      'potw-154',  // Meganium
      'potw-157',  // Typhlosion
      'potw-160',  // Feraligatr
      'potw-181',  // Ampharos
      'potw-202',  // Wobbuffet
      'potw-203',  // Girafarig
      'potw-205',  // Forretress
      'potw-217',  // Ursaring
      'potw-224',  // Octillery
      'potw-229',  // Houndoom
      'potw-232',  // Donphan
      'potw-246',  // Larvitar
    )
  }
  if (user.battleBoxRecord && user.battleBoxRecord[1] > 6) {
    // If the player has won at least six times in the Battle Box,
    // Hitmonlee and Hitmonchan are available w/ ultraball.
    list.push('potw-106')
    list.push('potw-107')
  }
  if (now.getDay() === 5) {
    // Lapras are available with a greatball or ultraball on Fridays
    list.push('potw-131')
  }
  if (season(now) === 'Winter') {
    list.push('potw-225') // Delibird
  }
  if (location) {
    if (location.forecast === 'Heat Wave') {
      list.push('potw-126', 'potw-126') // Magmar
    }
    if (location.forecast === 'Snow') {
      list.push('potw-124', 'potw-124') // Jynx
    }
    if (location.forecast === 'Thunderstorm') {
      list.push('potw-125', 'potw-125') // Electabuzz
    }
    if (location.region === 'North Europe') {
      list.push('potw-122', 'potw-122') // Mr. Mime
    }
    if (location.region === 'Pacific Islands' && johto) {
      list.push('potw-171', 'potw-171') // Lanturn
    }
    if (location.terrain === 'Rural' && johto) {
      list.push('potw-200', 'potw-200') // Misdreavus
    }
    if (location.terrain === 'Forest') {
      list.push('potw-123', 'potw-123') // Scyther
    }
    if (location.forecast === 'Snow' || location.forecast === 'Diamond Dust') {
      list.push('potw-225', 'potw-225') // Delibird
    }
    if (location.terrain === 'Mountain' && location.forecast === 'Sandstorm' && johto) {
      list.push('potw-248', 'potw-248') // Tyranitar
    }
    if (location.terrain === 'Oceanic' && location.forecast === 'Fog') {
      list.push('potw-149', 'potw-149') // Dragonite
    }
    if (location.region === 'Australia / New Zealand' && location.forecast === 'Cloudy') {
      list.push('potw-115', 'potw-115') // Kangaskhan
    }
    if (location.forecast === 'Diamond Dust') {
      list.push('potw-132', 'potw-132') // Ditto
    }
  }
  return {
    list,
    guaranteedItem: () => ''
  }
}

const ENCOUNTERS_LEGENDARY = (user: UserDoc) => {
  const johto = enableGsc(user)
  const list = [
    'potw-144',  // Articuno
    'potw-145',  // Zapdos
    'potw-146',  // Moltres
    'potw-149',  // Dragonite
  ]

  if (johto) {
    list.push(
      'potw-243',  // Raikou
      'potw-244',  // Entei
      'potw-248',  // Tyranitar
    )
  }

  if (user.hiddenItemsFound.includes(CLEAR_BELL)) {
    list.push('potw-245')  // Suicune
  }

  return {
    list,
    guaranteedItem: () => ''
  }
}

const ENCOUNTERS_SAFARI = () => {
  const list = [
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

  return {
    list,
    guaranteedItem: () => ''
  }
}

// Fast Ball
const ENCOUNTERS_WHITE_APRICORN = () => {
  const list = [
    'potw-101', // Electrode
    'potw-051', // Dugtrio
    'potw-053', // Persian
    'potw-064', // Kadabra
    'potw-078', // Rapidash
    'potw-123', // Scyther
    'potw-189', // Jumpluff (exclusive)
    'potw-215', // Sneasel
  ]

  return {
    list,
    guaranteedItem: () => ''
  }
}

// Friend Ball
const ENCOUNTERS_GREEN_APRICORN = () => {
  const list = [
    'potw-042', // Golbat
    'potw-133', // Eevee
    'potw-133', // Eevee
    'potw-113', // Chansey
    'potw-025', // Pikachu
    'potw-035', // Clefairy
    'potw-039', // Jigglypuff
    'potw-176', // Togetic (exclusive*)
  ]

  return {
    list,
    guaranteedItem: () => ''
  }
}

// Heavy Ball
const ENCOUNTERS_BLACK_APRICORN = () => {
  const list = [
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

  return {
    list,
    guaranteedItem: () => ''
  }
}

// Level Ball
const ENCOUNTERS_RED_APRICORN = () => {
  const list = [
    'potw-012', // Butterfree
    'potw-015', // Beedrill
    'potw-162', // Furret
    'potw-164', // Noctowl
    'potw-166', // Ledian
    'potw-168', // Ariados
    'potw-195', // Quagsire
    'potw-180', // Flaaffy (exclusive)
  ]

  return {
    list,
    guaranteedItem: () => ''
  }
}

// Love Ball
const ENCOUNTERS_PINK_APRICORN = () => {
  const list = [
    'potw-029', // Nidoran F
    'potw-032', // Nidoran M
    'potw-128', // Tauros
    'potw-113', // Chansey
    'potw-124', // Jynx
    'potw-030', // Nidorina
    'potw-033', // Nidorino
    'potw-241', // Miltank (exclusive)
  ]

  return {
    list,
    guaranteedItem: () => ''
  }
}

// Lure Ball
const ENCOUNTERS_BLUE_APRICORN = () => {
  const list = [
    'potw-118', // Goldeen
    'potw-129', // Magikarp
    'potw-158', // Totodile
    'potw-170', // Chinchou (exclusive)
    'potw-211', // Qwilfish (exclusive)
    'potw-222', // Corsola
    'potw-223', // Remoraid
    'potw-226', // Mantine
  ]

  return {
    list,
    guaranteedItem: () => ''
  }
}

// Moon Ball
const ENCOUNTERS_YELLOW_APRICORN = () => {
  const list = [
    'potw-133', // Eevee
    'potw-030', // Nidorina
    'potw-033', // Nidorino
    'potw-035', // Clefairy
    'potw-039', // Jigglypuff
    'potw-198', // Murkrow (exclusive)
    'potw-215', // Sneasel
    'potw-228', // Houndour
  ]

  return {
    list,
    guaranteedItem: () => ''
  }
}

// Competition ball
const ENCOUNTERS_BUG_CATCHING = (_, now: Date, location?: LocationDoc) => {
  const list = [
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
    'potw-165', // Ledyba
    'potw-166', // Ledian
    'potw-167', // Spinarak
    'potw-168', // Ariados
    'potw-204', // Pineco
  ]

  if (bugcatchingContest()) {
    // On Tuesdays and Thursdays, make certain Pokemon more common
    list.push('potw-123', 'potw-123', 'potw-123', 'potw-123', 'potw-123',
      'potw-127', 'potw-127', 'potw-127', 'potw-127', 'potw-127',
      'potw-193', 'potw-193', 'potw-193')
  }

  if (location) {
    if (location.terrain === 'Rainforest' || location.terrain === 'Forest') {
      list.push('potw-205') // Foretress
    }
  }

  return {
    list,
    guaranteedItem: (species, _, location) => {
      if (location && location.terrain === 'Rainforest' && species === 'potw-205') {
        return 'bigmushroom'
      }
      if (bugcatchingContest()) {
        return 'tinymushroom'
      }
      return ''
    },
  }
}

interface EncounterTable {
  [key: string]: (user: UserDoc, time: Date, location?: LocationDoc) => Encounter
}

interface Encounter {
  list: string[]
  guaranteedItem: (species: string, time: Date, location?: LocationDoc) => string
}

export const ENCOUNTERS: EncounterTable = {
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
export const HOLD_ITEMS = {
  'potw-007': 'blackglasses',
  'potw-012': 'silverpowder',
  'potw-015': 'poisonbarb',
  'potw-022': 'sharpbeak',
  'potw-025': 'lightball',
  'potw-035': 'moonstone',
  'potw-046': 'tinymushroom',
  'potw-047': 'bigmushroom',
  'potw-051': 'softsand',
  'potw-061': 'kingsrock',
  'potw-064': 'twistedspoon',
  'potw-065': 'twistedspoon',
  'potw-066': 'blackbelt',
  'potw-067': 'focusband',
  'potw-070': 'leafstone',
  'potw-074': 'everstone',
  'potw-075': 'everstone',
  'potw-076': 'everstone',
  'potw-079': 'kingsrock',
  'potw-081': 'magnet',
  'potw-082': 'magnet',
  'potw-083': 'leek',
  'potw-085': 'sharpbeak',
  'potw-088': 'nugget',
  'potw-089': 'nugget',
  'potw-090': 'pearl',
  'potw-095': 'nugget',
  'potw-105': 'thickclub',
  'potw-106': 'protein',
  'potw-107': 'iron',
  'potw-113': 'luckypunch',
  'potw-117': 'dragonscale',
  'potw-122': 'brightpowder',
  'potw-123': 'silverpowder',
  'potw-124': 'nevermeltice',
  'potw-125': 'thunderstone',
  'potw-126': 'firestone',
  'potw-130': 'waterstone',
  'potw-131': 'mysticwater',
  'potw-143': 'leftovers',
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
  'potw-225': 'nugget',
  'potw-230': 'dragonscale',
  'potw-231': 'pomeg',
  'potw-232': 'pomeg',
  'potw-233': 'upgrade',
  'potw-238': 'kelpsy',
}

export const HOLD_ITEM_RATE = () => 0.05
export const SHINY_RATE = (hiddenItemsFound: string[]) => {
  if (hiddenItemsFound.includes(SHINY_CHARM)) {
    return 3/1024
  }
  return 1/1024
}
