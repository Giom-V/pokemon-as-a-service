import { UserItems } from "./db-types"
import { ItemId } from "./type-item"

export function getMaxItemsToBuy(playerItems: UserItems, item: ItemId, toBuy: number, maxItems?: number): number {
  if (!maxItems) {
    return toBuy
  }
  return Math.max(Math.min(maxItems - playerItems[item], toBuy), 0)
}
