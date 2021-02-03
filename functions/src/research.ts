import { BadgeId } from "./type-pokemon";
import * as P from './type-pokemon'
import * as Pkmn from './pokemon'
import * as Sprite from './sprites'
import { ItemId } from "./type-item";
import { Type } from "./pokemon/types";

export interface ResearchParams {
  capturedPokemon?: BadgeId
  item?: ItemId
}

export interface ResearchQuest {
  title: string
  steps: number
  prize: ItemId[]
  icon: string
  completedStep: (params: ResearchParams) => boolean
}

const PRIZES_SIMPLE: ItemId[] = [
  'premierball'
]

export const CATCH3: ResearchQuest = {
  title: 'Catch 3 Pokémon',
  steps: 3,
  icon: Sprite.item('pokeball'),
  prize: PRIZES_SIMPLE,
  completedStep: ({capturedPokemon}) => {
    return capturedPokemon !== undefined
  },
}
export const CATCH_GREAT: ResearchQuest = {
  title: 'Catch a Pokémon with a Great Ball',
  steps: 1,
  icon: Sprite.item('greatball'),
  prize: PRIZES_SIMPLE,
  completedStep: ({item}) => {
    return item === 'greatball'
  },
}

export const CATCHERPIE: ResearchQuest = {
  title: 'Catch a Caterpie',
  steps: 1,
  icon: Sprite.pkmn(P.Caterpie),
  prize: PRIZES_SIMPLE,
  completedStep: ({capturedPokemon}) => {
    return capturedPokemon === P.Caterpie
  },
}

function catchSpecificType(type: Type, _: BadgeId): ResearchQuest {
  return {
    title: `Catch a ${type}-type Pokémon`,
    steps: 1,
    icon: Sprite.item('premierball'),
    prize: PRIZES_SIMPLE,
    completedStep: ({capturedPokemon}) => {
      const pkmn = Pkmn.get(capturedPokemon)
      return pkmn.type1 === type || pkmn.type2 === type
    }
  }
}

export const CATCH_BUG = catchSpecificType('Bug', P.Wurmple)
export const CATCH_DARK = catchSpecificType('Dark', P.Poochyena)
export const CATCH_ELECTRIC = catchSpecificType('Electric', P.Electrike)
export const CATCH_FIRE = catchSpecificType('Fire', P.Torchic)
export const CATCH_FLYING = catchSpecificType('Flying', P.Taillow)
export const CATCH_GRASS = catchSpecificType('Grass', P.Treecko)
export const CATCH_NORMAL = catchSpecificType('Normal', P.Zigzagoon)
export const CATCH_POISON = catchSpecificType('Poison', P.Gulpin)
export const CATCH_WATER = catchSpecificType('Water', P.Mudkip)

// Makes it easy to get one at random, also allows for retiring/too soon quests
// Maybe one day have specially timed research (one week)
// Maybe one day have advanced research based on number completed
export const ACTIVE_RESEARCH = [
  'CATCH3', 'CATCHERPIE', 'CATCH_GREAT',
  'CATCH_BUG', 'CATCH_DARK', 'CATCH_FLYING',
  'CATCH_NORMAL', 'CATCH_ELECTRIC', 'CATCH_POISON',
  'CATCH_FIRE', 'CATCH_GRASS', 'CATCH_WATER'
]

// export const CATCH_SNOW (location is in function only)
