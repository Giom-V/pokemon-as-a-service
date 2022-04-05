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
      species: Potw(P.Shuckle, {var: 4})
    }, {
      species: Potw(P.Cryogonal, {var: 1})
    }],
    2: [{
      species: Potw(P.Shuckle, {var: 4})
    }, {
      species: Potw(P.Cryogonal, {var: 1})
    }],
    3: [{
      species: Potw(P.Shuckle, {var: 4})
    }, {
      species: Potw(P.Cryogonal, {var: 1})
    }]
  },
  'South America': {
    1: [{
      species: Potw(P.Venonat, {var: 4})
    }, {
      species: Potw(P.Ekans, {var: 2})
    }],
    2: [{
      species: Potw(P.Venonat, {var: 4})
    }, {
      species: Potw(P.Ekans, {var: 2})
    }],
    3: [{
      species: Potw(P.Venomoth, {var: 4})
    }, {
      species: Potw(P.Arbok, {var: 2})
    }]
  },
  'North Europe': {
    1: [{
      species: Potw(P.Diglett, {var: 4})
    }, {
      species: Potw(P.Lotad, {var: 2})
    }],
    2: [{
      species: Potw(P.Diglett, {var: 4})
    }, {
      species: Potw(P.Lombre, {var: 2})
    }],
    3: [{
      species: Potw(P.Dugtrio, {var: 4})
    }, {
      species: Potw(P.Ludicolo, {var: 2})
    }]
  },
  'Mediterranean': {
    1: [{
      species: Potw(P.Psyduck, {var: 4})
    }, {
      species: Potw(P.Corsola, {var: 2})
    }],
    2: [{
      species: Potw(P.Psyduck, {var: 4})
    }, {
      species: Potw(P.Corsola, {var: 2})
    }],
    3: [{
      species: Potw(P.Golduck, {var: 4})
    }, {
      species: Potw(P.Corsola, {var: 2})
    }]
  },
  'Africa / Middle East': {
    1: [{
      species: Potw(P.Pidgey, {var: 4})
    }, {
      species: Potw(P.Murkrow, {var: 1})
    }],
    2: [{
      species: Potw(P.Pidgeotto, {var: 4})
    }, {
      species: Potw(P.Murkrow, {var: 1})
    }],
    3: [{
      species: Potw(P.Pidgeot, {var: 4})
    }, {
      species: Potw(P.Honchkrow, {var: 1})
    }]
  },
  'Asia': {
    1: [{
      species: Potw(P.Mankey, {var: 4})
    }, {
      species: Potw(P.Slowpoke, {var: 2})
    }],
    2: [{
      species: Potw(P.Mankey, {var: 4})
    }, {
      species: Potw(P.Slowpoke, {var: 2})
    }],
    3: [{
      species: Potw(P.Primeape, {var: 4})
    }, {
      species: Potw(P.Slowbro, {var: 2})
    }]
  },
  'Pacific Islands': {
    1: [{
      species: Potw(P.Tentacool, {var: 4})
    }, {
      species: Potw(P.Heatmor, {var: 1})
    }],
    2: [{
      species: Potw(P.Tentacool, {var: 4})
    }, {
      species: Potw(P.Heatmor, {var: 1})
    }],
    3: [{
      species: Potw(P.Tentacruel, {var: 4})
    }, {
      species: Potw(P.Heatmor, {var: 1})
    }]
  },
  'Australia / New Zealand': {
    1: [{
      species: Potw(P.Bellsprout, {var: 4})
    }, {
      species: Potw(P.Cubone, {var: 2})
    }],
    2: [{
      species: Potw(P.Weepinbell, {var: 4})
    }, {
      species: Potw(P.Cubone, {var: 2})
    }],
    3: [{
      species: Potw(P.Victreebel, {var: 4})
    }, {
      species: Potw(P.Marowak, {var: 2})
    }]
  },
}

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: Potw(P.Chikorita, {var: 4}),
  }, {
    species: Potw(P.Cyndaquil, {var: 4})
  }, {
    species: Potw(P.Totodile, {var: 4})
  }, {
    species: Potw(P.Deerling, {form: 'spring', var: 2})
  }, {
    species: Potw(P.Deerling, {form: 'autumn', var: 2})
  }, {
    species: Potw(P.Cranidos, {var: 4})
  }, {
    species: Potw(P.Shieldon, {var: 4})
  }],
  /* 2-Star */
  [{
    species: Potw(P.Bayleef, {var: 4})
  }, {
    species: Potw(P.Quilava, {var: 4})
  }, {
    species: Potw(P.Croconaw, {var: 4})
  }, {
    species: Potw(P.Cranidos, {var: 4})
  }, {
    species: Potw(P.Shieldon, {var: 4})
  }, {
    species: Potw(P.Spinda, {var: 2, form: 'g'})
  }, {
    species: Potw(P.Sawsbuck, {form: 'spring', var: 2})
  }, {
    species: Potw(P.Sawsbuck, {form: 'spring', var: 2})
  }],
  /* 3-Star */
  [{
    species: Potw(P.Meganium, {var: 4})
  }, {
    species: Potw(P.Typhlosion, {var: 4})
  }, {
    species: Potw(P.Feraligatr, {var: 4})
  }, {
    species: Potw(P.Rampardos, {var: 4})
  }, {
    species: Potw(P.Bastiodon, {var: 4})
  }, {
    species: Potw(P.Spinda, {var: 2, form: 'g'})
  }, {
    species: Potw(P.Magikarp, {var: 4})
  }, {
    species: Potw(P.Feebas, {var: 4})
  }],
  /* 4-Star */
  [{
    species: Potw(P.Huntail, {var: 4}),
  }, {
    species: Potw(P.Gorebyss, {var: 4})
  }, {
    species: Potw(P.Cloyster, {var: 4})
  }, {
    species: Potw(P.Kingler, {var: 4})
  }, {
    species: Potw(P.Lapras, {var: 4})
  }],
  /* 5-Star */
  [{
    species: Potw(P.Gyarados, {var: 4}),
  }, {
    species: Potw(P.Milotic, {var: 4}),
  }, {
    species: Potw(P.Kingdra, {var: 4}),
  }, {
    species: Potw(P.Sharpedo, {var: 4}),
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
  }, /*{
    species: Potw(P.Pikachu, {var: 2}),
    condition: {
      hints: [{
        completed: (r) => Events['POKEMON_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }*/],
  /* 6-Star */
  [{
    species: Q.GLOBAL_QUESTS[0].boss,
  }],
  /* 7-Star */
  [{
    species: Potw(P.Charmander, {var: 1}),
  }, {
    species: Potw(P.Cyndaquil, {var: 1}),
  }, {
    species: Potw(P.Torchic, {var: 1}),
  }, {
    species: Potw(P.Chimchar, {var: 1}),
  }, {
    species: Potw(P.Tepig, {var: 1}),
  }, {
    species: Potw(P.Happiny, {var: 1}),
  }, {
    species: Potw(P.Bonsly, {var: 1}),
  }, {
    species: Potw(P.Mime_Jr, {var: 1}),
  }, {
    species: Potw(P.Munchlax, {var: 1}),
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
    species: Potw(P.Omastar, {var: 2})
  }, {
    species: Potw(P.Kabutops, {var: 2})
  }, {
    species: Potw(P.Aerodactyl, {var: 2})
  }, {
    species: Potw(P.Cradily, {var: 2})
  }, {
    species: Potw(P.Armaldo, {var: 2})
  }, {
    species: Potw(P.Rampardos, {var: 2})
  }, {
    species: Potw(P.Bastiodon, {var: 2})
  }, {
    species: Potw(P.Carracosta, {var: 2})
  }, {
    species: Potw(P.Archeops, {var: 2})
  }],
  /* 10-Star */
  [{
    species: Potw(P.Venusaur, {var: 1}),
  }, {
    species: Potw(P.Charizard, {var: 1})
  }, {
    species: Potw(P.Blastoise, {var: 1})
  }, {
    species: Potw(P.Articuno, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Snow',
        msg: 'Articuno only appears in the snow.'
      }]
    }
  }, {
    species: Potw(P.Zapdos, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Thunderstorm',
        msg: 'Zapdos only appears in the center of thunderstorms.'
      }]
    }
  }, {
    species: Potw(P.Moltres, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Heat Wave',
        msg: 'Moltres only appears in areas of extreme heat.'
      }]
    }
  }],
]

// 1-2*
export const timeBoss: {'Day': {[rating: number]: RaidBoss[]}, 'Night': {[rating: number]: RaidBoss[]}} = {
  'Day': {
    1: [{
      species: Potw(P.Ducklett, {var: 1})
    }],
    2: [{
      species: Potw(P.Ducklett, {var: 1})
    }]
  },
  'Night': {
    1: [{
      species: Potw(P.Psyduck, {var: 1})
    }],
    2: [{
      species: Potw(P.Psyduck, {var: 1})
    }]
  }
}

// 3-4*
export const forecastBoss: {[key in WeatherType]: {[rating: number]: RaidBoss[]}} = {
  Cloudy: {
    3: [{
      species: Potw(P.Shuppet, {var: 4})
    }, {
      species: Potw(P.Absol, {var: 1})
    }],
    4: [{
      species: Potw(P.Banette, {var: 4})
    }, {
      species: Potw(P.Absol, {var: 1})
    }]
  },
  Fog: {
    3: [{
      species: Potw(P.Koffing, {var: 4})
    }, {
      species: Potw(P.Clefairy, {var: 1})
    }],
    4: [{
      species: Potw(P.Weezing, {var: 4})
    }, {
      species: Potw(P.Clefable, {var: 1})
    }]
  },
  'Heat Wave': {
    3: [{
      species: Potw(P.Haunter, {var: 4})
    }, {
      species: Potw(P.Shroomish, {var: 2})
    }],
    4: [{
      species: Potw(P.Gengar, {var: 4})
    }, {
      species: Potw(P.Breloom, {var: 2})
    }]
  },
  Rain: {
    3: [{
      species: Potw(P.Electrike, {var: 4})
    }, {
      species: Potw(P.Pachirisu, {var: 1})
    }],
    4: [{
      species: Potw(P.Manectric, {var: 4})
    }, {
      species: Potw(P.Pachirisu, {var: 1})
    }]
  },
  Sandstorm: {
    3: [{
      species: Potw(P.Solrock, {var: 1})
    }, {
      species: Potw(P.Lunatone, {var: 1})
    }],
    4: [{
      species: Potw(P.Solrock, {var: 1})
    }, {
      species: Potw(P.Lunatone, {var: 1})
    }],
  },
  'Diamond Dust': {
    3: [{
      species: Potw(P.Sealeo, {var: 2}),
    }, {
      species: Potw(P.Cubchoo, {var: 2})
    }],
    4: [{
      species: Potw(P.Walrein, {var: 2}),
    }, {
      species: Potw(P.Beartic, {var: 2})
    }],
  },
  Snow: {
    3: [{
      species: Potw(P.Sealeo, {var: 2}),
    }, {
      species: Potw(P.Cubchoo, {var: 2})
    }],
    4: [{
      species: Potw(P.Walrein, {var: 2}),
    }, {
      species: Potw(P.Beartic, {var: 2})
    }],
  },
  Thunderstorm: {
    3: [{
      species: Potw(P.Flaaffy, {var: 4})
    }, {
      species: Potw(P.Blitzle, {var: 1})
    }],
    4: [{
      species: Potw(P.Ampharos, {var: 4})
    }, {
      species: Potw(P.Zebstrika, {var: 1})
    }]
  },
  Sunny: {
    3: [{
      species: Potw(P.Kirlia, {var: 4})
    }, {
      species: Potw(P.Carnivine, {var: 1})
    }],
    4: [{
      species: Potw(P.Gardevoir, {var: 4})
    }, {
      species: Potw(P.Carnivine, {var: 1})
    }]
  },
  Windy: {
    3: [{
      species: Potw(P.Skarmory, {var: 2})
    }, {
      species: Potw(P.Swablu, {var: 1})
    }],
    4: [{
      species: Potw(P.Skarmory, {var: 2})
    }, {
      species: Potw(P.Altaria, {var: 1})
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
      species: Potw(P.Quagsire, {var: 1})
    }],
    4: [{
      species: Potw(P.Politoed, {var: 4})
    }, {
      species: Potw(P.Quagsire, {var: 1})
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


/** By default the boss holds a Lum Berry, else will have this item. */
export const bossHeldItem: Partial<Record<BadgeId, ItemId>> = {
  [Potw(P.Venusaur, {var: 1})]: 'venusaurite',
  [Potw(P.Charizard, {var: 1})]: 'charizarditex',
  [Potw(P.Blastoise, {var: 1})]: 'blastoiseite',
}

export const bossPrizes: Partial<Record<BadgeId, ItemId[]>> = {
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
  [P.Alakazam]: ['kasib', 'alakazamite'],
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
  [P.Pinsir]: ['pinsirite'],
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
  [P.Ampharos]: ['ampharosite'],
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
  [P.Heracross]: ['coba', 'heracrossite'],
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
  [P.Gardevoir]: ['gardevoirite'],
  [P.Breloom]: ['coba'],
  [P.Sableye]: ['roseli'],
  [P.Aggron]: ['chople'],
  [P.Manectric]: ['manectricite'],
  [P.Roselia]: ['shinystone', 'roseincense'],
  [P.Illumise]: ['tanga'],
  [P.Volbeat]: ['tanga'],
  [P.Camerupt]: ['lavacookie', 'passho'],
  [P.Banette]: ['banetteite'],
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
