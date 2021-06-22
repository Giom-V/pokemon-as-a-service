import { Users } from "./db-types"
import { ItemId } from "./shared/type-item"
import { ITEMS } from "./shared/items-list"

export const hasItem = (user: Users.Doc, item: ItemId, count: number = 1) => {
  if (!ITEMS.hasOwnProperty(item)) {
    return false
  }
  if (!user.items.hasOwnProperty(item)) {
    return false
  }
  if (isNaN(user.items[item]) || user.items[item] < count) {
    return false
  }
  return true
}

export const awardItem = (user: Users.Doc, item: ItemId, count: number = 1) => {
  if (hasItem(user, item)) {
    user.items[item] += count
  } else {
    user.items[item] = count
  }
}

export const calculateNetWorth = (user: Users.Doc) => {
  const {items} = user
  let netWorth = 0
  for (const [item, count] of Object.entries(items)) {
    if (ITEMS[item] && !isNaN(count)) {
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
