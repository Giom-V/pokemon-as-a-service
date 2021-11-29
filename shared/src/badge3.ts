import { convert, toBase10, toBase16, toBase64 } from './baseconv'
import { Globe } from './locations-list'
import * as Pkmn from './pokemon'
import { BadgeId, PokemonForm, pokemonForms, PokemonGender } from './pokemon/types'
import { PokeballArr, PokeballId } from './type-item'
import { locationArray, LocationId } from './type-location'

export interface Personality {
  pokeball: PokeballId
  variant?: number
  gender: 'male' | 'female' | ''
  shiny: boolean
  affectionate: boolean
  form?: PokemonForm
  location: LocationId
  /**
   * Optional field to store any details while
   * debugging the parsers. Do not expect this to
   * stay.
   */
  debug?: any
}

export function toPersonality(personality64: string, id: number): Personality {
  const personality16 = toBase16(personality64)
  // Breaks up the personality into base16 strings, where every 2 characters is one byte
  // Byte 1
  const byte1 = personality16.substring(0, 2)
  const number1 = parseInt(byte1, 16)
  // | FUTURE (3) | POKEBALL (5) |
  const pokeballIndex = number1 & 31 // Apply mask
  const pokeball = PokeballArr[pokeballIndex]
  // Byte 2
  const byte2 = personality16.substring(2, 4)
  const number2 = parseInt(byte2, 16)
  // | VARIANT (4) | GENDER (2) | SHINY (1) | AFFECTIONATE (1) |
  const variantId = (number2 & 240) >> 4 // Apply mask
  const variant = (() => {
    if (variantId === 15) return undefined
    return variantId
  })()
  const genderId = (number2 & 12) >> 2 // Apply mask
  const gender = (() => {
    if (genderId === 3) return 'female'
    if (genderId === 2) return 'male'
    return ''
  })()
  const shiny = (number2 & 2) >> 1 === 1
  const affectionate = (number2 & 1) === 1
  // Byte 3 - Form
  const byte3 = personality16.substring(4, 6)
  const number3 = parseInt(byte3, 16)
  const formIndex = (() => {
    if (number3 === 255) return undefined
    return number3
  })()
  const form = (() => {
    if (formIndex !== undefined) {
      // Do datastore lookup to get forms on base
      const pkmn = Pkmn.get(`potw-${id}`)!
      if (!pkmn.syncableForms) return undefined
      return pkmn.syncableForms![formIndex]
    }
    return undefined
  })()
  // Byte 4 - Location
  const byte4 = personality16.substring(6, 8)
  const number4 = parseInt(byte4, 16)
  const location = locationArray[number4]

  return {
    pokeball: pokeball as PokeballId,
    variant,
    gender,
    shiny,
    affectionate,
    form,
    location: location as LocationId,
    debug: {
      byte1, byte2, byte3, byte4,
      number1, number2, number3, number4,
      formIndex, variantId,
    }
  }
}

export function fromPersonality(personality: Personality, id: number): string {
  // Byte 1
  const byte1 = (() => {
    const ballIndex = PokeballArr.indexOf(personality.pokeball)
    return ballIndex
  })().toString(16).padStart(2, '0')
  const byte2 = (() => {
    let variant = 15
    if (personality.variant !== undefined) {
      variant = personality.variant
    }
    let gender = 0
    if (personality.gender === 'male') {
      gender = 2
    }
    if (personality.gender === 'female') {
      gender = 3
    }
    const shiny = personality.shiny ? 1 : 0
    const affection = personality.affectionate ? 1 : 0
    return variant << 4 | gender << 2 | shiny << 1 | affection
  })().toString(16).padStart(2, '0')
  const byte3 = (() => {
    if (personality.form) {
      const pkmn = Pkmn.get(`potw-${id}`)!
      return pkmn.syncableForms!.indexOf(personality.form)
    }
    return 255
  })().toString(16).padStart(2, '0')
  const byte4 = (() => {
    return locationArray.indexOf(personality.location)
  })().toString(16).padStart(2, '0')
  // return byte2
  return toBase64((byte1 + byte2 + byte3 + byte4).toUpperCase())
}

type Tag = 'FAVORITE' | 'BUDDY' | 'BATTLE' |
  'RELEASE' | 'TRADE' | 'BREED'

// Once this is in production, these tags need to be fixed. They can change
// up until this point.
export const DEFAULT_TAGS: Tag[] = [
  'FAVORITE',
  'BUDDY',
  'BATTLE',
  'RELEASE',
  'TRADE',
  'BREED',
]

export function toDefaultTags(tagStr: string) {
  // Only capture first set
  const tags64 = tagStr.substring(0, 1)
  const tags10 = toBase10(tags64)
  const defaultTags: Tag[] = []
  if (tags10 & 32) defaultTags.push('BREED')
  if (tags10 & 16) defaultTags.push('TRADE')
  if (tags10 &  8) defaultTags.push('RELEASE')
  if (tags10 &  4) defaultTags.push('BATTLE')
  if (tags10 &  2) defaultTags.push('BUDDY')
  if (tags10 &  1) defaultTags.push('FAVORITE')
  return defaultTags
}

export function fromDefaultTags(tagArr: Tag[]) {
  let defaultTags = 0
  if (tagArr.includes('BREED'))    defaultTags += 32
  if (tagArr.includes('TRADE'))    defaultTags += 16
  if (tagArr.includes('RELEASE'))  defaultTags += 8
  if (tagArr.includes('BATTLE'))   defaultTags += 4
  if (tagArr.includes('BUDDY'))    defaultTags += 2
  if (tagArr.includes('FAVORITE')) defaultTags += 1
  return toBase64(defaultTags.toString(16).padStart(2, '0').toUpperCase())
}

export function toTags(tagStr: string) {
  // Capture everything after first
  const tags: number[] = []
  for (let i = 1; i < tagStr.length; i++) {
    tags.push(toBase10(tagStr.substr(i, 1)))
  }
  return tags
}

export function fromTags(tagArr: number[]) {
  let tag64 = ''
  tagArr.forEach(n => {
    tag64 += toBase64(n.toString(16).padStart(2, '0').toUpperCase())
  })
  return tag64
}

/**
 * Constructs serailized Pokemon badge.
 * @param id Basic Badge ID for the Pokemon.
 * @param personality JSON representation of its personality.
 * @param defaultTags List of default tags
 * @param tags List of tag indicies
 * @returns String serialization of Pokemon badge.
 */
 export function Pokemon(id: BadgeId, personality: Personality, defaultTags?: Tag[], tags?: number[]): BadgeId {
  const pkmn = new Badge(id)
  pkmn.personality = personality
  if (defaultTags) {
    pkmn.defaultTags = defaultTags
  }
  if (tags) {
    pkmn.tags = tags
  }
  return pkmn.toString() as BadgeId
}

export class Badge {
  id: number
  personality: Personality
  // Tags
  defaultTags: Tag[]
  tags: number[] /* Tag indicies */

  constructor(badgeString: BadgeId | string) {
    if (typeof badgeString !== 'string') return
    const [id, personality, tags] = badgeString.split('#')
    this.id = toBase10(id)
    if (personality) {
      this.personality = toPersonality(personality, this.id)
    }
    if (tags) {
      this.defaultTags = toDefaultTags(tags)
      this.tags = toTags(tags)
    }
  }

  /**
   * Returns visual label for this badge.
   * @returns User-friendly representation of badge.
   */
   toLabel() {
    const dbRes = Pkmn.get(`potw-${this.id}`)
    if (!dbRes) {
      return undefined
    }
    let res = dbRes.species
    const {form, gender, shiny, variant} = this.personality
    if (form && dbRes.syncableForms!.includes(form)) {
      res += ' ' + form.substring(0,1).toUpperCase() + form.substring(1)
    }
    if (variant !== undefined) {
      const superscripts = [
        '⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹',
        '¹⁰', '¹¹', '¹²', '¹³', '¹⁴',
      ]
      res += `${superscripts[variant]}`
    }
    if (gender === 'male') res += ' ♂'
    if (gender === 'female') res += ' ♀'
    if (shiny) res += '✨'
    return res
  }

  toString() {
    const id64 = toBase64(this.id.toString(16).toUpperCase())
    const personality64 = fromPersonality(this.personality, this.id)
    let defaultTags64 = ''
    if (this.defaultTags) {
      defaultTags64 = fromDefaultTags(this.defaultTags)
    }
    let tags64 = ''
    if (this.tags) {
      tags64 = fromTags(this.tags)
    }
    if (defaultTags64 === '' && tags64 === '') {
      return `${id64}#${personality64}`
    }
    return `${id64}#${personality64}#${defaultTags64}${tags64}`
  }
}
