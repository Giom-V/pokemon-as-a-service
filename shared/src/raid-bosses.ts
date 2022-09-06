import * as P from './type-pokemon'
import { WeatherType, RegionType, TerrainType, Location, getTides, getTidesByLocation, getMoonPhase } from './locations-list'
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
  P.Exeggutor,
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
      species: Potw(P.Lotad, {var: 1})
    }, {
      species: Potw(P.Noibat, {var: 1})
    }],
    2: [{
      species: Potw(P.Lombre, {var: 1})
    }, {
      species: Potw(P.Noibat, {var: 1})
    }],
    3: [{
      species: Potw(P.Ludicolo, {var: 1})
    }, {
      species: Potw(P.Noivern, {var: 1})
    }]
  },
  'South America': {
    1: [{
      species: Potw(P.Foongus, {var: 1})
    }, {
      species: Potw(P.Vanillite, {var: 4})
    }],
    2: [{
      species: Potw(P.Vanillish, {var: 4})
    }, {
      species: Potw(P.Foongus, {var: 1})
    }],
    3: [{
      species: Potw(P.Vanilluxe, {var: 4})
    }, {
      species: Potw(P.Amoonguss, {var: 1})
    }]
  },
  'North Europe': {
    1: [{
      species: Potw(P.Pawniard, {var: 3})
    }, {
      species: Potw(P.Gligar, {var: 1})
    }],
    2: [{
      species: Potw(P.Pawniard, {var: 3})
    }, {
      species: Potw(P.Gligar, {var: 1})
    }],
    3: [{
      species: Potw(P.Bisharp, {var: 3})
    }, {
      species: Potw(P.Gliscor, {var: 1})
    }]
  },
  'Mediterranean': {
    1: [{
      species: Potw(P.Buizel, {var: 1})
    }, {
      species: Potw(P.Basculin, {form: 'redstripe', var: 2})
    }],
    2: [{
      species: Potw(P.Floatzel, {var: 1})
    }, {
      species: Potw(P.Basculin, {form: 'redstripe', var: 2})
    }],
    3: [{
      species: Potw(P.Floatzel, {var: 1})
    }, {
      species: Potw(P.Basculin, {form: 'redstripe', var: 2})
    }]
  },
  'Africa / Middle East': {
    1: [{
      species: Potw(P.Sneasel, {var: 2})
    }, {
      species: Potw(P.Skarmory, {var: 1})
    }],
    2: [{
      species: Potw(P.Sneasel, {var: 2})
    }, {
      species: Potw(P.Skarmory, {var: 1})
    }],
    3: [{
      species: Potw(P.Weavile, {var: 2})
    }, {
      species: Potw(P.Skarmory, {var: 1})
    }]
  },
  'Asia': {
    1: [{
      species: Potw(P.Hoothoot, {var: 4})
    }, {
      species: Potw(P.Jigglypuff, {var: 2})
    }],
    2: [{
      species: Potw(P.Noctowl, {var: 4})
    }, {
      species: Potw(P.Jigglypuff, {var: 2})
    }],
    3: [{
      species: Potw(P.Noctowl, {var: 4})
    }, {
      species: Potw(P.Wigglytuff, {var: 2})
    }]
  },
  'Pacific Islands': {
    1: [{
      species: Potw(P.Zorua, {var: 4})
    }, {
      species: Potw(P.Gothita, {var: 4})
    }],
    2: [{
      species: Potw(P.Zorua, {var: 4})
    }, {
      species: Potw(P.Gothorita, {var: 4})
    }],
    3: [{
      species: Potw(P.Zoroark, {var: 4})
    }, {
      species: Potw(P.Gothitelle, {var: 4})
    }]
  },
  'Australia / New Zealand': {
    1: [{
      species: Potw(P.Cryogonal, {var: 2})
    }, {
      species: Potw(P.Snover, {var: 1})
    }],
    2: [{
      species: Potw(P.Cryogonal, {var: 2})
    }, {
      species: Potw(P.Snover, {var: 1})
    }],
    3: [{
      species: Potw(P.Cryogonal, {var: 2})
    }, {
      species: Potw(P.Abomasnow, {var: 1})
    }]
  },
}

const tinyGrass = [{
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
  species: Potw(P.Chespin, {var: 1}),
}]

// FIXME
const tinyFire = [{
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
  species: Potw(P.Froakie, {var: 1}),
}]

const tinyWater = [{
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
  species: Potw(P.Froakie, {var: 1}),
}]

// FIXME
const johtoEgg1 = [{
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
  species: Potw(P.Froakie, {var: 1}),
}, {
  species: Potw(P.Elekid, {var: 1}),
}, {
  species: Potw(P.Magby, {var: 1}),
}, {
  species: Potw(P.Smoochum, {var: 1}),
}, {
  species: Potw(P.Tyrogue, {var: 1}),
}]

const johtoEgg2 = [{
  species: Potw(P.Elekid, {var: 1}),
}, {
  species: Potw(P.Magby, {var: 1}),
}, {
  species: Potw(P.Smoochum, {var: 1}),
}, {
  species: Potw(P.Tyrogue, {var: 1}),
}]

const hoennEgg = [{
  species: Potw(P.Wynaut, {var: 1}),
}, {
  species: Potw(P.Azurill, {var: 1}),
}]

const sinnohEgg1 = [{
  species: Potw(P.Munchlax, {var: 1}),
}, {
  species: Potw(P.Mime_Jr, {var: 1}),
}, {
  species: Potw(P.Bonsly, {var: 1}),
}, {
  species: Potw(P.Happiny, {var: 1}),
}]

const grandUndergroundVar = 2

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: Potw(P.Chespin, {var: 4}),
  }, {
    species: Potw(P.Fennekin, {var: 4})
  }, {
    species: Potw(P.Froakie, {var: 4})
  }, {
    species: Potw(P.Shroomish, {var: 1})
  }, {
    species: Potw(P.Tangela, {var: 1})
  }, {
    species: Potw(P.Tyrunt, {var: 3})
  }, {
    species: Potw(P.Amaura, {var: 3})
  }],
  /* 2-Star */
  [{
    species: Potw(P.Quilladin, {var: 4})
  }, {
    species: Potw(P.Braixen, {var: 4})
  }, {
    species: Potw(P.Frogadier, {var: 4})
  }, {
    species: Potw(P.Tyrunt, {var: 3})
  }, {
    species: Potw(P.Amaura, {var: 3})
  }, {
    species: Potw(P.Spinda, {var: 2, form: 'l'})
  }, {
    species: Potw(P.Breloom, {var: 1}),
  }, {
    species: Potw(P.Tangrowth, {var: 1}),
  },],
  /* 3-Star */
  [{
    species: Potw(P.Chesnaught, {var: 4})
  }, {
    species: Potw(P.Delphox, {var: 4})
  }, {
    species: Potw(P.Greninja, {var: 4})
  }, {
    species: Potw(P.Tyrantrum, {var: 3})
  }, {
    species: Potw(P.Aurorus, {var: 3})
  }, {
    species: Potw(P.Spinda, {var: 2, form: 'l'})
  }, {
    species: Potw(P.Lilligant, {var: 1})
  }, {
    species: Potw(P.Sawsbuck, {form: 'spring', var: 4})
  }, {
    species: Potw(P.Sawsbuck, {form: 'autumn', var: 4})
  }, {
    species: Potw(P.Sawsbuck, {form: 'summer', var: 4})
  }, {
    species: Potw(P.Sawsbuck, {form: 'winter', var: 4})
  }],
  /* 4-Star */
  [{
    species: Potw(P.Diggersby, {var: 1}),
  }, {
    species: Potw(P.Talonflame, {var: 1})
  }, {
    species: Potw(P.Vivillon, {var: 1, form: 'archipelago'})
  }, {
    species: Potw(P.Pyroar, {var: 1})
  }],
  /* 5-Star */
  [{
    species: Potw(P.Florges, {var: 1, form: 'yellow'}),
  }, {
    species: Potw(P.Aromatisse, {var: 1}),
  }, {
    species: Potw(P.Slurpuff, {var: 1}),
  }, {
    species: Potw(P.Exeggutor, {var: 2}),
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
        completed: (r) => Events['POKEMON_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }],
  /* 6-Star */
  [{
    species: Q.GLOBAL_QUESTS[0].boss,
  }],
  /* 7-Star */
  [...tinyGrass, ...sinnohEgg1],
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
    species: Potw(P.Omastar, {var: grandUndergroundVar})
  }, {
    species: Potw(P.Kabutops, {var: grandUndergroundVar})
  }, {
    species: Potw(P.Aerodactyl, {var: grandUndergroundVar})
  }, {
    species: Potw(P.Cradily, {var: grandUndergroundVar})
  }, {
    species: Potw(P.Armaldo, {var: grandUndergroundVar})
  }, {
    species: Potw(P.Rampardos, {var: grandUndergroundVar})
  }, {
    species: Potw(P.Bastiodon, {var: grandUndergroundVar})
  }, {
    species: Potw(P.Carracosta, {var: grandUndergroundVar})
  }, {
    species: Potw(P.Archeops, {var: grandUndergroundVar})
  }],
  /* 10-Star */
  [{
    species: Potw(P.Mawile, {var: 1}),
  }, {
    species: Potw(P.Aggron, {var: 1})
  }, {
    species: Potw(P.Scizor, {var: 1})
  }, {
    species: Potw(P.Heatran, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Heat Wave',
        msg: 'Heatran only appears in areas of extreme heat.'
      }]
    }
  }, {
    species: Potw(P.Regigigas, {var: 1}),
    condition: {
      hints: [{
        completed: L.requirePotw([P.Regirock, P.Regice, P.Registeel]),
        msg: 'Regigias only appears when you have the three primary golems.'
      }]
    }
  }, {
    species: Potw(P.Phione, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => getTidesByLocation(r.location) === 'High Tide',
        msg: 'Phione only appears during high tides.'
      }]
    }
  }, {
    species: Potw(P.Cresselia, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => getMoonPhase().includes('Crescent'),
        msg: 'Cresselia only appears during the crescent moon.'
      }]
    }
  }, {
    species: Potw(P.Raikou, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Thunderstorm',
        msg: 'Raikou only appears in thunderstorms.'
      }]
    },
  }, {
    species: Potw(P.Entei, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Heat Wave',
        msg: 'Entei only appears in heat waves.'
      }]
    },
  }, {
    species: Potw(P.Suicune, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Rain',
        msg: 'Suicune only appears in heavy rains.'
      }]
    },
  }, {
    species: Potw(P.Regice, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.regice === true,
        msg: 'Regice only appears in one location a day.'
      }]
    },
  }, {
    species: Potw(P.Regirock, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.regirock === true,
        msg: 'Regirock only appears in one location a day.'
      }]
    },
  }, {
    species: Potw(P.Registeel, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.registeel === true,
        msg: 'Registeel only appears in one location a day.'
      }]
    },
  }, {
    species: Potw(P.Azelf, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Bay',
        msg: 'Azelf only appears in the bay.'
      }]
    },
  }, {
    species: Potw(P.Mesprit, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Bay',
        msg: 'Mesprit only appears in the bay.'
      }]
    },
  }, {
    species: Potw(P.Uxie, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Bay',
        msg: 'Uxie only appears in the bay.'
      }]
    },
  }, {
    species: Potw(P.Latias, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Tropical',
        msg: 'Latias only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Latios, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Tropical',
        msg: 'Latios only appears in tropical locations.'
      }]
    },
  }],
]

// 1-2*
export const timeBoss: {'Day': {[rating: number]: RaidBoss[]}, 'Night': {[rating: number]: RaidBoss[]}} = {
  'Day': {
    1: [{
      species: Potw(P.Sunkern, {var: 4})
    }],
    2: [{
      species: Potw(P.Sunkern, {var: 4})
    }]
  },
  'Night': {
    1: [{
      species: Potw(P.Seedot, {var: 1})
    }],
    2: [{
      species: Potw(P.Seedot, {var: 1})
    }]
  }
}

// 3-4*
export const forecastBoss: {[key in WeatherType]: {[rating: number]: RaidBoss[]}} = {
  Cloudy: {
    3: [{
      species: Potw(P.Haunter, {var: 2})
    }, {
      species: Potw(P.Lampent, {var: 1})
    }],
    4: [{
      species: Potw(P.Gengar, {var: 2})
    }, {
      species: Potw(P.Chandelure, {var: 1})
    }]
  },
  Fog: {
    3: [{
      species: Potw(P.Purrloin, {var: 4})
    }, {
      species: Potw(P.Jynx, {var: 2})
    }],
    4: [{
      species: Potw(P.Liepard, {var: 4})
    }, {
      species: Potw(P.Jynx, {var: 2})
    }]
  },
  'Heat Wave': {
    3: [{
      species: Potw(P.Slugma, {var: 4})
    }, {
      species: Potw(P.Heatmor, {var: 2})
    }],
    4: [{
      species: Potw(P.Magcargo, {var: 4})
    }, {
      species: Potw(P.Heatmor, {var: 2})
    }]
  },
  Rain: {
    3: [{
      species: Potw(P.Poliwhirl, {var: 1})
    }, {
      species: Potw(P.Poliwhirl, {var: 1})
    }],
    4: [{
      species: Potw(P.Politoed, {var: 1})
    }, {
      species: Potw(P.Poliwrath, {var: 1})
    }]
  },
  Sandstorm: {
    3: [{
      species: Potw(P.Shuckle, {var: 1})
    }, {
      species: Potw(P.Barboach, {var: 4})
    }],
    4: [{
      species: Potw(P.Shuckle, {var: 1})
    }, {
      species: Potw(P.Whiscash, {var: 4})
    }],
  },
  'Diamond Dust': {
    3: [{
      species: Potw(P.Piloswine, {var: 1}),
    }, {
      species: Potw(P.Cubchoo, {var: 4})
    }],
    4: [{
      species: Potw(P.Mamoswine, {var: 1}),
    }, {
      species: Potw(P.Beartic, {var: 4})
    }],
  },
  Snow: {
    3: [{
      species: Potw(P.Piloswine, {var: 1}),
    }, {
      species: Potw(P.Cubchoo, {var: 4})
    }],
    4: [{
      species: Potw(P.Mamoswine, {var: 1}),
    }, {
      species: Potw(P.Beartic, {var: 4})
    }],
  },
  Thunderstorm: {
    3: [{
      species: Potw(P.Stunfisk, {var: 1})
    }, {
      species: Potw(P.Voltorb, {var: 1})
    }],
    4: [{
      species: Potw(P.Stunfisk, {var: 1})
    }, {
      species: Potw(P.Electrode, {var: 1})
    }]
  },
  Sunny: {
    3: [{
      species: Potw(P.Ekans, {var: 1})
    }, {
      species: Potw(P.Gurdurr, {var: 4})
    }],
    4: [{
      species: Potw(P.Arbok, {var: 1})
    }, {
      species: Potw(P.Conkeldurr, {var: 4})
    }]
  },
  Windy: {
    3: [{
      species: Potw(P.Murkrow, {var: 2})
    }, {
      species: Potw(P.Spearow, {var: 1})
    }],
    4: [{
      species: Potw(P.Honchkrow, {var: 2})
    }, {
      species: Potw(P.Fearow, {var: 1})
    }]
  },
}

// 2-4*
export const terrainBoss: {[key in TerrainType]: {[rating: number]: RaidBoss[]}} = {
  Bay: {
    2: [{
      species: Potw(P.Wooper, {var: 2})
    }, {
      species: Potw(P.Teddiursa, {var: 1})
    }],
    3: [{
      species: Potw(P.Quagsire, {var: 2})
    }, {
      species: Potw(P.Teddiursa, {var: 1})
    }],
    4: [{
      species: Potw(P.Quagsire, {var: 2})
    }, {
      species: Potw(P.Ursaring, {var: 1})
    }]
  },
  Beach: {
    2: [{
      species: Potw(P.Bonsly, {var: 4})
    }, {
      species: Potw(P.Shuppet, {var: 3})
    }],
    3: [{
      species: Potw(P.Sudowoodo, {var: 4})
    }, {
      species: Potw(P.Shuppet, {var: 3})
    }],
    4: [{
      species: Potw(P.Sudowoodo, {var: 4})
    }, {
      species: Potw(P.Banette, {var: 3})
    }]
  },
  Mountain: {
    2: [{
      species: Potw(P.Bergmite, {var: 1})
    }, {
      species: Potw(P.Geodude, {var: 2})
    }],
    3: [{
      species: Potw(P.Bergmite, {var: 1})
    }, {
      species: Potw(P.Graveler, {var: 2})
    }],
    4: [{
      species: Potw(P.Avalugg, {var: 1})
    }, {
      species: Potw(P.Golem, {var: 2})
    }],
  },
  Tropical: {
    2: [{
      species: Potw(P.Torkoal, {var: 4})
    }, {
      species: Potw(P.Durant, {var: 1})
    }],
    3: [{
      species: Potw(P.Torkoal, {var: 4})
    }, {
      species: Potw(P.Durant, {var: 1})
    }],
    4: [{
      species: Potw(P.Torkoal, {var: 4})
    }, {
      species: Potw(P.Durant, {var: 1})
    }],
  },
  Rural: {
    2: [{
      species: Potw(P.Poochyena, {var: 4})
    }, {
      species: Potw(P.Magnemite, {var: 2})
    }],
    3: [{
      species: Potw(P.Mightyena, {var: 4})
    }, {
      species: Potw(P.Magneton, {var: 2})
    }],
    4: [{
      species: Potw(P.Mightyena, {var: 4})
    }, {
      species: Potw(P.Magnezone, {var: 2})
    }],
  },
  Desert: {
    2: [{
      species: Potw(P.Diglett, {var: 1})
    }, {
      species: Potw(P.Sandshrew, {var: 4})
    }],
    3: [{
      species: Potw(P.Diglett, {var: 1})
    }, {
      species: Potw(P.Sandshrew, {var: 4})
    }],
    4: [{
      species: Potw(P.Dugtrio, {var: 1})
    }, {
      species: Potw(P.Sandslash, {var: 4})
    }],
  },
  Grasslands: {
    2: [{
      species: Potw(P.Carnivine, {var: 2})
    }, {
      species: Potw(P.Patrat, {var: 4})
    }],
    3: [{
      species: Potw(P.Carnivine, {var: 2})
    }, {
      species: Potw(P.Watchog, {var: 4})
    }],
    4: [{
      species: Potw(P.Carnivine, {var: 2})
    }, {
      species: Potw(P.Watchog, {var: 4})
    }],
  },
  Gardens: {
    2: [{
      species: Potw(P.Pumpkaboo, {form: 'average', var: 1})
    }, {
      species: Potw(P.Spinarak, {var: 1})
    }],
    3: [{
      species: Potw(P.Pumpkaboo, {form: 'average', var: 1})
    }, {
      species: Potw(P.Ariados, {var: 1})
    }],
    4: [{
      species: Potw(P.Gourgeist, {form: 'average', var: 1})
    }, {
      species: Potw(P.Ariados, {var: 1})
    }]
  },
  Forest: {
    2: [{
      species: Potw(P.Karrablast, {var: 4})
    }, {
      species: Potw(P.Phantump, {var: 1})
    }],
    3: [{
      species: Potw(P.Karrablast, {var: 4})
    }, {
      species: Potw(P.Phantump, {var: 1})
    }],
    4: [{
      species: Potw(P.Escavalier, {var: 4})
    }, {
      species: Potw(P.Trevenant, {var: 1})
    }],
  },
  Urban: {
    2: [{
      species: Potw(P.Skorupi, {var: 2})
    }, {
      species: Potw(P.Trubbish, {var: 4})
    }],
    3: [{
      species: Potw(P.Skorupi, {var: 2})
    }, {
      species: Potw(P.Trubbish, {var: 4})
    }],
    4: [{
      species: Potw(P.Drapion, {var: 2})
    }, {
      species: Potw(P.Garbodor, {var: 4})
    }]
  },
  Rainforest: {
    2: [{
      species: Potw(P.Shelmet, {var: 4})
    }, {
      species: Potw(P.Bellsprout, {var: 3})
    }],
    3: [{
      species: Potw(P.Shelmet, {var: 4})
    }, {
      species: Potw(P.Weepinbell, {var: 3})
    }],
    4: [{
      species: Potw(P.Accelgor, {var: 4})
    }, {
      species: Potw(P.Victreebel, {var: 3})
    }],
  },
  Oceanic: {
    2: [{
      species: Potw(P.Delibird, {var: 2})
    }, {
      species: Potw(P.Swablu, {var: 4})
    }],
    3: [{
      species: Potw(P.Delibird, {var: 2})
    }, {
      species: Potw(P.Swablu, {var: 4})
    }],
    4: [{
      species: Potw(P.Delibird, {var: 2})
    }, {
      species: Potw(P.Altaria, {var: 4})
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
  [Potw(P.Alakazam, {var: 1})]: 'alakazamite',
  [Potw(P.Aggron, {var: 1})]: 'aggronite',
  [Potw(P.Gengar, {var: 1})]: 'gengarite',
  [Potw(P.Pinsir, {var: 1})]: 'pinsirite',
  [Potw(P.Ampharos, {var: 1})]: 'ampharosite',
  [Potw(P.Scizor, {var: 1})]: 'scizorite',
  [Potw(P.Heracross, {var: 1})]: 'heracrossite',
  [Potw(P.Gardevoir, {var: 1})]: 'gardevoirite',
  [Potw(P.Aggron, {var: 1})]: 'aggronite',
  [Potw(P.Mawile, {var: 1})]: 'mawileite',
  [Potw(P.Manectric, {var: 1})]: 'manectricite',
  [Potw(P.Banette, {var: 1})]: 'banetteite',
  [Potw(P.Diancie, {var: 1})]: 'diancieite',
}

export const bossPrizes: Partial<Record<BadgeId, ItemId[]>> = {
  [P.Venusaur]: ['tr-Frenzy Plant', 'venusaurite'],
  [P.Charizard]: ['tr-Blast Burn', 'charizarditex', 'charizarditey'],
  [P.Blastoise]: ['tr-Hydro Cannon', 'blastoiseite'],
  [P.Butterfree]: ['charti'],
  [P.Beedrill]: ['beedrillite'],
  [P.Pidgeotto]: ['sharpbeak'],
  [P.Pidgeot]: ['sharpbeak', 'pidgeotite'],
  [P.Pichu]: ['lightball', 'tm-Volt Tackle'],
  [P.Pikachu]: ['lightball', 'tm-Volt Tackle'],
  [P.Raichu]: ['lightball', /*'strangesouvenir'*/],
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
  [P.Slowbro]: ['slowbroite'],
  [P.Muk]: ['blacksludge'],
  [P.Gengar]: ['colbur', 'gengarite'],
  [P.Onix]: ['passho', 'rindo'],
  [P.Marowak]: [/*'strangesouvenir'*/],
  [P.Exeggutor]: ['tanga', /*'strangesouvenir'*/],
  [P.Hitmonlee]: ['protein'],
  [P.Hitmonchan]: ['iron'],
  [P.Lickitung]: ['tm-Rollout'],
  [P.Rhydon]: ['protector', 'passho', 'rindo'],
  [P.Tangela]: ['tm-Ancient Power'],
  [P.Kangaskhan]: ['kangaskhanite'],
  [P.Mr_Mime]: ['oddincense'],
  [P.Electabuzz]: ['electirizer'],
  [P.Magmar]: ['magmarizer'],
  [P.Pinsir]: ['pinsirite'],
  [P.Gyarados]: ['ragecandybar', 'gyaradosite'],
  [P.Ditto]: ['metalpowder', 'rarecandy'],
  [P.Porygon]: ['upgrade'],
  [P.Omastar]: ['rindo'],
  [P.Kabutops]: ['rindo'],
  [P.Aerodactyl]: ['aerodactylite'],
  [P.Snorlax]: ['fullincense'],
  [P.Articuno]: ['charti'],
  [P.Moltres]: ['charti'],
  [P.Dragonite]: ['yache'],
  [P.Mewtwo]: ['mewtwoitex', 'mewtwoitey'],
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
  [P.Steelix]: ['metalcoat', 'steelixite'],
  [P.Scizor]: ['metalcoat', 'occa', 'scizorite'],
  [P.Sneasel]: ['razorclaw', 'chople'],
  [P.Heracross]: ['coba', 'heracrossite'],
  [P.Magcargo]: ['passho', 'shuca'],
  [P.Piloswine]: ['tm-Ancient Power'],
  [P.Corsola]: ['rindo'],
  [P.Mantine]: ['waveincense'],
  [P.Delibird]: ['charti'],
  [P.Houndoom]: ['houndoomite'],
  [P.Kingdra]: ['haban'],
  [P.Porygon2]: ['dubiousdisc'],
  [P.Hitmontop]: ['carbos'],
  [P.Smeargle]: ['ragecandybar'],
  [P.Blissey]: ['luckincense', 'ovalstone'],
  [P.Tyranitar]: ['chople', 'tyranitarite'],
  [P.Celebi]: ['tanga'],
  [P.Sceptile]: ['sceptileite'],
  [P.Blaziken]: ['blazikenite'],
  [P.Swampert]: ['swampertite'],
  [P.Beautifly]: ['charti'],
  [P.Shiftry]: ['tanga'],
  [P.Pelipper]: ['wacan'],
  [P.Gardevoir]: ['gardevoirite'],
  [P.Breloom]: ['coba'],
  [P.Medicham]: ['medichamite'],
  [P.Sableye]: ['roseli', 'sableyeite'],
  [P.Mawile]: ['mawileite'],
  [P.Aggron]: ['chople', 'aggronite'],
  [P.Manectric]: ['manectricite'],
  [P.Roselia]: ['shinystone', 'roseincense'],
  [P.Illumise]: ['tanga'],
  [P.Volbeat]: ['tanga'],
  [P.Sharpedo]: ['sharpedoite'],
  [P.Camerupt]: ['lavacookie', 'passho', 'cameruptite'],
  [P.Banette]: ['banetteite'],
  [P.Wynaut]: ['enigma'],
  [P.Absol]: ['absolite'],
  [P.Glalie]: ['glalieite'],
  [P.Latios]: ['latiosite'],
  [P.Latias]: ['latiasite'],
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
  [P.Lopunny]: ['lopunnyite'],
  [P.Spiritomb]: ['reapercloth'],
  [P.Drapion]: ['lustrousorb'],
  [P.Toxicroak]: ['payapa'],
  [P.Bronzong]: ['adamantorb'],
  [P.Garchomp]: ['yache', 'garchompite'],
  [P.Riolu]: ['lucarioite'],
  [P.Lucario]: ['lucarioite'],
  [P.Abomasnow]: ['occa', 'abomasnowite'],
  [P.Weavile]: ['chople'],
  [P.Gallade]: ['galladeite'],
  [P.Probopass]: ['chople', 'shuca'],
  [P.Rotom]: ['oldgateau'],
  [P.Shaymin]: ['yache'],
  [P.Serperior]: ['miracleseed'],
  [P.Emboar]: ['charcoal'],
  [P.Samurott]: ['mysticwater'],
  [P.Palpitoad]: ['rindo'],
  [P.Seismitoad]: ['rindo'],
  [P.Audino]: ['audinoite'],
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
  [P.Chesnaught]: ['venusaurite'],
  [P.Delphox]: ['charizarditex', 'charizarditey'],
  [P.Greninja]: ['blastoiseite'],
  [P.Florges]: ['gardevoirite'],
  [P.Meowstic]: ['alakazamite'],
  [P.Aromatisse]: ['sachet'],
  [P.Slurpuff]: ['whippeddream'],
  [P.Aegislash]: ['gengarite'],
  [P.Diancie]: ['diancieite']
}
