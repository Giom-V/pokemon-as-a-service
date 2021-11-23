import * as P from './type-pokemon'
import { WeatherType, RegionType, TerrainType, Location } from './locations-list'
import * as L from './legendary-quests'
import { ItemId } from './items-list'
import { Badge, Pokemon } from './badge2'
import * as Q from './quests'
import { BadgeId, PokemonForm } from './pokemon/types'
import * as SunCalc from 'suncalc'

// Mark species as 4x likely to be shiny
export const BOOSTED_SHINY: BadgeId[] = [
  P.Gengar,
]

export interface RaidBoss {
  species: BadgeId
  condition?: L.LegendaryQuest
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
      species: Pokemon(P.Burmy, {var: 3, form: 'trash'})
    }, {
      species: Pokemon(P.Pachirisu, {var: 3})
    }],
    2: [{
      species: Pokemon(P.Wormadam, {var: 3, form: 'trash'})
    }, {
      species: Pokemon(P.Pachirisu, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Wormadam, {var: 3, form: 'trash'})
    }, {
      species: Pokemon(P.Pachirisu, {var: 3})
    }]
  },
  'South America': {
    1: [{
      species: Pokemon(P.Burmy, {var: 3, form: 'plant'})
    }, {
      species: Pokemon(P.Chatot, {var: 3})
    }],
    2: [{
      species: Pokemon(P.Wormadam, {var: 3, form: 'plant'})
    }, {
      species: Pokemon(P.Chatot, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Wormadam, {var: 3, form: 'plant'})
    }, {
      species: Pokemon(P.Chatot, {var: 3})
    }]
  },
  'North Europe': {
    1: [{
      species: Pokemon(P.Burmy, {var: 3, form: 'sandy'})
    }, {
      species: Pokemon(P.Stunky, {var: 3})
    }],
    2: [{
      species: Pokemon(P.Wormadam, {var: 3, form: 'sandy'})
    }, {
      species: Pokemon(P.Stunky, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Wormadam, {var: 3, form: 'sandy'})
    }, {
      species: Pokemon(P.Skuntank, {var: 3})
    }]
  },
  'Mediterranean': {
    1: [{
      species: Pokemon(P.Finneon, {var: 3})
    }, {
      species: Pokemon(P.Shellos, {var: 3, form: 'westsea'})
    }],
    2: [{
      species: Pokemon(P.Finneon, {var: 3})
    }, {
      species: Pokemon(P.Shellos, {var: 3, form: 'westsea'})
    }],
    3: [{
      species: Pokemon(P.Lumineon, {var: 3})
    }, {
      species: Pokemon(P.Gastrodon, {var: 3, form: 'westsea'})
    }]
  },
  'Africa / Middle East': {
    1: [{
      species: Pokemon(P.Hippopotas, {var: 3})
    }, {
      species: Pokemon(P.Combee, {var: 3})
    }],
    2: [{
      species: Pokemon(P.Hippopotas, {var: 3})
    }, {
      species: Pokemon(P.Combee, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Hippowdon, {var: 3})
    }, {
      species: Pokemon(P.Vespiquen, {var: 3})
    }]
  },
  'Asia': {
    1: [{
      species: Pokemon(P.Drifloon, {var: 3})
    }, {
      species: Pokemon(P.Glameow, {var: 3})
    }],
    2: [{
      species: Pokemon(P.Drifloon, {var: 3})
    }, {
      species: Pokemon(P.Glameow, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Drifblim, {var: 3})
    }, {
      species: Pokemon(P.Purugly, {var: 3})
    }]
  },
  'Pacific Islands': {
    1: [{
      species: Pokemon(P.Shellos, {var: 3, form: 'eastsea'})
    }, {
      species: Pokemon(P.Kricketot, {var: 3})
    }],
    2: [{
      species: Pokemon(P.Shellos, {var: 3, form: 'eastsea'})
    }, {
      species: Pokemon(P.Kricketune, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Gastrodon, {var: 3, form: 'eastsea'})
    }, {
      species: Pokemon(P.Kricketune, {var: 3})
    }]
  },
  'Australia / New Zealand': {
    1: [{
      species: Pokemon(P.Burmy, {var: 3, form: 'plant'})
    }, {
      species: Pokemon(P.Cherubi, {var: 3})
    }],
    2: [{
      species: Pokemon(P.Mothim, {var: 3})
    }, {
      species: Pokemon(P.Cherubi, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Mothim, {var: 3})
    }, {
      species: Pokemon(P.Cherrim, {var: 3})
    }]
  },
}

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: Pokemon(P.Turtwig, {var: 3}),
  }, {
    species: Pokemon(P.Chimchar, {var: 3})
  }, {
    species: Pokemon(P.Piplup, {var: 3})
  }, {
    species: Pokemon(P.Shinx, {var: 3})
  }, {
    species: Pokemon(P.Bidoof, {var: 3})
  }, {
    species: Pokemon(P.Cranidos, {var: 1})
  }, {
    species: Pokemon(P.Shieldon, {var: 1})
  }],
  /* 2-Star */
  [{
    species: Pokemon(P.Grotle, {var: 3})
  }, {
    species: Pokemon(P.Monferno, {var: 3})
  }, {
    species: Pokemon(P.Prinplup, {var: 3})
  }, {
    species: Pokemon(P.Cranidos, {var: 1})
  }, {
    species: Pokemon(P.Shieldon, {var: 1})
  }, {
    species: Pokemon(P.Spinda, {var: 2, form: 'b'})
  }, {
    species: Pokemon(P.Luxio, {var: 3})
  }, {
    species: Pokemon(P.Bibarel, {var: 3})
  }],
  /* 3-Star */
  [{
    species: Pokemon(P.Torterra, {var: 3})
  }, {
    species: Pokemon(P.Infernape, {var: 3})
  }, {
    species: Pokemon(P.Empoleon, {var: 3})
  }, {
    species: Pokemon(P.Rampardos, {var: 1})
  }, {
    species: Pokemon(P.Bastiodon, {var: 1})
  }, {
    species: Pokemon(P.Spinda, {var: 2, form: 'b'})
  }],
  /* 4-Star */
  [{
    species: Pokemon(P.Lucario, {var: 3})
  }, {
    species: Pokemon(P.Gabite, {var: 3}),
  }, {
    species: Pokemon(P.Gardevoir, {var: 3})
  }, {
    species: Pokemon(P.Gallade, {var: 3})
  }],
  /* 5-Star */
  [{
    species: Pokemon(P.Unfezant, {var: 3}),
    condition: {
      hints: [{
        completed: () => { return new Date().getDate() > 17 },
        msg: 'The pheasant is still flying.',
      }]
    },
  }, {
    species: Pokemon(P.Dialga, {var: 1}),
    condition: {
      hints: [{
        completed: L.requirePokemon(P.Dialga),
        msg: 'You must prove your brilliance.',
      }]
    },
  }, {
    species: Pokemon(P.Palkia, {var: 1}),
    condition: {
      hints: [{
        completed: L.requirePokemon(P.Palkia),
        msg: 'You must prove your shining-ness.',
      }]
    },
  }, {
    species: Pokemon(P.Garchomp, {var: 3})
  }, {
    species: Pokemon(P.Abomasnow, {var: 3}),
  }, {
    species: Pokemon(P.Cresselia, {var: 1}),
    condition: {
      hints: [{
        completed: () => {
          const {phase} = SunCalc.getMoonIllumination(new Date())
          return phase >= 0.225 && phase <= 0.325 // Quarter-moon
        },
        msg: 'The moon is not in the right spot.'
      }]
    }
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
    species: Pokemon(P.Oshawott, {var: 1}),
  }, {
    species: Pokemon(P.Happiny, {var: 1}),
  }, {
    species: Pokemon(P.Bonsly, {var: 1}),
  }, {
    species: Pokemon(P.Mime_Jr, {var: 1}),
  }, {
    species: Pokemon(P.Munchlax, {var: 1}),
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
      species: Pokemon(P.Lillipup, {var: 2})
    }],
    2: [{
      species: Pokemon(P.Herdier, {var: 2})
    }]
  },
  'Night': {
    1: [{
      species: Pokemon(P.Purrloin, {var: 2})
    }],
    2: [{
      species: Pokemon(P.Liepard, {var: 2})
    }]
  }
}

// 3-4*
export const forecastBoss: {[key in WeatherType]: {[rating: number]: RaidBoss[]}} = {
  Cloudy: {
    3: [{
      species: Pokemon(P.Misdreavus, {var: 3})
    }, {
      species: Pokemon(P.Murkrow, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Mismagius, {var: 3})
    }, {
      species: Pokemon(P.Honchkrow, {var: 3})
    }]
  },
  'Diamond Dust': {
    3: [{
      species: Pokemon(P.Sneasel, {var: 3}),
    }, {
      species: Pokemon(P.Piloswine, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Weavile, {var: 3}),
    }, {
      species: Pokemon(P.Mamoswine, {var: 3})
    }],
  },
  Fog: {
    3: [{
      species: Pokemon(P.Bronzor, {var: 3})
    }, {
      species: Pokemon(P.Togetic, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Bronzong, {var: 3})
    }, {
      species: Pokemon(P.Togekiss, {var: 3})
    }]
  },
  'Heat Wave': {
    3: [{
      species: Pokemon(P.Carnivine, {var: 3})
    }, {
      species: Pokemon(P.Tangela, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Carnivine, {var: 3})
    }, {
      species: Pokemon(P.Tangrowth, {var: 3})
    }]
  },
  Rain: {
    3: [{
      species: Pokemon(P.Glameow, {var: 3})
    }, {
      species: Pokemon(P.Stunky, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Purugly, {var: 3})
    }, {
      species: Pokemon(P.Skuntank, {var: 3})
    }]
  },
  Sandstorm: {
    3: [{
      species: Pokemon(P.Sudowoodo, {var: 3})
    }, {
      species: Pokemon(P.Hippopotas, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Sudowoodo, {var: 3})
    }, {
      species: Pokemon(P.Hippowdon, {var: 3})
    }],
  },
  Snow: {
    3: [{
      species: Pokemon(P.Sneasel, {var: 3}),
    }, {
      species: Pokemon(P.Piloswine, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Weavile, {var: 3}),
    }, {
      species: Pokemon(P.Mamoswine, {var: 3})
    }],
  },
  Thunderstorm: {
    3: [{
      species: Pokemon(P.Luxio, {var: 3})
    }, {
      species: Pokemon(P.Magneton, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Luxray, {var: 3})
    }, {
      species: Pokemon(P.Magnezone, {var: 3})
    }]
  },
  Sunny: {
    3: [{
      species: Pokemon(P.Roselia, {var: 3})
    }, {
      species: Pokemon(P.Lickitung, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Roserade, {var: 3})
    }, {
      species: Pokemon(P.Lickilicky, {var: 3})
    }]
  },
  Windy: {
    3: [{
      species: Pokemon(P.Yanma, {var: 3})
    }, {
      species: Pokemon(P.Gligar, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Yanmega, {var: 3})
    }, {
      species: Pokemon(P.Gliscor, {var: 3})
    }]
  },
}

// 2-4*
export const terrainBoss: {[key in TerrainType]: {[rating: number]: RaidBoss[]}} = {
  Bay: {
    2: [{
      species: Pokemon(P.Mantyke, {var: 3})
    }, {
      species: Pokemon(P.Alomomola, {var: 2})
    }],
    3: [{
      species: Pokemon(P.Mantine, {var: 3})
    }, {
      species: Pokemon(P.Alomomola, {var: 2})
    }],
    4: [{
      species: Pokemon(P.Mantine, {var: 3})
    }, {
      species: Pokemon(P.Alomomola, {var: 2})
    }]
  },
  Beach: {
    2: [{
      species: Pokemon(P.Buizel, {var: 3})
    }, {
      species: Pokemon(P.Swablu, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Buizel, {var: 3})
    }, {
      species: Pokemon(P.Swablu, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Floatzel, {var: 3})
    }, {
      species: Pokemon(P.Altaria, {var: 3})
    }]
  },
  Mountain: {
    2: [{
      species: Pokemon(P.Ferroseed, {var: 2})
    }, {
      species: Pokemon(P.Woobat, {var: 2})
    }],
    3: [{
      species: Pokemon(P.Ferroseed, {var: 2})
    }, {
      species: Pokemon(P.Swoobat, {var: 2})
    }],
    4: [{
      species: Pokemon(P.Ferrothorn, {var: 2})
    }, {
      species: Pokemon(P.Swoobat, {var: 2})
    }],
  },
  Tropical: {
    2: [{
      species: Pokemon(P.Darumaka, {var: 2})
    }, {
      species: Pokemon(P.Larvesta, {var: 2})
    }],
    3: [{
      species: Pokemon(P.Darmanitan, {var: 2})
    }, {
      species: Pokemon(P.Larvesta, {var: 2})
    }],
    4: [{
      species: Pokemon(P.Darmanitan, {var: 2})
    }, {
      species: Pokemon(P.Volcarona, {var: 2})
    }],
  },
  Rural: {
    2: [{
      species: Pokemon(P.Cottonee, {var: 2})
    }, {
      species: Pokemon(P.Starly, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Cottonee, {var: 2})
    }, {
      species: Pokemon(P.Staravia, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Whimsicott, {var: 2})
    }, {
      species: Pokemon(P.Staraptor, {var: 3})
    }],
  },
  Desert: {
    2: [{
      species: Pokemon(P.Sandile, {var: 2})
    }, {
      species: Pokemon(P.Maractus, {var: 2})
    }],
    3: [{
      species: Pokemon(P.Krokorok, {var: 2})
    }, {
      species: Pokemon(P.Maractus, {var: 2})
    }],
    4: [{
      species: Pokemon(P.Krookodile, {var: 2})
    }, {
      species: Pokemon(P.Maractus, {var: 2})
    }],
  },
  Grasslands: {
    2: [{
      species: Pokemon(P.Minccino, {var: 2})
    }, {
      species: Pokemon(P.Solosis, {var: 2})
    }],
    3: [{
      species: Pokemon(P.Minccino, {var: 2})
    }, {
      species: Pokemon(P.Duosion, {var: 2})
    }],
    4: [{
      species: Pokemon(P.Cinccino, {var: 2})
    }, {
      species: Pokemon(P.Reuniclus, {var: 2})
    }],
  },
  Gardens: {
    2: [{
      species: Pokemon(P.Petilil, {var: 2})
    }, {
      species: Pokemon(P.Buneary, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Petilil, {var: 2})
    }, {
      species: Pokemon(P.Buneary, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Lilligant, {var: 2})
    }, {
      species: Pokemon(P.Lopunny, {var: 3})
    }]
  },
  Forest: {
    2: [{
      species: Pokemon(P.Sewaddle, {var: 2})
    }, {
      species: Pokemon(P.Deerling, {var: 2, form: 'spring'})
    }, {
      species: Pokemon(P.Deerling, {var: 2, form: 'autumn'})
    }],
    3: [{
      species: Pokemon(P.Swadloon, {var: 2})
    }, {
      species: Pokemon(P.Deerling, {var: 2, form: 'spring'})
    }, {
      species: Pokemon(P.Deerling, {var: 2, form: 'autumn'})
    }],
    4: [{
      species: Pokemon(P.Leavanny, {var: 2})
    }, {
      species: Pokemon(P.Sawsbuck, {var: 2, form: 'spring'})
    }, {
      species: Pokemon(P.Sawsbuck, {var: 2, form: 'autumn'})
    }],
  },
  Urban: {
    2: [{
      species: Pokemon(P.Trubbish, {var: 2})
    }, {
      species: Pokemon(P.Gothita, {var: 2})
    }],
    3: [{
      species: Pokemon(P.Trubbish, {var: 2})
    }, {
      species: Pokemon(P.Gothorita, {var: 2})
    }],
    4: [{
      species: Pokemon(P.Garbodor, {var: 2})
    }, {
      species: Pokemon(P.Gothitelle, {var: 2})
    }]
  },
  Rainforest: {
    2: [{
      species: Pokemon(P.Venipede, {var: 2})
    }, {
      species: Pokemon(P.Joltik, {var: 2})
    }],
    3: [{
      species: Pokemon(P.Whirlipede, {var: 2})
    }, {
      species: Pokemon(P.Joltik, {var: 2})
    }],
    4: [{
      species: Pokemon(P.Scolipede, {var: 2})
    }, {
      species: Pokemon(P.Galvantula, {var: 2})
    }],
  },
  Oceanic: {
    2: [{
      species: Pokemon(P.Barboach, {var: 3})
    }, {
      species: Pokemon(P.Feebas, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Barboach, {var: 3})
    }, {
      species: Pokemon(P.Feebas, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Whiscash, {var: 3})
    }, {
      species: Pokemon(P.Milotic, {var: 3})
    }],
  }
}

export const getAvailableBosses = (rating: number, location: Location, charms: string[], questArgs: L.Requirements, tod: 'Day' | 'Night'): RaidBoss[] => {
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
    allBosses.push(...timeBoss[tod][rating])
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
