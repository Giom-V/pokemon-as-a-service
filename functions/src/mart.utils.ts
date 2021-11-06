import { UserItems } from "./db-types"
import { ItemId } from "./../../shared/src/type-item"

export function getMaxItemsToBuy(playerItems: UserItems, item: ItemId, toBuy: number, maxItems?: number): number {
  if (!maxItems) {
    return toBuy
  }
  const ownedItems = playerItems[item] || 0
  return Math.max(Math.min(maxItems - ownedItems, toBuy), 0)
}
