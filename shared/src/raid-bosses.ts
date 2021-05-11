import * as P from './type-pokemon'
import { WeatherType, RegionType, TerrainType } from './locations-list'
import * as L from './legendary-quests'
import { ItemId } from './type-item'
import { Badge, Pokemon, PokemonForm } from './badge'
import * as Q from './quests'

// Mark species as 4x likely to be shiny
export const BOOSTED_SHINY: P.BadgeId[] = [
  P.Kangaskhan
]

export interface RaidBoss {
  species: P.BadgeId
  condition?: L.LegendaryQuest
}

// 1-3*
export const regionBoss: {[key in RegionType]: RaidBoss[]} = {
  'North America': [{
    species: Pokemon(P.Rotom, {var: 1, form: 'mow'})
  }, {
    species: Pokemon(P.Ninjask, {var: 2})
  }],
  'South America': [{
    species: Pokemon(P.Rotom, {var: 1, form: 'fan'})
  }, {
    species: Pokemon(P.Venomoth, {var: 2})
  }],
  'North Europe': [{
    species: Pokemon(P.Rotom, {var: 1, form: 'frost'})
  }, {
    species: Pokemon(P.Marowak, {var: 2})
  }],
  'Mediterranean': [{
    species: Pokemon(P.Rotom, {var: 1, form: 'wash'})
  }, {
    species: Pokemon(P.Kingler, {var: 2})
  }],
  'Africa / Middle East': [{
    species: Pokemon(P.Rotom, {var: 1, form: 'heat'})
  }, {
    species: Pokemon(P.Dodrio, {var: 2})
  }],
  'Asia': [{
    species: Pokemon(P.Porygon_Z, {var: 2})
  }, {
    species: Pokemon(P.Medicham, {var: 1})
  }],
  'Pacific Islands': [{
    species: Pokemon(P.Magikarp, {var: 2})
  }, {
    species: Pokemon(P.Magcargo, {var: 2})
  }],
  'Australia / New Zealand': [{
    species: Pokemon(P.Rotom, {var: 1})
  }, {
    species: Pokemon(P.Gliscor, {var: 1})
  }],
}

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: Pokemon(P.Turtwig, {var: 2}),
  }, {
    species: Pokemon(P.Chimchar, {var: 2})
  }, {
    species: Pokemon(P.Piplup, {var: 2})
  }, {
    species: Pokemon(P.Nidoran_M, {var: 1})
  }, {
    species: Pokemon(P.Nidoran_F, {var: 1})
  }, {
    species: Pokemon(P.Cranidos, {var: 2})
  } , {
    species: Pokemon(P.Shieldon, {var: 2})
  }],
  /* 2-Star */
  [{
    species: Pokemon(P.Grotle, {var: 2})
  }, {
    species: Pokemon(P.Monferno, {var: 2})
  }, {
    species: Pokemon(P.Prinplup, {var: 2})
  }, {
    species: Pokemon(P.Cranidos, {var: 2})
  }, {
    species: Pokemon(P.Shieldon, {var: 2})
  }, {
    species: Pokemon(P.Spinda, {var: 1, form: 'i'})
  }],
  /* 3-Star */
  [{
    species: Pokemon(P.Torterra, {var: 2})
  }, {
    species: Pokemon(P.Infernape, {var: 2})
  }, {
    species: Pokemon(P.Empoleon, {var: 2})
  }, {
    species: Pokemon(P.Rampardos, {var: 2})
  }, {
    species: Pokemon(P.Bastiodon, {var: 2})
  }, {
    species: Pokemon(P.Spinda, {var: 1, form: 'i'})
  }],
  /* 4-Star */
  [{
    species: Pokemon(P.Kangaskhan, {var: 3}),
    condition: {
      hints: [{
        completed: () => {
          const d = new Date()
          return d.getDate() <= 10
        },
        msg: "Mothers are busy now."
      }]
    }
  }, {
    species: Pokemon(P.Nidoqueen, {var: 3})
  }, {
    species: Pokemon(P.Jynx, {var: 3})
  }, {
    species: Pokemon(P.Miltank, {var: 3})
  }],
  /* 5-Star */
  [{
    species: Pokemon(P.Deoxys, {var: 1, form: 'speed'})
  }, {
    species: Pokemon(P.Mesprit, {var: 1})
  }, {
    species: Pokemon(P.Latias, {var: 1})
  }, {
    species: Pokemon(P.Latios, {var: 1})
  }],
  /* 6-Star */
  [{
    species: Q.GLOBAL_QUESTS[0].boss,
  }],
  /* 7-Star */
  [{
    species: Pokemon(P.Bulbasaur, {var: 1}),
  }, {
    species: Pokemon(P.Chikorita, {var: 1}),
  }, {
    species: Pokemon(P.Treecko, {var: 1}),
  }, {
    species: Pokemon(P.Turtwig, {var: 1}),
  }, {
    species: Pokemon(P.Mantyke, {var: 1}),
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
    species: Pokemon(P.Castform, {var: 2})
  }, {
    species: Pokemon(P.Misdreavus, {var: 2})
  }],
  'Diamond Dust': [{
    species: Pokemon(P.Castform, {form: 'snowy', var: 2}),
  }, {
    species: Pokemon(P.Weavile, {var: 1})
  }],
  Fog: [{
    species: Pokemon(P.Mawile, {var: 1})
  }, {
    species: Pokemon(P.Togekiss, {var: 1})
  }],
  'Heat Wave': [{
    species: Pokemon(P.Castform, {form: 'sunny', var: 2})
  }, {
    species: Pokemon(P.Roserade, {var: 1})
  }],
  Rain: [{
    species: Pokemon(P.Castform, {form:'rainy', var: 2})
  }, {
    species: Pokemon(P.Floatzel, {var: 1})
  }],
  Sandstorm: [{
    species: Pokemon(P.Hippowdon, {var: 1})
  }, {
    species: Pokemon(P.Rhyperior, {var: 2})
  }],
  Snow: [{
    species: Pokemon(P.Castform, {form: 'snowy', var: 2})
  }, {
    species: Pokemon(P.Weavile, {var: 1})
  }],
  Thunderstorm: [{
    species: Pokemon(P.Magnezone, {var: 1})
  }, {
    species: Pokemon(P.Jolteon, {var: 2})
  }],
  Sunny: [{
    species: Pokemon(P.Purugly, {var: 1})
  }, {
    species: Pokemon(P.Tangrowth, {var: 1})
  }]
}

// 2-4*
export const terrainBoss: {[key in TerrainType]: RaidBoss[]} = {
  Bay: [{
    species: Pokemon(P.Cloyster, {var: 2})
  }, {
    species: Pokemon(P.Bibarel, {var: 2})
  }],
  Beach: [{
    species: Pokemon(P.Rhyperior, {var: 2})
  }, {
    species: Pokemon(P.Gastrodon, {var: 2, form: 'westsea'})
  }, {
    species: Pokemon(P.Gastrodon, {var: 2, form: 'eastsea'})
  }],
  Mountain: [{
    species: Pokemon(P.Probopass, {var: 2})
  }, {
    species: Pokemon(P.Skarmory, {var: 3})
  }],
  Tropical: [{
    species: Pokemon(P.Cherrim, {var: 2, form: 'sunshine'})
  }, {
    species: Pokemon(P.Scizor, {var: 2})
  }],
  Rural: [{
    species: Pokemon(P.Skuntank, {var: 2})
  }, {
    species: Pokemon(P.Kecleon, {var: 2})
  }],
  Desert: [{
    species: Pokemon(P.Hippowdon, {var: 2})
  }, {
    species: Pokemon(P.Flygon, {var: 2})
  }],
  Grasslands: [{
    species: Pokemon(P.Lopunny, {var: 2})
  }, {
    species: Pokemon(P.Girafarig, {var: 2})
  }],
  Gardens: [{
    species: Pokemon(P.Roserade, {var: 2})
  }, {
    species: Pokemon(P.Ludicolo, {var: 2})
  }],
  Forest: [{
    species: Pokemon(P.Kricketune, {var: 1})
  }, {
    species: Pokemon(P.Shiftry, {var: 2})
  }],
  Urban: [{
    species: Pokemon(P.Purugly, {var: 2})
  }, {
    species: Pokemon(P.Sableye, {var: 2})
  }],
  Rainforest: [{
    species: Pokemon(P.Carnivine, {var: 2})
  }, {
    species: Pokemon(P.Slaking, {var: 2})
  }],
  Oceanic: [{
    species: Pokemon(P.Lumineon, {var: 2})
  }, {
    species: Pokemon(P.Relicanth, {var: 2})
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
