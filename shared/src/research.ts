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
  level: number
  completedStep: (params: ResearchParams) => boolean
}

const LEVEL = {
  L1: 0,
  L2: 30,
}

const PRIZES_SIMPLE: ItemId[] = [
  'premierball'
]

function catchSpecificType(type: Type, level: number): ResearchQuest {
  return {
    title: `Catch a ${type}-type Pokémon`,
    steps: 1,
    icon: Sprite.item('premierball'),
    prize: PRIZES_SIMPLE,
    level,
    completedStep: ({capturedPokemon}) => {
      const pkmn = Pkmn.get(capturedPokemon)
      return pkmn.type1 === type || pkmn.type2 === type
    }
  }
}

const QUEST_CAPTURE: Record<string, ResearchQuest> = {
  CATCH3: {
    title: 'Catch 3 Pokémon',
    steps: 3,
    icon: Sprite.item('pokeball'),
    prize: PRIZES_SIMPLE,
    level: LEVEL.L1,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon !== undefined
    },
  },
  CATCH_GREAT: {
    title: 'Catch a Pokémon with a Great Ball',
    steps: 1,
    icon: Sprite.item('greatball'),
    prize: PRIZES_SIMPLE,
    level: LEVEL.L1,
    completedStep: ({item}) => {
      return item === 'greatball'
    },
  },
}

const QUEST_POKEMON: Record<string, ResearchQuest> = {
  CATCHERPIE: {
    title: 'Catch a Caterpie',
    steps: 1,
    icon: Sprite.pkmn(P.Caterpie),
    prize: PRIZES_SIMPLE,
    level: LEVEL.L1,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Caterpie
    },
  },
  KINGSROCK: {
    title: 'Catch 5 Poliwhirl or Slowpoke',
    steps: 5,
    icon: Sprite.item('kingsrock'),
    prize: ['kingsrock'],
    level: LEVEL.L2,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Poliwhirl ||
        capturedPokemon === P.Slowpoke
    }
  },
  METALCOAT: {
    title: 'Catch 5 Onix or Scyther',
    steps: 5,
    icon: Sprite.item('metalcoat'),
    prize: ['metalcoat'],
    level: LEVEL.L2,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Onix ||
        capturedPokemon === P.Scyther
    }
  },
  DRAGONSCALE: {
    title: 'Catch 5 Horsea or Seadra',
    steps: 5,
    icon: Sprite.item('dragonscale'),
    prize: ['dragonscale'],
    level: LEVEL.L2,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Horsea ||
        capturedPokemon === P.Seadra
    }
  },
  UPGRADE: {
    title: 'Catch 5 Porygon',
    steps: 5,
    icon: Sprite.item('upgrade'),
    prize: ['upgrade'],
    level: LEVEL.L2,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Porygon
    }
  }
}

export const QUEST_TYPE: Record<string, ResearchQuest> = {
  CATCH_BUG: catchSpecificType('Bug', LEVEL.L1),
  CATCH_DARK: catchSpecificType('Dark', LEVEL.L1),
  CATCH_ELECTRIC: catchSpecificType('Electric', LEVEL.L1),
  CATCH_FIRE: catchSpecificType('Fire', LEVEL.L1),
  CATCH_FLYING: catchSpecificType('Flying', LEVEL.L1),
  CATCH_GRASS: catchSpecificType('Grass', LEVEL.L1),
  CATCH_NORMAL: catchSpecificType('Normal', LEVEL.L1),
  CATCH_POISON: catchSpecificType('Poison', LEVEL.L1),
  CATCH_WATER: catchSpecificType('Water', LEVEL.L1),
}

export const ACTIVE_RESEARCH = {
  ...QUEST_CAPTURE,
  ...QUEST_POKEMON,
  ...QUEST_TYPE
}

// Makes it easy to get one at random, also allows for retiring/too soon quests
// Maybe one day have specially timed research (one week)
// Maybe one day have advanced research based on number completed

// export const CATCH_SNOW (location is in function only)
