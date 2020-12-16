import { PokemonForm } from "../badge"
import { MoveId } from "../type-move"

export type Type = 'Bug' | 'Normal' | 'Fighting' | 'Flying' | 'Fire' | 'Poison' | 'Fairy' | 'Ghost' |
    'Psychic' | 'Dark' | 'Dragon' | 'Steel' | 'Water' | 'Grass' | 'Ice' | 'Electric' |
    'Ground' | 'Rock' | 'Status'

export type EggGroup = 'Monster' | 'Water 1' | 'Bug' | 'Flying' | 'Field' | 'Fairy' | 'Grass'
    | 'Human-Like' | 'Water 3' | 'Mineral' | 'Amorphous' | 'Water 2' | 'Ditto' | 'Dragon'
    | 'Undiscovered'

export type PokemonGender = 'male' | 'female' | ''

export interface PokemonDoc {
  species: string
  pokedex: string
  abilityName?: string
  type1: Type
  type2?: Type
  hp: number
  attack: number
  defense: number
  spAttack: number
  spDefense: number
  speed: number
  move: MoveId | MoveId[]
  moveSupport?: MoveId[]
  moveTMs: MoveId[]
  moveAll?: MoveId[]
  // For variations
  novelMoves?: MoveId[][]
  // Day Care
  eggBase?: string | string[]
  eggGroup?: EggGroup | EggGroup[]
  levelAt?: number
  levelTo?: string | string[]
  // Other metadata
  forms?: PokemonForm[]
  gender?: PokemonGender[]
}

export type PokemonData = {[id: string]: PokemonDoc}

export const generalTms: MoveId[] = ['Protect', 'Swagger', 'Secret Power', 'Facade', 'Snore']
export const finalTms: MoveId[] = [...generalTms, 'Hyper Beam', 'Giga Impact']
