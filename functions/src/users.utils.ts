import { Users } from "./db-types"
import { ItemId } from "../../shared/src/type-item"
import { ITEMS } from "../../shared/src/items-list"
import { BadgeId } from "../../shared/src/pokemon/types"
import { Badge } from "../../shared/src/badge3"
import { getAllPokemon } from "../../shared/src/badge-inflate"

export const hasItem = (user: Users.Doc, item: ItemId, count: number = 1) => {
  if (!ITEMS.hasOwnProperty(item)) {
    return false
  }
  if (!user.items.hasOwnProperty(item)) {
    return false
  }
  const itemValue = user.items[item]
  if (!itemValue) {
    return false
  }
  if (isNaN(itemValue) || itemValue < count) {
    return false
  }
  return true
}

/**
 * Verifies the user in question has the Pokemon. If there is an array provided,
 * it will check against every single Pokemon without replacement.
 */
export const hasPokemon = (user: Users.Doc, fnPkmn: BadgeId | BadgeId[]) => {
  const pkmn = Array.isArray(fnPkmn) ? fnPkmn : [fnPkmn]
  const badges = getAllPokemon(user)
  let res = true
  pkmn.forEach(p => {
    const i = badges.indexOf(p)
    if (i === -1) res = false
    badges.splice(i, 1) // Remove from array
  })
  return res
}

/**
 * Verifies the user in question has the Pokemon. If there is an array provided,
 * it will check against every single Pokemon without replacement. Throws.
 */
export const hasPokemonOrThrows = (user: Users.Doc, fnPkmn: BadgeId | BadgeId[]) => {
  const pkmn = Array.isArray(fnPkmn) ? fnPkmn : [fnPkmn]
  const badges = getAllPokemon(user)
  pkmn.forEach(p => {
    const i = badges.indexOf(p)
    if (i === -1) throw new Error(`User does not have ${p}.`)
    badges.splice(i, 1) // Remove from array
  })
  return true
}

export const awardItem = (user: Users.Doc, item: ItemId, count: number = 1) => {
  if (hasItem(user, item)) {
    user.items[item]! += count
  } else {
    user.items[item] = count
  }
}

/**
 * Inline addition of Pokemon from user's `pokemon` user doc.
 * @param user Database user object.
 * @param pkmn The Badge3 object to be added.
 * @param count The number of this Pokemon to add (default is 1).
 */
export const addPokemon = (user: Users.Doc, pkmn: Badge, count: number = 1) => {
  if (user.pokemon === undefined) {
    console.info('Creating user.pokemon map')
    user.pokemon = {}
  }
  const badge = pkmn.toString()
  if (badge in user.pokemon) {
    user.pokemon[badge] += count
  } else {
    user.pokemon[badge] = count
  }
}

/**
 * Inline removal of Pokemon from user's `pokemon` or `currentBadges` user doc.
 * @param user Database user object.
 * @param pkmn The Badge3 object to be removed.
 * @param count The number of this Pokemon to remove (default is 1).
 */
export const removePokemon = (user: Users.Doc, pkmn: Badge, count: number = 1) => {
  if (user.pokemon === undefined) {
    console.info('Creating user.pokemon map')
    user.pokemon = {}
  }
  const badge = pkmn.toString()
  if (badge in user.pokemon && user.pokemon[badge] >= count) {
    user.pokemon[badge] -= count
  } else if (user.currentBadges.includes(pkmn.toLegacyString())) {
    const legacy = pkmn.toLegacyString()
    const howMany = user.currentBadges.filter(x => x === legacy).length
    if (howMany < count) {
      throw new Error(`User ${user.ldap} does not have ${count} ${legacy}`)
    }
    for (let i = 0; i < count; i++) {
      // Prune each one
      const index = user.currentBadges.indexOf(legacy)
      if (index !== -1) { // <- This should never happen
        user.currentBadges.splice(index, 1)
      }
    }
  } else {
    throw new Error(`User ${user.ldap} does not have ${count} ${badge}`)
  }
}

export const calculateNetWorth = (user: Users.Doc) => {
  const {items} = user
  let netWorth = 0
  for (const [item, count] of Object.entries(items)) {
    if (!count) {
      continue
    }
    if (ITEMS[item] && !isNaN(count!)) {
      const itemEntry = ITEMS[item]
      netWorth += itemEntry.sell * (count as number)
    }
  }
  netWorth += items.pokeball || 0 // Add Poké Balls though they sell for 0
  netWorth += items.raidpass || 0 // Add Raid Passes though they sell for 0
  return netWorth
}
