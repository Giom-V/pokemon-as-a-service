import * as P from './type-pokemon'
import { WeatherType, RegionType, TerrainType } from './locations-list'
import * as L from './legendary-quests'
import { ItemId } from './type-item'
import { Badge, Pokemon } from './badge'
import * as Q from './quests'

export interface RaidBoss {
  species: P.BadgeId
}

// 1-3*
export const regionBoss: {[key in RegionType]: RaidBoss[]} = {
  'North America': [{
    species: Pokemon(P.Drapion, {var: 1})
  }, {
    species: Pokemon(P.Staraptor, {var: 2})
  }],
  'South America': [{
    species: Pokemon(P.Toxicroak, {var: 1})
  }, {
    species: Pokemon(P.Ariados, {var: 2})
  }],
  'North Europe': [{
    species: Pokemon(P.Mothim, {var: 1})
  }, {
    species: Pokemon(P.Vileplume, {var: 2})
  }],
  'Mediterranean': [{
    species: Pokemon(P.Lumineon, {var: 1})
  }, {
    species: Pokemon(P.Azumarill, {var: 1})
  }],
  'Africa / Middle East': [{
    species: Pokemon(P.Murkrow, {var: 1})
  }, {
    species: Pokemon(P.Houndoom, {var: 1})
  }],
  'Asia': [{
    species: Pokemon(P.Bronzong, {var: 1})
  }, {
    species: Pokemon(P.Hypno, {var: 2})
  }],
  'Pacific Islands': [{
    species: Pokemon(P.Rapidash, {var: 1})
  }, {
    species: Pokemon(P.Quagsire, {var: 1})
  }],
  'Australia / New Zealand': [{
    species: Pokemon(P.Donphan, {var: 1})
  }, {
    species: Pokemon(P.Muk, {var: 1})
  }],
}

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: Pokemon(P.Turtwig, {var: 1}),
  }, {
    species: Pokemon(P.Chimchar, {var: 1})
  }, {
    species: Pokemon(P.Piplup, {var: 1})
  }, {
    species: Pokemon(P.Oddish, {var: 2})
  }, {
    species: Pokemon(P.Bellsprout, {var: 2})
  }, {
    species: Pokemon(P.Cranidos, {var: 1})
  } , {
    species: Pokemon(P.Shieldon, {var: 1})
  }],
  /* 2-Star */
  [{
    species: Pokemon(P.Grotle, {var: 1})
  }, {
    species: Pokemon(P.Monferno, {var: 1})
  }, {
    species: Pokemon(P.Prinplup, {var: 1})
  }, {
    species: Pokemon(P.Cranidos, {var: 1})
  }, {
    species: Pokemon(P.Shieldon, {var: 1})
  }, {
    species: Pokemon(P.Spinda, {var: 1, form: 'h'})
  }],
  /* 3-Star */
  [{
    species: Pokemon(P.Torterra, {var: 1})
  }, {
    species: Pokemon(P.Infernape, {var: 1})
  }, {
    species: Pokemon(P.Empoleon, {var: 1})
  }, {
    species: Pokemon(P.Rampardos, {var: 1})
  }, {
    species: Pokemon(P.Bastiodon, {var: 1})
  }, {
    species: Pokemon(P.Spinda, {var: 1, form: 'h'})
  }],
  /* 4-Star */
  [{
    species: Pokemon(P.Vileplume, {var: 2})
  }, {
    species: Pokemon(P.Bellossom, {var: 2})
  }, {
    species: Pokemon(P.Breloom, {var: 2})
  }, {
    species: Pokemon(P.Victreebel, {var: 2})
  }, {
    species: Pokemon(P.Aerodactyl, {var: 3})
  }],
  /* 5-Star */
  [{
    species: Pokemon(P.Raikou, {var: 2})
  }, {
    species: Pokemon(P.Suicune, {var: 2})
  }, {
    species: Pokemon(P.Entei, {var: 2})
  }, {
    species: Pokemon(P.Lopunny, {var: 1})
  }, {
    species: Pokemon(P.Lopunny, {var: 2})
  }],
  /* 6-Star */
  [{
    species: Q.GLOBAL_QUESTS[0].boss,
  }],
  /* 7-Star */
  [{
    species: Pokemon(P.Bonsly, {var: 1}),
  }, {
    species: Pokemon(P.Mime_Jr, {var: 1}),
  }, {
    species: Pokemon(P.Munchlax, {var: 1}),
  }, {
    species: Pokemon(P.Buneary, {var: 1})
  }, {
    species: Pokemon(P.Buneary, {var: 2})
  }],
  /* 8-Star */
  [
    ...Object.values(regionBoss)[0],
    ...Object.values(regionBoss)[1],
    ...Object.values(regionBoss)[2],
    ...Object.values(regionBoss)[3],
    ...Object.values(regionBoss)[4],
    ...Object.values(regionBoss)[5],
    ...Object.values(regionBoss)[6],
    ...Object.values(regionBoss)[7],
  ]
]

// 1-2*
export const timeBoss: {'Day': RaidBoss[], 'Night': RaidBoss[]} = {
  'Day': [{
    species: Pokemon(P.Wynaut, {var: 2})
  }],
  'Night': [{
    species: Pokemon(P.Chingling, {var: 2})
  }]
}

// 3-4*
export const forecastBoss: {[key in WeatherType]: RaidBoss[]} = {
  Cloudy: [{
    species: Pokemon(P.Cherrim, {form: 'overcast', var: 1})
  }, {
    species: Pokemon(P.Altaria, {var: 1})
  }],
  'Diamond Dust': [{
    species: Pokemon(P.Abomasnow, {var: 1}),
  }, {
    species: Pokemon(P.Jynx, {var: 2})
  }],
  Fog: [{
    species: Pokemon(P.Wigglytuff, {var: 1})
  }, {
    species: Pokemon(P.Grumpig, {var: 1})
  }],
  'Heat Wave': [{
    species: Pokemon(P.Torkoal, {var: 1})
  }, {
    species: Pokemon(P.Arcanine, {var: 2})
  }],
  Rain: [{
    species: Pokemon(P.Starmie, {var: 1})
  }, {
    species: Pokemon(P.Slowbro, {var: 2})
  }],
  Sandstorm: [{
    species: Pokemon(P.Gliscor, {var: 1})
  }, {
    species: Pokemon(P.Whiscash, {var: 2})
  }],
  Snow: [{
    species: Pokemon(P.Abomasnow, {var: 1})
  }, {
    species: Pokemon(P.Jynx, {var: 2})
  }],
  Thunderstorm: [{
    species: Pokemon(P.Luxray, {var: 1})
  }, {
    species: Pokemon(P.Ampharos, {var: 2})
  }],
  Sunny: [{
    species: Pokemon(P.Furret, {var: 1})
  }, {
    species: Pokemon(P.Linoone, {var: 1})
  }]
}

// 2-4*
export const terrainBoss: {[key in TerrainType]: RaidBoss[]} = {
  Bay: [{
    species: Pokemon(P.Bibarel, {var: 1})
  }, {
    species: Pokemon(P.Floatzel, {var: 1})
  }],
  Beach: [{
    species: Pokemon(P.Gastrodon, {var: 1, form: 'westsea'})
  }, {
    species: Pokemon(P.Gastrodon, {var: 1, form: 'eastsea'})
  }],
  Mountain: [{
    species: Pokemon(P.Crobat, {var: 1})
  }, {
    species: Pokemon(P.Nosepass, {var: 2})
  }],
  Tropical: [{
    species: Pokemon(P.Cherrim, {var: 1, form: 'sunshine'})
  }, {
    species: Pokemon(P.Ninetales, {var: 2})
  }],
  Rural: [{
    species: Pokemon(P.Dusknoir, {var: 1})
  }, {
    species: Pokemon(P.Skuntank, {var: 1})
  }],
  Desert: [{
    species: Pokemon(P.Hippowdon, {var: 1})
  }, {
    species: Pokemon(P.Wormadam, {var: 1, form: 'sandy'})
  }],
  Grasslands: [{
    species: Pokemon(P.Lopunny, {var: 1})
  }, {
    species: Pokemon(P.Dunsparce, {var: 1})
  }],
  Gardens: [{
    species: Pokemon(P.Wormadam, {var: 1, form: 'plant'})
  }, {
    species: Pokemon(P.Mawile, {var: 1})
  }],
  Forest: [{
    species: Pokemon(P.Forretress, {var: 1})
  }, {
    species: Pokemon(P.Aipom, {var: 1})
  }],
  Urban: [{
    species: Pokemon(P.Purugly, {var: 1})
  }, {
    species: Pokemon(P.Wormadam, {var: 1, form: 'trash'})
  }],
  Rainforest: [{
    species: Pokemon(P.Carnivine, {var: 1})
  }, {
    species: Pokemon(P.Chatot, {var: 1})
  }],
  Oceanic: [{
    species: Pokemon(P.Milotic, {var: 1})
  }, {
    species: Pokemon(P.Seaking, {var: 1})
  }]
}

const isHalloweenish = () => {
  const date = new Date()
  return date.getMonth() === 9 && // October
    date.getDate() >= 30 // October 30th/31st
}

const isThanksgivingish = () => {
  const date = new Date()
  return date.getMonth() === 10 && // November
    date.getDate() >= 23 && // November 23rd
    date.getDate() <= 30 // November 30th
}

const isFebruary = () => {
  const date = new Date()
  return date.getMonth() === 1 // Feb
}

const captureSpiritomb: L.LegendaryQuest = {
  hints: [{
    completed: (r) => isHalloweenish(),
    msg: 'The souls are not restless',
  }, {
    completed: (r) => r.currentBadges.length >= 108,
    msg: 'You need to have connected with 108 souls',
  }]
}

const captureStaraptor: L.LegendaryQuest = {
  hints: [{
    completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Pidgeot),
    msg: 'Have you seen a large Pigeon?',
  }, {
    completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Noctowl),
    msg: 'Have you seen a hypnotic owl?',
  }, {
    completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Swellow),
    msg: 'Have you seen an intimidating swallow?',
  }, {
    completed: (r) => isThanksgivingish(),
    msg: 'Are you feeling thankful?',
  }]
}

const capturePokemonDay: L.LegendaryQuest = {
  hints: [{
    completed: (r) => isFebruary(),
    msg: 'Pokemon day has come and gone.'
  }]
}

// Additional T5 raids
export const conditionalBosses = {
  // [`${P.Deoxys_Attack}-var1`]: L.captureDeoxysAtk,
  [`${P.Deoxys_Defense}-var1`]: L.captureDeoxysDef,
  // [`${P.Deoxys_Speed}-var1`]: captureDeoxys,
  // [`${P.Latias}-var1`]: captureLatias,
  // [`${P.Latios}-var1`]: captureLatios,
  // [`${P.Spiritomb}-var1`]: captureSpiritomb,
  [Pokemon(P.Staraptor, {var: 1, gender: 'male'})]: captureStaraptor,
  [Pokemon(P.Staraptor, {var: 1, gender: 'female'})]: captureStaraptor,
  [Pokemon(P.Ditto, {shiny: true})]: capturePokemonDay,
  [Pokemon(P.Pikachu, {shiny: true, var: 1})]: capturePokemonDay,
  [Pokemon(P.Pikachu, {shiny: true, var: 2})]: capturePokemonDay,
}

const captureUnown: L.LegendaryQuest = {
  hints: [{
    completed: (r) => {
      const {currentBadges} = r
      const unownSet = new Set<string>()
      currentBadges.forEach(id => {
        const badge = Badge.toBadge(id)
        const isUnown = badge.id === 201 // Unown
        if (isUnown) {
          unownSet.add(badge.form)
        }
      })
      return unownSet.size >= 28
    },
    msg: 'The quick fox jumps over the lazy dog?!'
  }]
}

// Will be reset upon importing, which may not directly align with days
const dayOfMonth = new Date().getDate()
// a-z => days 1-26 (and day 0)
// !-? => days 27-31 (up to 31 days/month)
const unownForm = ['a', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k',
  'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
  '!', '?', '!', '?', '!']
conditionalBosses[`${P.Unown}-${unownForm[dayOfMonth]}`] = captureUnown

export const bossPrizes: {[badge: string]: ItemId[]} = {
  [P.Venusaur]: ['tr-Frenzy Plant'],
  [P.Charizard]: ['tr-Blast Burn'],
  [P.Blastoise]: ['tr-Hydro Cannon'],
  [P.Butterfree]: ['charti'],
  [P.Pidgeotto]: ['sharpbeak'],
  [P.Pichu]: ['lightball', 'tm-Volt Tackle'],
  [P.Pikachu]: ['lightball', 'tm-Volt Tackle'],
  [P.Raichu]: ['lightball'],
  [P.Nidoran_M]: ['moonstone'],
  [P.Clefable]: ['moonstone'],
  [P.Wigglytuff]: ['babiri'],
  [P.Golbat]: ['poisonbarb'],
  [P.Parasect]: ['occa', 'coba'],
  [P.Machamp]: ['expertbelt'],
  [P.Alakazam]: ['kasib'],
  [P.Weepinbell]: ['leafstone'],
  [P.Graveler]: ['pewtercrunchies', 'passho', 'rindo'],
  [P.Golem]: ['pewtercrunchies', 'passho', 'rindo'],
  [P.Muk]: ['blacksludge'],
  [P.Gengar]: ['colbur'],
  [P.Onix]: ['passho', 'rindo'],
  [P.Exeggutor]: ['tanga'],
  [P.Hitmonlee]: ['protein'],
  [P.Hitmonchan]: ['iron'],
  [P.Lickitung]: ['tm-Rollout'],
  [P.Rhydon]: ['protector', 'passho', 'rindo'],
  [P.Tangela]: ['tm-Ancient Power'],
  [P.Mr_Mime]: ['oddincense'],
  [P.Electabuzz]: ['electirizer'],
  [P.Magmar]: ['magmarizer'],
  [P.Gyarados]: ['ragecandybar'],
  [P.Ditto]: ['metalpowder', 'rarecandy'],
  [P.Porygon]: ['upgrade'],
  [P.Omastar]: ['rindo'],
  [P.Kabutops]: ['rindo'],
  [P.Snorlax]: ['fullincense'],
  [P.Articuno]: ['charti'],
  [P.Moltres]: ['charti'],
  [P.Dragonite]: ['yache'],
  [P.Ledian]: ['charti'],
  [P.Crobat]: ['poisonbarb'],
  [P.Togetic]: ['shinystone'],
  [P.Sudowoodo]: ['rockincense'],
  [P.Yanma]: ['tm-Ancient Power'],
  [P.Espeon]: ['sunstone'],
  [P.Umbreon]: ['moonstone'],
  [P.Murkrow]: ['duskstone'],
  [P.Misdreavus]: ['duskstone'],
  [P.Forretress]: ['occa'],
  [P.Gligar]: ['yache'],
  [P.Scizor]: ['metalcoat', 'occa'],
  [P.Sneasel]: ['razorclaw', 'chople'],
  [P.Heracross]: ['coba'],
  [P.Magcargo]: ['passho', 'shuca'],
  [P.Piloswine]: ['tm-Ancient Power'],
  [P.Corsola]: ['rindo'],
  [P.Mantine]: ['waveincense'],
  [P.Delibird]: ['charti'],
  [P.Kingdra]: ['haban'],
  [P.Porygon2]: ['dubiousdisc'],
  [P.Hitmontop]: ['carbos'],
  [P.Smeargle]: ['ragecandybar'],
  [P.Blissey]: ['luckincense', 'ovalstone'],
  [P.Celebi]: ['tanga'],
  [P.Beautifly]: ['charti'],
  [P.Shiftry]: ['tanga'],
  [P.Pelipper]: ['wacan'],
  [P.Breloom]: ['coba'],
  [P.Sableye]: ['roseli'],
  [P.Aggron]: ['chople'],
  [P.Roselia]: ['shinystone', 'roseincense'],
  [P.Illumise]: ['tanga'],
  [P.Volbeat]: ['tanga'],
  [P.Camerupt]: ['lavacookie', 'passho'],
  [P.Wynaut]: ['enigma'],
  [P.Turtwig]: ['adamantorb', 'lustrousorb'],
  [P.Grotle]: ['adamantorb', 'lustrousorb'],
  [P.Torterra]: ['adamantorb', 'lustrousorb'],
  [P.Chimchar]: ['adamantorb', 'lustrousorb'],
  [P.Monferno]: ['adamantorb', 'lustrousorb'],
  [P.Infernape]: ['adamantorb', 'lustrousorb'],
  [P.Piplup]: ['adamantorb', 'lustrousorb'],
  [P.Prinplup]: ['adamantorb', 'lustrousorb'],
  [P.Empoleon]: ['adamantorb', 'lustrousorb'],
  [P.Wormadam]: ['occa'],
  [P.Mothim]: ['charti'],
  [P.Vespiquen]: ['charti'],
  [P.Bastiodon]: ['chople', 'shuca'],
  [P.Kricketune]: ['metronome'],
  [P.Spiritomb]: ['reapercloth'],
  [P.Drapion]: ['lustrousorb'],
  [P.Toxicroak]: ['payapa'],
  [P.Bronzong]: ['adamantorb'],
  [P.Garchomp]: ['yache'],
  [P.Abomasnow]: ['occa'],
  [P.Weavile]: ['chople'],
  [P.Probopass]: ['chople', 'shuca'],
  [P.Rotom]: ['oldgateau'],
  // [P.Shaymin]: ['yache'],
}
