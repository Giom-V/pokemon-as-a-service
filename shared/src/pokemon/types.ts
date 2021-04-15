import { PokemonForm } from "../badge"
import { Tier } from "../battle-tiers"
import { CanBeShiny } from "../shiny"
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
  /**
   * List of forms this Pokémon can have. Used to determine form when
   * breeding. They also appear in the Pokédex.
   */
  forms?: PokemonForm[]
  /**
   * Other valid forms this may have but cannot breed. Used for syncing badges.
   */
  syncableForms?: PokemonForm[]
  /**
   * Optional list of genders. Randomly selected. Ratios can be specified
   * by setting more of one gender than the other.
   */
  gender?: PokemonGender[]
  /**
   * Current shiny availability.
   */
  shiny?: CanBeShiny
  /**
   * List of tiers this Pokémon is eligible to compete in.
   */
  tiers?: Tier[]
  /**
   * Gift given when Pokémon is released. Poké Ball is implied at default.
   */
  release?: 'greatball' | 'ultraball'
}

export type PokemonData = {[id: string]: PokemonDoc}

export const generalTms: MoveId[] = ['Protect', 'Swagger', 'Secret Power', 'Facade', 'Snore']
export const finalTms: MoveId[] = [...generalTms, 'Hyper Beam', 'Giga Impact']
