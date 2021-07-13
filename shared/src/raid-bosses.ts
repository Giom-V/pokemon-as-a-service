import * as P from './type-pokemon'
import { WeatherType, RegionType, TerrainType } from './locations-list'
import * as L from './legendary-quests'
import { ItemId } from './type-item'
import { Badge, Pokemon } from './badge2'
import * as Q from './quests'
import { BadgeId, PokemonForm } from './pokemon/types'

// Mark species as 4x likely to be shiny
export const BOOSTED_SHINY: BadgeId[] = [
  P.Braviary
]

export interface RaidBoss {
  species: BadgeId
  condition?: L.LegendaryQuest
}

// 1-3*
export const regionBoss: {[key in RegionType]: RaidBoss[]} = {
  'North America': [{
    species: Pokemon(P.Solrock, {var: 3})
  }, {
    species: Pokemon(P.Lunatone, {var: 3})
  }],
  'South America': [{
    species: Pokemon(P.Muk, {var: 2})
  }, {
    species: Pokemon(P.Dragonair, {var: 1})
  }],
  'North Europe': [{
    species: Pokemon(P.Granbull, {var: 2})
  }, {
    species: Pokemon(P.Delcatty, {var: 2})
  }],
  'Mediterranean': [{
    species: Pokemon(P.Glalie, {var: 1})
  }, {
    species: Pokemon(P.Froslass, {var: 1})
  }],
  'Africa / Middle East': [{
    species: Pokemon(P.Shelgon, {var: 2})
  }, {
    species: Pokemon(P.Dugtrio, {var: 2})
  }],
  'Asia': [{
    species: Pokemon(P.Wigglytuff, {var: 2})
  }, {
    species: Pokemon(P.Linoone, {var: 1})
  }],
  'Pacific Islands': [{
    species: Pokemon(P.Slowbro, {var: 1})
  }, {
    species: Pokemon(P.Meganium, {var: 1})
  }],
  'Australia / New Zealand': [{
    species: Pokemon(P.Pinsir, {var: 1})
  }, {
    species: Pokemon(P.Glaceon, {var: 2})
  }],
}

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: Pokemon(P.Bulbasaur, {var: 3}),
  }, {
    species: Pokemon(P.Charmander, {var: 3})
  }, {
    species: Pokemon(P.Squirtle, {var: 3})
  }, {
    species: Pokemon(P.Pidgey, {var: 2})
  }, {
    species: Pokemon(P.Spearow, {var: 2})
  }, {
    species: Pokemon(P.Lileep, {var: 3})
  }, {
    species: Pokemon(P.Anorith, {var: 3})
  }],
  /* 2-Star */
  [{
    species: Pokemon(P.Ivysaur, {var: 3})
  }, {
    species: Pokemon(P.Charmeleon, {var: 3})
  }, {
    species: Pokemon(P.Wartortle, {var: 3})
  }, {
    species: Pokemon(P.Lileep, {var: 3})
  }, {
    species: Pokemon(P.Anorith, {var: 3})
  }, {
    species: Pokemon(P.Spinda, {var: 1, form: 'k'})
  }, {
    species: Pokemon(P.Pidgeotto, {var: 2})
  }, {
    species: Pokemon(P.Spearow, {var: 2})
  }],
  /* 3-Star */
  [{
    species: Pokemon(P.Venusaur, {var: 3})
  }, {
    species: Pokemon(P.Charizard, {var: 3})
  }, {
    species: Pokemon(P.Blastoise, {var: 3})
  }, {
    species: Pokemon(P.Cradily, {var: 3})
  }, {
    species: Pokemon(P.Armaldo, {var: 3})
  }, {
    species: Pokemon(P.Spinda, {var: 1, form: 'k'})
  }],
  /* 4-Star */
  [{
    species: Pokemon(P.Braviary, {var: 1}),
    condition: {
      hints: [{
        completed: () => {
          const d = new Date()
          return d.getDate() <= 4
        },
        msg: "The eagles have returned to their nest."
      }]
    }
  }, {
    species: Pokemon(P.Dragonite, {var: 3})
  }, {
    species: Pokemon(P.Tyranitar, {var: 3})
  }, {
    species: Pokemon(P.Salamence, {var: 3})
  }, {
    species: Pokemon(P.Metagross, {var: 3})
  }],
  /* 5-Star */
  [{
    species: Pokemon(P.Deoxys, {form: 'attack', var: 2})
  }, {
    species: Pokemon(P.Entei, {var: 3})
  }, {
    species: Pokemon(P.Raikou, {var: 3})
  }, {
    species: Pokemon(P.Suicune, {var: 3})
  }],
  /* 6-Star */
  [{
    species: Q.GLOBAL_QUESTS[0].boss,
  }],
  /* 7-Star */
  [{
    species: Pokemon(P.Squirtle, {var: 1}),
  }, {
    species: Pokemon(P.Totodile, {var: 1}),
  }, {
    species: Pokemon(P.Mudkip, {var: 1}),
  }, {
    species: Pokemon(P.Piplup, {var: 1}),
  }, {
    species: Pokemon(P.Budew, {var: 1}),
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
    species: Pokemon(P.Glameow, {var: 2})
  }],
  'Night': [{
    species: Pokemon(P.Stunky, {var: 2})
  }]
}

// 3-4*
export const forecastBoss: {[key in WeatherType]: RaidBoss[]} = {
  Cloudy: [{
    species: Pokemon(P.Pinsir, {var: 3})
  }, {
    species: Pokemon(P.Heracross, {var: 3})
  }],
  'Diamond Dust': [{
    species: Pokemon(P.Jynx, {var: 3}),
  }, {
    species: Pokemon(P.Delibird, {var: 2})
  }],
  Fog: [{
    species: Pokemon(P.Alakazam, {var: 3})
  }, {
    species: Pokemon(P.Mr_Mime, {var: 2})
  }],
  'Heat Wave': [{
    species: Pokemon(P.Arcanine, {var: 3})
  }, {
    species: Pokemon(P.Jumpluff, {var: 1})
  }],
  Rain: [{
    species: Pokemon(P.Tentacruel, {var: 3})
  }, {
    species: Pokemon(P.Pelipper, {var: 2})
  }],
  Sandstorm: [{
    species: Pokemon(P.Corsola, {var: 3})
  }, {
    species: Pokemon(P.Marowak, {var: 1})
  }],
  Snow: [{
    species: Pokemon(P.Jynx, {var: 3}),
  }, {
    species: Pokemon(P.Delibird, {var: 2})
  }],
  Thunderstorm: [{
    species: Pokemon(P.Plusle, {var: 3})
  }, {
    species: Pokemon(P.Minun, {var: 3})
  }, {
    species: Pokemon(P.Electrode, {var: 2})
  }],
  Sunny: [{
    species: Pokemon(P.Persian, {var: 3})
  }, {
    species: Pokemon(P.Delcatty, {var: 2})
  }],
  Windy: [{
    species: Pokemon(P.Alakazam, {var: 3})
  }, {
    species: Pokemon(P.Mr_Mime, {var: 2})
  }],
}

// 2-4*
export const terrainBoss: {[key in TerrainType]: RaidBoss[]} = {
  Bay: [{
    species: Pokemon(P.Seadra, {var: 3})
  }, {
    species: Pokemon(P.Golduck, {var: 2})
  }],
  Beach: [{
    species: Pokemon(P.Starmie, {var: 3})
  }, {
    species: Pokemon(P.Lapras, {var: 2})
  }],
  Mountain: [{
    species: Pokemon(P.Lucario, {var: 2})
  }, {
    species: Pokemon(P.Machamp, {var: 2})
  }],
  Tropical: [{
    species: Pokemon(P.Victreebel, {var: 3})
  }, {
    species: Pokemon(P.Tropius, {var: 2})
  }],
  Rural: [{
    species: Pokemon(P.Spiritomb, {var: 2})
  }, {
    species: Pokemon(P.Dodrio, {var: 2})
  }],
  Desert: [{
    species: Pokemon(P.Gabite, {var: 2})
  }, {
    species: Pokemon(P.Claydol, {var: 2})
  }],
  Grasslands: [{
    species: Pokemon(P.Sandslash, {var: 3})
  }, {
    species: Pokemon(P.Fearow, {var: 2})
  }],
  Gardens: [{
    species: Pokemon(P.Vespiquen, {var: 2})
  }, {
    species: Pokemon(P.Sunflora, {var: 2})
  }],
  Forest: [{
    species: Pokemon(P.Pachirisu, {var: 2})
  }, {
    species: Pokemon(P.Ariados, {var: 2})
  }],
  Urban: [{
    species: Pokemon(P.Porygon_Z, {var: 3})
  }, {
    species: Pokemon(P.Swalot, {var: 2})
  }],
  Rainforest: [{
    species: Pokemon(P.Primeape, {var: 3})
  }, {
    species: Pokemon(P.Beautifly, {var: 2})
  }],
  Oceanic: [{
    species: Pokemon(P.Glalie, {var: 2})
  }, {
    species: Pokemon(P.Politoed, {var: 3})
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

const capturePokemonDay: L.LegendaryQuest = {
  hints: [{
    completed: (r) => isFebruary(),
    msg: 'Pokemon day has come and gone.'
  }]
}

const captureUnown: L.LegendaryQuest = {
  hints: [{
    completed: (r) => {
      const {currentBadges} = r
      const unownSet = new Set<string>()
      currentBadges.forEach(id => {
        const badge = new Badge(id)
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
standardBosses[5].push({
  species: Pokemon(P.Unown, {form: unownForm[dayOfMonth] as PokemonForm}),
  condition: captureUnown
})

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
  [P.Shaymin]: ['yache'],
}
