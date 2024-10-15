import * as P from './gen/type-pokemon'
import { WeatherType, RegionType, TerrainType, Location, getTidesByLocation, getMoonPhase, timeOfDay } from './locations-list'
import * as L from './legendary-quests'
import { ItemId } from './items-list'
import { TeamsBadge, Potw } from './badge2'
import * as Q from './quests'
import { BadgeId, PokemonForm } from './pokemon/types'
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Events } from './events'
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Users } from './server-types'
import {KUBFU} from './legendary-quests'
import { MoveId } from '../../shared/src/gen/type-move-meta'

// Mark species as 4x likely to be shiny
// See https://www.serebii.net/pokemon/jigglypuff/
export const BOOSTED_SHINY: BadgeId[] = [
  P.Drednaw,
]

export const MONTH_THEME = {
  label: "Stellar Crown TCG Set",
}

/** These show up as specially marked in the Public Raids section. */
export const specialRaids: BadgeId[] = [
  /* 6-Star mythical shiny boss */
  Q.GLOBAL_QUESTS[0].boss,
  /* 5-Star event boss */
  Potw(P.Mewtwo, {var: 1}),
  /* 5-Star event boss */
  Potw(P.Pikachu, {var: 1, form: 'kantonian'}),
  Potw(P.Pikachu, {var: 1, form: 'hoennian'}),
  Potw(P.Pikachu, {var: 1, form: 'sinnohian'}),
  Potw(P.Pikachu, {var: 1, form: 'unovan'}),
  Potw(P.Pikachu, {var: 1, form: 'kalosian'}),
  Potw(P.Pikachu, {var: 1, form: 'alolan'}),
  Potw(P.Pikachu, {var: 1, form: 'galarian'}),
  /* Boosted shiny of the month */
  Potw(BOOSTED_SHINY[0], {var: 1}),
  Potw(BOOSTED_SHINY[0], {var: 2}),
  Potw(BOOSTED_SHINY[0], {var: 3}),
  Potw(BOOSTED_SHINY[0], {var: 4}),
]

export interface RaidBoss {
  species: BadgeId
  heldItem?: ItemId
  extraMoves?: MoveId[]
  /** Condition to create the raid */
  condition?: L.LegendaryQuest
  /** Condition to join the raid */
  joinCondition?: L.LegendaryQuest
}

// 1-3*
export const regionBoss: {[key in RegionType]: {[rating: number]: RaidBoss[]}} = {
  'North America': {
    1: [{
      species: Potw(P.Bramblin, {var:4})
    }, {
      species: Potw(P.Stunky, {var:2})
    }],
    2: [{
      species: Potw(P.Bramblin, {var:4})
    }, {
      species: Potw(P.Stunky, {var:2})
    }],
    3: [{
      species: Potw(P.Bramblin, {var:4})
    }, {
      species: Potw(P.Skuntank, {var:2})
    }]
  },
  'South America': {
    1: [{
      species: Potw(P.Cyclizar, {var:4})
    }, {
      species: Potw(P.Minior, {var:2, form:'green_core'})
    }],
    2: [{
      species: Potw(P.Cyclizar, {var:4})
    }, {
      species: Potw(P.Minior, {var:2, form:'green_core'})
    }],
    3: [{
      species: Potw(P.Cyclizar, {var:4})
    }, {
      species: Potw(P.Minior, {var:2, form:'green_core'})
    }]
  },
  'North Europe': {
    1: [{
      species: Potw(P.Wooper, {var: 4, form:'paldean'})
    }, {
      species: Potw(P.Falinks, {var:1})
    }],
    2: [{
      species: Potw(P.Wooper, {var: 4, form:'paldean'})
    }, {
      species: Potw(P.Falinks, {var:1})
    }],
    3: [{
      species: Potw(P.Clodsire, {var: 4})
    }, {
      species: Potw(P.Falinks, {var:1})
    }]
  },
  'Mediterranean': {
    1: [{
      species: Potw(P.Dondozo, {var: 3})
    }, {
      species: Potw(P.Remoraid, {var:3})
    }],
    2: [{
      species: Potw(P.Dondozo, {var: 3})
    }, {
      species: Potw(P.Remoraid, {var:3})
    }],
    3: [{
      species: Potw(P.Dondozo, {var: 3})
    }, {
      species: Potw(P.Octillery, {var:3})
    }]
  },
  'Africa / Middle East': {
    1: [{
      species: Potw(P.Greavard, {var: 4})
    }, {
      species: Potw(P.Minior, {var: 2, form:'blue_core'})
    }],
    2: [{
      species: Potw(P.Greavard, {var: 4})
    }, {
      species: Potw(P.Minior, {var: 2, form:'blue_core'})
    }],
    3: [{
      species: Potw(P.Houndstone, {var: 4})
    }, {
      species: Potw(P.Minior, {var: 2, form:'blue_core'})
    }]
  },
  'Asia': {
    1: [{
      species: Potw(P.Poltchageist, {var: 3})
    }, {
      species: Potw(P.Eevee, {var: 3})
    }],
    2: [{
      species: Potw(P.Poltchageist, {var: 3})
    }, {
      species: Potw(P.Eevee, {var: 3})
    }],
    3: [{
      species: Potw(P.Poltchageist, {var: 3})
    }, {
      species: Potw(P.Vaporeon, {var: 3})
    }]
  },
  'Pacific Islands': {
    1: [{
      species: Potw(P.Mantyke, {var:2})
    }, {
      species: Potw(P.Eevee, {var:3})
    }],
    2: [{
      species: Potw(P.Mantine, {var:2})
    }, {
      species: Potw(P.Eevee, {var:3})
    }],
    3: [{
      species: Potw(P.Mantine, {var:2})
    }, {
      species: Potw(P.Flareon, {var:3})
    }]
  },
  'Australia / New Zealand': {
    1: [{
      species: Potw(P.Orthworm, {var:3})
    }, {
      species: Potw(P.Relicanth, {var:3})
    }],
    2: [{
      species: Potw(P.Orthworm, {var:3})
    }, {
      species: Potw(P.Relicanth, {var:3})
    }],
    3: [{
      species: Potw(P.Orthworm, {var:3})
    }, {
      species: Potw(P.Relicanth, {var:3})
    }]
  },
}

/* eslint-disable @typescript-eslint/no-unused-vars */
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

/* eslint-disable @typescript-eslint/no-unused-vars */
const tinyFire = [{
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
  species: Potw(P.Fennekin, {var: 1}),
}]

/* eslint-disable @typescript-eslint/no-unused-vars */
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

/* eslint-disable @typescript-eslint/no-unused-vars */
const johtoEgg1 = [{
  species: Potw(P.Pichu, {var: 4}),
}, {
  species: Potw(P.Cleffa, {var: 4}),
}, {
  species: Potw(P.Igglybuff, {var: 4}),
}, {
  species: Potw(P.Togepi, {var: 4}),
}]

/* eslint-disable @typescript-eslint/no-unused-vars */
const johtoEgg2 = [{
  species: Potw(P.Elekid, {var: 1}),
}, {
  species: Potw(P.Magby, {var: 1}),
}, {
  species: Potw(P.Smoochum, {var: 1}),
}, {
  species: Potw(P.Tyrogue, {var: 1}),
}]

/* eslint-disable @typescript-eslint/no-unused-vars */
const hoennEgg = [{
  species: Potw(P.Wynaut, {var: 1}),
}, {
  species: Potw(P.Azurill, {var: 1}),
}]

/* eslint-disable @typescript-eslint/no-unused-vars */
const sinnohEgg1 = [{
  species: Potw(P.Munchlax, {var: 1}),
}, {
  species: Potw(P.Mime_Jr, {var: 1}),
}, {
  species: Potw(P.Bonsly, {var: 1}),
}, {
  species: Potw(P.Happiny, {var: 1}),
}]

/* eslint-disable @typescript-eslint/no-unused-vars */
const sinnohEgg2 = [{
  species: Potw(P.Riolu, {var: 1}),
}, {
  species: Potw(P.Mantyke, {var: 1}),
}, {
  species: Potw(P.Budew, {var: 1}),
}, {
  species: Potw(P.Chingling, {var: 1}),
}]


const spindaOfTheMonth = Potw(P.Spinda, {var: 1, form: 'a'})
const pumpkabooForm = Potw(P.Pumpkaboo, {var:3, form: 'average'})
const pikachuForm = Potw(P.Pikachu, {var:1, form: 'unovan'})
const vivillonForm = Potw(P.Vivillon, {var: 2, form: 'marine'})
// Y -> R -> O -> B -> W
const florgesForm = Potw(P.Florges, {var:1, form: 'red'})
const starterBossVar = 1
const grandUndergroundVar = 3
/* eslint-disable @typescript-eslint/no-unused-vars */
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
    species: Potw(P.Grookey, {var: starterBossVar}),
  }, {
    species: Potw(P.Fuecoco, {var: starterBossVar})
  }, {
    species: Potw(P.Popplio, {var: starterBossVar})
  }, {
    species: Potw(P.Woobat, {var:3})
  }, {
    species: Potw(P.Swablu, {var:4})
  }, {
    species: Potw(P.Skitty, {var:2})
  }, {
    species: Potw(P.Tympole, {var:4})
  }, {
    species: Potw(P.Cleffa, {var:1})
  }, {
    species: Potw(P.Misdreavus, {var:4})
  }, {
    species: Potw(P.Meowth, {var:1, form: 'alolan'})
  },
  ],
  /* 2-Star */
  [{
    species: Potw(P.Thwackey, {var: starterBossVar})
  }, {
    species: Potw(P.Crocalor, {var: starterBossVar})
  }, {
    species: Potw(P.Brionne, {var: starterBossVar})
  }, {
    species: Potw(P.Litleo, {var:3}),
  }, {
    species: Potw(P.Pikipek, {var:4}),
  }, {
    species: Potw(P.Minccino, {var:1}),
  }, {
    species: Potw(P.Tandemaus, {var:3}),
  }, {
    species: Potw(P.Munchlax, {var:2}),
},  {
    species: spindaOfTheMonth
  }, {
    species: pumpkabooForm
  },
  ],
  /* 3-Star */
  [{
    species: Potw(P.Rillaboom, {var: starterBossVar})
  }, {
    species: Potw(P.Skeledirge, {var: starterBossVar})
  }, {
    species: Potw(P.Primarina, {var: starterBossVar})
  }, {
    species: Potw(P.Jynx, {var:3})
  }, {
    species: Potw(P.Wailmer, {var:3})
  }, {
    species: Potw(P.Maractus, {var:3})
  }, {
    species: Potw(P.Chatot, {var:4})
  }, {
    species: Potw(P.Squawkabilly, {var:3}),
  }, {
    species: spindaOfTheMonth
  }, {
    species: pikachuForm
  }, // ...fossils3
  ],
  /* 4-Star */
  [{
    species: Potw(P.Electrode, {var:2}),
  }, {
    species: Potw(P.Obstagoon, {var:1})
  }, {
    species: Potw(P.Bouffalant, {var:3})
  }, {
    species: Potw(P.Mr_Rime, {var:2})
  }, {
    species: Potw(P.Mr_Mime, {var:1})
  }, {
    species: Potw(P.Abomasnow, {var:3})
  }, {
    species: Potw(P.Audino, {var:2})
  }, {
    species: Potw(P.Chimecho, {var:4}),
  }, {
    species: Potw(P.Kricketune, {var:1}),
  }, {
    species: vivillonForm
  }],
  /* 5-Star */
  [{
    species: Potw(P.Toxtricity, {var:1}),
  }, {
    species: Potw(P.Lapras, {var:4}),
  }, {
    species: Potw(P.Kommo_o, {var:1}),
  }, {
    species: Potw(P.Noivern, {var:4}),
  }, {
    species: Potw(P.Jigglypuff, {var:4}),
  }, {
    species: Potw(P.Exploud, {var:4}),
  }, {
    species: Potw(P.Iron_Valiant, {var:1}),
    extraMoves: ['Giga Impact'],
  }, {
    species: Potw(P.Roaring_Moon, {var:1}),
    extraMoves: ['Giga Impact'],
  }, {
    species: florgesForm,
  }, {
    species: Potw(P.Mewtwo, {var: 1}),
    condition: {
      hints: [{
        // completed: (r) => Events['MEWTWO_BIRTHDAY'].isActive(r as unknown as Users.Doc),
        completed: (r) => Events['POKEMON_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }, {
    species: Potw(P.Pikachu, {var: 1, form: 'kantonian'}),
    condition: {
      hints: [{
        completed: (r) => Events['POKEMON_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }, {
    species: Potw(P.Pikachu, {var: 1, form: 'hoennian'}),
    condition: {
      hints: [{
        completed: (r) => Events['POKEMON_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }, {
    species: Potw(P.Pikachu, {var: 1, form: 'sinnohian'}),
    condition: {
      hints: [{
        completed: (r) => Events['POKEMON_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }, {
    species: Potw(P.Pikachu, {var: 1, form: 'unovan'}),
    condition: {
      hints: [{
        completed: (r) => Events['POKEMON_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }, {
    species: Potw(P.Pikachu, {var: 1, form: 'kalosian'}),
    condition: {
      hints: [{
        completed: (r) => Events['POKEMON_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }, {
    species: Potw(P.Pikachu, {var: 1, form: 'alolan'}),
    condition: {
      hints: [{
        completed: (r) => Events['POKEMON_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }, {
    species: Potw(P.Pikachu, {var: 1, form: 'galarian'}),
    condition: {
      hints: [{
        completed: (r) => Events['POKEMON_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid cannot be created today'
      }]
    }
  }, {
    species: Potw(P.Necrozma, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => Events['SOLAR_ECLIPSE'].isActive(r as unknown as Users.Doc),
        msg: 'This raid can only be created during a solar eclipse'
      }]
    }
  }, {
    species: Potw(P.Deoxys, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => Events['METEOR_SHOWER'].isActive(r as unknown as Users.Doc),
        msg: 'This raid can only be created during a meteor shower'
      }]
    }
  }, {
    species: Potw(P.Dudunsparce, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => Events['SNEK'].isActive(r as unknown as Users.Doc),
        msg: 'This raid can only be created during World Snake Day'
      }]
    }
  }, {
    species: Potw(P.Raikou, {var: 1}),
    condition: {
      hints: [{
        completed: (r) => Events['TIGER'].isActive(r as unknown as Users.Doc),
        msg: 'This raid can only be created during World Tiger Day'
      }]
    }
  }, {
    species: Potw(P.Copperajah, {var: 1}),
    heldItem: 'maxmushroom',
    condition: {
      hints: [{
        completed: (r) => Events['ELEPHANT_DAY'].isActive(r as unknown as Users.Doc),
        msg: 'This raid can only be created during World Elephant Day'
      }]
    }
  }],
  /* 6-Star */
  [{
    species: Q.GLOBAL_QUESTS[0].boss,
  }],
  /* 7-Star */
  [...tinyFire, ...sinnohEgg1, {
    species: Potw(P.Pichu, {var: 1, form: 'spiky'})
  }, {
    species: Potw(P.Pawniard, {var:2})
  }, {
    species: Potw(P.Woobat, {var:1})
  }, {
    species: Potw(P.Tympole, {var:1})
  }, {
    species: Potw(P.Cleffa, {var:1})
  }, {
    species: Potw(P.Gimmighoul, {var:4, form: 'chest'})
  }, {
    species: Potw(P.Magikarp, {var:1, form: 'pink_two_tone'})
  }],
  /* 8-Star */
  [
    {
      // Mega
      species: Potw(P.Gyarados, {var:3}),
      heldItem: 'gyaradosite',
    },
    {
      species: Potw(P.Aerodactyl, {var:3}),
      heldItem: 'aerodactylite',
    },
    {
      species: Potw(P.Tyranitar, {var:4}),
      heldItem: 'tyranitarite',
    },
    {
      // see https://serebii.net/sunmoon/alolapokedex.shtml
      species: Potw(P.Minior, {var:2}),
      heldItem: 'zrockium',
    },
    {
      // Special Z-Move
      species: Potw(P.Mimikyu, {var:2}),
      heldItem: 'zmimikium',
    },
    {
      // Totem
      // see https://bulbapedia.bulbagarden.net/wiki/Totem_Pok%C3%A9mon
      species: Potw(P.Lurantis, {var: 2, form: 'totem'})
    },
    {
      // DMax
      species: Potw(P.Brambleghast, {var:4}),
      heldItem: 'dynamaxcandy',
    },
    {
      // GMax
      // see https://bulbapedia.bulbagarden.net/wiki/Gigantamax
      species: Potw(P.Kingler, {var:4}),
      heldItem: 'maxmushroom',
    },
    {
      // Alphas
      // see https://www.serebii.net/legendsarceus/alphapokemon.shtml
      species: Potw(P.Staraptor, {var: 1, form: 'alpha'}),
    },
    {
      // Nobles
      // see https://www.serebii.net/legendsarceus/noblepokemon.shtml
      species: Potw(P.Electrode, {var:3, form: 'noble'})
    },
    {
      // Tera Type
      species: Potw(P.Drednaw, {var:2}),
      heldItem: 'teraice',
    },
    {
      // Starmobile
      species: Potw(P.Revavroom, {var:2}),
      heldItem: 'terapoison',
    },
    {
      // Scarlet Paradox
      species: Potw(P.Sandy_Shocks, {var:2}),
      heldItem: 'boosterenergy',
    },
    {
      // Violet Paradox
      species: Potw(P.Iron_Thorns, {var:2}),
      heldItem: 'boosterenergy',
    },
    {
      // Titan
      species: Potw(P.Dondozo, {var:3, form: 'titan'}),
    },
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
  }, {
    species: Potw(P.Tyrantrum, {var: grandUndergroundVar})
  }, {
    species: Potw(P.Aurorus, {var: grandUndergroundVar})
  }, {
    species: Potw(P.Dracozolt, {var:1})
  }],
  /* 10-Star */
  [{
    species: Potw(P.Mewtwo, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes('RDYwoV8ZGOpBSdrp7vUc'),
        msg: 'Complete the Mew quest first.'
      }]
    },
  }, {
    species: Potw(P.Articuno, {var: 3}),
  }, { /* TODO: Add conditions */
    species: Potw(P.Zapdos, {var: 3}),
  }, {
    species: Potw(P.Moltres, {var: 3}),
  }, {
    species: Potw(P.Raikou, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Thunderstorm',
        msg: 'Raikou only appears in thunderstorms.'
      }]
    },
  }, {
    species: Potw(P.Entei, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Heat Wave',
        msg: 'Entei only appears in heat waves.'
      }]
    },
  }, {
    species: Potw(P.Suicune, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Rain',
        msg: 'Suicune only appears in heavy rains.'
      }]
    },
  }, {
    species: Potw(P.Lugia, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Oceanic',
        msg: 'Lugia only appears in Oceanic locations.'
      }, {
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_GSC),
        msg: 'Requires the GSC Catching Charm'
      }]
    },
  }, {
    species: Potw(P.Ho_Oh, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Grasslands',
        msg: 'Ho-Oh only appears in Grassland locations.'
      }, {
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_GSC),
        msg: 'Requires the GSC Catching Charm'
      }]
    },
  }, {
    species: Potw(P.Latias, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Tropical',
        msg: 'Latias only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Latios, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Tropical',
        msg: 'Latios only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Kyogre, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Rain',
        msg: 'Kyogre only appears in the midst of a torrential downpour.'
      }]
    },
  }, {
    species: Potw(P.Groudon, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Heat Wave',
        msg: 'Groudon only appears when the sun is intense.'
      }]
    },
  }, {
    species: Potw(P.Rayquaza, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Windy',
        msg: 'Rayquaza only comes down during strong winds.'
      }]
    },
  }, {
    species: Potw(P.Heatran, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Heat Wave',
        msg: 'Heatran only appears in areas of extreme heat.'
      }]
    }
  }, {
    species: Potw(P.Regigigas, {var:3}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotwArr([P.Regirock, P.Regice, P.Registeel]),
        msg: 'Regigigas only appears when you have the three primary golems.'
      }]
    }
  }, {
    species: Potw(P.Phione, {var: 3}),
    joinCondition: {
      hints: [{
        completed: (r) => getTidesByLocation(r.location) === 'High Tide',
        msg: 'Phione only appears during high tides.'
      }]
    }
  }, {
    species: Potw(P.Cresselia, {var: 3}),
    joinCondition: {
      hints: [{
        completed: () => getMoonPhase().includes('Crescent'),
        msg: 'Cresselia only appears during the crescent moon.'
      }]
    }
  }, {
    species: Potw(P.Darkrai, {var: 2}),
    joinCondition: {
      hints: [{
        completed: (r) => getMoonPhase().includes('New Moon') && timeOfDay(r.location) === 'Night' && r.hiddenItemsFound.includes('PdRaCqqYpkh12XD6dQn1'),
        msg: 'Darkrai only appears in pitch dark.'
      }]
    }
  }, {
    species: Potw(P.Dialga, {var: 3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Mountain',
        msg: 'Dialga only appears in Mountainous locations.'
      }, {
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_DPPT),
        msg: 'Requires the DPPt Catching Charm'
      }]
    },
  }, {
    species: Potw(P.Palkia, {var: 3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Mountain',
        msg: 'Palkia only appears in Mountainous locations.'
      }, {
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_DPPT),
        msg: 'Requires the DPPt Catching Charm'
      }]
    },
  }, {
    species: Potw(P.Regice, {var: 3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.regice === true,
        msg: 'Regice only appears in one location a day.'
      }]
    },
  }, {
    species: Potw(P.Regirock, {var: 3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.regirock === true,
        msg: 'Regirock only appears in one location a day.'
      }]
    },
  }, {
    species: Potw(P.Registeel, {var: 3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.registeel === true,
        msg: 'Registeel only appears in one location a day.'
      }]
    },
  }, {
    species: Potw(P.Azelf, {var: 3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Bay',
        msg: 'Azelf only appears in the bay.'
      }]
    },
  }, {
    species: Potw(P.Mesprit, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Bay',
        msg: 'Mesprit only appears in the bay.'
      }]
    },
  }, {
    species: Potw(P.Uxie, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Bay',
        msg: 'Uxie only appears in the bay.'
      }]
    },
  }, {
    species: Potw(P.Giratina, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Mountain' && timeOfDay(r.location) === 'Night',
        msg: 'Giratina only appears in mountains at night.'
      }]
    },
  }, {
    species: Potw(P.Thundurus, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Windy',
        msg: 'Thundurus only appears in windy locations.'
      }]
    },
  }, {
    species: Potw(P.Tornadus, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Windy',
        msg: 'Tornadus only appears in windy locations.'
      }]
    },
  }, {
    species: Potw(P.Landorus, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Windy',
        msg: 'Landorus only appears in windy locations.'
      }]
    },
  }, {
    species: Potw(P.Virizion, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Forest',
        msg: 'Virizion only appears in forest locations.'
      }]
    },
  }, {
    species: Potw(P.Terrakion, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Rural',
        msg: 'Terrakion only appears in rural locations.'
      }]
    },
  }, {
    species: Potw(P.Cobalion, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Mountain',
        msg: 'Cobalion only appears in mountainous locations.'
      }]
    },
  }, {
    species: Potw(P.Zekrom, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Thunderstorm',
        msg: 'Zekrom only appears during thunderstorms.'
      }]
    },
  }, {
    species: Potw(P.Reshiram, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Heat Wave',
        msg: 'Reshiram only appears during heat waves.'
      }]
    },
  }, {
    species: Potw(P.Kyurem, {var:2}),
    joinCondition: {
      hints: [{
        completed: L.requireItem(['dnasplicerblack', 'dnasplicerwhite']),
        msg: 'Kyurem will not appear until you have obtained DNA splicers.'
      }]
    },
  }, {
    species: Potw(P.Xerneas, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.items.zygardecube !== undefined && r.items.zygardecube > 0,
        msg: 'Requires the Zygarde Cube.'
      }]
    },
  }, {
    species: Potw(P.Yveltal, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.items.zygardecube !== undefined && r.items.zygardecube > 0,
        msg: 'Requires the Zygarde Cube.'
      }]
    },
  }, {
    species: Potw(P.Zygarde, {var:2, form: 'ten'}),
    joinCondition: {
      hints: [{
        completed: (r) => r.items.zygardecube !== undefined && r.items.zygardecube > 0,
        msg: 'Requires the Zygarde Cube.'
      }]
    },
  }, {
    species: Potw(P.Tapu_Koko, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Tropical',
        msg: 'Tapu Koko only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Tapu_Bulu, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Tropical',
        msg: 'Tapu Bulu only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Tapu_Fini, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Tropical',
        msg: 'Tapu Fini only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Tapu_Lele, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Tropical',
        msg: 'Tapu Lele only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Nihilego, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Buzzwole, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Pheromosa, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Xurkitree, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Celesteela, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Kartana, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Guzzlord, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Blacephalon, {var:3}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zultranecrozium'),
        msg: "Obtain Necrozma's Z-Crystal."
      }]
    },
  }, {
    species: Potw(P.Stakataka, {var:3}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zultranecrozium'),
        msg: "Obtain Necrozma's Z-Crystal."
      }]
    },
  }, {
    species: Potw(P.Poipole, {var:3}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zultranecrozium'),
        msg: "Obtain Necrozma's Z-Crystal."
      }]
    },
  }, {
    species: Potw(P.Cosmog, {var:2}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zsolganium'),
        msg: "Obtain Solgaleo's Z-Crystal."
      }, {
        completed: L.requireItem('zlunalium'),
        msg: "Obtain Lunalas's Z-Crystal."
      }]
    },
  }, {
    species: Potw(P.Necrozma, {var:2}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zultranecrozium'),
        msg: "Obtain Necrozma's Z-Crystal."
      }]
    },
  }, {
    species: Potw(P.Type_Null, {var:2}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zultranecrozium'),
        msg: "To battle Type: Null you must obtain the ultimate power of Necrozma."
      }]
    },
  }, {
    species: Potw(P.Meltan, {var:2}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('meltanbox'),
        msg: "Meltan will only appear if attracted by a mysterious box."
      }]
    },
  }, {
    species: Potw(P.Zacian, {var:1}),
    heldItem: 'rustedsword',
    joinCondition: {
      hints: [{
        completed: L.requireItem('rustedsword'),
        msg: "Zacian will only appear if drawn by the Rusted Sword."
      }]
    },
  }, {
    species: Potw(P.Zamazenta, {var:1}),
    heldItem: 'rustedshield',
    joinCondition: {
      hints: [{
        completed: L.requireItem('rustedshield'),
        msg: "Zamazenta will only appear if drawn by the Rusted Shield."
      }]
    },
  }, {
    species: Potw(P.Eternatus, {var:1}),
    heldItem: 'berserkgene',
    joinCondition: {
      hints: [{
        completed: L.requireItem('rustedsword'),
        msg: "Eternatus will only appear if drawn by the Rusted Sword."
      }]
    },
  }, {
    species: Potw(P.Kubfu, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(KUBFU),
        msg: "Kubfu only appears to trainers who have proven themselves already."
      }]
    },
  }, {
    species: Potw(P.Regieleki, {var:2}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotwArr([P.Regirock, P.Regice, P.Registeel, P.Regieleki, P.Regidrago]),
        msg: 'Regieleki only appears when you have all the golems.'
      }]
    }
  }, {
    species: Potw(P.Regidrago, {var:2}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotwArr([P.Regirock, P.Regice, P.Registeel, P.Regieleki, P.Regidrago]),
        msg: 'Regidrago only appears when you have all the golems.'
      }]
    }
  }, {
    species: Potw(P.Glastrier, {var:1}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotw(P.Calyrex),
        msg: 'Glastrier only appears when you have befriended its rider.'
      }]
    }
  }, {
    species: Potw(P.Spectrier, {var:1}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotw(P.Calyrex),
        msg: 'Spectrier only appears when you have befriended its rider.'
      }]
    }
  }, {
    species: Potw(P.Enamorus, {var:4}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('legendplate'),
        msg: 'Enamorus will only appear when the player has the plate of legends.'
      }]
    }
  }, {
    species: Potw(P.Articuno, {var:4, form: 'galarian'}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotw(P.Articuno),
        msg: 'Do you know what an Articuno looks like?'
      }, {
        completed: L.simpleRequirePotw(P.Calyrex),
        msg: 'This Articuno appears in the Crown Tundra.'
      }]
    }
  }, {
    species: Potw(P.Zapdos, {var:4, form: 'galarian'}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotw(P.Zapdos),
        msg: 'Do you know what an Zapdos looks like?'
      }, {
        completed: L.simpleRequirePotw(P.Calyrex),
        msg: 'This Zapdos appears in the Crown Tundra.'
      }]
    }
  }, {
    species: Potw(P.Moltres, {var:4, form: 'galarian'}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotw(P.Moltres),
        msg: 'Do you know what an Moltres looks like?'
      }, {
        completed: L.simpleRequirePotw(P.Calyrex),
        msg: 'This Moltres appears in the Crown Tundra.'
      }]
    }
  }, {
    species: Potw(P.Koraidon, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.KORAIDON),
        msg: 'Complete the quest of Area Zero first.'
      }]
    }
  }, {
    species: Potw(P.Miraidon, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.MIRAIDON),
        msg: 'Complete the quest of Area Zero first.'
      }]
    }
  }, {
    species: Potw(P.Wo_Chien, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.WOCHIEN),
        msg: 'Find the Tablets of Ruin first.'
      }]
    }
  }, {
    species: Potw(P.Chien_Pao, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CHIENPAO),
        msg: 'Find the Sword of Ruin first.'
      }]
    }
  }, {
    species: Potw(P.Ting_Lu, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.TINGLU),
        msg: 'Find the Vessel of Ruin first.'
      }]
    }
  }, {
    species: Potw(P.Chi_Yu, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CHIYU),
        msg: 'Find the Beads of Ruin first.'
      }]
    }
  }],
]

if (Date.now() > 1727841600000) {
  // Vacation--October 2+
  // Will still need to update some groups like
  //   Time-of-day
  //   Florges,Pikachu,Spinda,etc.
  // when I get back
  standardBosses[1] = [{
    species: Potw(P.Bulbasaur, {var:2})
  }, {
    species: Potw(P.Scorbunny, {var:2})
  }, {
    species: Potw(P.Froakie, {var:2}),
  }, {
    species: Potw(P.Ledyba, {var:3})
  }, {
    species: Potw(P.Lechonk, {var:4})
  }, {
    species: Potw(P.Wooloo, {var:1}),
  }, {
    species: Potw(P.Fletchling, {var:3})
  }, {
    species: Potw(P.Pansear, {var:2})
  }, {
    species: Potw(P.Elekid, {var:1}),
  }]
  standardBosses[2] = [{
    species: Potw(P.Ivysaur, {var:2})
  }, {
    species: Potw(P.Raboot, {var:2})
  }, {
    species: Potw(P.Frogadier, {var:2}),
  }, {
    species: Potw(P.Grubbin, {var:4})
  }, {
    species: Potw(P.Ponyta, {var:4})
  }, {
    species: Potw(P.Salandit, {var:2}),
  }, {
    species: Potw(P.Klink, {var:4})
  }, {
    species: Potw(P.Impidimp, {var:1})
  }]
  standardBosses[3] = [{
    species: Potw(P.Venusaur, {var:2})
  }, {
    species: Potw(P.Cinderace, {var:2})
  }, {
    species: Potw(P.Greninja, {var:2}),
  }, {
    species: Potw(P.Glameow, {var:1})
  }, {
    species: Potw(P.Noctowl, {var:1})
  }, {
    species: Potw(P.Eldegoss, {var:1}),
  }, {
    species: Potw(P.Rotom, {var:1,form:'fan'})
  }, {
    species: Potw(P.Rotom, {var:1,form:'mow'})
  }]
  standardBosses[4] = [{
    species: Potw(P.Tauros, {var:3,form:'combat_breed'})
  }, {
    species: Potw(P.Tauros, {var:3,form:'aqua_breed'})
  }, {
    species: Potw(P.Tauros, {var:3,form:'blaze_breed'}),
  }, {
    species: Potw(P.Tauros, {var:4})
  }, {
    species: Potw(P.Cradily, {var:2})
  }, {
    species: Potw(P.Carracosta, {var:3}),
  }, {
    species: Potw(P.Bombirdier, {var:4})
  }, {
    species: Potw(P.Garganacl, {var:4})
  }, {
    species: Potw(P.Pawmo, {var:3})
  }]
  standardBosses[5] = [{
    species: Potw(P.Hydrapple, {var:2})
  }, {
    species: Potw(P.Turtonator, {var:3})
  }, {
    species: Potw(P.Blastoise, {var:1}),
  }, {
    species: Potw(P.Drednaw, {var:1})
  }, {
    species: Potw(P.Archaludon, {var:2})
  }, {
    species: Potw(P.Meltan, {var:3}),
  }, {
    species: Potw(P.Iron_Boulder, {var:2})
  }, {
    species: Potw(P.Raging_Bolt, {var:2})
  }]
}

// 1-2*
export const timeBoss: {'Day': {[rating: number]: RaidBoss[]}, 'Night': {[rating: number]: RaidBoss[]}} = {
  'Day': {
    1: [{
      species: Potw(P.Krabby, {var:3})
    }],
    2: [{
      species: Potw(P.Krabby, {var:3})
    }]
  },
  'Night': {
    1: [{
      species: Potw(P.Mareanie, {var:2})
    }],
    2: [{
      species: Potw(P.Mareanie, {var:2})
    }]
  }
}

// 3-4*
export let forecastBoss: {[key in WeatherType]: {[rating: number]: RaidBoss[]}} = {
  Cloudy: {
    3: [{
     species: Potw(P.Tarountula, {var:3}),
    }, {
     species: Potw(P.Yamask, {var:4}),
    }],
    4: [{
      species: Potw(P.Spidops, {var:3}),
    }, {
      species: Potw(P.Cofagrigus, {var:4}),
    }]
  },
  Fog: {
    3: [{
     species: Potw(P.Poltchageist, {var: 2}),
    }, {
     species: Potw(P.Seviper, {var: 4}),
    }],
    4: [{
      species: Potw(P.Poltchageist, {var:2}),
    }, {
      species: Potw(P.Seviper, {var: 4}),
    }]
  },
  'Heat Wave': {
    3: [{
      species: Potw(P.Wimpod, {var:1})
    }, {
      species: Potw(P.Magmar, {var: 2})
    }],
    4: [{
      species: Potw(P.Golisopod, {var:1})
    }, {
      species: Potw(P.Magmortar, {var: 2})
    }]
  },
  Rain: {
    3: [{
      species: Potw(P.Wooper, {var:3, form: 'paldean'}),
    }, {
      species: Potw(P.Tentacool, {var:1}),
    }],
    4: [{
      species: Potw(P.Clodsire, {var:3}),
    }, {
      species: Potw(P.Tentacruel, {var:1}),
    }]
  },
  Sandstorm: {
    3: [{
      species: Potw(P.Bramblin, {var:3}),
    }, {
      species: Potw(P.Nincada, {var:4}),
    }],
    4: [{
      species: Potw(P.Bramblin, {var:3}),
    }, {
      species: Potw(P.Ninjask, {var:4}),
    }],
  },
  'Diamond Dust': {
    3: [{
      species: Potw(P.Arctibax, {var: 2}),
    }, {
      species: Potw(P.Frillish, {var: 4}),
    }],
    4: [{
      species: Potw(P.Arctibax, {var: 2}),
    }, {
      species: Potw(P.Jellicent, {var:4}),
    }],
  },
  Snow: {
    3: [{
      species: Potw(P.Arctibax, {var: 2}),
    }, {
      species: Potw(P.Frillish, {var: 4}),
    }],
    4: [{
      species: Potw(P.Arctibax, {var:2}),
    }, {
      species: Potw(P.Jellicent, {var:4}),
    }],
  },
  Thunderstorm: {
    3: [{
      species: Potw(P.Duraludon, {var:4}),
    }, {
      species: Potw(P.Eelektrik, {var:4}),
    }],
    4: [{
      species: Potw(P.Duraludon, {var:4}),
    }, {
      species: Potw(P.Eelektross, {var:4}),
    }]
  },
  Sunny: {
    3: [{
      species: Potw(P.Lechonk, {var:3}),
    }, {
      species: Potw(P.Togedemaru, {var:1}),
    }],
    4: [{
      species: Potw(P.Oinkologne, {var:3}),
    }, {
      species: Potw(P.Togedemaru, {var:1}),
    }]
  },
  Windy: {
    3: [{
      species: Potw(P.Taillow, {var:3}),
    }, {
      species: Potw(P.Tropius, {var:1}),
    }],
    4: [{
      species: Potw(P.Swellow, {var:3}),
    }, {
      species: Potw(P.Tropius, {var:1}),
    }]
  },
}

// Handle vacation -- September 25+
if (Date.now() > 1727236800000) {
  forecastBoss = {
    Cloudy: {
      3: [{
       species: Potw(P.Drowzee, {var:3}),
      }, {
       species: Potw(P.Cacnea, {var:1}),
      }],
      4: [{
        species: Potw(P.Hypno, {var:3}),
      }, {
        species: Potw(P.Cacturne, {var:1}),
      }]
    },
    Fog: {
      3: [{
       species: Potw(P.Bombirdier, {var: 3}),
      }, {
       species: Potw(P.Psyduck, {var: 1}),
      }],
      4: [{
        species: Potw(P.Bombirdier, {var:3}),
      }, {
        species: Potw(P.Golduck, {var: 1}),
      }]
    },
    'Heat Wave': {
      3: [{
        species: Potw(P.Torkoal, {var:3})
      }, {
        species: Potw(P.Skiploom, {var: 3})
      }],
      4: [{
        species: Potw(P.Torkoal, {var:3})
      }, {
        species: Potw(P.Jumpluff, {var: 3})
      }]
    },
    Rain: {
      3: [{
        species: Potw(P.Luvdisc, {var:2}),
      }, {
        species: Potw(P.Slowpoke, {var:4}),
      }],
      4: [{
        species: Potw(P.Luvdisc, {var:2}),
      }, {
        species: Potw(P.Slowbro, {var:4}),
      }]
    },
    Sandstorm: {
      3: [{
        species: Potw(P.Naclstack, {var:3}),
      }, {
        species: Potw(P.Scyther, {var:2}),
      }],
      4: [{
        species: Potw(P.Garganacl, {var:3}),
      }, {
        species: Potw(P.Scizor, {var:2}),
      }],
    },
    'Diamond Dust': {
      3: [{
        species: Potw(P.Chinchou, {var: 2}),
      }, {
        species: Potw(P.Castform, {var: 4, form: 'snowy'}),
      }],
      4: [{
        species: Potw(P.Lanturn, {var: 2}),
      }, {
        species: Potw(P.Castform, {var:4, form: 'snowy'}),
      }],
    },
    Snow: {
      3: [{
        species: Potw(P.Chinchou, {var: 2}),
      }, {
        species: Potw(P.Castform, {var: 2, form: 'snowy'}),
      }],
      4: [{
        species: Potw(P.Lanturn, {var:2}),
      }, {
        species: Potw(P.Castform, {var:2, form: 'snowy'}),
      }],
    },
    Thunderstorm: {
      3: [{
        species: Potw(P.Wattrel, {var:3}),
      }, {
        species: Potw(P.Magneton, {var:1}),
      }],
      4: [{
        species: Potw(P.Kilowattrel, {var:3}),
      }, {
        species: Potw(P.Magnezone, {var:1}),
      }]
    },
    Sunny: {
      3: [{
        species: Potw(P.Chansey, {var:1}),
      }, {
        species: Potw(P.Patrat, {var:1}),
      }],
      4: [{
        species: Potw(P.Blissey, {var:1}),
      }, {
        species: Potw(P.Watchog, {var:1}),
      }]
    },
    Windy: {
      3: [{
        species: Potw(P.Yanma, {var:2}),
      }, {
        species: Potw(P.Emolga, {var:1}),
      }],
      4: [{
        species: Potw(P.Yanmega, {var:2}),
      }, {
        species: Potw(P.Emolga, {var:1}),
      }]
    },
  }
}

// 2-4*
export let terrainBoss: {[key in TerrainType]: {[rating: number]: RaidBoss[]}} = {
  Bay: {
    2: [{
      species: Potw(P.Wiglett, {var:3})
    }, {
      species: Potw(P.Panpour, {var: 2})
    }],
    3: [{
      species: Potw(P.Wiglett, {var:3})
    }, {
      species: Potw(P.Panpour, {var: 2})
    }],
    4: [{
      species: Potw(P.Wugtrio, {var:3})
    }, {
      species: Potw(P.Simipour, {var: 2})
    }]
  },
  Beach: {
    2: [{
      species: Potw(P.Tadbulb, {var:3})
    }, {
      species: Potw(P.Wingull, {var: 1})
    }],
    3: [{
      species: Potw(P.Tadbulb, {var:3})
    }, {
      species: Potw(P.Wingull, {var: 1})
    }],
    4: [{
      species: Potw(P.Bellibolt, {var:3})
    }, {
      species: Potw(P.Pelipper, {var: 1})
    }]
  },
  Mountain: {
    2: [{
      species: Potw(P.Klawf, {var:3})
    }, {
      species: Potw(P.Cubone, {var:1})
    }],
    3: [{
      species: Potw(P.Klawf, {var:3})
    }, {
      species: Potw(P.Cubone, {var:1})
    }],
    4: [{
      species: Potw(P.Klawf, {var:3})
    }, {
      species: Potw(P.Marowak, {var:1})
    }],
  },
  Tropical: {
    2: [{
      species: Potw(P.Weedle, {var:2})
    }, {
      species: Potw(P.Dhelmise, {var:2})
    }],
    3: [{
      species: Potw(P.Kakuna, {var:2})
    }, {
      species: Potw(P.Dhelmise, {var:2})
    }],
    4: [{
      species: Potw(P.Beedrill, {var:2})
    }, {
      species: Potw(P.Dhelmise, {var:2})
    }],
  },
  Rural: {
    2: [{
      species: Potw(P.Maschiff, {var:3})
    }, {
      species: Potw(P.Rockruff, {var:2})
    }],
    3: [{
      species: Potw(P.Maschiff, {var:3})
    }, {
      species: Potw(P.Rockruff, {var:2})
    }],
    4: [{
      species: Potw(P.Mabosstiff, {var:3})
    }, {
      species: Potw(P.Lycanroc, {var:2,form:'midnight'})
    }],
  },
  Desert: {
    2: [{
      species: Potw(P.Rellor, {var:3})
    }, {
      species: Potw(P.Gligar, {var:1})
    }],
    3: [{
      species: Potw(P.Rellor, {var: 3})
    }, {
      species: Potw(P.Gligar, {var:1})
    }],
    4: [{
      species: Potw(P.Rellor, {var: 3})
    }, {
      species: Potw(P.Gliscor, {var:1})
    }],
  },
  Grasslands: {
    2: [{
      species: Potw(P.Cyclizar, {var:3})
    }, {
      species: Potw(P.Starly, {var:1})
    }],
    3: [{
      species: Potw(P.Cyclizar, {var:3})
    }, {
      species: Potw(P.Staravia, {var:1})
    }],
    4: [{
      species: Potw(P.Cyclizar, {var:3})
    }, {
      species: Potw(P.Staraptor, {var:1})
    }],
  },
  Gardens: {
    2: [{
      species: Potw(P.Flittle, {var:3})
    }, {
      species: Potw(P.Sunkern, {var:4})
    }],
    3: [{
      species: Potw(P.Flittle, {var:3})
    }, {
      species: Potw(P.Sunkern, {var:4})
    }],
    4: [{
      species: Potw(P.Espathra, {var:3})
    }, {
      species: Potw(P.Sunflora, {var:4})
    }],
  },
  Forest: {
    2: [{
      species: Potw(P.Greavard, {var:3})
    }, {
      species: Potw(P.Shelmet, {var: 4})
    }],
    3: [{
      species: Potw(P.Greavard, {var:3})
    }, {
      species: Potw(P.Shelmet, {var: 4})
    }],
    4: [{
      species: Potw(P.Houndstone, {var:3})
    }, {
      species: Potw(P.Accelgor, {var: 4})
    }],
  },
  Urban: {
    2: [{
      species: Potw(P.Tinkatink, {var:3})
    }, {
      species: Potw(P.Honedge, {var:2})
    }],
    3: [{
      species: Potw(P.Tinkatuff, {var:3})
    }, {
      species: Potw(P.Doublade, {var:2})
    }],
    4: [{
      species: Potw(P.Tinkaton, {var:3})
    }, {
      species: Potw(P.Aegislash, {var:2})
    }]
  },
  Rainforest: {
    2: [{
      species: Potw(P.Nymble, {var:3})
    }, {
      species: Potw(P.Larvesta, {var:4})
    }],
    3: [{
      species: Potw(P.Nymble, {var:3})
    }, {
      species: Potw(P.Larvesta, {var:4})
    }],
    4: [{
      species: Potw(P.Lokix, {var:3})
    }, {
      species: Potw(P.Volcarona, {var:4})
    }],
  },
  Oceanic: {
    2: [{
      species: Potw(P.Tatsugiri, {var: 3})
    }, {
      species: Potw(P.Anorith, {var:1})
    }],
    3: [{
      species: Potw(P.Tatsugiri, {var: 3})
    }, {
      species: Potw(P.Anorith, {var:1})
    }],
    4: [{
      species: Potw(P.Tatsugiri, {var: 3})
    }, {
      species: Potw(P.Armaldo, {var:1})
    }],
  }
}

if (Date.now() > 1728446400000) {
  // October 9+
  terrainBoss = {
    Bay: {
      2: [{
        species: Potw(P.Finneon, {var:3})
      }, {
        species: Potw(P.Shellos, {var: 2,form:'west_sea'})
      }],
      3: [{
        species: Potw(P.Finneon, {var:3})
      }, {
        species: Potw(P.Shellos, {var: 2,form:'west_sea'})
      }],
      4: [{
        species: Potw(P.Lumineon, {var:3})
      }, {
        species: Potw(P.Gastrodon, {var: 2,form:'west_sea'})
      }]
    },
    Beach: {
      2: [{
        species: Potw(P.Marill, {var:1})
      }, {
        species: Potw(P.Slowpoke, {var: 3})
      }],
      3: [{
        species: Potw(P.Marill, {var:1})
      }, {
        species: Potw(P.Slowpoke, {var: 3})
      }],
      4: [{
        species: Potw(P.Azumarill, {var:1})
      }, {
        species: Potw(P.Slowking, {var: 3})
      }]
    },
    Mountain: {
      2: [{
        species: Potw(P.Crabrawler, {var:3})
      }, {
        species: Potw(P.Riolu, {var:2})
      }],
      3: [{
        species: Potw(P.Crabrawler, {var:3})
      }, {
        species: Potw(P.Riolu, {var:2})
      }],
      4: [{
        species: Potw(P.Crabominable, {var:3})
      }, {
        species: Potw(P.Lucario, {var:2})
      }],
    },
    Tropical: {
      2: [{
        species: Potw(P.Comfey, {var:2})
      }, {
        species: Potw(P.Gulpin, {var:3})
      }],
      3: [{
        species: Potw(P.Comfey, {var:2})
      }, {
        species: Potw(P.Gulpin, {var:3})
      }],
      4: [{
        species: Potw(P.Comfey, {var:2})
      }, {
        species: Potw(P.Swalot, {var:3})
      }],
    },
    Rural: {
      2: [{
        species: Potw(P.Charcadet, {var:3})
      }, {
        species: Potw(P.Meditite, {var:4})
      }],
      3: [{
        species: Potw(P.Charcadet, {var:3})
      }, {
        species: Potw(P.Meditite, {var:4})
      }],
      4: [{
        species: Potw(P.Charcadet, {var:3})
      }, {
        species: Potw(P.Medicham, {var:4})
      }],
    },
    Desert: {
      2: [{
        species: Potw(P.Flittle, {var:4})
      }, {
        species: Potw(P.Rhyhorn, {var:2})
      }],
      3: [{
        species: Potw(P.Flittle, {var: 4})
      }, {
        species: Potw(P.Rhydon, {var:2})
      }],
      4: [{
        species: Potw(P.Espathra, {var: 4})
      }, {
        species: Potw(P.Rhyperior, {var:2})
      }],
    },
    Grasslands: {
      2: [{
        species: Potw(P.Fidough, {var:3})
      }, {
        species: Potw(P.Drifloon, {var:4})
      }],
      3: [{
        species: Potw(P.Fidough, {var:3})
      }, {
        species: Potw(P.Drifloon, {var:4})
      }],
      4: [{
        species: Potw(P.Dachsbun, {var:3})
      }, {
        species: Potw(P.Drifblim, {var:4})
      }],
    },
    Gardens: {
      2: [{
        species: Potw(P.Toedscool, {var:4})
      }, {
        species: Potw(P.Milcery, {var:1})
      }],
      3: [{
        species: Potw(P.Toedscool, {var:4})
      }, {
        species: Potw(P.Milcery, {var:1})
      }],
      4: [{
        species: Potw(P.Toedscruel, {var:4})
      }, {
        species: Potw(P.Alcremie, {var:1})
      }],
    },
    Forest: {
      2: [{
        species: Potw(P.Nymble, {var:4})
      }, {
        species: Potw(P.Pancham, {var:4})
      }],
      3: [{
        species: Potw(P.Nymble, {var:4})
      }, {
        species: Potw(P.Pancham, {var:4})
      }],
      4: [{
        species: Potw(P.Lokix, {var:4})
      }, {
        species: Potw(P.Pangoro, {var:4})
      }],
    },
    Urban: {
      2: [{
        species: Potw(P.Togedemaru, {var:2})
      }, {
        species: Potw(P.Yamask, {var:1})
      }],
      3: [{
        species: Potw(P.Togedemaru, {var:2})
      }, {
        species: Potw(P.Yamask, {var:1})
      }],
      4: [{
        species: Potw(P.Togedemaru, {var:2})
      }, {
        species: Potw(P.Cofagrigus, {var:1})
      }]
    },
    Rainforest: {
      2: [{
        species: Potw(P.Carnivine, {var:2})
      }, {
        species: Potw(P.Joltik, {var:4})
      }],
      3: [{
        species: Potw(P.Carnivine, {var:2})
      }, {
        species: Potw(P.Joltik, {var:4})
      }],
      4: [{
        species: Potw(P.Carnivine, {var:2})
      }, {
        species: Potw(P.Galvantula, {var:4})
      }],
    },
    Oceanic: {
      2: [{
        species: Potw(P.Veluza, {var: 3})
      }, {
        species: Potw(P.Lapras, {var:1})
      }],
      3: [{
        species: Potw(P.Veluza, {var: 3})
      }, {
        species: Potw(P.Lapras, {var:1})
      }],
      4: [{
        species: Potw(P.Veluza, {var: 3})
      }, {
        species: Potw(P.Lapras, {var:1})
      }],
    }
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
    if (!boss.condition && !boss.joinCondition) {
      return true
    }
    if (questArgs === undefined) {
      return false
    }
    const {hints} = boss.condition || boss.joinCondition!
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

const allBosses: RaidBoss[] = []
for (const rating of standardBosses) {
  allBosses.push(...rating)
}
for (const region of Object.values(regionBoss)) {
  for (const boss of Object.values(region)) {
    allBosses.push(...boss)
  }
}
for (const terrain of Object.values(terrainBoss)) {
  for (const boss of Object.values(terrain)) {
    allBosses.push(...boss)
  }
}
for (const time of Object.values(timeBoss)) {
  for (const boss of Object.values(time)) {
    allBosses.push(...boss)
  }
}
/**
 * Mapping of canonical raid bosses with held items
 * (This is for display/informational purposes)
 * @deprecated Look up data from the DB instead
 */
export const bossHeldItem: Partial<Record<BadgeId, ItemId>> = {}
for (const boss of allBosses) {
  if (boss.heldItem) {
    bossHeldItem[`${boss.species}`] = boss.heldItem
  }
}

/**
 * Requirement to catch a Pokemon starting with every letter. They can be of
 * any form.
 */
const captureUnown: L.LegendaryQuest = {
  hints: [{
    completed: (r) => {
      const {badgeKeys} = r
      const unownSet = new Set<string>()
      badgeKeys.forEach(id => {
        const badge = new TeamsBadge(id)
        const title = badge.toLabel()!
        unownSet.add(title.substring(0, 1))
      })
      return unownSet.size >= 26
    },
    msg: 'Pokémon come in all shapes and names. Can you find one starting with every letter?'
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

export const bossPrizes: Partial<Record<BadgeId, ItemId[]>> = {
  [P.Venusaur]: ['tr-Frenzy Plant', 'venusaurite'],
  [P.Charizard]: ['tr-Blast Burn', 'charizarditex', 'charizarditey'],
  [P.Blastoise]: ['tr-Hydro Cannon', 'blastoiseite'],
  [P.Butterfree]: ['charti'],
  [P.Beedrill]: ['beedrillite'],
  [P.Pidgeotto]: ['sharpbeak'],
  [P.Pidgeot]: ['sharpbeak', 'pidgeotite'],
  [P.Pichu]: ['lightball', 'tm-Volt Tackle'],
  [P.Pikachu]: ['lightball', 'tm-Volt Tackle', 'zpikashunium', 'zpikanium'],
  [P.Raichu]: ['lightball', 'strangesouvenir', 'zaloraichium'],
  [P.Sandshrew]: ['tmm_sandshrew'],
  [P.Sandslash]: ['tmm_sandshrew', 'razorclaw'],
  [P.NidoranF]: ['moonstone'],
  [P.NidoranM]: ['moonstone'],
  [P.Clefable]: ['moonstone'],
  [P.Vulpix]: ['tmm_vulpix'],
  [P.Ninetales]: ['tmm_vulpix'],
  [P.Jigglypuff]: ['tmm_igglybuff'],
  [P.Wigglytuff]: ['babiri', 'moonstone', 'tmm_igglybuff'],
  [P.Golbat]: ['poisonbarb'],
  [P.Oddish]: ['tmm_oddish'],
  [P.Gloom]: ['tmm_oddish'],
  [P.Vileplume]: ['tmm_oddish'],
  [P.Parasect]: ['occa', 'coba'],
  [P.Diglett]: ['softsand', 'tmm_diglett'],
  [P.Dugtrio]: ['softsand', 'tmm_diglett'],
  [P.Meowth]: ['tmm_meowth'],
  [P.Persian]: ['tmm_meowth'],
  [P.Mankey]: ['tm-Rage Fist'],
  [P.Primeape]: ['tm-Rage Fist'],
  [P.Growlithe]: ['tmm_growlithe'],
  [P.Arcanine]: ['tmm_growlithe', 'firestone'],
  [P.Machoke]: ['blackbelt'],
  [P.Machamp]: ['expertbelt'],
  [P.Kadabra]: ['twistedspoon'],
  [P.Alakazam]: ['kasib', 'alakazamite'],
  [P.Weepinbell]: ['leafstone'],
  [P.Tentacool]: ['tmm_tentacool'],
  [P.Tentacruel]: ['tmm_tentacool'],
  [P.Graveler]: ['pewtercrunchies', 'passho', 'rindo'],
  [P.Golem]: ['pewtercrunchies', 'passho', 'rindo'],
  [P.Seel]: ['tmm_seel'],
  [P.Dewgong]: ['tmm_seel'],
  [P.Slowpoke]: ['tmm_slowpoke', 'galaricatwig'],
  [P.Slowbro]: ['slowbroite', 'tmm_slowpoke', 'galaricatwig'],
  [P.Magnemite]: ['tmm_magnemite', 'magnet'],
  [P.Magneton]: ['tmm_magnemite', 'magnet'],
  [P.Farfetchd]: ['leek'],
  [P.Grimer]: ['tmm_grimer'],
  [P.Muk]: ['blacksludge', 'tmm_grimer'],
  [P.Shellder]: ['pearl'],
  [P.Cloyster]: ['bigpearl'],
  [P.Gastly]: ['tmm_gastly'],
  [P.Haunter]: ['tmm_gastly'],
  [P.Gengar]: ['colbur', 'gengarite', 'tmm_gastly'],
  [P.Onix]: ['passho', 'rindo'],
  [P.Drowzee]: ['tmm_drowzee'],
  [P.Hypno]: ['tmm_drowzee'],
  [P.Voltorb]: ['tmm_voltorb'],
  [P.Electrode]: ['tmm_voltorb'],
  [P.Marowak]: ['strangesouvenir', 'thickclub'],
  [P.Exeggutor]: ['tanga', 'strangesouvenir'],
  [P.Hitmonlee]: ['protein'],
  [P.Hitmonchan]: ['iron'],
  [P.Lickitung]: ['tm-Rollout'],
  [P.Rhyhorn]: ['protector', 'passho', 'rindo', 'tmm_rhyhorn'],
  [P.Rhydon]: ['protector', 'passho', 'rindo', 'tmm_rhyhorn'],
  [P.Chansey]: ['tmm_happiny', 'luckypunch'],
  [P.Tangela]: ['tm-Ancient Power'],
  [P.Kangaskhan]: ['kangaskhanite'],
  [P.Horsea]: ['tmm_horsea'],
  [P.Seadra]: ['tmm_horsea'],
  [P.Staryu]: ['stardust'],
  [P.Starmie]: ['starpiece'],
  [P.Mr_Mime]: ['oddincense'],
  [P.Scyther]: ['charti', 'tmm_scyther'],
  [P.Electabuzz]: ['electirizer', 'tmm_elekid'],
  [P.Magmar]: ['magmarizer'],
  [P.Pinsir]: ['pinsirite'],
  [P.Tauros]: ['tmm_tauros'],
  [P.Magikarp]: ['tmm_magikarp'],
  [P.Gyarados]: ['ragecandybar', 'gyaradosite', 'tmm_magikarp'],
  [P.Lapras]: ['tmm_lapras'],
  [P.Ditto]: ['metalpowder', 'rarecandy'],
  [P.Eevee]: ['zeevium'],
  [P.Porygon]: ['upgrade'],
  [P.Omastar]: ['rindo'],
  [P.Kabutops]: ['rindo'],
  [P.Aerodactyl]: ['aerodactylite'],
  [P.Snorlax]: ['fullincense', 'leftovers', 'zsnorlium'],
  [P.Articuno]: ['charti'],
  [P.Moltres]: ['charti'],
  [P.Dratini]: ['tmm_dratini'],
  [P.Dragonair]: ['tmm_dratini'],
  [P.Dragonite]: ['yache', 'tmm_dratini'],
  [P.Mewtwo]: ['mewtwoitex', 'mewtwoitey'],
  [P.Mew]: ['zmewnium'],
  [P.Ledian]: ['charti'],
  [P.Crobat]: ['poisonbarb'],
  [P.Igglybuff]: ['tmm_igglybuff'],
  [P.Togetic]: ['shinystone'],
  [P.Hoppip]: ['tmm_hoppip'],
  [P.Skiploom]: ['tmm_hoppip'],
  [P.Jumpluff]: ['tmm_hoppip'],
  [P.Mareep]: ['tmm_mareep'],
  [P.Flaaffy]: ['tmm_mareep'],
  [P.Ampharos]: ['ampharosite', 'tmm_mareep'],
  [P.Bellossom]: ['tmm_oddish'],
  [P.Marill]: ['azurillfur'],
  [P.Azumarill]: ['azurillfur'],
  [P.Sudowoodo]: ['rockincense', 'tmm_bonsly'],
  [P.Sunkern]: ['tmm_sunkern'],
  [P.Sunflora]: ['tmm_sunkern', 'sunstone'],
  [P.Yanma]: ['tm-Ancient Power'],
  [P.Wooper]: ['tmm_wooper'],
  [P.Quagsire]: ['rindo', 'tmm_wooper'],
  [P.Espeon]: ['sunstone'],
  [P.Umbreon]: ['moonstone'],
  [P.Murkrow]: ['duskstone', 'tmm_murkrow'],
  [P.Misdreavus]: ['duskstone'],
  [P.Slowking]: ['kingsrock', 'tmm_slowpoke', 'galaricatwig'],
  [P.Girafarig]: ['tm-Twin Beam'],
  [P.Pineco]: ['tmm_pineco'],
  [P.Forretress]: ['occa', 'tmm_pineco'],
  [P.Dunsparce]: ['tm-Hyper Drill'],
  [P.Gligar]: ['yache'],
  [P.Steelix]: ['metalcoat', 'steelixite'],
  [P.Snubbull]: ['tmm_snubbull'],
  [P.Granbull]: ['tmm_snubbull'],
  [P.Qwilfish]: ['tmm_qwilfish', 'poisonbarb'],
  [P.Scizor]: ['metalcoat', 'occa', 'scizorite', 'tmm_scyther'],
  [P.Sneasel]: ['razorclaw', 'chople', 'tmm_sneasel'],
  [P.Heracross]: ['coba', 'heracrossite'],
  [P.Teddiursa]: ['teddiursaclaw'],
  [P.Ursaring]: ['teddiursaclaw'],
  [P.Magcargo]: ['passho', 'shuca'],
  [P.Swinub]: ['tmm_swinub'],
  [P.Piloswine]: ['tm-Ancient Power', 'tmm_swinub'],
  [P.Corsola]: ['rindo'],
  [P.Mantine]: ['waveincense'],
  [P.Delibird]: ['charti', 'nugget', 'tmm_delibird'],
  [P.Houndour]: ['tmm_houndour'],
  [P.Houndoom]: ['houndoomite', 'tmm_houndour'],
  [P.Kingdra]: ['haban', 'tmm_horsea'],
  [P.Phanpy]: ['tmm_phanpy'],
  [P.Donphan]: ['tmm_phanpy'],
  [P.Porygon2]: ['dubiousdisc'],
  [P.Stantler]: ['tmm_stantler'],
  [P.Hitmontop]: ['carbos'],
  [P.Smeargle]: ['ragecandybar'],
  [P.Elekid]: ['tmm_elekid'],
  [P.Blissey]: ['luckincense', 'ovalstone', 'tmm_happiny'],
  [P.Tyranitar]: ['chople', 'tyranitarite'],
  [P.Celebi]: ['tanga', 'mintadamant', 'mintcalm', 'mintbold', 'minthardy', 'mintjolly', 'mintmodest', 'mintnaughty', 'minttimid'],
  [P.Sceptile]: ['sceptileite'],
  [P.Blaziken]: ['blazikenite'],
  [P.Swampert]: ['swampertite'],
  [P.Beautifly]: ['charti'],
  [P.Seedot]: ['tmm_seedot'],
  [P.Nuzleaf]: ['tanga', 'tmm_seedot'],
  [P.Shiftry]: ['tanga', 'tmm_seedot'],
  [P.Pelipper]: ['wacan'],
  [P.Gardevoir]: ['gardevoirite'],
  [P.Breloom]: ['coba'],
  [P.Slakoth]: ['tmm_slakoth'],
  [P.Vigoroth]: ['tmm_slakoth'],
  [P.Slaking]: ['tmm_slakoth'],
  [P.Makuhita]: ['tmm_makuhita'],
  [P.Hariyama]: ['tmm_makuhita'],
  [P.Azurill]: ['azurillfur'],
  [P.Meditite]: ['tmm_meditite'],
  [P.Medicham]: ['medichamite', 'tmm_meditite'],
  [P.Sableye]: ['roseli', 'sableyeite', 'tmm_sableye'],
  [P.Mawile]: ['mawileite'],
  [P.Aggron]: ['chople', 'aggronite'],
  [P.Manectric]: ['manectricite'],
  [P.Roselia]: ['shinystone', 'roseincense'],
  [P.Illumise]: ['tanga'],
  [P.Volbeat]: ['tanga'],
  [P.Sharpedo]: ['sharpedoite', 'deepseatooth'],
  [P.Numel]: ['lavacookie', 'tmm_numel'],
  [P.Camerupt]: ['lavacookie', 'passho', 'cameruptite', 'tmm_numel'],
  [P.Torkoal]: ['tmm_torkoal', 'soot'],
  [P.Spoink]: ['tmm_spoink'],
  [P.Grumpig]: ['tmm_spoink', 'pearl'],
  [P.Zangoose]: ['tmm_zangoose'],
  [P.Cacnea]: ['tmm_cacnea'],
  [P.Cacturne]: ['tanga', 'tmm_cacnea'],
  [P.Lunatone]: ['moonstone', 'starpiece'],
  [P.Solrock]: ['sunstone', 'starpiece'],
  [P.Swablu]: ['tmm_swablu'],
  [P.Altaria]: ['tmm_swablu'],
  [P.Corphish]: ['tmm_corphish'],
  [P.Crawdaunt]: ['tmm_corphish', 'gripclaw'],
  [P.Barboach]: ['rindo', 'tmm_barboach'],
  [P.Whiscash]: ['rindo', 'tmm_barboach'],
  [P.Shuppet]: ['tmm_shuppet'],
  [P.Banette]: ['banetteite', 'tmm_shuppet'],
  [P.Wynaut]: ['enigma'],
  [P.Feebas]: ['tmm_feebas', 'prismscale'],
  [P.Milotic]: ['tmm_feebas','prismscale'],
  [P.Tropius]: ['yache', 'tmm_tropius', 'svibanana'],
  [P.Absol]: ['absolite'],
  [P.Luvdisc]: ['tmm_luvdisc', 'heartscale'],
  [P.Snorunt]: ['tmm_snorunt'],
  [P.Glalie]: ['glalieite', 'tmm_snorunt'],
  [P.Clamperl]: ['deepseatooth', 'deepseascale'],
  [P.Huntail]: ['deepseatooth'],
  [P.Gorebyss]: ['deepseascale'],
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
  [P.Starly]: ['tmm_starly'],
  [P.Staravia]: ['tmm_starly'],
  [P.Staraptor]: ['tmm_starly'],
  [P.Wormadam]: ['occa'],
  [P.Mothim]: ['charti'],
  [P.Vespiquen]: ['charti'],
  [P.Shieldon]: ['hardstone', 'tmm_shieldon'],
  [P.Bastiodon]: ['chople', 'shuca', 'tmm_shieldon'],
  [P.Kricketune]: ['metronome'],
  [P.Cherubi]: ['cheri'],
  [P.Cherrim]: ['cheri'],
  [P.Shellos]: ['tmm_shellos'],
  [P.Gastrodon]: ['tmm_shellos'],
  [P.Buizel]: ['tmm_buizel'],
  [P.Floatzel]: ['tmm_buizel'],
  [P.Pachirisu]: ['tmm_pachirisu'],
  [P.Honchkrow]: ['tmm_murkrow'],
  [P.Lopunny]: ['lopunnyite'],
  [P.Happiny]: ['tmm_happiny'],
  [P.Bonsly]: ['tmm_bonsly'],
  [P.Drifloon]: ['airballoon'],
  [P.Drifblim]: ['airballoon'],
  [P.Spiritomb]: ['reapercloth', 'wisp', 'tmm_spiritomb'],
  [P.Drapion]: ['lustrousorb'],
  [P.Croagunk]: ['tmm_croagunk'],
  [P.Toxicroak]: ['payapa', 'tmm_croagunk'],
  [P.Bronzor]: ['tmm_bronzor'],
  [P.Bronzong]: ['adamantorb', 'tmm_bronzor'],
  [P.Gible]: ['tmm_gible'],
  [P.Gabite]: ['tmm_gible'],
  [P.Garchomp]: ['yache', 'garchompite', 'tmm_gible'],
  [P.Finneon]: ['tmm_finneon'],
  [P.Lumineon]: ['tmm_finneon'],
  [P.Riolu]: ['lucarioite', 'tmm_riolu'],
  [P.Lucario]: ['lucarioite', 'tmm_riolu'],
  [P.Hippopotas]: ['softsand', 'tmm_hippopotas'],
  [P.Hippowdon]: ['softsand', 'tmm_hippopotas'],
  [P.Snover]: ['tmm_snover'],
  [P.Abomasnow]: ['occa', 'abomasnowite', 'tmm_snover'],
  [P.Weavile]: ['chople', 'tmm_sneasel'],
  [P.Gallade]: ['galladeite'],
  [P.Rhyperior]: ['protector', 'tmm_rhyhorn'],
  [P.Electivire]: ['electirizer', 'tmm_elekid'],
  [P.Magmortar]: ['magmarizer'],
  [P.Probopass]: ['chople', 'shuca'],
  [P.Magnezone]: ['magnet', 'tmm_magnemite', 'shuca'],
  [P.Mamoswine]: ['tmm_swinub'],
  [P.Froslass]: ['tmm_snorunt', 'hopo', 'nevermeltice'],
  [P.Rotom]: ['oldgateau'],
  [P.Dialga]: ['adamantorb'],
  [P.Palkia]: ['lustrousorb'],
  [P.Shaymin]: ['yache', 'mintadamant', 'mintcalm', 'mintbold', 'minthardy', 'mintjolly', 'mintmodest', 'mintnaughty', 'minttimid'],
  [P.Serperior]: ['miracleseed'],
  [P.Emboar]: ['charcoal'],
  [P.Samurott]: ['mysticwater'],
  [P.Palpitoad]: ['rindo'],
  [P.Seismitoad]: ['rindo'],
  [P.Basculin]: ['deepseatooth', 'tmm_basculin'],
  [P.Audino]: ['audinoite'],
  [P.Sewaddle]: ['occa', 'coba', 'tmm_sewaddle'],
  [P.Swadloon]: ['occa', 'coba', 'tmm_sewaddle'],
  [P.Leavanny]: ['occa', 'coba', 'tmm_sewaddle'],
  [P.Timburr]: ['tmm_timburr'],
  [P.Gurdurr]: ['tmm_timburr'],
  [P.Conkeldurr]: ['tmm_timburr'],
  [P.Cottonee]: ['tmm_cottonee'],
  [P.Whimsicott]: ['tmm_cottonee'],
  [P.Petilil]: ['tmm_petilil'],
  [P.Lilligant]: ['tmm_petilil', 'kingsleaf'],
  [P.Scraggy]: ['roseli'],
  [P.Scrafty]: ['roseli'],
  [P.Tirtouga]: ['rindo'],
  [P.Carracosta]: ['rindo'],
  [P.Gothita]: ['tmm_gothita'],
  [P.Gothorita]: ['tmm_gothita'],
  [P.Gothitelle]: ['tmm_gothita'],
  [P.Ducklett]: ['wacan'],
  [P.Swanna]: ['wacan'],
  [P.Escavalier]: ['occa'],
  [P.Zorua]: ['tmm_zorua'],
  [P.Zoroark]: ['tmm_zorua'],
  [P.Foongus]: ['tinymushroom', 'tmm_foongus'],
  [P.Amoonguss]: ['balmmushroom', 'tmm_foongus'],
  [P.Ferroseed]: ['occa'],
  [P.Ferrothorn]: ['occa'],
  [P.Joltik]: ['tmm_joltik'],
  [P.Galvantula]: ['tmm_joltik'],
  [P.Pawniard]: ['chople', 'leaderscrest'],
  [P.Bisharp]: ['chople', 'leaderscrest'],
  [P.Axew]: ['tmm_axew'],
  [P.Fraxure]: ['tmm_axew'],
  [P.Haxorus]: ['tmm_axew'],
  [P.Cubchoo]: ['tmm_cubchoo'],
  [P.Beartic]: ['tmm_cubchoo'],
  [P.Durant]: ['occa'],
  [P.Rufflet]: ['tmm_rufflet'],
  [P.Braviary]: ['tmm_rufflet'],
  [P.Larvesta]: ['charti', 'tmm_larvesta'],
  [P.Volcarona]: ['charti', 'tmm_larvesta'],
  [P.Virizion]: ['coba'],
  [P.Landorus]: ['yache'],
  [P.Genesect]: ['occa'],
  [P.Chesnaught]: ['venusaurite'],
  [P.Delphox]: ['charizarditex', 'charizarditey'],
  [P.Greninja]: ['blastoiseite'],
  [P.Scatterbug]: ['tmm_scatterbug'],
  [P.Spewpa]: ['tmm_scatterbug'],
  [P.Vivillon]: ['tmm_scatterbug', 'charti'],
  [P.Fletchling]: ['tmm_fletchling'],
  [P.Fletchinder]: ['tmm_fletchling'],
  [P.Talonflame]: ['tmm_fletchling'],
  [P.Litleo]: ['tmm_litleo'],
  [P.Pyroar]: ['tmm_litleo'],
  [P.Meowstic]: ['alakazamite'],
  [P.Malamar]: ['absolite'],
  [P.Skiddo]: ['tmm_skiddo'],
  [P.Gogoat]: ['houndoomite', 'tmm_skiddo'],
  [P.Flabébé]: ['tmm_flabebe', 'grassyseed'],
  [P.Floette]: ['tmm_flabebe', 'grassyseed'],
  [P.Florges]: ['tmm_flabebe', 'grassyseed'],
  [P.Aromatisse]: ['sachet'],
  [P.Slurpuff]: ['whippeddream'],
  [P.Furfrou]: [
    'trimdandy', 'trimdeputante', 'trimdiamond', 'trimheart',
    'trimmatron', 'trimnatural', 'trimstar'
  ],
  [P.Aegislash]: ['gengarite'],
  [P.Dedenne]: ['tmm_dedenne'],
  [P.Klefki]: ['tmm_klefki'],
  [P.Goomy]: ['tmm_goomy'],
  [P.Sliggoo]: ['tmm_goomy'],
  [P.Goodra]: ['tmm_goomy'],
  [P.Zygarde]: [...Array(5).fill('zygardecell')],
  [P.Diancie]: ['diancieite'],
  [P.Noibat]: ['tmm_noibat'],
  [P.Noivern]: ['tmm_noibat'],
  [P.Decidueye]: ['zdecidium'],
  [P.Incineroar]: ['zincinium'],
  [P.Primarina]: ['zprimarium'],
  [P.Charjabug]: ['cellbattery'],
  [P.Pikipek]: ['tmm_pikipek'],
  [P.Trumbeak]: ['tmm_pikipek'],
  [P.Toucannon]: ['tmm_pikipek'],
  [P.Ribombee]: ['honey'],
  [P.Crabrawler]: ['tmm_crabrawler'],
  [P.Crabominable]: ['tmm_crabrawler', 'icestone'],
  [P.Rockruff]: ['tmm_rockruff'],
  [P.Lycanroc]: ['tmm_rockruff', 'zlycanium'],
  [P.Oricorio]: ['rednectar', 'yellownectar', 'purplenectar', 'pinknectar', 'tmm_oricorio'],
  [P.Shiinotic]: ['luminousmoss'],
  [P.Minior]: ['cometshard'],
  [P.Comfey]: ['tmm_comfey'],
  [P.Bounsweet]: ['tmm_bounsweet'],
  [P.Steenee]: ['tmm_bounsweet'],
  [P.Tsareena]: ['tm-Stomp', 'tmm_bounsweet'],
  [P.Fomantis]: ['tmm_fomantis'],
  [P.Lurantis]: ['tmm_fomantis'],
  [P.Sandygast]: ['tmm_sandyghast'],
  [P.Palossand]: ['shoalsalt', 'shoalshell', 'tmm_sandyghast'],
  [P.Bruxish]: ['goldteeth'],
  [P.Komala]: ['tmm_komala'],
  [P.Mudbray]: ['tmm_mudbray'],
  [P.Mudsdale]: ['tmm_mudbray'],
  [P.Salandit]: ['tmm_salandit'],
  [P.Salazzle]: ['tmm_salandit'],
  [P.Mimikyu]: ['pokeshidoll', 'zmimikium', 'tmm_mimikyu'],
  [P.Dhelmise]: ['pearl', 'reliccopper'],
  [P.Jangmo_o]: ['dragonscale', 'tmm_jangmoo'],
  [P.Hakamo_o]: ['dragonscale', 'tmm_jangmoo'],
  [P.Kommo_o]: ['dragonscale', 'zkommonium', 'tmm_jangmoo'],
  [P.Tapu_Koko]: ['ztapunium'],
  [P.Tapu_Lele]: ['ztapunium'],
  [P.Tapu_Bulu]: ['ztapunium'],
  [P.Tapu_Fini]: ['ztapunium'],
  [P.Cosmog]: ['zsolganium', 'zlunalium'],
  [P.Cosmoem]: ['zsolganium', 'zlunalium'],
  [P.Solgaleo]: ['zsolganium'],
  [P.Lunala]: ['zlunalium'],
  [P.Marshadow]: ['zmarshadium'],
  [P.Meltan]: [...Array(5).fill('meltancandy')],
  [P.Melmetal]: [...Array(5).fill('meltancandy')],
  [P.Skwovet]: ['tmm_skwovet'],
  [P.Greedent]: ['tmm_skwovet'],
  [P.Rookidee]: ['tmm_rookidee'],
  [P.Corvisquire]: ['tmm_rookidee'],
  [P.Corviknight]: ['tmm_rookidee', 'gigantamix'],
  [P.Chewtle]: ['tmm_chewtle'],
  [P.Drednaw]: ['tmm_chewtle', 'gigantamix'],
  [P.Silicobra]: ['tmm_silicobra'],
  [P.Sandaconda]: ['tmm_silicobra', 'gigantamix'],
  [P.Rolycoly]: ['tmm_rolycoly', 'charcoal'],
  [P.Carkol]: ['tmm_rolycoly', 'charcoal'],
  [P.Coalossal]: ['tmm_rolycoly', 'charcoal', 'gigantamix'],
  [P.Arrokuda]: ['tmm_arrokuda'],
  [P.Barraskewda]: ['tmm_arrokuda'],
  [P.Applin]: ['tmm_applin', 'sviapple'],
  [P.Flapple]: ['tmm_applin', 'gigantamix'],
  [P.Appletun]: ['tmm_applin', 'gigantamix'],
  [P.Toxel]: ['tmm_toxel'],
  [P.Toxtricity]: ['tmm_toxel', 'throatspray', 'gigantamix'],
  [P.Hatenna]: ['tmm_hatenna'],
  [P.Hattrem]: ['tmm_hatenna'],
  [P.Hatterene]: ['tmm_hatenna', 'gigantamix'],
  [P.Impidimp]: ['tmm_impidimp'],
  [P.Morgrem]: ['tmm_impidimp'],
  [P.Grimmsnarl]: ['tmm_impidimp', 'gigantamix'],
  [P.Sinistea]: ['tmm_sinistea', 'crackedpot'],
  [P.Polteageist]: ['tmm_sinistea'],
  [P.Falinks]: ['tmm_falinks'],
  [P.Pincurchin]: ['tmm_pincurchin'],
  [P.Indeedee]: ['tmm_indeedee'],
  [P.Snom]: ['tmm_snom'],
  [P.Frosmoth]: ['tmm_snom'],
  [P.Eternatus]: ['cometshard', 'wishingpiece', 'gigantamix'],
  [P.Kleavor]: ['tmm_scyther'],
  [P.Wyrdeer]: ['tmm_stantler'],
  [P.Basculegion]: ['tmm_basculin'],
  [P.Ursaluna]: ['teddiursaclaw', 'peatblock'],
  [P.Overqwil]: ['tmm_qwilfish', 'poisonbarb'],
  [P.Lechonk]: ['tmm_lechonk', 'sviham'],
  [P.Oinkologne]: ['tmm_lechonk', 'sviham'],
  [P.Smoliv]: ['svcoliveoil'],
  [P.Dolliv]: ['svcoliveoil'],
  [P.Arboliva]: ['svcoliveoil'],
  [P.Pawmi]: ['tmm_pawmi'],
  [P.Pawmo]: ['tmm_pawmi'],
  [P.Pawmot]: ['tmm_pawmi'],
  [P.Wattrel]: ['tmm_wattrel', 'sviegg'],
  [P.Kilowattrel]: ['tmm_wattrel', 'sviegg'],
  [P.Charcadet]: ['tmm_charcadet'],
  [P.Armarouge]: ['tmm_charcadet'],
  [P.Ceruledge]: ['tmm_charcadet'],
  [P.Greavard]: ['tmm_greavard'],
  [P.Houndstone]: ['tmm_greavard'],
  [P.Orthworm]: ['tmm_orthworm'],
  [P.Tadbulb]: ['tmm_tadbulb'],
  [P.Bellibolt]: ['tmm_tadbulb'],
  [P.Capsakid]: ['tmm_capsakid', 'svcchilisauce'],
  [P.Scovillain]: ['tmm_capsakid', 'svibellpeppergreen', 'svibellpepperred'],
  [P.Klawf]: ['tmm_klawf', 'sviklawfstick'],
  [P.Tinkatink]: ['tmm_tinkatink'],
  [P.Tinkatuff]: ['tmm_tinkatink'],
  [P.Tinkaton]: ['tmm_tinkatink'],
  [P.Nacli]: ['tmm_nacli', 'svcsalt'],
  [P.Naclstack]: ['tmm_nacli', 'svcsalt'],
  [P.Garganacl]: ['tmm_nacli', 'svcsalt'],
  [P.Toedscool]: ['tmm_toedscool', 'tinymushroom'],
  [P.Toedscruel]: ['tmm_toedscool', 'bigmushroom'],
  [P.Tandemaus]: ['tmm_tandemaus'],
  [P.Maushold]: ['tmm_tandemaus'],
  [P.Fidough]: ['tmm_fidough'],
  [P.Dachsbun]: ['tmm_fidough'],
  [P.Wiglett]: ['tmm_wiglett'],
  [P.Wugtrio]: ['tmm_wiglett'],
  [P.Squawkabilly]: ['tmm_squawkabilly'],
  [P.Finizen]: ['tmm_finizen'],
  [P.Palafin]: ['tmm_finizen'],
  [P.Flittle]: ['tmm_flittle'],
  [P.Espathra]: ['tmm_flittle'],
  [P.Veluza]: ['svismokedfillet'],
  [P.Bombirdier]: ['tmm_bombirdier'],
  [P.Tatsugiri]: ['tmm_tatsugiri', 'svirice'],
  [P.Dondozo]: ['tmm_dondozo'],
  [P.Annihilape]: ['tm-Rage Fist', 'punchingglove'],
  [P.Frigibax]: ['tmm_frigibax'],
  [P.Arctibax]: ['tmm_frigibax'],
  [P.Baxcalibur]: ['tmm_frigibax'],
  [P.Gimmighoul]: ['gimmighoulcoin', 'gimmighoulbill'],
  [P.Poltchageist]: ['teacupunremarkable'],
  [P.Dipplin]: ['syrupyapple'],
  [P.Hydrapple]: ['syrupyapple'],
  [P.Archaludon]: ['metalalloy'],
  [P.Terapagos]: ['terastellar'],
  [P.Pecharunt]: ['pecha'],
}
