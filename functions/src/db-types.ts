import { Type } from "./pokemon/types"
import { ItemId } from "./type-item"
import { WeatherType } from "./locations-list"
import { BadgeId } from "./type-pokemon"

export type UserItems = {[key in ItemId]?: number}

export interface UserDoc {
  battleBoxRecord?: number[] // Deprecated
  battleStadiumRecord?: number[]
  currentBadges: string[]
  items: UserItems,
  eggs: EggDoc[]
  hiddenItemsFound: string[]
  lastPokeball: Date | number
  lastRaidDate?: number
  raidRecord?: number[]
  lastBattleStadiumDate?: number
  lastDayCareDate?: number
  location?: string // For locations
  ldap: string
  pokedex?: {
    kanto: number
    johto: number
    hoenn: number
    sinnoh: number
    unova: number
    kalos: number
    alola: number
    lost: number
    galar: number
  }
  releasedBadges?: string[] // Deprecated
  releasedTimes?: number[] // Deprecated
  settings?: {
    pokeindex: boolean
    union: boolean
    disableRealtime: boolean
    disableSyncTeams: boolean
  }
  // For research
  researchCurrent?: {[research: string]: number}
  researchCompleted?: number
  researchLastClaim?: number // Timestamp
  // Related to private trades
  trainersTraded?: number
  // Notifications - v1
  notifications?: Notification[]
  // Berry Farming
  /**
   * Total number of berries planted.
   */
  berryGrown?: number
  /**
   * Total number of plots upgrades owned.
   */
  berryPlots?: number
  /**
   * Array of active berry plots.
   */
  berryPlanted?: BerryPlot[]
  /**
   * A counter of strikes this account has accumulated.
   */
  strikes?: number
}

export interface EggDoc {
  hatch?: number
  species: string
}

export interface ReleasedDoc {
  count: number
  releasedBadges: string[]
  releasedTime?: number
}

export type HiddenItemDoc = DowseEncounterDoc | DowseItemDoc | DowseEggDoc | MysteryGiftItemDoc
  | UnownDoc

interface DowsingHiddenItem {
  active: boolean
  badge: string
  ldaps: string[]
  keyItem: boolean
  noShare: boolean
}

export interface DowseEncounterDoc extends DowsingHiddenItem {
  encounter: string
}

export interface DowseItemDoc extends DowsingHiddenItem {
  item: string
}

export interface DowseEggDoc extends DowsingHiddenItem {
  egg: string
}

export interface MysteryGiftItemDoc {
  encounter: string
  mystery: boolean
}

export interface UnownDoc {
  unown: true
}

export interface RadioQuizDoc {
  answer: string
  correct: number
  options: string[]
  question: string
  wrong: number
}

export interface PokemonDoc {
  species: string
  abilityName?: string
  type1: Type
  type2?: Type
  hp: number
  attack: number
  defense: number
  spAttack: number
  spDefense: number
  speed: number
  move: string | string[]
  moveSupport?: string
  moveTMs?: string[]
}

export interface DbRaid {
  host: string
  players?: {
    [userId: string]: {
      ldap: string
      species: string
      ready: boolean
      item?: string
      tank?: boolean
    }
  },
  playerList: string[],
  timestamp: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp
  timestampLastUpdated: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp
  boss: string
  rating: number
  result?: number
  location: string
  locationLabel: string
  locationWeather: WeatherType
  isPublic: boolean
  log?: string
  state: number
  shinyCharm?: boolean
  prizes?: {
    [userId: string]: string[]
  }
  claimUsers?: string[]
  matchState?: {
    playerHps: number[]
    opponentHps: number[]
  }
}

interface DbTradeRoomParticipant {
  id: string
  ldap: string
  hiddenItems: string[]
  offerSpecies?: BadgeId
  offerItem?: ItemId
  offerConfirmed: boolean
}

export interface DbTradeRoom {
  host: DbTradeRoomParticipant
  player?: DbTradeRoomParticipant
  active: boolean
  timestamp: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp
}

export type NotificationType =
  'GTS_COMPLETE' |
  'RAID_RESET' |
  'RAID_COMPLETE' |
  'RAID_EXPIRE'

export interface Notification {
  msg: string
  link: string
  timestamp: number
  cat: NotificationType
}

export type BasicBerryPlot = {
  /**
   * Timestamp when berry was planted.
   */
  [berry in ItemId]?: number
}

export type BerryPlot = BasicBerryPlot & {
  /**
   * Item ID for attached fertilizer, if applicable.
   */
  fertilizer?: ItemId
}
