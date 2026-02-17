import * as P from './gen/type-pokemon'
import { WeatherType, RegionType, TerrainType, Location, getTidesByLocation, getMoonPhase, timeOfDay } from './locations-list'
import * as L from './legendary-quests'
import { ItemId } from './items-list'
import { Potw } from './badge2'
import { Badge } from './badge3'
import * as Q from './quests'
import { BadgeId, PokemonForm } from './pokemon/types'
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Events } from './events'
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Users } from './server-types'
import { KUBFU } from './legendary-quests'
import { MoveId } from '../../shared/src/gen/type-move-meta'
import { toBase64 } from "./baseconv"

// Mark species as 4x likely to be shiny
// See https://www.serebii.net/pokemon/jigglypuff/
export const BOOSTED_SHINY: BadgeId[] = [
  P.Absol,
]

export const MONTH_THEME = {
  label: "Entering Hyperspace",
}

/** These show up as specially marked in the Public Raids section. */
export const specialRaids: BadgeId[] = [
  /* 6-Star mythical shiny boss */
  Q.GLOBAL_QUESTS[0].boss,
  Potw(P.Okidogi, {var:2,shiny:true}),
  Potw(P.Munkidori, {var:2,shiny:true}),
  Potw(P.Fezandipiti, {var:2,shiny:true}),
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

//#region Regional Bosses
// 1-3*
export let regionBoss: {[key in RegionType]: {[rating: number]: RaidBoss[]}} = {
      'North America': {
    1: [{
      species: Potw(P.Bonsly, {var:4})
    }, {
      species: Potw(P.Drifloon, {var:4})
    }],
    2: [{
      species: Potw(P.Sudowoodo, {var:4})
    }, {
      species: Potw(P.Drifloon, {var:4})
    }],
    3: [{
      species: Potw(P.Sudowoodo, {var:4})
    }, {
      species: Potw(P.Drifblim, {var:4})
    }]
  },
  'South America': {
    1: [{
      species: Potw(P.Aipom, {var:3})
    }, {
      species: Potw(P.Stunky, {var:1})
    }],
    2: [{
      species: Potw(P.Aipom, {var:3})
    }, {
      species: Potw(P.Stunky, {var:1})
    }],
    3: [{
      species: Potw(P.Ambipom, {var:3})
    }, {
      species: Potw(P.Skuntank, {var:1})
    }]
  },
  'North Europe': {
    1: [{
      species: Potw(P.Snorunt, {var:1})
    }, {
      species: Potw(P.Budew, {var:3})
    }],
    2: [{
      species: Potw(P.Snorunt, {var:1})
    }, {
      species: Potw(P.Roselia, {var:3})
    }],
    3: [{
      species: Potw(P.Glalie, {var:1})
    }, {
      species: Potw(P.Roserade, {var:3})
    }]
  },
  'Mediterranean': {
    1: [{
      species: Potw(P.Finneon, {var:4})
    }, {
      species: Potw(P.Buizel, {var:4})
    }],
    2: [{
      species: Potw(P.Finneon, {var:4})
    }, {
      species: Potw(P.Buizel, {var:4})
    }],
    3: [{
      species: Potw(P.Lumineon, {var:4})
    }, {
      species: Potw(P.Floatzel, {var:4})
    }]
  },
  'Africa / Middle East': {
    1: [{
      species: Potw(P.Wynaut, {var:1})
    }, {
      species: Potw(P.Happiny, {var:3})
    }],
    2: [{
      species: Potw(P.Wobbuffet, {var:1})
    }, {
      species: Potw(P.Chansey, {var:3})
    }],
    3: [{
      species: Potw(P.Wobbuffet, {var:1})
    }, {
      species: Potw(P.Blissey, {var:3})
    }]
  },
  'Asia': {
    1: [{
      species: Potw(P.Meditite, {var:1})
    }, {
      species: Potw(P.Shinx, {var:1})
    }],
    2: [{
      species: Potw(P.Meditite, {var:1})
    }, {
      species: Potw(P.Luxio, {var:1})
    }],
    3: [{
      species: Potw(P.Medicham, {var:1})
    }, {
      species: Potw(P.Luxray, {var:1})
    }]
  },
  'Pacific Islands': {
    1: [{
      species: Potw(P.Mantyke, {var:2})
    }, {
      species: Potw(P.Cherubi, {var:3})
    }],
    2: [{
      species: Potw(P.Mantine, {var:2})
    }, {
      species: Potw(P.Cherubi, {var:3})
    }],
    3: [{
      species: Potw(P.Mantine, {var:2})
    }, {
      species: Potw(P.Cherrim, {var:3})
    }]
  },
  'Australia / New Zealand': {
    1: [{
      species: Potw(P.Starly, {var:4})
    }, {
      species: Potw(P.Chatot, {var:4})
    }],
    2: [{
      species: Potw(P.Staravia, {var:4})
    }, {
      species: Potw(P.Chatot, {var:4})
    }],
    3: [{
      species: Potw(P.Staraptor, {var:4})
    }, {
      species: Potw(P.Chatot, {var:4})
    }]
  },
}
//#endregion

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


//#region Standard Bosses
const spindaOfTheMonth = Potw(P.Spinda, {var: 2, form: 'e'})
const pumpkabooForm = Potw(P.Pumpkaboo, {var:3, form: 'average'})
const pikachuForm = Potw(P.Pikachu, {var:3, form: 'alolan'})
const vivillonForm = Potw(P.Vivillon, {var: 3, form: 'icysnow'})
// Y -> R -> O -> B -> W
const florgesForm = Potw(P.Florges, {var:4, form: 'orange'})
const starterBossVar = 1
const grandUndergroundVar = 2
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
  //#region 1-Star
  [{
    species: Potw(P.Rowlet, {var:5})
  }, {
    species: Potw(P.Cyndaquil, {var:5})
  }, {
    species: Potw(P.Oshawott, {var:5}),
  }, {
    species: Potw(P.Fidough, {var:2})
  }, {
    species: Potw(P.Maschiff, {var:3})
  }, {
    species: Potw(P.Greavard, {var:2}),
  }, {
    species: Potw(P.Treecko, {var:2})
  }, {
    species: Potw(P.Torchic, {var:2})
  }, {
    species: Potw(P.Mudkip, {var:2})
  }, {
    species: Potw(P.Lilligant, {var:5, form: 'hisuian'})
  },
  ],
  /* 2-Star */
  //#region 2-Star
  [{
    species: Potw(P.Dartrix, {var:5})
  }, {
    species: Potw(P.Quilava, {var:5})
  }, {
    species: Potw(P.Dewott, {var:5}),
  }, {
    species: Potw(P.Musharna, {var:5})
  }, {
    species: Potw(P.Seviper, {var:3})
  }, {
    species: Potw(P.Zangoose, {var:3}),
  }, {
    species: Potw(P.Spoink, {var:3})
  }, {
    species: Potw(P.Gulpin, {var:5})
  }, {
    species: spindaOfTheMonth
  }, {
    species: pumpkabooForm
  },
  ],
  /* 3-Star */
  //#region 3-Star
  [{
    species: Potw(P.Decidueye, {var:5,form:'hisuian'})
  }, {
    species: Potw(P.Typhlosion, {var:5,form:'hisuian'})
  }, {
    species: Potw(P.Samurott, {var:5,form:'hisuian'}),
  }, {
    species: Potw(P.Grapploct, {var:3}),
  }, {
    species: Potw(P.Toxtricity, {var:1}),
  }, {
    species: Potw(P.Palossand, {var:1}),
  }, {
    species: Potw(P.Mabosstiff, {var:3})
  }, {
    species: Potw(P.Grafaiai, {var:2})
  }, {
    species: spindaOfTheMonth
  }, {
    species: pikachuForm
  }, // ...fossils3
  ],
  /* 4-Star */
  //#region 4-Star
  [{
    species: Potw(P.Raichu, {var:4})
  }, {
    species: Potw(P.Meowstic, {var:3})
  }, {
    species: Potw(P.Golisopod, {var:4}),
  }, {
    species: Potw(P.Golurk, {var:3})
  }, {
    species: Potw(P.Staraptor, {var:4})
  }, {
    species: Potw(P.Chimecho, {var:4}),
  }, {
    species: Potw(P.Mr_Rime, {var:4})
  }, {
    species: Potw(P.Obstagoon, {var:4})
  }, {
    species: Potw(P.Sirfetchd, {var:2})
  }, {
    species: vivillonForm
  }],
  /* 5-Star */
  //#region 5-Star
  [{
    species: Potw(P.Absol, {var:2}),
  }, {
    species: Potw(P.Garchomp, {var:3}),
  }, {
    species: Potw(P.Lucario, {var:4}),
  }, {
    species: Potw(P.Baxcalibur, {var:5}),
  }, {
    species: Potw(P.Crabominable, {var:1}),
  }, {
    species: Potw(P.Tatsugiri, {var:2}),
  }, {
    species: Potw(P.Scovillain, {var:2}),
  }, {
    species: Potw(P.Glimmora, {var:2}),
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
  },],
  /* 7-Star */
  //#region 7-Star
  [...tinyGrass, ...sinnohEgg2, {
    species: Potw(P.Pichu, {var:5, form: 'spiky'})
  }, {
    species: Potw(P.Pawniard, {var:1})
  }, {
    species: Potw(P.Tynamo, {var:1})
  }, {
    species: Potw(P.Drilbur, {var:1})
  }, {
    species: Potw(P.Binacle, {var:1})
  }, {
    species: Potw(P.Gimmighoul, {var:4,form: 'chest'})
  }, {
    species: Potw(P.Magikarp, {var:1, form: 'orange_forehead'})
  }],
  /* 8-Star */
  //#region 8-Star
  [
    {
      // Mega
      species: Potw(P.Hawlucha, {var:2}),
      heldItem: 'hawluchaite',
    },
    {
      species: Potw(P.Starmie, {var:3}),
      heldItem: 'starmieite',
    },
    {
      species: Potw(P.Barbaracle, {var:1}),
      heldItem: 'barbaracleite',
    },
    {
      species: Potw(P.Froslass, {var:1}),
      heldItem: 'froslassite',
    },
    {
      // see https://serebii.net/sunmoon/alolapokedex.shtml
      species: Potw(P.Toucannon, {var:2}),
      heldItem: 'zflyinium',
    },
    {
      // Special Z-Move
      species: Potw(P.Incineroar, {var:4}),
      heldItem: 'zincinium',
    },
    {
      // Totem
      // see https://bulbapedia.bulbagarden.net/wiki/Totem_Pok%C3%A9mon
      species: Potw(P.Ribombee, {var:4, form: 'totem'})
    },
    {
      // DMax
      species: Potw(P.Basculegion, {var:1}),
      heldItem: 'dynamaxcandy',
    },
    {
      // GMax
      // see https://bulbapedia.bulbagarden.net/wiki/Gigantamax
      species: Potw(P.Centiskorch, {var:3}),
      heldItem: 'maxmushroom',
    },
    {
      // Alphas
      // see https://www.serebii.net/legendsarceus/alphapokemon.shtml
      species: Potw(P.Yanmega, {var: 1, form: 'alpha'}),
    },
    {
      // Nobles
      // see https://www.serebii.net/legendsarceus/noblepokemon.shtml
      species: Potw(P.Avalugg, {var:2, form: 'noble'})
    },
    {
      // Tera Type
      species: Potw(P.Primeape, {var:1}),
      heldItem: 'terapoison',
    },
    {
      // Starmobile
      species: Potw(P.Revavroom, {var:5}),
      heldItem: 'terafairy',
    },
    {
      // Scarlet Paradox
      species: Potw(P.Great_Tusk, {var:5}),
      heldItem: 'boosterenergy',
    },
    {
      // Violet Paradox
      species: Potw(P.Iron_Treads, {var:5}),
      heldItem: 'boosterenergy',
    },
    {
      // Titan
      species: Potw(P.Dondozo, {var:5, form: 'titan'}),
    },
    {
      // Illumina
      species: Potw(P.Volcarona, {var:3, form: 'illumina'}),
      heldItem: 'brightpowder',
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
  //#region 9-Star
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
    species: Potw(P.Dracozolt, {var:5})
  }],
  /* 10-Star */
  //#region 10-Star
  [{
    species: Potw(P.Mewtwo, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes('RDYwoV8ZGOpBSdrp7vUc'),
        msg: 'Complete the Mew quest first.'
      }]
    },
  }, {
    species: Potw(P.Articuno, {var:4}),
  }, {
    species: Potw(P.Zapdos, {var:4}),
  }, {
    species: Potw(P.Moltres, {var:4}),
  }, {
    species: Potw(P.Raikou, {var:5}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Thunderstorm',
        msg: 'Raikou only appears in thunderstorms.'
      }]
    },
  }, {
    species: Potw(P.Entei, {var:5}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Heat Wave',
        msg: 'Entei only appears in heat waves.'
      }]
    },
  }, {
    species: Potw(P.Suicune, {var:5}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Rain',
        msg: 'Suicune only appears in heavy rains.'
      }]
    },
  }, {
    species: Potw(P.Lugia, {var:5}),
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
    species: Potw(P.Ho_Oh, {var:5}),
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
    species: Potw(P.Latias, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Tropical',
        msg: 'Latias only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Latios, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Tropical',
        msg: 'Latios only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Kyogre, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Rain',
        msg: 'Kyogre only appears in the midst of a torrential downpour.'
      }]
    },
  }, {
    species: Potw(P.Groudon, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Heat Wave',
        msg: 'Groudon only appears when the sun is intense.'
      }]
    },
  }, {
    species: Potw(P.Rayquaza, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Windy',
        msg: 'Rayquaza only comes down during strong winds.'
      }]
    },
  }, {
    species: Potw(P.Heatran, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.forecast === 'Heat Wave',
        msg: 'Heatran only appears in areas of extreme heat.'
      }]
    }
  }, {
    species: Potw(P.Regigigas, {var:4}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotwArr([P.Regirock, P.Regice, P.Registeel]),
        msg: 'Regigigas only appears when you have the three primary golems.'
      }]
    }
  }, {
    species: Potw(P.Phione, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => getTidesByLocation(r.location) === 'High Tide',
        msg: 'Phione only appears during high tides.'
      }]
    }
  }, {
    species: Potw(P.Cresselia, {var:4}),
    joinCondition: {
      hints: [{
        completed: () => getMoonPhase().includes('Crescent'),
        msg: 'Cresselia only appears during the crescent moon.'
      }]
    }
  }, {
    species: Potw(P.Darkrai, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => getMoonPhase().includes('New Moon') && timeOfDay(r.location) === 'Night' && r.hiddenItemsFound.includes('PdRaCqqYpkh12XD6dQn1'),
        msg: 'Darkrai only appears in pitch dark.'
      }]
    }
  }, {
    species: Potw(P.Dialga, {var:4}),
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
    species: Potw(P.Palkia, {var:4}),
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
    species: Potw(P.Regice, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.regice === true,
        msg: 'Regice only appears in one location a day.'
      }]
    },
  }, {
    species: Potw(P.Regirock, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.regirock === true,
        msg: 'Regirock only appears in one location a day.'
      }]
    },
  }, {
    species: Potw(P.Registeel, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.registeel === true,
        msg: 'Registeel only appears in one location a day.'
      }]
    },
  }, {
    species: Potw(P.Azelf, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Bay',
        msg: 'Azelf only appears in the bay.'
      }]
    },
  }, {
    species: Potw(P.Mesprit, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Bay',
        msg: 'Mesprit only appears in the bay.'
      }]
    },
  }, {
    species: Potw(P.Uxie, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain == 'Bay',
        msg: 'Uxie only appears in the bay.'
      }]
    },
  }, {
    species: Potw(P.Giratina, {var:4}),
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
    species: Potw(P.Xerneas, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.items.zygardecube !== undefined && r.items.zygardecube > 0,
        msg: 'Requires the Zygarde Cube.'
      }]
    },
  }, {
    species: Potw(P.Xerneas, {var:1,form:'illumina'}),
    joinCondition: {
      hints: [{
        completed: L.complexRequirePotw(P.Meganium, {form: 'illumina'}),
        msg: 'Requires an Illumina Meganium.'
      }]
    },
  }, {
    species: Potw(P.Yveltal, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.items.zygardecube !== undefined && r.items.zygardecube > 0,
        msg: 'Requires the Zygarde Cube.'
      }]
    },
  }, {
    species: Potw(P.Zygarde, {var:3, form: 'ten'}),
    joinCondition: {
      hints: [{
        completed: (r) => r.items.zygardecube !== undefined && r.items.zygardecube > 0,
        msg: 'Requires the Zygarde Cube.'
      }]
    },
  }, {
    species: Potw(P.Tapu_Koko, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Tropical',
        msg: 'Tapu Koko only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Tapu_Bulu, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Tropical',
        msg: 'Tapu Bulu only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Tapu_Fini, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Tropical',
        msg: 'Tapu Fini only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Tapu_Lele, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.location.terrain === 'Tropical',
        msg: 'Tapu Lele only appears in tropical locations.'
      }]
    },
  }, {
    species: Potw(P.Nihilego, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Buzzwole, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Pheromosa, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Xurkitree, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Celesteela, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Kartana, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Guzzlord, {var:4}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CATCH_CHARM_SM),
        msg: 'You must prove your catching skills in Alola before you will be allowed to join this raid.'
      }]
    },
  }, {
    species: Potw(P.Blacephalon, {var:4}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zultranecrozium'),
        msg: "Obtain Necrozma's Z-Crystal."
      }]
    },
  }, {
    species: Potw(P.Stakataka, {var:4}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zultranecrozium'),
        msg: "Obtain Necrozma's Z-Crystal."
      }]
    },
  }, {
    species: Potw(P.Poipole, {var:4}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zultranecrozium'),
        msg: "Obtain Necrozma's Z-Crystal."
      }]
    },
  }, {
    species: Potw(P.Cosmog, {var:3}),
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
    species: Potw(P.Necrozma, {var:3}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zultranecrozium'),
        msg: "Obtain Necrozma's Z-Crystal."
      }]
    },
  }, {
    species: Potw(P.Type_Null, {var:3}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('zultranecrozium'),
        msg: "To battle Type: Null you must obtain the ultimate power of Necrozma."
      }]
    },
  }, {
    species: Potw(P.Meltan, {var:3}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('meltanbox'),
        msg: "Meltan will only appear if attracted by a mysterious box."
      }]
    },
  }, {
    species: Potw(P.Zacian, {var:2}),
    heldItem: 'rustedsword',
    joinCondition: {
      hints: [{
        completed: L.requireItem('rustedsword'),
        msg: "Zacian will only appear if drawn by the Rusted Sword."
      }]
    },
  }, {
    species: Potw(P.Zamazenta, {var:2}),
    heldItem: 'rustedshield',
    joinCondition: {
      hints: [{
        completed: L.requireItem('rustedshield'),
        msg: "Zamazenta will only appear if drawn by the Rusted Shield."
      }]
    },
  }, {
    species: Potw(P.Eternatus, {var:2}),
    heldItem: 'berserkgene',
    joinCondition: {
      hints: [{
        completed: L.requireItem('rustedsword'),
        msg: "Eternatus will only appear if drawn by the Rusted Sword."
      }]
    },
  }, {
    species: Potw(P.Kubfu, {var:5}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(KUBFU),
        msg: "Kubfu only appears to trainers who have proven themselves already."
      }]
    },
  }, {
    species: Potw(P.Regieleki, {var:3}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotwArr([P.Regirock, P.Regice, P.Registeel, P.Regieleki, P.Regidrago]),
        msg: 'Regieleki only appears when you have all the golems.'
      }]
    }
  }, {
    species: Potw(P.Regidrago, {var:3}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotwArr([P.Regirock, P.Regice, P.Registeel, P.Regieleki, P.Regidrago]),
        msg: 'Regidrago only appears when you have all the golems.'
      }]
    }
  }, {
    species: Potw(P.Glastrier, {var:2}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotw(P.Calyrex),
        msg: 'Glastrier only appears when you have befriended its rider.'
      }]
    }
  }, {
    species: Potw(P.Spectrier, {var:2}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotw(P.Calyrex),
        msg: 'Spectrier only appears when you have befriended its rider.'
      }]
    }
  }, {
    species: Potw(P.Calyrex, {var:5}),
    joinCondition: {
      hints: [{
        completed: L.simpleRequirePotw(P.Calyrex),
        msg: 'Catch one Calyrex.'
      }, {
        completed: L.requireItem(['reinsofunityglacier', 'reinsofunityspectral']),
        msg: 'Obtain the reins of unity.'
      }]
    }
  }, {
    species: Potw(P.Enamorus, {var:5}),
    joinCondition: {
      hints: [{
        completed: L.requireItem('legendplate'),
        msg: 'Enamorus will only appear when the player has the plate of legends.'
      }]
    }
  }, {
    species: Potw(P.Articuno, {var:5, form: 'galarian'}),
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
    species: Potw(P.Zapdos, {var:5, form: 'galarian'}),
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
    species: Potw(P.Moltres, {var:5, form: 'galarian'}),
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
    species: Potw(P.Koraidon, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.KORAIDON),
        msg: 'Complete the quest of Area Zero first.'
      }]
    }
  }, {
    species: Potw(P.Miraidon, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.MIRAIDON),
        msg: 'Complete the quest of Area Zero first.'
      }]
    }
  }, {
    species: Potw(P.Wo_Chien, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.WOCHIEN),
        msg: 'Find the Tablets of Ruin first.'
      }]
    }
  }, {
    species: Potw(P.Chien_Pao, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CHIENPAO),
        msg: 'Find the Sword of Ruin first.'
      }]
    }
  }, {
    species: Potw(P.Ting_Lu, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.TINGLU),
        msg: 'Find the Vessel of Ruin first.'
      }]
    }
  }, {
    species: Potw(P.Chi_Yu, {var:3}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.CHIYU),
        msg: 'Find the Beads of Ruin first.'
      }]
    }
  }, {
    species: Potw(P.Walking_Wake, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.TERAPAGOS),
        msg: 'Find the Hidden Treasure of Area Zero first.'
      }]
    }
  }, {
    species: Potw(P.Iron_Leaves, {var:2}),
    joinCondition: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes(L.TERAPAGOS),
        msg: 'Find the Hidden Treasure of Area Zero first.'
      }]
    }
  }],
  /* 11-Star is empty as it's only for voyages */
  [],
  /* 12-Star SOS Raids */
  //#region 12-Star
  [{
    species: Potw(P.Clefable, {var:5}),
  },{
    species: Potw(P.Wigglytuff, {var:5}),
  },{
    species: Potw(P.Persian, {var:5,form:'alolan'}),
  },{
    species: Potw(P.Slowbro, {var:5}),
  },{
    species: Potw(P.Gengar, {var:5}),
  },{
    species: Potw(P.Seaking, {var:5}),
  },],
  //#region 13-Star
  [{
    species: Potw(P.Xerneas, {var:5}),
  },{
    species: Potw(P.Yveltal, {var:5}),
  }]
]
//#endregion

//#region Time Boss
// 1-2*
export const timeBoss: {'Day': {[rating: number]: RaidBoss[]}, 'Night': {[rating: number]: RaidBoss[]}} = {
  'Day': {
    1: [{
      species: Potw(P.Meowth, {var:1})
    }],
    2: [{
      species: Potw(P.Meowth, {var:1})
    }]
  },
  'Night': {
    1: [{
      species: Potw(P.Meowth, {var:1,form:'alolan'})
    }],
    2: [{
      species: Potw(P.Meowth, {var:1,form:'alolan'})
    }]
  }
}
//#endregion

//#region SOS Partners
export const SosPartners: Partial<Record<BadgeId, BadgeId[]>> = {
  [P.Clefable]: [P.Cleffa],
  [P.Wigglytuff]: [P.Igglybuff],
  [Potw(P.Persian,{form:'alolan'})]: [Potw(P.Meowth,{form:'alolan'})],
  [P.Slowbro]: [P.Slowpoke],
  [P.Gengar]: [P.Gastly, P.Haunter],
  [P.Seaking]: [P.Goldeen],
  [P.Dragonite]: [P.Dratini],
}

//#region Weather Boss
// 3-4*
export let forecastBoss: {[key in WeatherType]: {[rating: number]: RaidBoss[]}} = {
      Cloudy: {
    3: [{
     species: Potw(P.Paras, {var:3}),
    }, {
     species: Potw(P.Haunter, {var:2}),
    }],
    4: [{
      species: Potw(P.Parasect, {var:3}),
    }, {
      species: Potw(P.Gengar, {var:2}),
    }]
  },
  Fog: {
    3: [{
     species: Potw(P.Misdreavus, {var:1}),
    }, {
     species: Potw(P.Kadabra, {var:1}),
    }],
    4: [{
      species: Potw(P.Mismagius, {var:1}),
    }, {
      species: Potw(P.Alakazam, {var:1}),
    }]
  },
  'Heat Wave': {
    3: [{
      species: Potw(P.Carnivine, {var:4})
    }, {
      species: Potw(P.Magmar, {var:4})
    }],
    4: [{
      species: Potw(P.Carnivine, {var:4})
    }, {
      species: Potw(P.Magmortar, {var:4})
    }]
  },
  Rain: {
    3: [{
      species: Potw(P.Shellos, {var:1,form:'east_sea'}),
    }, {
      species: Potw(P.Shellos, {var:4,form:'west_sea'}),
    }],
    4: [{
      species: Potw(P.Gastrodon, {var:1,form:'east_sea'}),
    }, {
      species: Potw(P.Gastrodon, {var:4,form:'west_sea'}),
    }]
  },
  Sandstorm: {
    3: [{
      species: Potw(P.Vibrava, {var:2}),
    }, {
      species: Potw(P.Gabite, {var:2}),
    }],
    4: [{
      species: Potw(P.Flygon, {var:2}),
    }, {
      species: Potw(P.Garchomp, {var:2}),
    }],
  },
  'Diamond Dust': {
    3: [{
      species: Potw(P.Piloswine, {var:3}),
    }, {
      species: Potw(P.Snorunt, {var:4}),
    }],
    4: [{
      species: Potw(P.Mamoswine, {var:3}),
    }, {
      species: Potw(P.Froslass, {var:4}),
    }],
  },
  Snow: {
    3: [{
      species: Potw(P.Piloswine, {var:3}),
    }, {
      species: Potw(P.Snorunt, {var:4}),
    }],
    4: [{
      species: Potw(P.Mamoswine, {var:3}),
    }, {
      species: Potw(P.Froslass, {var:4}),
    }],
  },
  Thunderstorm: {
    3: [{
      species: Potw(P.Rhydon, {var:4}),
    }, {
      species: Potw(P.Electabuzz, {var:1}),
    }],
    4: [{
      species: Potw(P.Rhyperior, {var:4}),
    }, {
      species: Potw(P.Electivire, {var:1}),
    }]
  },
  Sunny: {
    3: [{
      species: Potw(P.Glameow, {var:2}),
    }, {
      species: Potw(P.Meowth, {var:2}),
    }],
    4: [{
      species: Potw(P.Purugly, {var:2}),
    }, {
      species: Potw(P.Persian, {var:2}),
    }]
  },
  Windy: {
    3: [{
      species: Potw(P.Murkrow, {var:2}),
    }, {
      species: Potw(P.Yanma, {var:4}),
    }],
    4: [{
      species: Potw(P.Honchkrow, {var:2}),
    }, {
      species: Potw(P.Yanmega, {var:4}),
    }]
  },
}
//#endregion

//#region Terrain Boss
// 2-4*
export let terrainBoss: {[key in TerrainType]: {[rating: number]: RaidBoss[]}} =
{
  Bay: {
    2: [{
      species: Potw(P.Slowpoke, {var:2})
    }, {
      species: Potw(P.Krabby, {var: 2})
    }],
    3: [{
      species: Potw(P.Slowpoke, {var:2})
    }, {
      species: Potw(P.Krabby, {var: 2})
    }],
    4: [{
      species: Potw(P.Slowbro, {var:2})
    }, {
      species: Potw(P.Kingler, {var: 2})
    }]
  },
  Beach: {
    2: [{
      species: Potw(P.Tatsugiri, {var:5,form:'stretchy'})
    }, {
      species: Potw(P.Sawk, {var: 1})
    }],
    3: [{
      species: Potw(P.Tatsugiri, {var:5,form:'curly'})
    }, {
      species: Potw(P.Sawk, {var: 1})
    }],
    4: [{
      species: Potw(P.Tatsugiri, {var:5,form:'droopy'}),
    }, {
      species: Potw(P.Sawk, {var: 1})
    }]
  },
  Mountain: {
    2: [{
      species: Potw(P.Ralts, {var:4})
    }, {
      species: Potw(P.Jangmo_o, {var:4})
    }],
    3: [{
      species: Potw(P.Kirlia, {var:4})
    }, {
      species: Potw(P.Hakamo_o, {var:4})
    }],
    4: [{
      species: Potw(P.Gardevoir, {var:4})
    }, {
      species: Potw(P.Kommo_o, {var:4})
    }],
  },
  Tropical: {
    2: [{
      species: Potw(P.Flamigo, {var:5})
    }, {
      species: Potw(P.Remoraid, {var:1})
    }],
    3: [{
      species: Potw(P.Flamigo, {var:5})
    }, {
      species: Potw(P.Remoraid, {var:1})
    }],
    4: [{
      species: Potw(P.Flamigo, {var:5})
    }, {
      species: Potw(P.Octillery, {var:1})
    }],
  },
  Rural: {
    2: [{
      species: Potw(P.Cyclizar, {var:5})
    }, {
      species: Potw(P.Furfrou, {var:1})
    }],
    3: [{
      species: Potw(P.Cyclizar, {var:5})
    }, {
      species: Potw(P.Furfrou, {var:1})
    }],
    4: [{
      species: Potw(P.Cyclizar, {var:5})
    }, {
      species: Potw(P.Furfrou, {var:1})
    }],
  },
  Desert: {
    2: [{
      species: Potw(P.Larvitar, {var:4})
    }, {
      species: Potw(P.Riolu, {var:3})
    }],
    3: [{
      species: Potw(P.Pupitar, {var: 4})
    }, {
      species: Potw(P.Riolu, {var:3})
    }],
    4: [{
      species: Potw(P.Tyranitar, {var: 4})
    }, {
      species: Potw(P.Lucario, {var:3})
    }],
  },
  Grasslands: {
    2: [{
      species: Potw(P.Squawkabilly, {var:5,form:'green_plumage'})
    }, {
      species: Potw(P.Spinda, {var:4,form:'a'})
    }],
    3: [{
      species: Potw(P.Squawkabilly, {var:5,form:'green_plumage'})
    }, {
      species: Potw(P.Spinda, {var:4,form:'a'})
    }],
    4: [{
      species: Potw(P.Squawkabilly, {var:5,form:'green_plumage'})
    }, {
      species: Potw(P.Spinda, {var:4,form:'a'})
    }],
  },
  Gardens: {
    2: [{
      species: Potw(P.Squawkabilly, {var:5,form:'white_plumage'})
    }, {
      species: Potw(P.Jigglypuff, {var:3})
    }],
    3: [{
      species: Potw(P.Squawkabilly, {var:5,form:'white_plumage'})
    }, {
      species: Potw(P.Jigglypuff, {var:3})
    }],
    4: [{
      species: Potw(P.Squawkabilly, {var:5,form:'white_plumage'})
    }, {
      species: Potw(P.Wigglytuff, {var:3})
    }],
  },
  Forest: {
    2: [{
      species: Potw(P.Squawkabilly, {var:5,form:'yellow_plumage'})
    }, {
      species: Potw(P.Throh, {var:1})
    }],
    3: [{
      species: Potw(P.Squawkabilly, {var:5,form:'yellow_plumage'})
    }, {
      species: Potw(P.Throh, {var:1})
    }],
    4: [{
      species: Potw(P.Squawkabilly, {var:5,form:'yellow_plumage'})
    }, {
      species: Potw(P.Throh, {var:1})
    }],
  },
  Urban: {
    2: [{
      species: Potw(P.Squawkabilly, {var:5,form:'blue_plumage'})
    }, {
      species: Potw(P.Ditto, {var:1})
    }],
    3: [{
      species: Potw(P.Squawkabilly, {var:5,form:'blue_plumage'})
    }, {
      species: Potw(P.Ditto, {var:1})
    }],
    4: [{
      species: Potw(P.Squawkabilly, {var:5,form:'blue_plumage'})
    }, {
      species: Potw(P.Ditto, {var:1})
    }]
  },
  Rainforest: {
    2: [{
      species: Potw(P.Scyther, {var:5})
    }, {
      species: Potw(P.Bagon, {var:1})
    }],
    3: [{
      species: Potw(P.Scyther, {var:5})
    }, {
      species: Potw(P.Shelgon, {var:1})
    }],
    4: [{
      species: Potw(P.Kleavor, {var:5})
    }, {
      species: Potw(P.Salamence, {var:1})
    }],
  },
  Oceanic: {
    2: [{
      species: Potw(P.Dondozo, {var:5})
    }, {
      species: Potw(P.Feebas, {var:2})
    }],
    3: [{
      species: Potw(P.Dondozo, {var:5})
    }, {
      species: Potw(P.Feebas, {var:2})
    }],
    4: [{
      species: Potw(P.Dondozo, {var:5})
    }, {
      species: Potw(P.Milotic, {var:2})
    }],
  }
}
//#endregion

// In-week raid changes
//#region Weekly Changes
const week2 = new Date('2026-02-11')
const week3 = new Date('2026-02-18')
const week4 = new Date('2026-02-25')

if (new Date() > week2) {
terrainBoss =
{
  Bay: {
    2: [{
      species: Potw(P.Goomy, {var:3})
    }, {
      species: Potw(P.Slowpoke, {var: 4,form:'galarian'})
    }],
    3: [{
      species: Potw(P.Goomy, {var:3})
    }, {
      species: Potw(P.Slowpoke, {var: 4,form:'galarian'})
    }],
    4: [{
      species: Potw(P.Sliggoo, {var:3,form:'hisuian'})
    }, {
      species: Potw(P.Slowbro, {var: 4,form:'galarian'})
    }]
  },
  Beach: {
    2: [{
      species: Potw(P.Feebas, {var:4})
    }, {
      species: Potw(P.Meowth, {var: 3,form:'galarian'})
    }],
    3: [{
      species: Potw(P.Feebas, {var:4})
    }, {
      species: Potw(P.Meowth, {var: 3,form:'galarian'})
    }],
    4: [{
      species: Potw(P.Milotic, {var:4}),
    }, {
      species: Potw(P.Perrserker, {var: 3})
    }]
  },
  Mountain: {
    2: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Cryogonal, {var:5})
    }],
    3: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Cryogonal, {var:5})
    }],
    4: [{
      species: Potw(P.Glaceon, {var:5})
    }, {
      species: Potw(P.Cryogonal, {var:5})
    }],
  },
  Tropical: {
    2: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Flamigo, {var:2})
    }],
    3: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Flamigo, {var:2})
    }],
    4: [{
      species: Potw(P.Flareon, {var:5})
    }, {
      species: Potw(P.Flamigo, {var:2})
    }],
  },
  Rural: {
    2: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Rookidee, {var:4})
    }],
    3: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Corvisquire, {var:4})
    }],
    4: [{
      species: Potw(P.Umbreon, {var:5})
    }, {
      species: Potw(P.Corviknight, {var:4})
    }],
  },
  Desert: {
    2: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Cubone, {var:2})
    }],
    3: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Cubone, {var:2})
    }],
    4: [{
      species: Potw(P.Jolteon, {var: 5})
    }, {
      species: Potw(P.Marowak, {var:2})
    }],
  },
  Grasslands: {
    2: [{
      species: Potw(P.Nickit, {var:3})
    }, {
      species: Potw(P.Kecleon, {var:5})
    }],
    3: [{
      species: Potw(P.Nickit, {var:3})
    }, {
      species: Potw(P.Kecleon, {var:5})
    }],
    4: [{
      species: Potw(P.Thievul, {var:3})
    }, {
      species: Potw(P.Kecleon, {var:5})
    }],
  },
  Gardens: {
    2: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Indeedee, {var:2})
    }],
    3: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Indeedee, {var:2})
    }],
    4: [{
      species: Potw(P.Sylveon, {var:5})
    }, {
      species: Potw(P.Indeedee, {var:2})
    }],
  },
  Forest: {
    2: [{
      species: Potw(P.Foongus, {var:3})
    }, {
      species: Potw(P.Zubat, {var:2})
    }],
    3: [{
      species: Potw(P.Foongus, {var:3})
    }, {
      species: Potw(P.Golbat, {var:2})
    }],
    4: [{
      species: Potw(P.Amoonguss, {var:3})
    }, {
      species: Potw(P.Crobat, {var:2})
    }],
  },
  Urban: {
    2: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Morpeko, {var:3})
    }],
    3: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Morpeko, {var:3})
    }],
    4: [{
      species: Potw(P.Espeon, {var:5})
    }, {
      species: Potw(P.Morpeko, {var:3})
    }]
  },
  Rainforest: {
    2: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Mankey, {var:4})
    }],
    3: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Mankey, {var:4})
    }],
    4: [{
      species: Potw(P.Leafeon, {var:5})
    }, {
      species: Potw(P.Primeape, {var:4})
    }],
  },
  Oceanic: {
    2: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Qwilfish, {var:3,form:'hisuian'})
    }],
    3: [{
      species: Potw(P.Eevee, {var:5})
    }, {
      species: Potw(P.Qwilfish, {var:3,form:'hisuian'})
    }],
    4: [{
      species: Potw(P.Vaporeon, {var:5})
    }, {
      species: Potw(P.Overqwil, {var:3})
    }],
  }
}
}
if (new Date() > week3) {
  regionBoss = {
      'North America': {
    1: [{
      species: Potw(P.Tangela, {var:3})
    }, {
      species: Potw(P.Shroomish, {var:5})
    }],
    2: [{
      species: Potw(P.Tangela, {var:3})
    }, {
      species: Potw(P.Shroomish, {var:5})
    }],
    3: [{
      species: Potw(P.Tangrowth, {var:3})
    }, {
      species: Potw(P.Breloom, {var:5})
    }]
  },
  'South America': {
    1: [{
      species: Potw(P.Treecko, {var:2})
    }, {
      species: Potw(P.Paras, {var:5})
    }],
    2: [{
      species: Potw(P.Grovyle, {var:2})
    }, {
      species: Potw(P.Paras, {var:5})
    }],
    3: [{
      species: Potw(P.Sceptile, {var:2})
    }, {
      species: Potw(P.Parasect, {var:5})
    }]
  },
  'North Europe': {
    1: [{
      species: Potw(P.Croagunk, {var:2})
    }, {
      species: Potw(P.Happiny, {var:3})
    }],
    2: [{
      species: Potw(P.Croagunk, {var:2})
    }, {
      species: Potw(P.Chansey, {var:3})
    }],
    3: [{
      species: Potw(P.Toxicroak, {var:2})
    }, {
      species: Potw(P.Blissey, {var:3})
    }]
  },
  'Mediterranean': {
    1: [{
      species: Potw(P.Mudkip, {var:2})
    }, {
      species: Potw(P.Shellder, {var:5})
    }],
    2: [{
      species: Potw(P.Marshtomp, {var:2})
    }, {
      species: Potw(P.Shellder, {var:5})
    }],
    3: [{
      species: Potw(P.Swampert, {var:2})
    }, {
      species: Potw(P.Cloyster, {var:5})
    }]
  },
  'Africa / Middle East': {
    1: [{
      species: Potw(P.Torchic, {var:2})
    }, {
      species: Potw(P.Doduo, {var:5})
    }],
    2: [{
      species: Potw(P.Combusken, {var:2})
    }, {
      species: Potw(P.Doduo, {var:5})
    }],
    3: [{
      species: Potw(P.Blaziken, {var:2})
    }, {
      species: Potw(P.Dodrio, {var:5})
    }]
  },
  'Asia': {
    1: [{
      species: Potw(P.Farfetchd, {var:5})
    }, {
      species: Potw(P.Rellor, {var:3})
    }],
    2: [{
      species: Potw(P.Farfetchd, {var:5})
    }, {
      species: Potw(P.Rellor, {var:3})
    }],
    3: [{
      species: Potw(P.Farfetchd, {var:5})
    }, {
      species: Potw(P.Rabsca, {var:3})
    }]
  },
  'Pacific Islands': {
    1: [{
      species: Potw(P.Combee, {var:3})
    }, {
      species: Potw(P.Growlithe, {var:5})
    }],
    2: [{
      species: Potw(P.Combee, {var:3})
    }, {
      species: Potw(P.Growlithe, {var:5})
    }],
    3: [{
      species: Potw(P.Combee, {var:3})
    }, {
      species: Potw(P.Arcanine, {var:5})
    }]
  },
  'Australia / New Zealand': {
    1: [{
      species: Potw(P.Skorupi, {var:2})
    }, {
      species: Potw(P.Seel, {var:5})
    }],
    2: [{
      species: Potw(P.Skorupi, {var:2})
    }, {
      species: Potw(P.Seel, {var:5})
    }],
    3: [{
      species: Potw(P.Drapion, {var:2})
    }, {
      species: Potw(P.Dewgong, {var:5})
    }]
  },
  }
}
if (new Date() > week4) {
  forecastBoss = {
      Cloudy: {
    3: [{
     species: Potw(P.Kirlia, {var:4}),
    }, {
     species: Potw(P.Shuppet, {var:3}),
    }],
    4: [{
      species: Potw(P.Gardevoir, {var:4}),
    }, {
      species: Potw(P.Banette, {var:3}),
    }]
  },
  Fog: {
    3: [{
     species: Potw(P.Sableye, {var:5}),
    }, {
     species: Potw(P.Meditite, {var:2}),
    }],
    4: [{
      species: Potw(P.Sableye, {var:5}),
    }, {
      species: Potw(P.Medicham, {var:2}),
    }]
  },
  'Heat Wave': {
    3: [{
      species: Potw(P.Houndour, {var:3})
    }, {
      species: Potw(P.Scyther, {var:5})
    }],
    4: [{
      species: Potw(P.Houndoom, {var:3})
    }, {
      species: Potw(P.Scizor, {var:5})
    }]
  },
  Rain: {
    3: [{
      species: Potw(P.Kirlia, {var:5}),
    }, {
      species: Potw(P.Carvanha, {var:3}),
    }],
    4: [{
      species: Potw(P.Gallade, {var:5}),
    }, {
      species: Potw(P.Sharpedo, {var:3}),
    }]
  },
  Sandstorm: {
    3: [{
      species: Potw(P.Numel, {var:2}),
    }, {
      species: Potw(P.Carbink, {var:2}),
    }],
    4: [{
      species: Potw(P.Camerupt, {var:2}),
    }, {
      species: Potw(P.Carbink, {var:2}),
    }],
  },
  'Diamond Dust': {
    3: [{
      species: Potw(P.Vanillish, {var:3}),
    }, {
      species: Potw(P.Snover, {var:5}),
    }],
    4: [{
      species: Potw(P.Vanilluxe, {var:3}),
    }, {
      species: Potw(P.Abomasnow, {var:5}),
    }],
  },
  Snow: {
    3: [{
      species: Potw(P.Vanillish, {var:3}),
    }, {
      species: Potw(P.Snover, {var:5}),
    }],
    4: [{
      species: Potw(P.Vanilluxe, {var:3}),
    }, {
      species: Potw(P.Abomasnow, {var:5}),
    }],
  },
  Thunderstorm: {
    3: [{
      species: Potw(P.Electrike, {var:5}),
    }, {
      species: Potw(P.Stunfisk, {var:1}),
    }],
    4: [{
      species: Potw(P.Manectric, {var:5}),
    }, {
      species: Potw(P.Stunfisk, {var:1}),
    }]
  },
  Sunny: {
    3: [{
      species: Potw(P.Audino, {var:5}),
    }, {
      species: Potw(P.Kangaskhan, {var:2}),
    }],
    4: [{
      species: Potw(P.Audino, {var:5}),
    }, {
      species: Potw(P.Kangaskhan, {var:2}),
    }]
  },
  Windy: {
    3: [{
      species: Potw(P.Swablu, {var:1}),
    }, {
      species: Potw(P.Delibird, {var:5}),
    }],
    4: [{
      species: Potw(P.Altaria, {var:1}),
    }, {
      species: Potw(P.Delibird, {var:5}),
    }]
  },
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
    completed: ({ pokemon }) => {
      const unownSet = new Set<string>()
      const unownId = toBase64(201);
      for (const [k, v] of Object.entries(pokemon[unownId])) {
        if (v > 0) {
          unownSet.add(new Badge(unownId + '#' + k).personality.form!)
        }
      }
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
  [P.Victreebel]: ['victreebelite', 'leafstone'],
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
  [P.Starmie]: ['starpiece', 'starmieite'],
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
  [P.Dragonite]: ['yache', 'tmm_dratini', 'dragoniteite'],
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
  [P.Froslass]: ['tmm_snorunt', 'hopo', 'nevermeltice', 'froslassite'],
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
  [P.Excadrill]: ['excadrillite'],
  [P.Zorua]: ['tmm_zorua'],
  [P.Zoroark]: ['tmm_zorua'],
  [P.Foongus]: ['tinymushroom', 'tmm_foongus'],
  [P.Amoonguss]: ['balmmushroom', 'tmm_foongus'],
  [P.Chandelure]: ['chandelureite'],
  [P.Ferroseed]: ['occa'],
  [P.Ferrothorn]: ['occa'],
  [P.Joltik]: ['tmm_joltik'],
  [P.Galvantula]: ['tmm_joltik'],
  [P.Eelektross]: ['eelektrossite'],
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
  [P.Inkay]: ['tmm_inkay'],
  [P.Malamar]: ['tmm_inkay', 'absolite', 'malamarite'],
  [P.Skiddo]: ['tmm_skiddo'],
  [P.Gogoat]: ['houndoomite', 'tmm_skiddo'],
  [P.Barbaracle]: ['barbaracleite'],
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
  [P.Hawlucha]: ['tmm_hawlucha', 'hawluchaite'],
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
  [P.Falinks]: ['tmm_falinks', 'falinksite'],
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
