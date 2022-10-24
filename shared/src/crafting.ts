import { assert } from '@fleker/gents'
import { Badge } from "./badge3"
import { calculateNetWorth } from "./events"
import { LegendaryQuest, requirePotw, requireType } from "./legendary-quests"
import { Users } from "./server-types"
import { ItemId } from "./items-list"
import * as P from './type-pokemon'

export interface Recipe {
  /** Required items */
  input: Partial<Record<ItemId, number>>
  /** Item you get in return */
  output: ItemId
  /** Whether you have this recipe unlocked */
  unlocked: LegendaryQuest
}

export const Recipes = {
  pokeball: assert<Recipe>({
    input: {
      tumblestone: 1,
      apricorn: 1, 
    },
    output: 'pokeball',
    unlocked: {
      hints: [],
    }
  }),
  greatball: assert<Recipe>({
    input: {
      tumblestone: 1,
      apricorn: 1,
      ironchunk: 1,
    },
    output: 'greatball',
    unlocked: {
      hints: [{
        completed: (r) => calculateNetWorth(r as unknown as Users.Doc) >= 2000,
        msg: 'Play more to win.'
      }, {
        completed: ({pokemon}) => {
          let sum = 0
          for (const [key, value] of Object.entries(pokemon)) {
            const badge = new Badge(key)
            if (badge.personality.pokeball === 'greatball') {
              sum += value
            }
          }
          return sum >= 50
        },
        msg: 'Catch more in Great Balls.'
      }],
    }
  }),
  ultraball: assert<Recipe>({
    input: {
      tumblestone: 1,
      apricorn: 1,
      ironchunk: 2,
    },
    output: 'ultraball',
    unlocked: {
      hints: [{
        completed: (r) => calculateNetWorth(r as unknown as Users.Doc) >= 4000,
        msg: 'Play more to win.'
      }, {
        completed: ({pokemon}) => {
          let sum = 0
          for (const [key, value] of Object.entries(pokemon)) {
            const badge = new Badge(key)
            if (badge.personality.pokeball === 'ultraball') {
              sum += value
            }
          }
          return sum >= 50
        },
        msg: 'Catch more in Ultra Balls.'
      }],
    }
  }),
  heavyball: assert<Recipe>({
    input: {
      tumblestone: 1,
      blackapricorn: 1,
    },
    output: 'heavyball',
    unlocked: {
      hints: [{
        completed: requirePotw([
          P.Snorlax, P.Gyarados, P.Onix, P.Graveler, P.Dragonite,
          P.Ursaring, P.Mantine, P.Pupitar, P.Hariyama,
        ]),
        msg: 'The Heavy Ball is able to catch Pokémon that are quite heavy.'
      }]
    }
  }),
  lureball: assert<Recipe>({
    input: {
      tumblestone: 1,
      blueapricorn: 1,
    },
    output: 'lureball',
    unlocked: {
      hints: [{
        completed: requirePotw([
          P.Goldeen, P.Magikarp, P.Totodile, P.Chinchou, P.Qwilfish,
          P.Corsola, P.Remoraid, P.Luvdisc
        ]),
        msg: 'The Lure Ball is able to catch Pokémon that are found in the water.'
      }]
    }
  }),
  friendball: assert<Recipe>({
    input: {
      tumblestone: 1,
      greenapricorn: 1,
    },
    output: 'friendball',
    unlocked: {
      hints: [{
        completed: requirePotw([
          P.Golbat, P.Eevee, P.Chansey, P.Pikachu, P.Clefairy, P.Jigglypuff,
          P.Togetic, P.Marill,
        ]),
        msg: 'The Friend Ball is able to catch Pokémon that will grow more friendly.'
      }]
    }
  }),
  loveball: assert<Recipe>({
    input: {
      tumblestone: 1,
      pinkapricorn: 1,
    },
    output: 'loveball',
    unlocked: {
      hints: [{
        completed: requirePotw([
          P.Nidoran_F, P.Nidoran_M, P.Tauros, P.Chansey, P.Jynx,
          P.Nidorina, P.Nidorino, P.Miltank, P.Ralts, P.Snorunt,
        ]),
        msg: 'The Love Ball is able to catch Pokémon that are lovable.'
      }]
    }
  }),
  levelball: assert<Recipe>({
    input: {
      tumblestone: 1,
      redapricorn: 1,
    },
    output: 'levelball',
    unlocked: {
      hints: [{
        completed: requirePotw([
          P.Butterfree, P.Beedrill, P.Furret, P.Noctowl, P.Ledian,
          P.Ariados, P.Quagsire, P.Flaaffy, P.Linoone,
        ]),
        msg: 'The Level Ball is able to catch Pokémon that are low level.'
      }]
    }
  }),
  fastball: assert<Recipe>({
    input: {
      tumblestone: 1,
      blueapricorn: 1,
    },
    output: 'fastball',
    unlocked: {
      hints: [{
        completed: requirePotw([
          P.Dugtrio, P.Persian, P.Kadabra, P.Rapidash, P.Electrode,
          P.Scyther, P.Jumpluff, P.Sneasel, P.Grovyle,
        ]),
        msg: 'The Fast Ball is able to catch Pokémon that gotta go fast.'
      }]
    }
  }),
  moonball: assert<Recipe>({
    input: {
      tumblestone: 1,
      yellowapricorn: 1,
    },
    output: 'moonball',
    unlocked: {
      hints: [{
        completed: requirePotw([
          P.Eevee, P.Nidorina, P.Nidorino, P.Clefairy, P.Jigglypuff,
          P.Murkrow, P.Sneasel, P.Houndour, P.Skitty,
        ]),
        msg: 'The Moon Ball is able to catch Pokémon that are connected to the moon.'
      }]
    }
  }),
  bluepokeblock: assert<Recipe>({
    input: {
      wiki: 4,
    },
    output: 'bluepokeblock',
    unlocked: {
      hints: [{
        completed: (r) => r.berryGrown > 100,
        msg: 'Grow a bunch of berries to improve your gardening skills.'
      }, {
        completed: (r) => r.hiddenItemsFound.includes('vJHZReab8dpsCgz6ixJy'),
        msg: 'Catch Pokémon from the Hoenn region.'
      }]
    }
  }),
  redpokeblock: assert<Recipe>({
    input: {
      tamato: 4,
    },
    output: 'redpokeblock',
    unlocked: {
      hints: [{
        completed: (r) => r.berryGrown > 100,
        msg: 'Grow a bunch of berries to improve your gardening skills.'
      }, {
        completed: (r) => r.hiddenItemsFound.includes('vJHZReab8dpsCgz6ixJy'),
        msg: 'Catch Pokémon from the Hoenn region.'
      }]
    }
  }),
  pinkpokeblock: assert<Recipe>({
    input: {
      mago: 4,
    },
    output: 'pinkpokeblock',
    unlocked: {
      hints: [{
        completed: (r) => r.berryGrown > 100,
        msg: 'Grow a bunch of berries to improve your gardening skills.'
      }, {
        completed: (r) => r.hiddenItemsFound.includes('vJHZReab8dpsCgz6ixJy'),
        msg: 'Catch Pokémon from the Hoenn region.'
      }]
    }
  }),
  greenpokeblock: assert<Recipe>({
    input: {
      aguav: 4,
    },
    output: 'greenpokeblock',
    unlocked: {
      hints: [{
        completed: (r) => r.berryGrown > 100,
        msg: 'Grow a bunch of berries to improve your gardening skills.'
      }, {
        completed: (r) => r.hiddenItemsFound.includes('vJHZReab8dpsCgz6ixJy'),
        msg: 'Catch Pokémon from the Hoenn region.'
      }]
    }
  }),
  yellowpokeblock: assert<Recipe>({
    input: {
      iapapa: 4,
    },
    output: 'yellowpokeblock',
    unlocked: {
      hints: [{
        completed: (r) => r.berryGrown > 100,
        msg: 'Grow a bunch of berries to improve your gardening skills.'
      }, {
        completed: (r) => r.hiddenItemsFound.includes('vJHZReab8dpsCgz6ixJy'),
        msg: 'Catch Pokémon from the Hoenn region.'
      }]
    }
  }),
  featherball: assert<Recipe>({
    input: {
      apricorn: 1,
      skytumblestone: 1,
    },
    output: 'featherball',
    unlocked: {
      hints: [{
        completed: requireType('Flying', 30),
        msg: 'Catch many Flying-type Pokémon.'
      }, {
        completed: requireType('Water', 30),
        msg: 'Catch many Water-type Pokémon.'
      }, {
        completed: requirePotw([
          P.Staraptor, P.Crobat, P.Togekiss, P.Magnezone, P.Honchkrow, P.Gyarados,
        ]),
        msg: 'Do you know of the great Flying Pokémon that once traversed the historic Sinnoh region?'
      }]
    }
  }),
  wingball: assert<Recipe>({
    input: {
      apricorn: 1,
      skytumblestone: 1,
      ironchunk: 1,
    },
    output: 'wingball',
    unlocked: {
      hints: [{
        completed: requireType('Flying', 75),
        msg: 'Catch many Flying-type Pokémon.'
      }, {
        completed: requireType('Water', 75),
        msg: 'Catch many Water-type Pokémon.'
      }, {
        completed: requirePotw([
          P.Staraptor, P.Crobat, P.Togekiss, P.Magnezone, P.Honchkrow, P.Gyarados,
        ]),
        msg: 'Do you know of the great Flying Pokémon that once traversed the historic Sinnoh region?'
      }]
    }
  }),
  jetball: assert<Recipe>({
    input: {
      apricorn: 1,
      skytumblestone: 1,
      ironchunk: 2,
    },
    output: 'jetball',
    unlocked: {
      hints: [{
        completed: requireType('Flying', 151),
        msg: 'Catch many Flying-type Pokémon.'
      }, {
        completed: requireType('Water', 151),
        msg: 'Catch many Water-type Pokémon.'
      }, {
        completed: requirePotw([
          P.Staraptor, P.Crobat, P.Togekiss, P.Magnezone, P.Honchkrow, P.Gyarados,
        ]),
        msg: 'Do you know of the great Flying Pokémon that once traversed the historic Sinnoh region?'
      }]
    }
  }),
  leadenball: assert<Recipe>({
    input: {
      apricorn: 1,
      blacktumblestone: 1,
      ironchunk: 1,
    },
    output: 'leadenball',
    unlocked: {
      hints: [{
        completed: requireType('Rock', 75),
        msg: 'Catch many Rock-type Pokémon.'
      }, {
        completed: requireType('Bug', 75),
        msg: 'Catch many Bug-type Pokémon.'
      }, {
        completed: requirePotw([
          P.Probopass, P.Bronzong, P.Golem, P.Avalugg, P.Garchomp, P.Sudowoodo, P.Glalie,
        ]),
        msg: 'Do you know of the great Pokémon that once lived beneath the historic Sinnoh region?'
      }]
    }
  }),
  gigatonball: assert<Recipe>({
    input: {
      apricorn: 1,
      blacktumblestone: 1,
      ironchunk: 2,
    },
    output: 'gigatonball',
    unlocked: {
      hints: [{
        completed: requireType('Rock', 151),
        msg: 'Catch many Rock-type Pokémon.'
      }, {
        completed: requireType('Bug', 151),
        msg: 'Catch many Bug-type Pokémon.'
      }, {
        completed: requirePotw([
          P.Probopass, P.Bronzong, P.Golem, P.Avalugg, P.Garchomp, P.Sudowoodo, P.Glalie,
        ]),
        msg: 'Do you know of the great Pokémon that once lived beneath the historic Sinnoh region?'
      }]
    }
  }),
  oldgateau: assert<Recipe>({
    input: {
      plumpbeans: 1,
      dazzlinghoney: 1,
      sootfootroot: 1,
      cakelurebase: 1,
    },
    output: 'oldgateau',
    unlocked: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes('drIVxbAeXnuVuWCYWTf5'),
        msg: 'Obtain the DPPt Catching Charm'
      }]
    }
  }),
  jubilifemuffin: assert<Recipe>({
    input: {
      heartygrains: 2,
      hopo: 2,
      razz: 1,
      cakelurebase: 1,
    },
    output: 'jubilifemuffin',
    unlocked: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes('drIVxbAeXnuVuWCYWTf5'),
        msg: 'Obtain the DPPt Catching Charm'
      }]
    }
  }),
  starpiece: assert<Recipe>({
    input: {
      stardust: 1,
      blueshard: 3,
      redshard: 3,
      greenshard: 3,
    },
    output: 'starpiece',
    unlocked: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes('drIVxbAeXnuVuWCYWTf5'),
        msg: 'Obtain the DPPt Catching Charm'
      }]
    }
  }),
  // TODO
  choicedumpling: assert<Recipe>({
    input: {
      casterfern: 3,
      direshroom: 1,
      swordcap: 1,
      heartygrains: 2,
    },
    output: 'choicedumpling',
    unlocked: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes('drIVxbAeXnuVuWCYWTf5'),
        msg: 'Obtain the DPPt Catching Charm'
      }, {
        completed: () => false,
        msg: 'Not ready yet'
      }]
    }
  }),
  swapsnack: assert<Recipe>({
    input: {
      candytruffle: 1,
      sootfootroot: 1,
      springymushroom: 1,
      hopo: 1,
    },
    output: 'swapsnack',
    unlocked: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes('drIVxbAeXnuVuWCYWTf5'),
        msg: 'Obtain the DPPt Catching Charm'
      }, {
        completed: () => false,
        msg: 'Not ready yet'
      }]
    }
  }),
  twicespicedradish: assert<Recipe>({
    input: {
      sandradish: 1,
      crunchysalt: 1,
      plumpbeans: 1,
      kingsleaf: 1,
    },
    output: 'twicespicedradish',
    unlocked: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes('drIVxbAeXnuVuWCYWTf5'),
        msg: 'Obtain the DPPt Catching Charm'
      }, {
        completed: () => false,
        msg: 'Not ready yet'
      }]
    }
  }),
  pokeshidoll: assert<Recipe>({
    input: {
      wood: 3,
    },
    output: 'pokeshidoll',
    unlocked: {
      hints: [{
        completed: (r) => r.hiddenItemsFound.includes('drIVxbAeXnuVuWCYWTf5'),
        msg: 'Obtain the DPPt Catching Charm'
      }]
    }
  }),
  // TODO Cooked items & Dolly
}

export type RecipeId = keyof typeof Recipes
