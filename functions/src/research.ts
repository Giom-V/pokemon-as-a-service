import { BadgeId } from "./type-pokemon";
import * as P from './type-pokemon'
import * as Pkmn from './pokemon'
import * as Sprite from './sprites'
import { ItemId } from "./type-item";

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
  title: 'Catch 3 Pokemon',
  steps: 3,
  icon: Sprite.item('pokeball'),
  prize: PRIZES_SIMPLE,
  completedStep: ({capturedPokemon}) => {
    return capturedPokemon !== undefined
  },
}
export const CATCH_GREAT: ResearchQuest = {
  title: 'Catch a Pokemon with a Great Ball',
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

export const CATCH_FIRE: ResearchQuest = {
  title: 'Catch a Fire-type Pokemon',
  steps: 1,
  icon: Sprite.pkmn(P.Torchic),
  prize: PRIZES_SIMPLE,
  completedStep: ({capturedPokemon}) => {
    const pkmn = Pkmn.get(capturedPokemon)
    return pkmn.type1 === 'Fire' || pkmn.type2 === 'Fire'
  }
}

export const CATCH_GRASS: ResearchQuest = {
  title: 'Catch a Grass-type Pokemon',
  steps: 1,
  icon: Sprite.pkmn(P.Treecko),
  prize: PRIZES_SIMPLE,
  completedStep: ({capturedPokemon}) => {
    const pkmn = Pkmn.get(capturedPokemon)
    return pkmn.type1 === 'Grass' || pkmn.type2 === 'Grass'
  }
}

export const CATCH_WATER: ResearchQuest = {
  title: 'Catch a Water-type Pokemon',
  steps: 1,
  icon: Sprite.pkmn(P.Mudkip),
  prize: PRIZES_SIMPLE,
  completedStep: ({capturedPokemon}) => {
    const pkmn = Pkmn.get(capturedPokemon)
    return pkmn.type1 === 'Water' || pkmn.type2 === 'Water'
  }
}

// TODO At least four more

// Makes it easy to get one at random, also allows for retiring/too soon quests
// Maybe one day have specially timed research (one week)
// Maybe one day have advanced research based on number completed
export const ACTIVE_RESEARCH = [
  'CATCH3', 'CATCHERPIE', 'CATCH_GREAT',
  'CATCH_FIRE', 'CATCH_GRASS', 'CATCH_WATER'
]

// export const CATCH_SNOW (location is in function only)
