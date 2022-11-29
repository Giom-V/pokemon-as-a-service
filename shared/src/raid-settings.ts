import { SHINY_CHARM } from "./quests"
import { ItemId } from "./items-list"
import { potentialPrizes } from "./raid-prizes"
import { requireItem, Requirements } from "./legendary-quests"

/**
 * Start within ~3 days!
 */
export const EXPIRY_TIME = 1000 * 60 * 60 * 24 * 3.25
export const EXPIRY_TIME_11S = 1000 * 60 * 60 * 24 * 7.25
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
  /** Default number of prizes to obtain */
  prizeCount: number
  /**
   * List of potential prizes that you may get from winning in common/uncommon/rare pools.
   */
  // prizes: [ItemId[], ItemId[], ItemId[]]
  prizes: ItemId[]
  /**
   * Specifies eligibility to create one of these raids,
   * but does not apply to joining one.
   */
  eligible?: (quest: Requirements) => boolean
  /** If true, raid hosts can change raid boss after creation. */
  canWish: boolean
  /** Total number of MS for this raid to exist before closing. */
  expires: number
}

export const raidBattleSettings: SharedRaidSetting[] = [
  // 0-Star
  {
    maxMembers: 1,
    wishes: 0,
    cost: 0,
    prizes: potentialPrizes[0],
    prizeCount: 0,
    canWish: true,
    expires: EXPIRY_TIME,
  },
  // 1-Star
  {
    maxMembers: 4,
    wishes: 1,
    cost: 1,
    prizes: potentialPrizes[1],
    prizeCount: 4,
    canWish: true,
    expires: EXPIRY_TIME,
  },
  // 2-Star
  {
    maxMembers: 8,
    wishes: 2,
    cost: 1,
    prizes: potentialPrizes[2],
    prizeCount: 4,
    canWish: true,
    expires: EXPIRY_TIME,
  },
  // 3-Star
  {
    maxMembers: 12,
    wishes: 3,
    cost: 2,
    prizes: potentialPrizes[3],
    prizeCount: 5,
    canWish: true,
    expires: EXPIRY_TIME,
  },
  // 4-Star
  {
    maxMembers: 16,
    wishes: 4,
    cost: 2,
    prizes: potentialPrizes[4],
    prizeCount: 5,
    canWish: true,
    expires: EXPIRY_TIME,
  },
  // 5-Star
  {
    maxMembers: 20,
    wishes: 5,
    cost: 3,
    prizes: potentialPrizes[5],
    prizeCount: 5,
    canWish: true,
    expires: EXPIRY_TIME,
  },
  // 6-Star
  {
    maxMembers: 24,
    wishes: 5,
    cost: 3,
    prizes: potentialPrizes[6],
    prizeCount: 6,
    canWish: false,
    expires: EXPIRY_TIME,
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
    prizeCount: 5,
    canWish: true,
    expires: EXPIRY_TIME,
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
    prizeCount: 6,
    canWish: true,
    expires: EXPIRY_TIME,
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
    prizeCount: 6,
    canWish: true,
    expires: EXPIRY_TIME,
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
    prizeCount: 7,
    canWish: true,
    expires: EXPIRY_TIME,
  },
  // 11-Star (Voyage Raids)
  {
    eligible: () => false, // Users are preset and cannot change.
    maxMembers: 4,
    wishes: 0, // Cannot wish.
    cost: 0, // Cannot join.
    prizes: potentialPrizes[1], // A lot of prizes will be pulled
    prizeCount: 7,
    canWish: false,
    expires: EXPIRY_TIME_11S,
  },
]
