import * as P from './type-pokemon'
import { WeatherType, RegionType, TerrainType, Location } from './locations-list'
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
export const regionBoss: {[key in RegionType]: {[rating: number]: RaidBoss[]}} = {
  'North America': {
    1: [{
      species: Pokemon(P.Tauros, {var: 1})
    }, {
      species: Pokemon(P.Skarmory, {var: 2})
    }, {
      species: Pokemon(P.Elgyem, {var: 1})
    }],
    2: [{
      species: Pokemon(P.Tauros, {var: 1})
    }, {
      species: Pokemon(P.Skarmory, {var: 2})
    }, {
      species: Pokemon(P.Elgyem, {var: 1})
    }],
    3: [{
      species: Pokemon(P.Tauros, {var: 1})
    }, {
      species: Pokemon(P.Skarmory, {var: 2})
    }, {
      species: Pokemon(P.Beheeyem, {var: 1})
    }]
  },
  'South America': {
    1: [{
      species: Pokemon(P.Eevee, {var: 1})
    }, {
      species: Pokemon(P.Aipom, {var: 2})
    }, {
      species: Pokemon(P.Trubbish, {var: 1})
    }],
    2: [{
      species: Pokemon(P.Leafeon, {var: 1})
    }, {
      species: Pokemon(P.Aipom, {var: 2})
    }, {
      species: Pokemon(P.Trubbish, {var: 1})
    }],
    3: [{
      species: Pokemon(P.Leafeon, {var: 1})
    }, {
      species: Pokemon(P.Ambipom, {var: 2})
    }, {
      species: Pokemon(P.Garbodor, {var: 1})
    }]
  },
  'North Europe': {
    1: [{
      species: Pokemon(P.Eevee, {var: 1})
    }, {
      species: Pokemon(P.Sandshrew, {var: 2})
    }, {
      species: Pokemon(P.Gothita, {var: 1})
    }],
    2: [{
      species: Pokemon(P.Jolteon, {var: 1})
    }, {
      species: Pokemon(P.Sandslash, {var: 2})
    }, {
      species: Pokemon(P.Gothorita, {var: 1})
    }],
    3: [{
      species: Pokemon(P.Jolteon, {var: 1})
    }, {
      species: Pokemon(P.Sandslash, {var: 2})
    }, {
      species: Pokemon(P.Gothitelle, {var: 1})
    }]
  },
  'Mediterranean': {
    1: [{
      species: Pokemon(P.Eevee, {var: 1})
    }, {
      species: Pokemon(P.Wooper, {var: 2})
    }, {
      species: Pokemon(P.Audino, {var: 1})
    }],
    2: [{
      species: Pokemon(P.Vaporeon, {var: 1})
    }, {
      species: Pokemon(P.Quagsire, {var: 2})
    }, {
      species: Pokemon(P.Audino, {var: 1})
    }],
    3: [{
      species: Pokemon(P.Vaporeon, {var: 1})
    }, {
      species: Pokemon(P.Quagsire, {var: 2})
    }, {
      species: Pokemon(P.Audino, {var: 1})
    }]
  },
  'Africa / Middle East': {
    1: [{
      species: Pokemon(P.Eevee, {var: 1})
    }, {
      species: Pokemon(P.Absol, {var: 2})
    }, {
      species: Pokemon(P.Woobat, {var: 1})
    }],
    2: [{
      species: Pokemon(P.Umbreon, {var: 1})
    }, {
      species: Pokemon(P.Absol, {var: 2})
    }, {
      species: Pokemon(P.Woobat, {var: 1})
    }],
    3: [{
      species: Pokemon(P.Umbreon, {var: 1})
    }, {
      species: Pokemon(P.Absol, {var: 2})
    }, {
      species: Pokemon(P.Swoobat, {var: 1})
    }]
  },
  'Asia': {
    1: [{
      species: Pokemon(P.Eevee, {var: 1})
    }, {
      species: Pokemon(P.Yanma, {var: 2})
    }, {
      species: Pokemon(P.Scraggy, {var: 1})
    }],
    2: [{
      species: Pokemon(P.Espeon, {var: 1})
    }, {
      species: Pokemon(P.Yanma, {var: 2})
    }, {
      species: Pokemon(P.Scraggy, {var: 1})
    }],
    3: [{
      species: Pokemon(P.Espeon, {var: 1})
    }, {
      species: Pokemon(P.Yanmega, {var: 2})
    }, {
      species: Pokemon(P.Scrafty, {var: 1})
    }]
  },
  'Pacific Islands': {
    1: [{
      species: Pokemon(P.Eevee, {var: 1})
    }, {
      species: Pokemon(P.Scyther, {var: 2})
    }, {
      species: Pokemon(P.Sigilyph, {var: 1})
    }],
    2: [{
      species: Pokemon(P.Flareon, {var: 1})
    }, {
      species: Pokemon(P.Scyther, {var: 2})
    }, {
      species: Pokemon(P.Sigilyph, {var: 1})
    }],
    3: [{
      species: Pokemon(P.Flareon, {var: 1})
    }, {
      species: Pokemon(P.Scizor, {var: 2})
    }, {
      species: Pokemon(P.Sigilyph, {var: 1})
    }]
  },
  'Australia / New Zealand': {
    1: [{
      species: Pokemon(P.Eevee, {var: 1})
    }, {
      species: Pokemon(P.Lickitung, {var: 2})
    }, {
      species: Pokemon(P.Drilbur, {var: 1})
    }],
    2: [{
      species: Pokemon(P.Glaceon, {var: 1})
    }, {
      species: Pokemon(P.Lickitung, {var: 2})
    }, {
      species: Pokemon(P.Drilbur, {var: 1})
    }],
    3: [{
      species: Pokemon(P.Glaceon, {var: 1})
    }, {
      species: Pokemon(P.Lickilicky, {var: 2})
    }, {
      species: Pokemon(P.Excadrill, {var: 1})
    }]
  },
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
    species: Pokemon(P.Mewtwo, {var: 1})
  }, {
    species: Pokemon(P.Mew, {var: 1})
  }, {
    species: Pokemon(P.Lugia, {var: 1})
  }, {
    species: Pokemon(P.Ho_Oh, {var: 1})
  }, {
    species: Pokemon(P.Celebi, {var: 1})
  }, {
    species: Pokemon(P.Regice, {var: 1})
  }, {
    species: Pokemon(P.Registeel, {var: 1})
  }, {
    species: Pokemon(P.Regirock, {var: 1})
  }, {
    species: Pokemon(P.Kyogre, {var: 1})
  }, {
    species: Pokemon(P.Groudon, {var: 1})
  }, {
    species: Pokemon(P.Rayquaza, {var: 1})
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
      species: Pokemon(P.Glameow, {var: 2})
    }],
    2: [{
      species: Pokemon(P.Glameow, {var: 2})
    }]
  },
  'Night': {
    1: [{
      species: Pokemon(P.Stunky, {var: 2})
    }],
    2: [{
      species: Pokemon(P.Stunky, {var: 2})
    }]
  }
}

// 3-4*
export const forecastBoss: {[key in WeatherType]: {[rating: number]: RaidBoss[]}} = {
  Cloudy: {
    3: [{
      species: Pokemon(P.Golett, {var: 1})
    }, {
      species: Pokemon(P.Misdreavus, {var: 2})
    }, {
      species: Pokemon(P.Haunter, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Golurk, {var: 1})
    }, {
      species: Pokemon(P.Mismagius, {var: 2})
    }, {
      species: Pokemon(P.Gengar, {var: 3})
    }]
  },
  'Diamond Dust': {
    3: [{
      species: Pokemon(P.Sealeo, {var: 1}),
    }, {
      species: Pokemon(P.Cubchoo, {var: 1})
    }, {
      species: Pokemon(P.Sneasel, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Walrein, {var: 1}),
    }, {
      species: Pokemon(P.Beartic, {var: 1})
    }, {
      species: Pokemon(P.Weavile, {var: 3})
    }],
  },
  Fog: {
    3: [{
      species: Pokemon(P.Dusclops, {var: 1})
    }, {
      species: Pokemon(P.Darumaka, {var: 1})
    }, {
      species: Pokemon(P.Drowzee, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Dusknoir, {var: 1})
    }, {
      species: Pokemon(P.Darmanitan, {form: 'zen', var: 1})
    }, {
      species: Pokemon(P.Hypno, {var: 3})
    }]
  },
  'Heat Wave': {
    3: [{
      species: Pokemon(P.Scyther, {var: 1})
    }, {
      species: Pokemon(P.Pansear, {var: 1})
    }, {
      species: Pokemon(P.Ponyta, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Scizor, {var: 1})
    }, {
      species: Pokemon(P.Simisear, {var: 1})
    }, {
      species: Pokemon(P.Rapidash, {var: 3})
    }]
  },
  Rain: {
    3: [{
      species: Pokemon(P.Panpour, {var: 1})
    }, {
      species: Pokemon(P.Slowpoke, {var: 2})
    }, {
      species: Pokemon(P.Krabby, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Simipour, {var: 1})
    }, {
      species: Pokemon(P.Slowking, {var: 2})
    }, {
      species: Pokemon(P.Kingler, {var: 3})
    }]
  },
  Sandstorm: {
    3: [{
      species: Pokemon(P.Nidorina, {var: 1})
    }, {
      species: Pokemon(P.Nidorino, {var: 1})
    }, {
      species: Pokemon(P.Stunfisk, {var: 1})
    }],
    4: [{
      species: Pokemon(P.Nidoqueen, {var: 1})
    }, {
      species: Pokemon(P.Nidoking, {var: 1})
    }, {
      species: Pokemon(P.Stunfisk, {var: 1})
    }],
  },
  Snow: {
    3: [{
      species: Pokemon(P.Sealeo, {var: 1}),
    }, {
      species: Pokemon(P.Cubchoo, {var: 1})
    }, {
      species: Pokemon(P.Sneasel, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Walrein, {var: 1}),
    }, {
      species: Pokemon(P.Beartic, {var: 1})
    }, {
      species: Pokemon(P.Weavile, {var: 3})
    }],
  },
  Thunderstorm: {
    3: [{
      species: Pokemon(P.Joltik, {var: 1})
    }, {
      species: Pokemon(P.Flaaffy, {var: 2})
    }, {
      species: Pokemon(P.Magneton, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Galvantula, {var: 1})
    }, {
      species: Pokemon(P.Ampharos, {var: 2})
    }, {
      species: Pokemon(P.Magnezone, {var: 3})
    }]
  },
  Sunny: {
    3: [{
      species: Pokemon(P.Paras, {var: 1})
    }, {
      species: Pokemon(P.Pansage, {var: 1})
    }, {
      species: Pokemon(P.Jigglypuff, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Parasect, {var: 1})
    }, {
      species: Pokemon(P.Simisage, {var: 1})
    }, {
      species: Pokemon(P.Wigglytuff, {var: 3})
    }]
  },
  Windy: {
    3: [{
      species: Pokemon(P.Emolga, {var: 1})
    }, {
      species: Pokemon(P.Hoothoot, {var: 2})
    }, {
      species: Pokemon(P.Pidgeotto, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Emolga, {var: 1})
    }, {
      species: Pokemon(P.Noctowl, {var: 2})
    }, {
      species: Pokemon(P.Pidgeot, {var: 3})
    }]
  },
}

// 2-4*
export const terrainBoss: {[key in TerrainType]: {[rating: number]: RaidBoss[]}} = {
  Bay: {
    2: [{
      species: Pokemon(P.Palpitoad, {var: 1})
    }, {
      species: Pokemon(P.Carvanha, {var: 2})
    }, {
      species: Pokemon(P.Slowpoke, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Palpitoad, {var: 1})
    }, {
      species: Pokemon(P.Sharpedo, {var: 2})
    }, {
      species: Pokemon(P.Slowbro, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Seismitoad, {var: 1})
    }, {
      species: Pokemon(P.Sharpedo, {var: 2})
    }, {
      species: Pokemon(P.Slowbro, {var: 3})
    }]
  },
  Beach: {
    2: [{
      species: Pokemon(P.Dwebble, {var: 1})
    }, {
      species: Pokemon(P.Poliwhirl, {var: 2})
    }, {
      species: Pokemon(P.Psyduck, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Dwebble, {var: 1})
    }, {
      species: Pokemon(P.Politoed, {var: 2})
    }, {
      species: Pokemon(P.Golduck, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Crustle, {var: 1})
    }, {
      species: Pokemon(P.Politoed, {var: 2})
    }, {
      species: Pokemon(P.Golduck, {var: 3})
    }]
  },
  Mountain: {
    2: [{
      species: Pokemon(P.Herdier, {var: 1})
    }, {
      species: Pokemon(P.Rhyhorn, {var: 2})
    }, {
      species: Pokemon(P.Cubone, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Herdier, {var: 1})
    }, {
      species: Pokemon(P.Rhydon, {var: 2})
    }, {
      species: Pokemon(P.Marowak, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Stoutland, {var: 1})
    }, {
      species: Pokemon(P.Rhyperior, {var: 2})
    }, {
      species: Pokemon(P.Marowak, {var: 3})
    }],
  },
  Tropical: {
    2: [{
      species: Pokemon(P.Swadloon, {var: 1})
    }, {
      species: Pokemon(P.Torkoal, {var: 2})
    }, {
      species: Pokemon(P.Exeggcute, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Swadloon, {var: 1})
    }, {
      species: Pokemon(P.Torkoal, {var: 2})
    }, {
      species: Pokemon(P.Exeggcute, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Leavanny, {var: 1})
    }, {
      species: Pokemon(P.Torkoal, {var: 2})
    }, {
      species: Pokemon(P.Exeggutor, {var: 3})
    }],
  },
  Rural: {
    2: [{
      species: Pokemon(P.Blitzle, {var: 1})
    }, {
      species: Pokemon(P.Teddiursa, {var: 2})
    }, {
      species: Pokemon(P.Ekans, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Blitzle, {var: 1})
    }, {
      species: Pokemon(P.Ursaring, {var: 2})
    }, {
      species: Pokemon(P.Arbok, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Zebstrika, {var: 1})
    }, {
      species: Pokemon(P.Ursaring, {var: 2})
    }, {
      species: Pokemon(P.Arbok, {var: 3})
    }],
  },
  Desert: {
    2: [{
      species: Pokemon(P.Krokorok, {var: 1})
    }, {
      species: Pokemon(P.Cacnea, {var: 2})
    }, {
      species: Pokemon(P.Diglett, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Krokorok, {var: 1})
    }, {
      species: Pokemon(P.Cacturne, {var: 2})
    }, {
      species: Pokemon(P.Dugtrio, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Krookodile, {var: 1})
    }, {
      species: Pokemon(P.Cacturne, {var: 2})
    }, {
      species: Pokemon(P.Dugtrio, {var: 3})
    }],
  },
  Grasslands: {
    2: [{
      species: Pokemon(P.Patrat, {var: 1})
    }, {
      species: Pokemon(P.Lickitung, {var: 2})
    }, {
      species: Pokemon(P.Doduo, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Patrat, {var: 1})
    }, {
      species: Pokemon(P.Lickilicky, {var: 2})
    }, {
      species: Pokemon(P.Dodrio, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Watchog, {var: 1})
    }, {
      species: Pokemon(P.Lickilicky, {var: 2})
    }, {
      species: Pokemon(P.Dodrio, {var: 3})
    }],
  },
  Gardens: {
    2: [{
      species: Pokemon(P.Tranquill, {var: 1})
    }, {
      species: Pokemon(P.Mr_Mime, {var: 2})
    }, {
      species: Pokemon(P.Venonat, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Tranquill, {var: 1})
    }, {
      species: Pokemon(P.Mr_Mime, {var: 2})
    }, {
      species: Pokemon(P.Venomoth, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Unfezant, {var: 1})
    }, {
      species: Pokemon(P.Mr_Mime, {var: 2})
    }, {
      species: Pokemon(P.Venomoth, {var: 3})
    }]
  },
  Forest: {
    2: [{
      species: Pokemon(P.Deerling, {form: 'summer', var: 1})
    }, {
      species: Pokemon(P.Deerling, {form: 'winter', var: 1})
    }, {
      species: Pokemon(P.Staravia, {var: 2})
    }, {
      species: Pokemon(P.Paras, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Deerling, {form: 'summer', var: 1})
    }, {
      species: Pokemon(P.Deerling, {form: 'winter', var: 1})
    }, {
      species: Pokemon(P.Staraptor, {var: 2})
    }, {
      species: Pokemon(P.Parasect, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Sawsbuck, {form: 'summer', var: 1})
    }, {
      species: Pokemon(P.Sawsbuck, {form: 'winter', var: 1})
    }, {
      species: Pokemon(P.Staraptor, {var: 2})
    }, {
      species: Pokemon(P.Parasect, {var: 3})
    }],
  },
  Urban: {
    2: [{
      species: Pokemon(P.Purrloin, {var: 1})
    }, {
      species: Pokemon(P.Grimer, {var: 2})
    }, {
      species: Pokemon(P.Koffing, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Purrloin, {var: 1})
    }, {
      species: Pokemon(P.Muk, {var: 2})
    }, {
      species: Pokemon(P.Koffing, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Liepard, {var: 1})
    }, {
      species: Pokemon(P.Muk, {var: 2})
    }, {
      species: Pokemon(P.Weezing, {var: 3})
    }]
  },
  Rainforest: {
    2: [{
      species: Pokemon(P.Whirlipede, {var: 1})
    }, {
      species: Pokemon(P.Cascoon, {var: 2})
    }, {
      species: Pokemon(P.Tangela, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Whirlipede, {var: 1})
    }, {
      species: Pokemon(P.Dustox, {var: 2})
    }, {
      species: Pokemon(P.Tangrowth, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Scolipede, {var: 1})
    }, {
      species: Pokemon(P.Dustox, {var: 2})
    }, {
      species: Pokemon(P.Tangrowth, {var: 3})
    }],
  },
  Oceanic: {
    2: [{
      species: Pokemon(P.Vanillish, {var: 1})
    }, {
      species: Pokemon(P.Clamperl, {var: 2})
    }, {
      species: Pokemon(P.Shellder, {var: 3})
    }],
    3: [{
      species: Pokemon(P.Vanillish, {var: 1})
    }, {
      species: Pokemon(P.Huntail, {var: 2})
    }, {
      species: Pokemon(P.Shellder, {var: 3})
    }],
    4: [{
      species: Pokemon(P.Vanilluxe, {var: 1})
    }, {
      species: Pokemon(P.Huntail, {var: 2})
    }, {
      species: Pokemon(P.Cloyster, {var: 3})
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
