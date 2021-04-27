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

/**
 * Represents a particular research quest for Professor Birch.
 */
export interface ResearchQuest {
  title: string
  steps: number
  prize: ItemId[]
  icon: string
  level: number
  active: boolean
  completedStep: (params: ResearchParams) => boolean
}

const LEVEL = {
  L1: 0,
  L2: 30,
  L3: 60,
  L4: 90,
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
    active: true,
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
    active: true,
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
    active: true,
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
    active: true,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Caterpie
    },
  },
  SAFARI: {
    title: 'Catch 5 Normal-type Pokémon',
    steps: 5,
    icon: Sprite.item('safariball'),
    prize: ['safariball'],
    level: LEVEL.L1,
    active: true,
    completedStep: ({capturedPokemon}) => {
      const pkmn = Pkmn.get(capturedPokemon)
      return pkmn.type1 === 'Normal' || pkmn.type2 === 'Normal'
    },
  },
  KINGSROCK: {
    title: 'Catch 5 Poliwhirl or Slowpoke',
    steps: 5,
    icon: Sprite.item('kingsrock'),
    prize: ['kingsrock'],
    level: LEVEL.L2,
    active: true,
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
    active: true,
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
    active: true,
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
    active: true,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Porygon
    }
  },
  BUGCATCHER: {
    title: 'Catch 5 Bug-type Pokémon',
    steps: 5,
    icon: Sprite.item('competitionball'),
    prize: ['competitionball'],
    level: LEVEL.L2,
    active: true,
    completedStep: ({capturedPokemon}) => {
      const pkmn = Pkmn.get(capturedPokemon)
      return pkmn.type1 === 'Bug' || pkmn.type2 === 'Bug'
    }
  },
  VITAMIN1: {
    title: 'Catch 5 Fighting-type Pokémon',
    steps: 5,
    icon: Sprite.item('protein'),
    prize: ['protein'],
    level: LEVEL.L2,
    active: true,
    completedStep: ({capturedPokemon}) => {
      const pkmn = Pkmn.get(capturedPokemon)
      return pkmn.type1 === 'Fighting' || pkmn.type2 === 'Fighting'
    }
  },
  VITAMIN2: {
    title: 'Catch 5 Fighting-type Pokémon',
    steps: 5,
    icon: Sprite.item('iron'),
    prize: ['iron'],
    level: LEVEL.L2,
    active: true,
    completedStep: ({capturedPokemon}) => {
      const pkmn = Pkmn.get(capturedPokemon)
      return pkmn.type1 === 'Fighting' || pkmn.type2 === 'Fighting'
    }
  },
  VITAMIN3: {
    title: 'Catch 5 Fighting-type Pokémon',
    steps: 5,
    icon: Sprite.item('carbos'),
    prize: ['carbos'],
    level: LEVEL.L2,
    active: true,
    completedStep: ({capturedPokemon}) => {
      const pkmn = Pkmn.get(capturedPokemon)
      return pkmn.type1 === 'Fighting' || pkmn.type2 === 'Fighting'
    }
  },
  MOON: {
    title: 'Catch 3 moon Pokémon',
    steps: 3,
    icon: Sprite.item('moonstone'),
    prize: ['moonstone'],
    level: LEVEL.L3,
    active: true,
    completedStep: ({capturedPokemon}) => {
      return [
        P.Clefairy, P.Jigglypuff, P.Nidorino, P.Nidorina, P.Lunatone, P.Skitty
      ].includes(capturedPokemon)
    }
  },
  SUN: {
    title: 'Catch 3 sun Pokémon',
    steps: 3,
    icon: Sprite.item('sunstone'),
    prize: ['sunstone'],
    level: LEVEL.L3,
    active: true,
    completedStep: ({capturedPokemon}) => {
      return [
        P.Gloom, P.Sunkern, P.Solrock,
      ].includes(capturedPokemon)
    }
  },
  DUSK: {
    title: 'Catch 10 Dark-type Pokémon',
    steps: 10,
    icon: Sprite.item('duskstone'),
    prize: ['duskstone'],
    level: LEVEL.L4,
    active: true,
    completedStep: ({capturedPokemon}) => {
      const pkmn = Pkmn.get(capturedPokemon)
      return pkmn.type1 === 'Dark' || pkmn.type2 === 'Dark'
    }
  },
  DAWN: {
    title: 'Catch 10 Fairy-type Pokémon',
    steps: 10,
    icon: Sprite.item('dawnstone'),
    prize: ['dawnstone'],
    level: LEVEL.L4,
    active: true,
    completedStep: ({capturedPokemon}) => {
      const pkmn = Pkmn.get(capturedPokemon)
      return pkmn.type1 === 'Fairy' || pkmn.type2 === 'Fairy'
    }
  },
  ELECTABUZZ: {
    title: 'Catch 10 Electabuzz',
    steps: 10,
    icon: Sprite.item('electirizer'),
    prize: ['electirizer'],
    level: LEVEL.L4,
    active: true,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Electabuzz
    }
  },
  MAGMAR: {
    title: 'Catch 10 Magmar',
    steps: 10,
    icon: Sprite.item('magmarizer'),
    prize: ['magmarizer'],
    level: LEVEL.L4,
    active: true,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Magmar
    }
  },
  DUSCLOPS: {
    title: 'Catch 10 Duskull or Dusclops',
    steps: 10,
    icon: Sprite.item('reapercloth'),
    prize: ['reapercloth'],
    level: LEVEL.L4,
    active: true,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Dusclops ||
        capturedPokemon === P.Duskull
    }
  },
  RHYDON: {
    title: 'Catch 10 Rhyhorn or Rhydon',
    steps: 10,
    icon: Sprite.item('protector'),
    prize: ['protector'],
    level: LEVEL.L4,
    active: true,
    completedStep: ({capturedPokemon}) => {
      return capturedPokemon === P.Rhyhorn ||
        capturedPokemon === P.Rhydon
    }
  },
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
  CATCH_ROCK: catchSpecificType('Rock', LEVEL.L3),
  CATCH_GROUND: catchSpecificType('Ground', LEVEL.L3),
  CATCH_PSYCHIC: catchSpecificType('Psychic', LEVEL.L3),
  CATCH_ICE: catchSpecificType('Ice', LEVEL.L3),
  CATCH_STEEL: catchSpecificType('Steel', LEVEL.L3),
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
