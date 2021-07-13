import { Tier } from "../battle-tiers"
import { CanBeShiny } from "../shiny"
import { MoveId } from "../type-move"
import * as P from '../type-pokemon'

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

export type PokemonForm = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' |
  'i' | 'j' | 'k' | 'l' | 'm' | 'n' | 'o' | 'p' | 'q' | 'r' | 's' | 't' | 'u' |
  'v' | 'w' | 'x' | 'y' | 'z' | '?' | '!' | 'sunny' | 'rainy' | 'snowy' |
  'attack' | 'defense' | 'speed' | 'plant' | 'sandy' | 'trash' |
  'overcast' | 'sunshine' | 'westsea' | 'eastsea' | 'altered' | 'origin' | 'land' | 'sky' |
  'fan' | 'frost' | 'heat' | 'mow' | 'wash' |
  'redstripe' | 'bluestripe' | 'zen' | 'spring' | 'summer' | 'autumn' | 'winter'

export const pokemonForms = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h',
  'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u',
  'v', 'w', 'x', 'y', 'z', '?', '!', 'sunny', 'rainy', 'snowy',
  'attack', 'defense', 'speed', 'plant', 'sandy', 'trash',
  'overcast', 'sunshine', 'westsea', 'eastsea', 'altered', 'origin', 'land', 'sky',
  'fan', 'frost', 'heat', 'mow', 'wash',
  'redstripe', 'bluestripe', 'zen', 'spring', 'summer', 'autumn', 'winter']

// type BadgePartShiny = `-shiny` | ''
// type BadgePartForm = `-${PokemonForm}` | ''
// type BadgePartVariant = '-var0' | '-var1' | '-var2' | '-var3' | ''
// type BadgePartGender = '-male' | '-female' | ''

/**
 * Expression produces a union type that is too complex to represent.
 */
// type N = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'
// export type BadgeId = `potw-${N}${N}${N}${BadgePartForm}${BadgePartGender}${BadgePartShiny}${BadgePartVariant}`
// export type BadgeId = `potw-${number}` | `potw-${number}-${string}`
// export type BadgeId = `potw-${N}${N}${N}${BadgePartVariant}${BadgePartGender}${BadgePartShiny}`
// export type BadgeId = `potw-${N}${N}${N}${N}`
export type BadgeId = P.BadgeId
