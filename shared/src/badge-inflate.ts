import { BadgeId } from "./pokemon/types";
import {Badge} from './badge3'

export type TPokemon = {[b in BadgeId]?: number}

export interface User {
  currentBadges: BadgeId[]
  pokemon?: TPokemon
}

/**
 * Converts the new Pokemon collection map into a legacy-supported array of
 * Pokemon. This will be useful for more quickly supporting existing functions.
 * @param pkmn Map of Pokemon and their counts
 * @returns An array of your Pokemon badges, rolled out.
 */
export function inflate(pkmn?: TPokemon): BadgeId[] | undefined {
  if (!pkmn) return undefined
  const currentBadges: BadgeId[] = []
  for (const [badgeId, count] of Object.entries(pkmn)) {
    // Fix to '2' because that's the max you'd need
    // at any given time (daycare).
    // If we let this go to its full value of `count`
    for (let i = 0; i < Math.min(count, 2); i++) {
      currentBadges.push(badgeId as BadgeId)  
    }
  }
  return currentBadges
}

/**
 * Obtains all user Pokemon in a single array regardless of field name.
 * @param user A User Doc object
 * @returns Merged array of badges in legacy format
 */
export function getAllPokemon(user: User) {
  const badges = [...user.currentBadges]
  if (user.pokemon) {
    const inflatedPkmn = inflate(user.pokemon)!.map(p =>
        new Badge(p).toLegacyString())
    badges.push(...inflatedPkmn)
  }
  return badges
}

/**
 * Serializes array of badges to the new mappings
 * @param arr Array of legacy badge IDs
 * @returns Map of new format badges
 */
export function arrayToMap(arr: BadgeId[]): TPokemon {
  const map: TPokemon = {}
  arr.forEach(p => {
    const b = Badge.fromLegacy(p).toString()
    if (map[b]) map[b]!++
    else map[b] = 1
  })
  return map
}
