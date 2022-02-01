import * as P from './type-pokemon'
import { WeatherType, RegionType, TerrainType, Location } from './locations-list'
import * as L from './legendary-quests'
import { ItemId } from './items-list'
import { TeamsBadge, Potw } from './badge2'
import * as Q from './quests'
import { BadgeId, PokemonForm } from './pokemon/types'
import * as SunCalc from 'suncalc'

// Mark species as 4x likely to be shiny
export const BOOSTED_SHINY: BadgeId[] = [
  P.Samurott,
]

export interface RaidBoss {
  species: BadgeId
  condition?: L.LegendaryQuest
}

const captureCresselia: L.LegendaryQuest = {
  hints: [{
    completed: () => {
      const {phase} = SunCalc.getMoonIllumination(new Date())
      return phase >= 0.225 && phase <= 0.325 // Quarter-moon
    },
    msg: 'The moon is not in the right spot.'
  }]
}

const capturePhione: L.LegendaryQuest = {
  hints: [{
    completed: (r) => {
      if (r.location.terrain !== 'Oceanic') return false
      if (r.location.forecast !== 'Heat Wave') return false
      return true
    },
    msg: 'The ocean is not warm enough to attract this Pokémon.'
  }]
}

const captureSpiritomb: L.LegendaryQuest = {
  hints: [{
    completed: () => isHalloweenish(),
    msg: 'The souls are not restless',
  }, {
    completed: (r) => r.currentBadges.length >= 108,
    msg: 'You need to have connected with 108 souls',
  }]
}

// 1-3*
export const regionBoss: {[key in RegionType]: {[rating: number]: RaidBoss[]}} = {
  'North America': {
    1: [{
      species: Potw(P.Dwebble, {var: 3})
    }, {
      species: Potw(P.Pansage, {var: 3})
    }],
    2: [{
      species: Potw(P.Dwebble, {var: 3})
    }, {
      species: Potw(P.Pansage, {var: 3})
    }],
    3: [{
      species: Potw(P.Crustle, {var: 3})
    }, {
      species: Potw(P.Simisage, {var: 3})
    }]
  },
  'South America': {
    1: [{
      species: Potw(P.Joltik, {var: 3})
    }, {
      species: Potw(P.Roggenrola, {var: 3})
    }],
    2: [{
      species: Potw(P.Joltik, {var: 3})
    }, {
      species: Potw(P.Boldore, {var: 3})
    }],
    3: [{
      species: Potw(P.Galvantula, {var: 3})
    }, {
      species: Potw(P.Gigalith, {var: 3})
    }]
  },
  'North Europe': {
    1: [{
      species: Potw(P.Druddigon, {var: 3})
    }, {
      species: Potw(P.Timburr, {var: 3})
    }],
    2: [{
      species: Potw(P.Druddigon, {var: 3})
    }, {
      species: Potw(P.Gurdurr, {var: 3})
    }],
    3: [{
      species: Potw(P.Druddigon, {var: 3})
    }, {
      species: Potw(P.Conkeldurr, {var: 3})
    }]
  },
  'Mediterranean': {
    1: [{
      species: Potw(P.Tympole, {var: 3})
    }, {
      species: Potw(P.Pansear, {var: 3})
    }],
    2: [{
      species: Potw(P.Palpitoad, {var: 3})
    }, {
      species: Potw(P.Pansear, {var: 3})
    }],
    3: [{
      species: Potw(P.Seismitoad, {var: 3})
    }, {
      species: Potw(P.Simisear, {var: 3})
    }]
  },
  'Africa / Middle East': {
    1: [{
      species: Potw(P.Woobat, {var: 3})
    }, {
      species: Potw(P.Blitzle, {var: 3})
    }],
    2: [{
      species: Potw(P.Woobat, {var: 3})
    }, {
      species: Potw(P.Blitzle, {var: 3})
    }],
    3: [{
      species: Potw(P.Swoobat, {var: 3})
    }, {
      species: Potw(P.Zebstrika, {var: 3})
    }]
  },
  'Asia': {
    1: [{
      species: Potw(P.Audino, {var: 3})
    }, {
      species: Potw(P.Munna, {var: 3})
    }],
    2: [{
      species: Potw(P.Audino, {var: 3})
    }, {
      species: Potw(P.Munna, {var: 3})
    }],
    3: [{
      species: Potw(P.Audino, {var: 3})
    }, {
      species: Potw(P.Musharna, {var: 3})
    }]
  },
  'Pacific Islands': {
    1: [{
      species: Potw(P.Pidove, {var: 3})
    }, {
      species: Potw(P.Mareep, {var: 3})
    }],
    2: [{
      species: Potw(P.Tranquill, {var: 3})
    }, {
      species: Potw(P.Flaaffy, {var: 3})
    }],
    3: [{
      species: Potw(P.Unfezant, {var: 3})
    }, {
      species: Potw(P.Ampharos, {var: 3})
    }]
  },
  'Australia / New Zealand': {
    1: [{
      species: Potw(P.Sandile, {var: 3})
    }, {
      species: Potw(P.Trubbish, {var: 3})
    }],
    2: [{
      species: Potw(P.Krokorok, {var: 3})
    }, {
      species: Potw(P.Trubbish, {var: 3})
    }],
    3: [{
      species: Potw(P.Krookodile, {var: 3})
    }, {
      species: Potw(P.Garbodor, {var: 3})
    }]
  },
}

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: Potw(P.Snivy, {var: 3}),
  }, {
    species: Potw(P.Tepig, {var: 3})
  }, {
    species: Potw(P.Oshawott, {var: 3})
  }, {
    species: Potw(P.Foongus, {var: 3})
  }, {
    species: Potw(P.Scraggy, {var: 3})
  }, {
    species: Potw(P.Lileep, {var: 3})
  }, {
    species: Potw(P.Anorith, {var: 3})
  }],
  /* 2-Star */
  [{
    species: Potw(P.Servine, {var: 3})
  }, {
    species: Potw(P.Pignite, {var: 3})
  }, {
    species: Potw(P.Dewott, {var: 3})
  }, {
    species: Potw(P.Lileep, {var: 3})
  }, {
    species: Potw(P.Anorith, {var: 3})
  }, {
    species: Potw(P.Spinda, {var: 2, form: 'e'})
  }, {
    species: Potw(P.Amoonguss, {var: 3})
  }, {
    species: Potw(P.Scrafty, {var: 3})
  }],
  /* 3-Star */
  [{
    species: Potw(P.Serperior, {var: 3})
  }, {
    species: Potw(P.Emboar, {var: 3})
  }, {
    species: Potw(P.Samurott, {var: 3})
  }, {
    species: Potw(P.Cradily, {var: 3})
  }, {
    species: Potw(P.Armaldo, {var: 3})
  }, {
    species: Potw(P.Spinda, {var: 2, form: 'e'})
  }, {
    species: Potw(P.Cyndaquil, {var: 1})
  }, {
    species: Potw(P.Oshawott, {var: 1})
  }],
  /* 4-Star */
  [{
    species: Potw(P.Quilava, {var: 1}),
  }, {
    species: Potw(P.Dewott, {var: 1})
  }, {
    species: Potw(P.Drilbur, {var: 3})
  }, {
    species: Potw(P.Pawniard, {var: 3})
  }],
  /* 5-Star */
  [{
    species: Potw(P.Typhlosion, {var: 1}),
  }, {
    species: Potw(P.Samurott, {var: 1}),
  }, {
    species: Potw(P.Excadrill, {var: 3}),
  }, {
    species: Potw(P.Cresselia, {var: 1}),
    condition: captureCresselia
  }],
  /* 6-Star */
  [{
    species: Q.GLOBAL_QUESTS[0].boss,
  }],
  /* 7-Star */
  [{
    species: Potw(P.Squirtle, {var: 1}),
  }, {
    species: Potw(P.Totodile, {var: 1}),
  }, {
    species: Potw(P.Mudkip, {var: 1}),
  }, {
    species: Potw(P.Piplup, {var: 1}),
  }, {
    species: Potw(P.Oshawott, {var: 1}),
  }, {
    species: Potw(P.Elekid, {var: 1}),
  }, {
    species: Potw(P.Magby, {var: 1}),
  }, {
    species: Potw(P.Smoochum, {var: 1}),
  }, {
    species: Potw(P.Tyrogue, {var: 1}),
  }],
  /* 8-Star */
  [
    ...Object.values(regionBoss)[0][3],
    ...Object.values(regionBoss)[1][3],
    ...Object.values(regionBoss)[2][3],
    ...Object.values(regionBoss)[3][3],
    ...Object.values(regionBoss)[4][3],
    ...Object.values(regionBoss)[5][3],
    ...Object.values(regionBoss)[6][3],
    ...Object.values(regionBoss)[7][3],
  ]
]

// 1-2*
export const timeBoss: {'Day': {[rating: number]: RaidBoss[]}, 'Night': {[rating: number]: RaidBoss[]}} = {
  'Day': {
    1: [{
      species: Potw(P.Axew, {var: 3})
    }],
    2: [{
      species: Potw(P.Axew, {var: 3})
    }]
  },
  'Night': {
    1: [{
      species: Potw(P.Deino, {var: 3})
    }],
    2: [{
      species: Potw(P.Deino, {var: 3})
    }]
  }
}

// 3-4*
export const forecastBoss: {[key in WeatherType]: {[rating: number]: RaidBoss[]}} = {
  Cloudy: {
    3: [{
      species: Potw(P.Golett, {var: 3})
    }, {
      species: Potw(P.Yamask, {var: 3})
    }],
    4: [{
      species: Potw(P.Golurk, {var: 3})
    }, {
      species: Potw(P.Cofagrigus, {var: 3})
    }]
  },
  Fog: {
    3: [{
      species: Potw(P.Duosion, {var: 3})
    }, {
      species: Potw(P.Zorua, {var: 3})
    }],
    4: [{
      species: Potw(P.Reuniclus, {var: 3})
    }, {
      species: Potw(P.Zoroark, {var: 3})
    }]
  },
  'Heat Wave': {
    3: [{
      species: Potw(P.Throh, {var: 2})
    }, {
      species: Potw(P.Petilil, {var: 3})
    }],
    4: [{
      species: Potw(P.Throh, {var: 2})
    }, {
      species: Potw(P.Lilligant, {var: 3})
    }]
  },
  Rain: {
    3: [{
      species: Potw(P.Sawk, {var: 2})
    }, {
      species: Potw(P.Cottonee, {var: 3})
    }],
    4: [{
      species: Potw(P.Sawk, {var: 2})
    }, {
      species: Potw(P.Whimsicott, {var: 3})
    }]
  },
  Sandstorm: {
    3: [{
      species: Potw(P.Ferroseed, {var: 3})
    }, {
      species: Potw(P.Riolu, {var: 3})
    }],
    4: [{
      species: Potw(P.Ferrothorn, {var: 3})
    }, {
      species: Potw(P.Lucario, {var: 3})
    }],
  },
  'Diamond Dust': {
    3: [{
      species: Potw(P.Panpour, {var: 3}),
    }, {
      species: Potw(P.Herdier, {var: 3})
    }],
    4: [{
      species: Potw(P.Simipour, {var: 3}),
    }, {
      species: Potw(P.Stoutland, {var: 3})
    }],
  },
  Snow: {
    3: [{
      species: Potw(P.Panpour, {var: 3}),
    }, {
      species: Potw(P.Herdier, {var: 3})
    }],
    4: [{
      species: Potw(P.Simipour, {var: 3}),
    }, {
      species: Potw(P.Stoutland, {var: 3})
    }],
  },
  Thunderstorm: {
    3: [{
      species: Potw(P.Emolga, {var: 3})
    }, {
      species: Potw(P.Purrloin, {var: 3})
    }],
    4: [{
      species: Potw(P.Emolga, {var: 3})
    }, {
      species: Potw(P.Liepard, {var: 3})
    }]
  },
  Sunny: {
    3: [{
      species: Potw(P.Patrat, {var: 3})
    }, {
      species: Potw(P.Minccino, {var: 3})
    }],
    4: [{
      species: Potw(P.Watchog, {var: 3})
    }, {
      species: Potw(P.Cinccino, {var: 3})
    }]
  },
  Windy: {
    3: [{
      species: Potw(P.Rufflet, {var: 3})
    }, {
      species: Potw(P.Vullaby, {var: 3})
    }],
    4: [{
      species: Potw(P.Braviary, {var: 3})
    }, {
      species: Potw(P.Mandibuzz, {var: 3})
    }]
  },
}

// 2-4*
export const terrainBoss: {[key in TerrainType]: {[rating: number]: RaidBoss[]}} = {
  Bay: {
    2: [{
      species: Potw(P.Stunfisk, {var: 2})
    }, {
      species: Potw(P.Ducklett, {var: 3})
    }],
    3: [{
      species: Potw(P.Stunfisk, {var: 2})
    }, {
      species: Potw(P.Ducklett, {var: 3})
    }],
    4: [{
      species: Potw(P.Stunfisk, {var: 2})
    }, {
      species: Potw(P.Swanna, {var: 3})
    }]
  },
  Beach: {
    2: [{
      species: Potw(P.Alomomola, {var: 3})
    }, {
      species: Potw(P.Basculin, {var: 3, form: 'bluestripe'})
    }],
    3: [{
      species: Potw(P.Alomomola, {var: 3})
    }, {
      species: Potw(P.Basculin, {var: 3, form: 'bluestripe'})
    }],
    4: [{
      species: Potw(P.Alomomola, {var: 3})
    }, {
      species: Potw(P.Basculin, {var: 3, form: 'redstripe'})
    }]
  },
  Mountain: {
    2: [{
      species: Potw(P.Drilbur, {var: 2})
    }, {
      species: Potw(P.Mienfoo, {var: 3})
    }],
    3: [{
      species: Potw(P.Drilbur, {var: 2})
    }, {
      species: Potw(P.Mienfoo, {var: 3})
    }],
    4: [{
      species: Potw(P.Excadrill, {var: 2})
    }, {
      species: Potw(P.Mienshao, {var: 3})
    }],
  },
  Tropical: {
    2: [{
      species: Potw(P.Heatmor, {var: 3})
    }, {
      species: Potw(P.Venipede, {var: 3})
    }],
    3: [{
      species: Potw(P.Heatmor, {var: 3})
    }, {
      species: Potw(P.Whirlipede, {var: 3})
    }],
    4: [{
      species: Potw(P.Heatmor, {var: 3})
    }, {
      species: Potw(P.Scolipede, {var: 3})
    }],
  },
  Rural: {
    2: [{
      species: Potw(P.Elgyem, {var: 3})
    }, {
      species: Potw(P.Litwick, {var: 3})
    }],
    3: [{
      species: Potw(P.Elgyem, {var: 3})
    }, {
      species: Potw(P.Lampent, {var: 3})
    }],
    4: [{
      species: Potw(P.Beheeyem, {var: 3})
    }, {
      species: Potw(P.Chandelure, {var: 3})
    }],
  },
  Desert: {
    2: [{
      species: Potw(P.Sigilyph, {var: 2})
    }, {
      species: Potw(P.Darumaka, {var: 3})
    }],
    3: [{
      species: Potw(P.Sigilyph, {var: 2})
    }, {
      species: Potw(P.Darumaka, {var: 3})
    }],
    4: [{
      species: Potw(P.Sigilyph, {var: 2})
    }, {
      species: Potw(P.Darmanitan, {var: 3, form: 'zen'})
    }],
  },
  Grasslands: {
    2: [{
      species: Potw(P.Bouffalant, {var: 2})
    }, {
      species: Potw(P.Pawniard, {var: 2})
    }],
    3: [{
      species: Potw(P.Bouffalant, {var: 2})
    }, {
      species: Potw(P.Pawniard, {var: 2})
    }],
    4: [{
      species: Potw(P.Bouffalant, {var: 2})
    }, {
      species: Potw(P.Bisharp, {var: 2})
    }],
  },
  Gardens: {
    2: [{
      species: Potw(P.Sewaddle, {var: 3})
    }, {
      species: Potw(P.Deerling, {var: 3, form: 'summer'})
    }, {
      species: Potw(P.Deerling, {var: 3, form: 'winter'})
    }],
    3: [{
      species: Potw(P.Swadloon, {var: 3})
    }, {
      species: Potw(P.Deerling, {var: 3, form: 'summer'})
    }, {
      species: Potw(P.Deerling, {var: 3, form: 'winter'})
    }],
    4: [{
      species: Potw(P.Leavanny, {var: 3})
    }, {
      species: Potw(P.Sawsbuck, {var: 3, form: 'summer'})
    }, {
      species: Potw(P.Sawsbuck, {var: 3, form: 'winter'})
    }]
  },
  Forest: {
    2: [{
      species: Potw(P.Karrablast, {var: 2})
    }, {
      species: Potw(P.Shelmet, {var: 2})
    }],
    3: [{
      species: Potw(P.Karrablast, {var: 2})
    }, {
      species: Potw(P.Shelmet, {var: 2})
    }],
    4: [{
      species: Potw(P.Accelgor, {var: 2})
    }, {
      species: Potw(P.Escavalier, {var: 2})
    }],
  },
  Urban: {
    2: [{
      species: Potw(P.Scraggy, {var: 2})
    }, {
      species: Potw(P.Gothita, {var: 3})
    }],
    3: [{
      species: Potw(P.Scraggy, {var: 2})
    }, {
      species: Potw(P.Gothorita, {var: 3})
    }],
    4: [{
      species: Potw(P.Scrafty, {var: 2})
    }, {
      species: Potw(P.Gothitelle, {var: 3})
    }]
  },
  Rainforest: {
    2: [{
      species: Potw(P.Foongus, {var: 2})
    }, {
      species: Potw(P.Durant, {var: 2})
    }],
    3: [{
      species: Potw(P.Foongus, {var: 2})
    }, {
      species: Potw(P.Durant, {var: 2})
    }],
    4: [{
      species: Potw(P.Amoonguss, {var: 2})
    }, {
      species: Potw(P.Durant, {var: 2})
    }],
  },
  Oceanic: {
    2: [{
      species: Potw(P.Frillish, {var: 3})
    }, {
      species: Potw(P.Basculin, {var: 3, form: 'redstripe'})
    }],
    3: [{
      species: Potw(P.Frillish, {var: 3})
    }, {
      species: Potw(P.Basculin, {var: 3, form: 'redstripe'})
    }],
    4: [{
      species: Potw(P.Jellicent, {var: 3})
    }, {
      species: Potw(P.Basculin, {var: 3, form: 'bluestripe'})
    }],
  }
}

export const getAvailableBosses = (rating: number, location: Location, charms: string[], questArgs?: L.Requirements, tod?: 'Day' | 'Night'): RaidBoss[] => {
  const allBosses = [...standardBosses[rating]]
  const johto = charms.includes(Q.CATCH_CHARM_RBY)
  const hoenn = charms.includes(Q.CATCH_CHARM_GSC)
  if (rating >= 1 && rating <= 3 && johto) {
    allBosses.push(...regionBoss[location.region][rating])
  }
  if (rating === 3 || rating === 4) {
    allBosses.push(...forecastBoss[location.forecast!][rating])
  }
  if (rating >= 2 && rating <= 4 && hoenn) {
    allBosses.push(...terrainBoss[location.terrain][rating])
  }
  if (rating <= 2) {
    allBosses.push(...timeBoss[tod ?? 'Day'][rating])
  }

  if (!allBosses || !allBosses.length) {
    console.error(`Error trying to get bosses for a ${rating}-star raid`)
    return [{
      species: P.Magikarp
    }]
  }
  const filterBosses = allBosses.filter(boss => {
    if (!boss.condition) {
      return true
    }
    if (questArgs === undefined) {
      return false
    }
    const {hints} = boss.condition
    for (const hint of hints) {
      const hintCompleted = hint.completed(questArgs) as boolean
      if (!hintCompleted) {
        return false
      }
    }
    return true
  })
  
  return filterBosses
}

const isHalloweenish = () => {
  const date = new Date()
  return date.getMonth() === 9 && // October
    date.getDate() >= 30 // October 30th/31st
}

// const isThanksgivingish = () => {
//   const date = new Date()
//   return date.getMonth() === 10 && // November
//     date.getDate() >= 23 && // November 23rd
//     date.getDate() <= 30 // November 30th
// }

// const isFebruary = () => {
//   const date = new Date()
//   return date.getMonth() === 1 // Feb
// }

// const capturePokemonDay: L.LegendaryQuest = {
//   hints: [{
//     completed: () => isFebruary(),
//     msg: 'Pokemon day has come and gone.'
//   }]
// }

const captureUnown: L.LegendaryQuest = {
  hints: [{
    completed: (r) => {
      const {currentBadges} = r
      const unownSet = new Set<string>()
      currentBadges.forEach(id => {
        const badge = new TeamsBadge(id)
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
  species: Potw(P.Unown, {form: unownForm[dayOfMonth] as PokemonForm}),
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
  [P.Gengar]: ['colbur', 'gengarite'],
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
