import * as P from './type-pokemon'
import { WeatherType, RegionType, TerrainType, Location, getTidesByLocation, getMoonPhase } from './locations-list'
import * as L from './legendary-quests'
import { ItemId } from './items-list'
import { TeamsBadge, Potw } from './badge2'
import * as Q from './quests'
import { BadgeId, PokemonForm } from './pokemon/types'
import { Events } from './events'
import { Users } from './server-types'

// Mark species as 4x likely to be shiny
export const BOOSTED_SHINY: BadgeId[] = [
  P.Camerupt,
]

export interface RaidBoss {
  species: BadgeId
  condition?: L.LegendaryQuest
}


// 1-3*
export const regionBoss: {[key in RegionType]: {[rating: number]: RaidBoss[]}} = {
  'North America': {
    1: [{
      species: Potw(P.Spinarak, {var: 3})
    }, {
      species: Potw(P.Trubbish, {var: 1})
    }],
    2: [{
      species: Potw(P.Spinarak, {var: 3})
    }, {
      species: Potw(P.Trubbish, {var: 1})
    }],
    3: [{
      species: Potw(P.Ariados, {var: 3})
    }, {
      species: Potw(P.Garbodor, {var: 1})
    }]
  },
  'South America': {
    1: [{
      species: Potw(P.Skrelp, {var: 2})
    }, {
      species: Potw(P.Foongus, {var: 4})
    }],
    2: [{
      species: Potw(P.Skrelp, {var: 2})
    }, {
      species: Potw(P.Foongus, {var: 4})
    }],
    3: [{
      species: Potw(P.Dragalge, {var: 2})
    }, {
      species: Potw(P.Amoonguss, {var: 4})
    }]
  },
  'North Europe': {
    1: [{
      species: Potw(P.Seviper, {var: 4})
    }, {
      species: Potw(P.Mime_Jr, {var: 2})
    }],
    2: [{
      species: Potw(P.Seviper, {var: 4})
    }, {
      species: Potw(P.Mr_Mime, {var: 2})
    }],
    3: [{
      species: Potw(P.Seviper, {var: 4})
    }, {
      species: Potw(P.Mr_Mime, {var: 2})
    }]
  },
  'Mediterranean': {
    1: [{
      species: Potw(P.Qwilfish, {var: 2})
    }, {
      species: Potw(P.Azurill, {var: 1})
    }],
    2: [{
      species: Potw(P.Qwilfish, {var: 2})
    }, {
      species: Potw(P.Marill, {var: 1})
    }],
    3: [{
      species: Potw(P.Qwilfish, {var: 2})
    }, {
      species: Potw(P.Azumarill, {var: 1})
    }]
  },
  'Africa / Middle East': {
    1: [{
      species: Potw(P.Venipede, {var: 1})
    }, {
      species: Potw(P.Snubbull, {var: 2})
    }],
    2: [{
      species: Potw(P.Whirlipede, {var: 1})
    }, {
      species: Potw(P.Snubbull, {var: 2})
    }],
    3: [{
      species: Potw(P.Scolipede, {var: 1})
    }, {
      species: Potw(P.Granbull, {var: 2})
    }]
  },
  'Asia': {
    1: [{
      species: Potw(P.Gulpin, {var: 2})
    }, {
      species: Potw(P.Ralts, {var: 3})
    }],
    2: [{
      species: Potw(P.Gulpin, {var: 2})
    }, {
      species: Potw(P.Kirlia, {var: 3})
    }],
    3: [{
      species: Potw(P.Swalot, {var: 2})
    }, {
      species: Potw(P.Gardevoir, {var: 3})
    }]
  },
  'Pacific Islands': {
    1: [{
      species: Potw(P.Zubat, {var: 3})
    }, {
      species: Potw(P.Togepi, {var: 2})
    }],
    2: [{
      species: Potw(P.Golbat, {var: 3})
    }, {
      species: Potw(P.Togetic, {var: 2})
    }],
    3: [{
      species: Potw(P.Crobat, {var: 3})
    }, {
      species: Potw(P.Togekiss, {var: 2})
    }]
  },
  'Australia / New Zealand': {
    1: [{
      species: Potw(P.Croagunk, {var: 1})
    }, {
      species: Potw(P.Dedenne, {var: 1})
    }],
    2: [{
      species: Potw(P.Croagunk, {var: 1})
    }, {
      species: Potw(P.Dedenne, {var: 1})
    }],
    3: [{
      species: Potw(P.Toxicroak, {var: 1})
    }, {
      species: Potw(P.Dedenne, {var: 1})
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

const sinnohEgg2 = [{
  species: Potw(P.Riolu, {var: 1}),
}, {
  species: Potw(P.Mantyke, {var: 1}),
}, {
  species: Potw(P.Budew, {var: 1}),
}, {
  species: Potw(P.Chingling, {var: 1}),
}]


const spindaOfTheMonth = Potw(P.Spinda, {var: 3, form: 'b'})
const pumpkabooForm = Potw(P.Pumpkaboo, {var: 1, form: 'small'})
const pikachuForm = Potw(P.Pikachu, {var: 1, form: 'belle'})
const vivillonForm = Potw(P.Vivillon, {var: 1, form: 'elegant'})
const florgesForm = Potw(P.Florges, {var: 1, form: 'blue'})
const starterBossVar = 4
const grandUndergroundVar = 4
const fossils12 = [{
  species: Potw(P.Kabuto, {var: 4})
}, {
  species: Potw(P.Omanyte, {var: 4})
}]

const fossils3 = [{
  species: Potw(P.Omastar, {var: 4})
}, {
  species: Potw(P.Kabutops, {var: 4})
}, ]

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: Potw(P.Turtwig, {var: starterBossVar}),
  }, {
    species: Potw(P.Chimchar, {var: starterBossVar})
  }, {
    species: Potw(P.Piplup, {var: starterBossVar})
  }, {
    species: Potw(P.Meditite, {var: 3})
  }, {
    species: Potw(P.Slakoth, {var: 3})
  }, ...fossils12],
  /* 2-Star */
  [{
    species: Potw(P.Grotle, {var: starterBossVar})
  }, {
    species: Potw(P.Monferno, {var: starterBossVar})
  }, {
    species: Potw(P.Prinplup, {var: starterBossVar})
  }, {
    species: Potw(P.Clamperl, {var: 1}),
  }, {
    species: spindaOfTheMonth
  }, {
    species: pumpkabooForm
  }, ...fossils12],
  /* 3-Star */
  [{
    species: Potw(P.Torterra, {var: starterBossVar})
  }, {
    species: Potw(P.Infernape, {var: starterBossVar})
  }, {
    species: Potw(P.Blastoise, {var: starterBossVar})
  }, {
    species: Potw(P.Talonflame, {var: 3})
  }, {
    species: spindaOfTheMonth
  }, {
    species: pikachuForm
  }, ...fossils3],
  /* 4-Star */
  [{
    species: Potw(P.Hitmonchan, {var: 1}),
  }, {
    species: Potw(P.Hitmonlee, {var: 1})
  }, {
    species: Potw(P.Hitmontop, {var: 1})
  }, {
    species: Potw(P.Hariyama, {var: 3})
  }, {
    species: vivillonForm
  }],
  /* 5-Star */
  [{
    species: Potw(P.Beartic, {var: 1}),
  }, {
    species: Potw(P.Gorebyss, {var: 1}),
  }, {
    species: Potw(P.Huntail, {var: 1}),
  }, {
    species: Potw(P.Camerupt, {var: 1}),
  }, {
    species: Potw(P.Persian, {var: 1}),
  }, {
    species: florgesForm,
  }, {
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
  [...tinyWater, ...hoennEgg],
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
    species: Potw(P.Absol, {var: 1}),
  }, {
    species: Potw(P.Houndoom, {var: 1})
  }, {
    species: Potw(P.Blaziken, {var: 1})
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
        completed: () => getMoonPhase().includes('Crescent'),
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
  }, {
    species: Potw(P.Thundurus, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Windy',
        msg: 'Thundurus only appears in windy locations.'
      }]
    },
  }, {
    species: Potw(P.Tornadus, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Windy',
        msg: 'Tornadus only appears in windy locations.'
      }]
    },
  }, {
    species: Potw(P.Landorus, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Windy',
        msg: 'Landorus only appears in windy locations.'
      }]
    },
  }, {
    species: Potw(P.Virizion, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Forest',
        msg: 'Virizion only appears in forest locations.'
      }]
    },
  }, {
    species: Potw(P.Terrakion, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Rural',
        msg: 'Terrakion only appears in rural locations.'
      }]
    },
  }, {
    species: Potw(P.Cobalion, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Mountain',
        msg: 'Cobalion only appears in mountainous locations.'
      }]
    },
  }],
]

// 1-2*
export const timeBoss: {'Day': {[rating: number]: RaidBoss[]}, 'Night': {[rating: number]: RaidBoss[]}} = {
  'Day': {
    1: [{
      species: Potw(P.Dratini, {var: 2})
    }],
    2: [{
      species: Potw(P.Dratini, {var: 2})
    }]
  },
  'Night': {
    1: [{
      species: Potw(P.Bagon, {var: 3})
    }],
    2: [{
      species: Potw(P.Bagon, {var: 3})
    }]
  }
}

// 3-4*
export const forecastBoss: {[key in WeatherType]: {[rating: number]: RaidBoss[]}} = {
  Cloudy: {
    3: [{
      species: Potw(P.Zorua, {var: 2})
    }, {
      species: Potw(P.Scraggy, {var: 2})
    }],
    4: [{
      species: Potw(P.Zoroark, {var: 2})
    }, {
      species: Potw(P.Scrafty, {var: 2})
    }]
  },
  Fog: {
    3: [{
      species: Potw(P.Zweilous, {var: 4})
    }, {
      species: Potw(P.Pancham, {var: 2})
    }],
    4: [{
      species: Potw(P.Hydreigon, {var: 4})
    }, {
      species: Potw(P.Pangoro, {var: 2})
    }]
  },
  'Heat Wave': {
    3: [{
      species: Potw(P.Rotom, {form: 'heat', var: 1})
    }, {
      species: Potw(P.Kakuna, {var: 2})
    }],
    4: [{
      species: Potw(P.Rotom, {form: 'heat', var: 1})
    }, {
      species: Potw(P.Beedrill, {var: 2})
    }]
  },
  Rain: {
    3: [{
      species: Potw(P.Rotom, {form: 'wash', var: 1})
    }, {
      species: Potw(P.Tentacool, {var: 3})
    }],
    4: [{
      species: Potw(P.Rotom, {form: 'wash', var: 1})
    }, {
      species: Potw(P.Tentacruel, {var: 3})
    }]
  },
  Sandstorm: {
    3: [{
      species: Potw(P.Krokorok, {var: 4})
    }, {
      species: Potw(P.Koffing, {var: 3})
    }],
    4: [{
      species: Potw(P.Krookodile, {var: 4})
    }, {
      species: Potw(P.Weezing, {var: 3})
    }],
  },
  'Diamond Dust': {
    3: [{
      species: Potw(P.Rotom, {form: 'frost', var: 1}),
    }, {
      species: Potw(P.Fletchinder, {var: 2})
    }],
    4: [{
      species: Potw(P.Rotom, {form: 'frost', var: 1}),
    }, {
      species: Potw(P.Talonflame, {var: 2})
    }],
  },
  Snow: {
    3: [{
      species: Potw(P.Rotom, {form: 'frost', var: 1}),
    }, {
      species: Potw(P.Fletchinder, {var: 2})
    }],
    4: [{
      species: Potw(P.Rotom, {form: 'frost', var: 1}),
    }, {
      species: Potw(P.Talonflame, {var: 2})
    }],
  },
  Thunderstorm: {
    3: [{
      species: Potw(P.Luxio, {var: 1})
    }, {
      species: Potw(P.Rotom, {var: 1})
    }],
    4: [{
      species: Potw(P.Luxray, {var: 1})
    }, {
      species: Potw(P.Rotom, {var: 1})
    }]
  },
  Sunny: {
    3: [{
      species: Potw(P.Rotom, {form: 'mow', var: 1})
    }, {
      species: Potw(P.Weepinbell, {var: 2})
    }],
    4: [{
      species: Potw(P.Rotom, {form: 'mow', var: 1})
    }, {
      species: Potw(P.Victreebel, {var: 2})
    }]
  },
  Windy: {
    3: [{
      species: Potw(P.Rotom, {form: 'fan', var: 1})
    }, {
      species: Potw(P.Murkrow, {var: 3})
    }],
    4: [{
      species: Potw(P.Rotom, {form: 'fan', var: 1})
    }, {
      species: Potw(P.Honchkrow, {var: 3})
    }]
  },
}

// 2-4*
export const terrainBoss: {[key in TerrainType]: {[rating: number]: RaidBoss[]}} = {
  Bay: {
    2: [{
      species: Potw(P.Oshawott, {var: 4})
    }, {
      species: Potw(P.Inkay, {var: 2})
    }],
    3: [{
      species: Potw(P.Dewott, {var: 4})
    }, {
      species: Potw(P.Inkay, {var: 2})
    }],
    4: [{
      species: Potw(P.Samurott, {var: 4})
    }, {
      species: Potw(P.Malamar, {var: 2})
    }]
  },
  Beach: {
    2: [{
      species: Potw(P.Corphish, {var: 2})
    }, {
      species: Potw(P.Vullaby, {var: 4})
    }],
    3: [{
      species: Potw(P.Corphish, {var: 2})
    }, {
      species: Potw(P.Vullaby, {var: 4})
    }],
    4: [{
      species: Potw(P.Seismitoad, {var: 2})
    }, {
      species: Potw(P.Mandibuzz, {var: 4})
    }]
  },
  Mountain: {
    2: [{
      species: Potw(P.Klink, {var: 4})
    }, {
      species: Potw(P.Honedge, {var: 2})
    }],
    3: [{
      species: Potw(P.Klang, {var: 4})
    }, {
      species: Potw(P.Doublade, {var: 2})
    }],
    4: [{
      species: Potw(P.Klinklang, {var: 4})
    }, {
      species: Potw(P.Aegislash, {form: 'shield', var: 2})
    }, {
      species: Potw(P.Aegislash, {form: 'blade', var: 2})
    }],
  },
  Tropical: {
    2: [{
      species: Potw(P.Seedot, {var: 1})
    }, {
      species: Potw(P.Skorupi, {var: 3})
    }],
    3: [{
      species: Potw(P.Nuzleaf, {var: 1})
    }, {
      species: Potw(P.Skorupi, {var: 3})
    }],
    4: [{
      species: Potw(P.Shiftry, {var: 1})
    }, {
      species: Potw(P.Drapion, {var: 3})
    }],
  },
  Rural: {
    2: [{
      species: Potw(P.Eevee, {var: 2})
    }, {
      species: Potw(P.Sneasel, {var: 4})
    }],
    3: [{
      species: Potw(P.Eevee, {var: 2})
    }, {
      species: Potw(P.Sneasel, {var: 4})
    }],
    4: [{
      species: Potw(P.Umbreon, {var: 2})
    }, {
      species: Potw(P.Weavile, {var: 4})
    }],
  },
  Desert: {
    2: [{
      species: Potw(P.Seviper, {var: 3})
    }, {
      species: Potw(P.Absol, {var: 4})
    }],
    3: [{
      species: Potw(P.Seviper, {var: 3})
    }, {
      species: Potw(P.Absol, {var: 4})
    }],
    4: [{
      species: Potw(P.Seviper, {var: 3})
    }, {
      species: Potw(P.Absol, {var: 4})
    }],
  },
  Grasslands: {
    2: [{
      species: Potw(P.Bouffalant, {var: 4})
    }, {
      species: Potw(P.Poochyena, {var: 3})
    }],
    3: [{
      species: Potw(P.Bouffalant, {var: 4})
    }, {
      species: Potw(P.Mightyena, {var: 3})
    }],
    4: [{
      species: Potw(P.Bouffalant, {var: 4})
    }, {
      species: Potw(P.Mightyena, {var: 3})
    }],
  },
  Gardens: {
    2: [{
      species: Potw(P.Buneary, {var: 1})
    }, {
      species: Potw(P.Ekans, {var: 4})
    }],
    3: [{
      species: Potw(P.Buneary, {var: 1})
    }, {
      species: Potw(P.Ekans, {var: 4})
    }],
    4: [{
      species: Potw(P.Lopunny, {var: 1})
    }, {
      species: Potw(P.Arbok, {var: 4})
    }]
  },
  Forest: {
    2: [{
      species: Potw(P.Tepig, {var: 4})
    }, {
      species: Potw(P.Stunky, {var: 2})
    }],
    3: [{
      species: Potw(P.Pignite, {var: 4})
    }, {
      species: Potw(P.Stunky, {var: 2})
    }],
    4: [{
      species: Potw(P.Emboar, {var: 4})
    }, {
      species: Potw(P.Skuntank, {var: 2})
    }],
  },
  Urban: {
    2: [{
      species: Potw(P.Litwick, {var: 1})
    }, {
      species: Potw(P.Purrloin, {var: 2})
    }],
    3: [{
      species: Potw(P.Lampent, {var: 1})
    }, {
      species: Potw(P.Purrloin, {var: 2})
    }],
    4: [{
      species: Potw(P.Chandelure, {var: 1})
    }, {
      species: Potw(P.Liepard, {var: 2})
    }]
  },
  Rainforest: {
    2: [{
      species: Potw(P.Joltik, {var: 4})
    }, {
      species: Potw(P.Burmy, {form: 'plant', var: 1})
    }],
    3: [{
      species: Potw(P.Joltik, {var: 4})
    }, {
      species: Potw(P.Mothim, {var: 1})
    }],
    4: [{
      species: Potw(P.Galvantula, {var: 4})
    }, {
      species: Potw(P.Mothim, {var: 1})
    }],
  },
  Oceanic: {
    2: [{
      species: Potw(P.Carvanha, {var: 2})
    }, {
      species: Potw(P.Binacle, {var: 2})
    }],
    3: [{
      species: Potw(P.Carvanha, {var: 2})
    }, {
      species: Potw(P.Binacle, {var: 2})
    }],
    4: [{
      species: Potw(P.Sharpedo, {var: 2})
    }, {
      species: Potw(P.Barbaracle, {var: 2})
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

/**
 * Requirement to catch 28 Unown to join Unown raids. They can be of any form.
 */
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
  [Potw(P.Gyarados, {var: 1})]: 'gyaradosite',
  [Potw(P.Aerodactyl, {var: 1})]: 'aerodactylite',
  [Potw(P.Ampharos, {var: 1})]: 'ampharosite',
  [Potw(P.Scizor, {var: 1})]: 'scizorite',
  [Potw(P.Heracross, {var: 1})]: 'heracrossite',
  [Potw(P.Houndoom, {var: 1})]: 'houndoomite',
  [Potw(P.Tyranitar, {var: 1})]: 'tyranitarite',
  [Potw(P.Blaziken, {var: 1})]: 'blazikenite',
  [Potw(P.Gardevoir, {var: 1})]: 'gardevoirite',
  [Potw(P.Aggron, {var: 1})]: 'aggronite',
  [Potw(P.Mawile, {var: 1})]: 'mawileite',
  [Potw(P.Manectric, {var: 1})]: 'manectricite',
  [Potw(P.Banette, {var: 1})]: 'banetteite',
  [Potw(P.Absol, {var: 1})]: 'absolite',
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
  [P.Raichu]: ['lightball', 'strangesouvenir'],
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
  [P.Marowak]: ['strangesouvenir'],
  [P.Exeggutor]: ['tanga', 'strangesouvenir'],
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
  [P.Malamar]: ['absolite'],
  [P.Gogoat]: ['houndoomite'],
  [P.Aromatisse]: ['sachet'],
  [P.Slurpuff]: ['whippeddream'],
  [P.Aegislash]: ['gengarite'],
  [P.Diancie]: ['diancieite']
}
