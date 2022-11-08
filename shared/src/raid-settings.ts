import { SHINY_CHARM } from "./quests"
import { ItemId } from "./items-list"
import { potentialPrizes } from "./raid-prizes"
import { requireItem, Requirements } from "./legendary-quests"

/**
 * Start within ~3 days!
 */
export const EXPIRY_TIME = 1000 * 60 * 60 * 24 * 3.25
export const NEAR_EXPIRY_TIME = 1000 * 60 * 60 * 24 * 2

export interface SharedRaidSetting {
  maxMembers: number
  /**
   * Number of wishing pieces needed.
   */
  wishes: number
  /**
   * Cost in number of raid passes.
   */
  cost: number
  /**
   * List of potential prizes that you may get from winning.
   */
  prizes: ItemId[]
  /**
   * Specifies eligibility to create one of these raids,
   * but does not apply to joining one.
   */
  eligible?: (quest: Requirements) => boolean
  canWish: boolean
}

export const raidBattleSettings: SharedRaidSetting[] = [
  // 0-Star
  {
    maxMembers: 1,
    wishes: 0,
    cost: 0,
    prizes: potentialPrizes[0],
    canWish: true,
  },
  // 1-Star
  {
    maxMembers: 4,
    wishes: 1,
    cost: 1,
    prizes: potentialPrizes[1],
    canWish: true,
  },
  // 2-Star
  {
    maxMembers: 8,
    wishes: 2,
    cost: 1,
    prizes: potentialPrizes[2],
    canWish: true,
  },
  // 3-Star
  {
    maxMembers: 12,
    wishes: 3,
    cost: 2,
    prizes: potentialPrizes[3],
    canWish: true,
  },
  // 4-Star
  {
    maxMembers: 16,
    wishes: 4,
    cost: 2,
    prizes: potentialPrizes[4],
    canWish: true,
  },
  // 5-Star
  {
    maxMembers: 20,
    wishes: 5,
    cost: 3,
    prizes: potentialPrizes[5],
    canWish: true,
  },
  // 6-Star
  {
    maxMembers: 24,
    wishes: 5,
    cost: 3,
    prizes: potentialPrizes[6],
    canWish: false,
  },
  // 7-Star (Tiny Raids)
  {
    /**
     * Requires more than 50 raid victories
     */
    eligible: (quest) => quest.raidRecord && quest.raidRecord[1] > 50,
    maxMembers: 4,
    wishes: 2,
    cost: 2,
    prizes: potentialPrizes[7],
    canWish: true,
  },
  // 8-Star (Expert Raids)
  {
    /**
     * Requires the shiny charm to be able to create these raids.
     */
    eligible: (quest) => quest.hiddenItemsFound.includes(SHINY_CHARM),
    maxMembers: 4,
    wishes: 2,
    cost: 2,
    prizes: potentialPrizes[8],
    canWish: true,
  },
  // 9-Star (Grand Underground Raids)
  {
    /**
     * Requires the explorer kit to be able to create these raids.
     */
    eligible: requireItem('explorerkit'),
    maxMembers: 4,
    wishes: 2,
    cost: 2,
    prizes: potentialPrizes[9],
    canWish: true,
  },
  // 10-Star (Legendary Raids)
  {
    /**
     * Requires the enigma stone to be able to create these raids.
     */
    eligible: requireItem('enigmastone'),
    maxMembers: 4,
    wishes: 2,
    cost: 2,
    prizes: potentialPrizes[10],
    canWish: true,
  },
  // 11-Star (Voyage Raids)
  {
    eligible: () => false, // Users are preset and cannot change.
    maxMembers: 4,
    wishes: 0, // Cannot wish.
    cost: 0, // Cannot join.
    prizes: potentialPrizes[1], // A lot of prizes will be pulled
    canWish: false,
  },
]
