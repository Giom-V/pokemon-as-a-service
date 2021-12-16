import { BadgeId } from "./pokemon/types";

export type TPokemon = {[b in BadgeId]?: number}

/**
 * Converts the new Pokemon collection map into a legacy-supported array of
 * Pokemon. This will be useful for more quickly supporting existing functions.
 * @param pkmn Map of Pokemon and their counts
 * @returns An array of your Pokemon badges, rolled out.
 */
export default function inflate(pkmn?: TPokemon): BadgeId[] | undefined {
  if (!pkmn) return undefined
  const currentBadges: BadgeId[] = []
  for (const [badgeId, count] of Object.entries(pkmn)) {
    for (let i = 0; i < count; i++) {
      currentBadges.push(badgeId as BadgeId)
    }
  }
  return currentBadges
}
