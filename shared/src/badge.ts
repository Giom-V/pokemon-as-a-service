import * as Pkmn from './pokemon'
import { BadgeId, PokemonGender } from './pokemon/types'

/**
 * @deprecated Use pokemon/types.
 */
export type PokemonForm = '' | 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' |
  'i' | 'j' | 'k' | 'l' | 'm' | 'n' | 'o' | 'p' | 'q' | 'r' | 's' | 't' | 'u' |
  'v' | 'w' | 'x' | 'y' | 'z' | '?' | '!' | 'sunny' | 'rainy' | 'snowy' |
  'attack' | 'defense' | 'speed' | 'plant' | 'sandy' | 'trash' |
  'overcast' | 'sunshine' | 'westsea' | 'eastsea' | 'altered' | 'origin' | 'land' | 'sky' |
  'fan' | 'frost' | 'heat' | 'mow' | 'wash' |
  'redstripe' | 'bluestripe' | 'zen' | 'spring' | 'summer' | 'autumn' | 'winter'

/**
 * @deprecated Use pokemon/types.
 */
export const pokemonForms = ['', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h',
  'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u',
  'v', 'w', 'x', 'y', 'z', '?', '!', 'sunny', 'rainy', 'snowy',
  'attack', 'defense', 'speed', 'plant', 'sandy', 'trash',
  'overcast', 'sunshine', 'westsea', 'eastsea', 'altered', 'origin', 'land', 'sky',
  'fan', 'frost', 'heat', 'mow', 'wash',
  'redstripe', 'bluestripe', 'zen', 'spring', 'summer', 'autumn', 'winter']

/**
 * @deprecated Use badge2.
 */
export interface IBadge {
  id: number
  form: PokemonForm
  gender: PokemonGender
  shiny: boolean
  variant?: number
}

interface PokemonParts {
  gender?: PokemonGender,
  form?: PokemonForm
  var?: 0 | 1 | 2 | 3
  shiny?: boolean
}

/**
 * @deprecated Use badge2.
 */
export function Pokemon(id: BadgeId, other: PokemonParts) {
  const pkmn = Badge.toBadge(id)
  pkmn.gender = other.gender||''
  pkmn.variant = other.var
  pkmn.shiny = other.shiny||false
  if (other.form) {
    pkmn.form = other.form
  }
  return Badge.toString(pkmn)
}

/**
 * Abstraction of a Pokemon badge and static methods within.
 * @deprecated Use badge2.
 */
export class Badge implements IBadge {
  id: number
  form: PokemonForm
  gender: 'male' | 'female' | ''
  shiny: boolean
  variant?: number

  static toBadge(badgeString: string): IBadge {
    const [potw, id, ...params] = badgeString.split('-')
    const badge: IBadge = {
      id: parseInt(id),
      form: params.filter(param => { 
        return param !== 'shiny'
            && param !== 'male'
            && param !== 'female'
            && param.substring(0, 3) !== 'var'
      })[0] as PokemonForm || '',
      gender: params.includes('male') ? 'male' : params.includes('female') ? 'female' : '',
      shiny: params.includes('shiny'),
    }
    const variations = params.filter(param => { 
      return param.substring(0, 3) === 'var'
    })[0]
    if (variations) {
      badge.variant = parseInt(variations.substring(3)) // "var0" -> 0
    }
    return badge
  }

  static toLabel(key: string) {
    const species = Pkmn.get(key)
    if (!species) {
      return undefined
    }
    const badge = Badge.toBadge(key)
    let res = Pkmn.get(key)!.species
    if (badge.form && pokemonForms.includes(badge.form)) {
      res += ' ' + badge.form.substring(0,1).toUpperCase() + badge.form.substring(1)
    }
    if (badge.variant !== undefined) {
      const superscripts = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹']
      res += `${superscripts[badge.variant]}`
    }
    if (badge.gender === 'male') res += ' Male'
    if (badge.gender === 'female') res += ' Female'
    if (badge.shiny) res += ' (Shiny)'
    return res
  }

  static toSimpleString(badge: string): BadgeId {
    // potw-201-a
    // ^^^^^^^^
    return badge.substring(0, 8) as BadgeId
  }

  static toString(badge: IBadge): BadgeId {
    const string = `potw-${badge.id.toString().padStart(3, '0')}`
      + (badge.form ? `-${badge.form}` : '')
      + (badge.gender ? `-${badge.gender}` : '')
      + (badge.shiny ? `-shiny` : '')
      + (badge.variant !== undefined ? `-var${badge.variant}` : '')
    return string as BadgeId
  }

  static toSprite(id: string) {
    const badge = Badge.toBadge(id)
    // Encode to support `potw-201-?`
    return encodeURIComponent(`potw-${badge.id.toString().padStart(3, '0')}`
    + (badge.form ? `-${badge.form}` : '')
    + (badge.gender ? `-${badge.gender}` : '')
    + (badge.shiny ? `-shiny` : ''))
  }

  static containsSpecies(badgeList: string[], speciesString: string): boolean {
    const species = Badge.toBadge(speciesString)
    for (const badgeString of badgeList) {
      const badge = Badge.toBadge(badgeString)
      if (badge.id === species.id) {
        return true
      }
    }
    return false
  }

  static containsExactSpecies(badgeList: string[], speciesString: string) {
    return Badge.exactSpecies(badgeList, speciesString).length > 0
  }

  static indexOfSpecies(badgeList: string[], speciesString: string): number {
    const species = Badge.toBadge(speciesString)
    for (let i = 0; i < badgeList.length; i++) {
      const badgeString = badgeList[i]
      const badge = Badge.toBadge(badgeString)
      if (badge.id === species.id) {
        return i
      }
    }
    return -1
  }

  /**
   * Prefers exact searches but will be fuzzy
   * @param badgeList Player collection of Pokemon
   * @param speciesString Species to match
   * @returns List of indices
   */
  static exactSpecies(badgeList: string[], speciesString: string): number[] {
    const count: number[] = []
    const species = Badge.toBadge(speciesString)
    badgeList.forEach((badgeString, index) => {
      const badge = Badge.toBadge(badgeString)
      if (species.form.length > 0 && species.form !== badge.form) {
        return
      }
      if (species.variant !== undefined && species.variant !== badge.variant) {
        return
      }
      if (species.gender !== '' && species.gender !== badge.gender) {
        return
      }
      if (!badge.shiny && species.shiny) {
        return
      }
      if (species.id === badge.id) {
        if (species.gender === badge.gender) {
          count.push(index)
          return
        }
        if (species.gender === '') {
          count.push(index)
          return
        }
      }
      if (speciesString === Badge.toSimpleString(badgeString)) {
        count.push(index)
        return
      }
      if (speciesString === badgeString) {
        count.push(index)
        return
      }
    })
    return count
  }

  /**
   * Basically the same but without gender.
   * FIXME: AAAHHH there are too many similar functions
   * @param badgeList
   * @param speciesString 
   * @returns Array of valid indicies
   */
  static exactSpecies2(badgeList: string[], speciesString: string): number[] {
    const count: number[] = []
    const species = Badge.toBadge(speciesString)
    badgeList.forEach((badgeString, index) => {
      const badge = Badge.toBadge(badgeString)
      if (species.form.length > 0 && species.form !== badge.form) {
        return
      }
      if (species.variant !== undefined && species.variant !== badge.variant) {
        return
      }
      if (species.id === badge.id && species.shiny === badge.shiny) {
        count.push(index)
      }
      if (speciesString === Badge.toSimpleString(badgeString)) {
        count.push(index)
        return
      }
      if (speciesString === badgeString) {
        count.push(index)
        return
      }
    })
    return count
  }

  static indexOfExactSpecies(badgeList: string[], speciesString: string): number {
    const speciesIndices = Badge.exactSpecies(badgeList, speciesString)
    if (speciesIndices.length) {
      return speciesIndices[0]
    }
    return -1
  }

  static countOfSpecies(badgeList: string[], speciesString: string): number {
    let count = 0
    const species = Badge.toBadge(speciesString)
    for (let i = 0; i < badgeList.length; i++) {
      const badgeString = badgeList[i]
      const badge = Badge.toBadge(badgeString)
      if (badge.id === species.id) {
        count++
      }
    }
    return count
  }

  static countOfExactSpecies(badgeList, speciesString) {
    return Badge.exactSpecies(badgeList, speciesString).length
  }

  static setOfSpecies(badgeList, speciesString) {
    const set = new Set();
    for (let i = 0; i < badgeList.length; i++) {
      const badgeString = badgeList[i]
      if (speciesString === badgeString) {
        set.add(badgeString)
      }
      if (speciesString === Badge.toSimpleString(badgeString)) {
        set.add(badgeString)
      }
    }
    return [...set]
  }

  static setOfExactSpecies(badgeList, speciesString) {
    const set = new Set();
    const exactSpecies = Badge.exactSpecies(badgeList, speciesString)
    for (let i = 0; i < exactSpecies.length; i++) {
      set.add(badgeList[exactSpecies[i]])
    }
    return [...set]
  }
}