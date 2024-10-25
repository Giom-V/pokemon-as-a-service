/**
 * @fileoverview Represents a system to convert Pokemon names in readable
 * strings to `BadgeId`s.
 * 
 * @example
 * ```
 * Primarina¹ w/ leftovers
 * Umbreon¹ w/ leftovers
 * Probopass² w/ leftovers
 * Hippopotas¹ w/ leftovers
 * Munchlax v1 w/ leftovers
 * Stufful v3 w/ leftovers
 * (no) Stunky v3 w/ coin
 * (no) Giratina Origin v4 w/ lum
 * (no) Giratina Snowy v5
 * ```
 */

import {BadgeId, PokemonForm, PokemonDoc} from './pokemon/types'
import {datastore} from './pokemon'
import {ITEMS, ItemId} from './items-list'
import {Badge} from './badge3'

const stringRegex = new RegExp(`([A-z-\\s]+)(?:(?: v(\\d+))|([⁰¹²³⁴⁵⁶⁷⁸⁹]))(?: (?:w\\/ ([a-z-]+)))?`)
const superscripts = [
  '⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹',
  '¹⁰', '¹¹', '¹²', '¹³', '¹⁴',
]

function stringToBadge(label: string): [BadgeId, ItemId?] {
  const regRes = stringRegex.exec(label)
  if (regRes === null) {
    throw new Error(`Cannot parse string "${label}"`)
  }
  const [_, name, var1, var2, item] = regRes
  // console.debug(label, name, var1, var2, item)
  const nameSplit = name.split(' ') // This will break in very specific cases
  const basePkmn: [string, PokemonDoc] | undefined =
    Object.entries(datastore).find(x => x[1].species === nameSplit[0])
  if (!basePkmn) {
    throw Error(`Cannot find Pokemon ${nameSplit[0]} - "${label}"`)
  }
  const pkmn = Badge.fromLegacy(basePkmn[0])
  const nameToForm = nameSplit.slice(1).join('_').split('')
  if (nameToForm.length > 0) {
    nameToForm[0] = nameToForm[0].toLowerCase() // Lower-case first letter
    const form = nameToForm.join('') as PokemonForm
    // console.debug('pkmn form ', basePkmn[0], form)
    if (basePkmn[1].syncableForms && !basePkmn[1].syncableForms?.includes(form)) {
      throw Error(`Cannot find form ${form} for ${nameSplit[0]} - "${label}"`)
    }
    if (!basePkmn[1].syncableForms) {
      throw Error(`Cannot find form ${form} for ${nameSplit[0]} - "${label}"`)
    }
    pkmn.personality.form = form
  }
  if (var1) {
    const variant = parseInt(var1)
    if (!basePkmn[1].novelMoves?.length || basePkmn[1].novelMoves?.length <= variant) {
      throw new Error(`Pokemon ${nameSplit[0]} has no variant ${variant}`)
    }
    pkmn.personality.variant = variant
  }
  if (var2) {
    const variant = superscripts.indexOf(var2)
    if (!basePkmn[1].novelMoves?.length || basePkmn[1].novelMoves?.length <= variant) {
      throw new Error(`Pokemon ${nameSplit[0]} has no variant ${variant}`)
    }
    pkmn.personality.variant = variant
  }
  if (item !== undefined && ITEMS[item] === undefined) {
    throw new Error(`Cannot find item ${item}`)
  }
  return [pkmn.toLegacyString(), item as ItemId]
}

export default stringToBadge
