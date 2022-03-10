import * as P from './type-pokemon'
import { WeatherType, RegionType, TerrainType, Location } from './locations-list'
import * as L from './legendary-quests'
import { ItemId } from './items-list'
import { TeamsBadge, Potw } from './badge2'
import * as Q from './quests'
import { BadgeId, PokemonForm } from './pokemon/types'
import * as SunCalc from 'suncalc'
import { Events } from './events'
import { Users } from './server-types'

// Mark species as 4x likely to be shiny
export const BOOSTED_SHINY: BadgeId[] = [
  P.Bellossom, P.Vileplume
]

export interface RaidBoss {
  species: BadgeId
  condition?: L.LegendaryQuest
}

// const captureCresselia: L.LegendaryQuest = {
//   hints: [{
//     completed: () => {
//       const {phase} = SunCalc.getMoonIllumination(new Date())
//       return phase >= 0.225 && phase <= 0.325 // Quarter-moon
//     },
//     msg: 'The moon is not in the right spot.'
//   }]
// }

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
      species: Potw(P.Wurmple, {var: 4})
    }, {
      species: Potw(P.Burmy, {form: 'plant', var: 4})
    }],
    2: [{
      species: Potw(P.Cascoon, {var: 4})
    }, {
      species: Potw(P.Burmy, {form: 'plant',var: 4})
    }],
    3: [{
      species: Potw(P.Dustox, {var: 4})
    }, {
      species: Potw(P.Mothim, {var: 4})
    }]
  },
  'South America': {
    1: [{
      species: Potw(P.Burmy, {form: 'plant', var: 4})
    }, {
      species: Potw(P.Kricketot, {var: 4})
    }],
    2: [{
      species: Potw(P.Burmy, {form: 'plant', var: 4})
    }, {
      species: Potw(P.Kricketune, {var: 4})
    }],
    3: [{
      species: Potw(P.Wormadam, {form:'plant', var: 4})
    }, {
      species: Potw(P.Kricketune, {var: 4})
    }]
  },
  'North Europe': {
    1: [{
      species: Potw(P.Burmy, {form: 'sandy', var: 4})
    }, {
      species: Potw(P.Buneary, {var: 4})
    }],
    2: [{
      species: Potw(P.Burmy, {form: 'sandy', var: 4})
    }, {
      species: Potw(P.Buneary, {var: 4})
    }],
    3: [{
      species: Potw(P.Wormadam, {form: 'sandy', var: 4})
    }, {
      species: Potw(P.Lopunny, {var: 4})
    }]
  },
  'Mediterranean': {
    1: [{
      species: Potw(P.Scyther, {var: 4})
    }, {
      species: Potw(P.Qwilfish, {var: 4})
    }],
    2: [{
      species: Potw(P.Scyther, {var: 4})
    }, {
      species: Potw(P.Qwilfish, {var: 4})
    }],
    3: [{
      species: Potw(P.Scyther, {var: 4})
    }, {
      species: Potw(P.Qwilfish, {var: 4})
    }]
  },
  'Africa / Middle East': {
    1: [{
      species: Potw(P.Aipom, {var: 4})
    }, {
      species: Potw(P.Budew, {var: 4})
    }],
    2: [{
      species: Potw(P.Aipom, {var: 4})
    }, {
      species: Potw(P.Roselia, {var: 4})
    }],
    3: [{
      species: Potw(P.Ambipom, {var: 4})
    }, {
      species: Potw(P.Roserade, {var: 4})
    }]
  },
  'Asia': {
    1: [{
      species: Potw(P.Petilil, {var: 4})
    }, {
      species: Potw(P.Yanma, {var: 4})
    }],
    2: [{
      species: Potw(P.Petilil, {var: 4})
    }, {
      species: Potw(P.Yanma, {var: 4})
    }],
    3: [{
      species: Potw(P.Lilligant, {var: 4})
    }, {
      species: Potw(P.Yanmega, {var: 4})
    }]
  },
  'Pacific Islands': {
    1: [{
      species: Potw(P.Voltorb, {var: 4})
    }, {
      species: Potw(P.Basculin, {form: 'redstripe', var: 4})
    }],
    2: [{
      species: Potw(P.Voltorb, {var: 4})
    }, {
      species: Potw(P.Basculin, {form: 'redstripe', var: 4})
    }],
    3: [{
      species: Potw(P.Electrode, {var: 4})
    }, {
      species: Potw(P.Basculin, {form: 'redstripe', var: 4})
    }]
  },
  'Australia / New Zealand': {
    1: [{
      species: Potw(P.Burmy, {form: 'trash', var: 4})
    }, {
      species: Potw(P.Rufflet, {var: 4})
    }],
    2: [{
      species: Potw(P.Burmy, {form: 'trash', var: 4})
    }, {
      species: Potw(P.Rufflet, {var: 4})
    }],
    3: [{
      species: Potw(P.Wormadam, {form: 'trash', var: 4})
    }, {
      species: Potw(P.Braviary, {var: 4})
    }]
  },
}

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: Potw(P.Bulbasaur, {var: 4}),
  }, {
    species: Potw(P.Charmander, {var: 4})
  }, {
    species: Potw(P.Squirtle, {var: 4})
  }, {
    species: Potw(P.Wurmple, {var: 4})
  }, {
    species: Potw(P.Omanyte, {var: 4})
  }, {
    species: Potw(P.Kabuto, {var: 4})
  }],
  /* 2-Star */
  [{
    species: Potw(P.Ivysaur, {var: 4})
  }, {
    species: Potw(P.Charmeleon, {var: 4})
  }, {
    species: Potw(P.Wartortle, {var: 4})
  }, {
    species: Potw(P.Kabuto, {var: 4})
  }, {
    species: Potw(P.Omanyte, {var: 4})
  }, {
    species: Potw(P.Spinda, {var: 2, form: 'f'})
  }, {
    species: Potw(P.Silcoon, {var: 4})
  }, {
    species: Potw(P.Cascoon, {var: 4})
  }],
  /* 3-Star */
  [{
    species: Potw(P.Venusaur, {var: 4})
  }, {
    species: Potw(P.Charizard, {var: 4})
  }, {
    species: Potw(P.Blastoise, {var: 4})
  }, {
    species: Potw(P.Kabutops, {var: 4})
  }, {
    species: Potw(P.Omastar, {var: 4})
  }, {
    species: Potw(P.Spinda, {var: 2, form: 'f'})
  }, {
    species: Potw(P.Ledyba, {var: 4})
  }, {
    species: Potw(P.Spinarak, {var: 4})
  }],
  /* 4-Star */
  [{
    species: Potw(P.Butterfree, {var: 4}),
  }, {
    species: Potw(P.Beedrill, {var: 4})
  }, {
    species: Potw(P.Ledian, {var: 4})
  }, {
    species: Potw(P.Ariados, {var: 4})
  }, {
    species: Potw(P.Aerodactyl, {var: 4})
  }],
  /* 5-Star */
  [{
    species: Potw(P.Vileplume, {var: 4}),
  }, {
    species: Potw(P.Bellossom, {var: 4}),
  }, {
    species: Potw(P.Heracross, {var: 4}),
  }, {
    species: Potw(P.Pinsir, {var: 4}),
  }, {
    species: Potw(P.Scizor, {var: 4}),
  }, /*{
    species: Potw(P.Cresselia, {var: 1}),
    condition: captureCresselia
  }, */{
    species: Potw(P.Mewtwo, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => Events['MEWTWO_BIRTHDAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }, {
    species: Potw(P.Pikachu, {var: 2}),
    condition: {
      hints: [{
        completed: (r) => Events['POKEMON_DA'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }],
  /* 6-Star */
  [{
    species: Q.GLOBAL_QUESTS[0].boss,
  }],
  /* 7-Star */
  [{
    species: Potw(P.Bulbasaur, {var: 1}),
  }, {
    species: Potw(P.Chikorita, {var: 1}),
  }, {
    species: Potw(P.Treecko, {var: 1}),
  }, {
    species: Potw(P.Turtwig, {var: 1}),
  }, {
    species: Potw(P.Snivy, {var: 1}),
  }, {
    species: Potw(P.Igglybuff, {var: 1}),
  }, {
    species: Potw(P.Cleffa, {var: 1}),
  }, {
    species: Potw(P.Pichu, {var: 1}),
  }, {
    species: Potw(P.Togepi, {var: 1}),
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
  ],
  /* 9-Star */
  [{
    species: Potw(P.Omastar, {var: 1})
  }, {
    species: Potw(P.Kabutops, {var: 1})
  }, {
    species: Potw(P.Aerodactyl, {var: 1})
  }, {
    species: Potw(P.Cradily, {var: 1})
  }, {
    species: Potw(P.Armaldo, {var: 1})
  }, {
    species: Potw(P.Rampardos, {var: 1})
  }, {
    species: Potw(P.Bastiodon, {var: 1})
  }, {
    species: Potw(P.Carracosta, {var: 1})
  }, {
    species: Potw(P.Archeops, {var: 1})
  }],
  /* 10-Star */
  [],
]

// 1-2*
export const timeBoss: {'Day': {[rating: number]: RaidBoss[]}, 'Night': {[rating: number]: RaidBoss[]}} = {
  'Day': {
    1: [{
      species: Potw(P.Grimer, {var: 1})
    }],
    2: [{
      species: Potw(P.Grimer, {var: 1})
    }]
  },
  'Night': {
    1: [{
      species: Potw(P.Koffing, {var: 1})
    }],
    2: [{
      species: Potw(P.Koffing, {var: 1})
    }]
  }
}

// 3-4*
export const forecastBoss: {[key in WeatherType]: {[rating: number]: RaidBoss[]}} = {
  Cloudy: {
    3: [{
      species: Potw(P.Drifloon, {var: 4})
    }, {
      species: Potw(P.Stunky, {var: 4})
    }],
    4: [{
      species: Potw(P.Drifblim, {var: 4})
    }, {
      species: Potw(P.Skuntank, {var: 4})
    }]
  },
  Fog: {
    3: [{
      species: Potw(P.Stantler, {var: 4})
    }, {
      species: Potw(P.Mr_Mime, {var: 4})
    }],
    4: [{
      species: Potw(P.Stantler, {var: 4})
    }, {
      species: Potw(P.Mr_Mime, {var: 4})
    }]
  },
  'Heat Wave': {
    3: [{
      species: Potw(P.Ponyta, {var: 4})
    }, {
      species: Potw(P.Paras, {var: 4})
    }],
    4: [{
      species: Potw(P.Rapidash, {var: 4})
    }, {
      species: Potw(P.Parasect, {var: 4})
    }]
  },
  Rain: {
    3: [{
      species: Potw(P.Buizel, {var: 4})
    }, {
      species: Potw(P.Shellos, {var: 4, form: 'westsea'})
    }, {
      species: Potw(P.Shellos, {var: 4, form: 'eastsea'})
    }],
    4: [{
      species: Potw(P.Floatzel, {var: 4})
    }, {
      species: Potw(P.Gastrodon, {var: 4, form: 'westsea'})
    }, {
      species: Potw(P.Gastrodon, {var: 4, form: 'eastsea'})
    }]
  },
  Sandstorm: {
    3: [{
      species: Potw(P.Teddiursa, {var: 4})
    }, {
      species: Potw(P.Growlithe, {var: 4})
    }],
    4: [{
      species: Potw(P.Ursaring, {var: 4})
    }, {
      species: Potw(P.Arcanine, {var: 4})
    }],
  },
  'Diamond Dust': {
    3: [{
      species: Potw(P.Snover, {var: 4}),
    }, {
      species: Potw(P.Piloswine, {var: 4})
    }],
    4: [{
      species: Potw(P.Abomasnow, {var: 4}),
    }, {
      species: Potw(P.Mamoswine, {var: 4})
    }],
  },
  Snow: {
    3: [{
      species: Potw(P.Snover, {var: 4}),
    }, {
      species: Potw(P.Piloswine, {var: 4})
    }],
    4: [{
      species: Potw(P.Abomasnow, {var: 4}),
    }, {
      species: Potw(P.Mamoswine, {var: 4})
    }],
  },
  Thunderstorm: {
    3: [{
      species: Potw(P.Luxio, {var: 4})
    }, {
      species: Potw(P.Electabuzz, {var: 4})
    }],
    4: [{
      species: Potw(P.Luxray, {var: 4})
    }, {
      species: Potw(P.Electivire, {var: 4})
    }]
  },
  Sunny: {
    3: [{
      species: Potw(P.Bidoof, {var: 4})
    }, {
      species: Potw(P.Silcoon, {var: 4})
    }],
    4: [{
      species: Potw(P.Bibarel, {var: 4})
    }, {
      species: Potw(P.Beautifly, {var: 4})
    }]
  },
  Windy: {
    3: [{
      species: Potw(P.Staravia, {var: 4})
    }, {
      species: Potw(P.Murkrow, {var: 4})
    }],
    4: [{
      species: Potw(P.Staraptor, {var: 4})
    }, {
      species: Potw(P.Honchkrow, {var: 4})
    }]
  },
}

// 2-4*
export const terrainBoss: {[key in TerrainType]: {[rating: number]: RaidBoss[]}} = {
  Bay: {
    2: [{
      species: Potw(P.Poliwag, {var: 4})
    }, {
      species: Potw(P.Yanma, {var: 1})
    }],
    3: [{
      species: Potw(P.Poliwhirl, {var: 4})
    }, {
      species: Potw(P.Yanma, {var: 1})
    }],
    4: [{
      species: Potw(P.Poliwrath, {var: 4})
    }, {
      species: Potw(P.Yanmega, {var: 1})
    }]
  },
  Beach: {
    2: [{
      species: Potw(P.Poliwag, {var: 4})
    }, {
      species: Potw(P.Wooper, {var: 1})
    }],
    3: [{
      species: Potw(P.Poliwhirl, {var: 4})
    }, {
      species: Potw(P.Poliwhirl, {var: 1})
    }],
    4: [{
      species: Potw(P.Politoed, {var: 4})
    }, {
      species: Potw(P.Poliwrath, {var: 1})
    }]
  },
  Mountain: {
    2: [{
      species: Potw(P.Skarmory, {var: 4})
    }, {
      species: Potw(P.Rhyhorn, {var: 1})
    }],
    3: [{
      species: Potw(P.Skarmory, {var: 4})
    }, {
      species: Potw(P.Rhydon, {var: 1})
    }],
    4: [{
      species: Potw(P.Skarmory, {var: 4})
    }, {
      species: Potw(P.Rhyperior, {var: 1})
    }],
  },
  Tropical: {
    2: [{
      species: Potw(P.Tangela, {var: 4})
    }, {
      species: Potw(P.Houndour, {var: 1})
    }],
    3: [{
      species: Potw(P.Tangela, {var: 4})
    }, {
      species: Potw(P.Houndour, {var: 1})
    }],
    4: [{
      species: Potw(P.Tangrowth, {var: 4})
    }, {
      species: Potw(P.Houndoom, {var: 1})
    }],
  },
  Rural: {
    2: [{
      species: Potw(P.Gligar, {var: 4})
    }, {
      species: Potw(P.Bonsly, {var: 2})
    }],
    3: [{
      species: Potw(P.Gligar, {var: 4})
    }, {
      species: Potw(P.Sudowoodo, {var: 2})
    }],
    4: [{
      species: Potw(P.Sudowoodo, {var: 2})
    }, {
      species: Potw(P.Gliscor, {var: 4})
    }],
  },
  Desert: {
    2: [{
      species: Potw(P.Phanpy, {var: 4})
    }, {
      species: Potw(P.Aron, {var: 2})
    }],
    3: [{
      species: Potw(P.Phanpy, {var: 4})
    }, {
      species: Potw(P.Lairon, {var: 2})
    }],
    4: [{
      species: Potw(P.Donphan, {var: 4})
    }, {
      species: Potw(P.Aggron, {var: 2})
    }],
  },
  Grasslands: {
    2: [{
      species: Potw(P.Seedot, {var: 4})
    }, {
      species: Potw(P.Lickitung, {var: 1})
    }],
    3: [{
      species: Potw(P.Nuzleaf, {var: 4})
    }, {
      species: Potw(P.Lickitung, {var: 1})
    }],
    4: [{
      species: Potw(P.Shiftry, {var: 4})
    }, {
      species: Potw(P.Lickilicky, {var: 1})
    }],
  },
  Gardens: {
    2: [{
      species: Potw(P.Hoppip, {var: 2})
    }, {
      species: Potw(P.Snubbull, {var: 4})
    }],
    3: [{
      species: Potw(P.Skiploom, {var: 2})
    }, {
      species: Potw(P.Snubbull, {var: 4})
    }],
    4: [{
      species: Potw(P.Jumpluff, {var: 2})
    }, {
      species: Potw(P.Granbull, {var: 4})
    }]
  },
  Forest: {
    2: [{
      species: Potw(P.Shroomish, {var: 4})
    }, {
      species: Potw(P.Surskit, {var: 1})
    }],
    3: [{
      species: Potw(P.Shroomish, {var: 4})
    }, {
      species: Potw(P.Masquerain, {var: 1})
    }],
    4: [{
      species: Potw(P.Breloom, {var: 4})
    }, {
      species: Potw(P.Masquerain, {var: 1})
    }],
  },
  Urban: {
    2: [{
      species: Potw(P.Koffing, {var: 4})
    }, {
      species: Potw(P.Purrloin, {var: 1})
    }],
    3: [{
      species: Potw(P.Koffing, {var: 4})
    }, {
      species: Potw(P.Liepard, {var: 1})
    }],
    4: [{
      species: Potw(P.Weezing, {var: 4})
    }, {
      species: Potw(P.Liepard, {var: 1})
    }]
  },
  Rainforest: {
    2: [{
      species: Potw(P.Cherubi, {var: 4})
    }, {
      species: Potw(P.Sewaddle, {var: 1})
    }],
    3: [{
      species: Potw(P.Cherubi, {var: 4})
    }, {
      species: Potw(P.Swadloon, {var: 1})
    }],
    4: [{
      species: Potw(P.Cherrim, {var: 4})
    }, {
      species: Potw(P.Leavanny, {var: 1})
    }],
  },
  Oceanic: {
    2: [{
      species: Potw(P.Goldeen, {var: 4})
    }, {
      species: Potw(P.Basculin, {var: 1, form: 'redstripe'})
    }],
    3: [{
      species: Potw(P.Goldeen, {var: 4})
    }, {
      species: Potw(P.Basculin, {var: 1, form: 'bluestripe'})
    }],
    4: [{
      species: Potw(P.Seaking, {var: 4})
    }, {
      species: Potw(P.Basculin, {var: 2, form: 'redstripe'})
    }, {
      species: Potw(P.Basculin, {var: 2, form: 'bluestripe'})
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
  [P.Venusaur]: ['tr-Frenzy Plant', 'venusaurite'],
  [P.Charizard]: ['tr-Blast Burn', 'charizarditex', 'charizarditey'],
  [P.Blastoise]: ['tr-Hydro Cannon', 'blastoiseite'],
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
  [P.Quagsire]: ['rindo'],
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
  [P.Serperior]: ['miracleseed'],
  [P.Emboar]: ['charcoal'],
  [P.Samurott]: ['mysticwater'],
  [P.Palpitoad]: ['rindo'],
  [P.Seismitoad]: ['rindo'],
  [P.Sewaddle]: ['occa', 'coba'],
  [P.Swadloon]: ['occa', 'coba'],
  [P.Leavanny]: ['occa', 'coba'],
  [P.Scraggy]: ['roseli'],
  [P.Scrafty]: ['roseli'],
  [P.Tirtouga]: ['rindo'],
  [P.Carracosta]: ['rindo'],
  [P.Ducklett]: ['wacan'],
  [P.Swanna]: ['wacan'],
  [P.Escavalier]: ['occa'],
  [P.Ferroseed]: ['occa'],
  [P.Ferrothorn]: ['occa'],
  [P.Pawniard]: ['chople'],
  [P.Bisharp]: ['chople'],
  [P.Durant]: ['occa'],
  [P.Larvesta]: ['charti'],
  [P.Volcarona]: ['charti'],
  [P.Virizion]: ['coba'],
  [P.Landorus]: ['yache'],
  [P.Genesect]: ['occa'],
}
