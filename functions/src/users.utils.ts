import { Users } from "./db-types"
import { ItemId } from "./shared/type-item"
import { ITEMS } from "./shared/items-list"
import { BadgeId } from "./shared/pokemon/types"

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
 * it will check against every single Pokemon without replacement. Throws.
 */
export const hasPokemon = (user: Users.Doc, fnPkmn: BadgeId | BadgeId[]) => {
  const pkmn = Array.isArray(fnPkmn) ? fnPkmn : [fnPkmn]
  const badges = [...user.currentBadges]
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

export const calculateNetWorth = (user: Users.Doc) => {
  const {items} = user
  let netWorth = 0
  for (const [item, count] of Object.entries(items)) {
    if (!count) {
      console.warn(`${item} has no user value`)
    }
    if (ITEMS[item] && !isNaN(count!)) {
      const itemEntry = ITEMS[item]
      netWorth += itemEntry.sell * (count as number)
    } else {
      console.warn(`${item} is priceless!`)
    }
  }
  netWorth += items.pokeball || 0 // Add Poké Balls though they sell for 0
  netWorth += items.raidpass || 0 // Add Raid Passes though they sell for 0
  return netWorth
}
