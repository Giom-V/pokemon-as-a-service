/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-namespace */
import { PokemonId, Type } from "../../shared/src/pokemon/types"
import { ItemId } from "../../shared/src/items-list"
import { WeatherType, LocationId } from "../../shared/src/locations-list"
import { BadgeId } from '../../shared/src/pokemon/types';
import { Tier } from "../../shared/src/battle-tiers"
import { Notification, NotificationValue } from "../../shared/src/server-types";
import * as Server from "../../shared/src/server-types";
import {FieldValue} from '@google-cloud/firestore'

export function updateableUser(user: Users.Doc) {
  return user as Users.DbDoc // Naive type transfer
}

export type BerryPlot = Server.BerryPlot

export namespace Users {
  export type Items = {[item in ItemId]?: number}

  export type Doc = Server.Users.Doc
  export type Egg = Server.Users.Egg

  // A version of Users.Doc which includes FieldValues
  export type DbDocx = Server.Users.Doc & {
    /**
     * Map of Pokemon the user has available and how many of them.
     */
    pokemon: Partial<Record<PokemonId, number|FieldValue>>
    /**
     * Map of obtained items and their count.
     */
    items: Partial<Record<ItemId, number|FieldValue>>,
    /**
     * Array of active hidden items the user has fonud.
     */
    hiddenItemsFound: string[] | FieldValue
    /**
     * Record of current research tasks and their progress.
     */
    researchCurrent?: Record<string, number|FieldValue>
    /**
     * Count of research tasks completed.
     */
    researchCompleted?: number|FieldValue
    /**
     * Count of trainers the player has traded with in prviate trades.
     */
    trainersTraded?: number|FieldValue
    /**
     * Count of trades made in the GTS.
     */
    gtsTraded?: number|FieldValue
    /**
     * Active notifications for player
     */
    notifications?: Notification[]|FieldValue
    /**
     * Total number of berries planted.
     */
    berryGrown?: number|FieldValue
    /**
     * Count of number of times move tutor was used.
     */
    moveTutors: number|FieldValue
    /**
     * Count of items crafted.
     */
    itemsCrafted?: number|FieldValue
    /**
     * A 5-item reverse queue to store recent places traveled.
     * This is used for Souvenirs, so will be updated in the catch function.
     */
    lastLocations?: LocationId[]|FieldValue
    voyagesCompleted?: number|FieldValue
    evolutionCount?: number|FieldValue
    restorationCount?: number|FieldValue
    formChangeCount?: number|FieldValue
    // Custom moma badges that the user may have, which we need to sync
    momaBadges?: string[]|FieldValue
  }

  /**
   * Users doc but with FieldValues. Used for sets/updates.
   */
  export interface DbDoc {
    /**
     * Player battle record X-wins-losses-ties.
     * @deprecated
     */
    battleBoxRecord?: number[]
    /**
     * Player battle record X-wins-losses-ties.
     */
    battleStadiumRecord: number[]
    // battleStadiumRecord: [0, number, number, number]
    /**
     * Map of Pokemon the user has available and how many of them.
     */
    pokemon: Partial<Record<PokemonId, number>>
    /**
     * Map of obtained items and their count.
     */
    items: Items,
    /**
     * Array of eggs currently being handled.
     */
    eggs: Egg[]
    /**
     * Array of active hidden items the user has fonud.
     */
    hiddenItemsFound: string[]
    /**
     * Basically set when the player starts.
     */
    lastPokeball: Date | number
    /**
     * Last timestamp the user created a raid.
     */
    lastRaidDate?: number
    /**
     * Player raid record X-wins-losses-ties.
     */
    // raidRecord: [0, number, number, number]
    raidRecord: number[]
    /**
     * Map of raids relevant to the user right now.
     */
    raidActive?: Record<string, {
      boss: BadgeId,
      rating: number,
      reason: string,
    }>
    /**
     * Timestamp of last time battle was conducted.
     */
    lastBattleStadiumDate?: number
    /**
     * Timestamp of last time daycare was used.
     */
    lastDayCareDate?: number
    /**
     * Timestamp of last time user history was requested.
     */
    lastHistoryRequest?: number
    /**
     * Count of the number of eggs created from daycare, public or private.
     */
    eggsLaid: number
    /**
     * The location ID the player is currently at.
     */
    location: LocationId
    /**
     * Player LDAP (@google.com)
     */
    ldap: string
    /**
     * Count of registered Pokemon in Pokedex per-region
     */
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
    /**
     * @deprecated
     */
    releasedBadges?: string[] // Deprecated
    /**
     * @deprecated
     */
    releasedTimes?: number[] // Deprecated
    /**
     * Game settings
     */
    settings: {
      /**
       * Sort by Pokedex number instead of catch order.
       */
      pokeindex: boolean
      /**
       * Enables mystery gift.
       */
      union: boolean
      /**
       * Turn off realtime updates on client.
       */
      disableRealtime: boolean
      /**
       * Do not sync badges to Teams page.
       */
      disableSyncTeams: boolean
      /**
       * Specifies the syncing options to your Teams page.
       */
      teamsSync?: 'ALL' | 'SHINY' | 'LEGENDARY' | 'SHINY_LEGENDARY' | 'RARE' | 'FAVORITE' | 'NONE'
      /**
       * Theme value.
       */
      theme: 'light' | 'dark' | 'default'
      /**
       * Use CEL
       */
      flagSearch2?: boolean
      /**
       * Enable tagging of Pokemon.
       */
      flagTag?: boolean,
      notification: NotificationValue,
    }
    /**
     * Record of current research tasks and their progress.
     */
    researchCurrent?: Record<string, number>
    /**
     * Count of research tasks completed.
     */
    researchCompleted?: number
    /**
     * Timestamp of the last time research was claimed.
     */
    researchLastClaim?: number
    /**
     * Count of trainers the player has traded with in prviate trades.
     */
    trainersTraded?: number
    /**
     * Count of trades made in the GTS.
     */
    gtsTraded?: number
    /**
     * Active notifications for player
     */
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
    berryPlanted?: (BerryPlot | undefined)[]
    /**
     * Count of number of times move tutor was used.
     */
    moveTutors: FirebaseFirestore.FieldValue | number
    /**
     * Count of items crafted.
     */
    itemsCrafted?: number
    /**
     * A 5-item reverse queue to store recent places traveled.
     * This is used for Souvenirs, so will be updated in the catch function.
     */
    lastLocations?: LocationId[]
    /**
     * A set of all safaris that have been unlocked.
     */
    friendSafari?: string
    /**
     * A counter of strikes this account has accumulated for bad behavior.
     */
    strikes: number
    /**
     * Token for Firebase Cloud Messaging. May have many, one for each device.
     * @see https://firebase.google.com/docs/cloud-messaging/js/client
     */
    fcm?: string[]
    /**
     * A list of custom labels to tag Pokemon. Behind the scenes the Pokemon
     * will have tags corresponding to the index value. This array provides
     * the user-friendly labels. Due to the way these are defined, you cannot
     * have any more than 64 labels.
     */
    customTags?: string[]
    /**
     * Map of voyages user is in, <VoyageId, DB key>.
     */
    voyagesActive?: Record<string, string>
    voyagesCompleted?: number
    evolutionCount?: number
    restorationCount?: number
    formChangeCount?: number
    yearInReview21?: {
      battleWins: number
      raidWins: number
      eggsLaid: number
      pokedex: {
        kanto: number
        johto: number
        hoenn: number
        sinnoh: number
        unova: number
      }
      gtsTraded: number
      berryGrown: number
      researchCompleted: number
      currentBadgesLength: number
    }
    // Custom moma badges that the user may have, which we need to sync
    momaBadges?: string[]
  }
}

export namespace BattleStadium {
  export interface Doc {
    heldItems: ItemId[]
    opponent: BadgeId[]
    result: 1 | 2 | 3
    species: BadgeId[]
    tier: Tier
    timestamp: FirebaseFirestore.Timestamp
    userId: string
  }

  export type Leaderboard = {
    [t in Tier]?: {
      topPokemon: BadgeId[]
      topRatio: {
        ldap: string
        percent: number
      }[]
      topWins: {
        ldap: string
        percent: number
      }[]
      topWinsWeekly: {
        ldap: string
        wins: number
      }
    }
  }
}

export namespace Lottery {
  export interface Doc {
    /**
     * List of LDAPs who have drawn today
     */
    draws: string[]
    /**
     * Total matches from draws today.
     */
    matches: number
    /**
     * Number of people who got the grand prize. (Might be broken.)
     */
    grandPrizes: number
    /**
     * Count of matching numbers. Can divide by `matches` to get average.
     */
    sum: number
    /**
     * Winning ticket.
     */
    ticket: string
  }
}

export namespace RadioQuiz {
  export interface Doc {
    correct: number | FieldValue
    wrong: number | FieldValue
  }
}

export namespace Swarm {
  /**
    * Collection of votes.
    */
  export type Doc = {   
    /**
     * Key-value pair of votes to count of votes.
     */
    votes: {
      /**
       * Number of votes
       */
      [badge in BadgeId]?: number
    }
    /**
     * Users who have voted in this cycle for this region.
     */
    users: string[]
  }
}

export interface ReleasedDoc {
  count: number
  releasedBadges: string[]
  releasedTime?: number
}

export type HiddenItemDoc = DowseEncounterDoc | DowseItemDoc | DowseEggDoc | MysteryGiftItemDoc
  | UnownDoc

export interface DowsingHiddenItem {
  active: boolean
  badge: string
  ldaps: string[]
  keyItem: boolean
  noShare: boolean
  mystery?: boolean
  image?: string
  text?: string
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
  active?: boolean
  encounter: string
  mystery: boolean
  badge?: string
  ldaps?: string[]
}

export interface UnownDoc {
  active?: boolean
  mystery?: boolean
  badge?: string
  ldaps?: string[]
  unown: true
}

/**
 * @deprecated Move to the new RadioQuiz.Doc, which stores less in the database.
 */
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
      species: BadgeId | PokemonId
      ready: boolean
      item?: ItemId
      tank?: boolean
    }
  },
  playerList: string[],
  timestamp: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp
  timestampLastUpdated: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp
  boss: BadgeId
  rating: number
  result?: number
  location: LocationId
  locationLabel: string
  locationWeather: WeatherType
  isPublic: boolean
  log?: string
  state: number
  shinyCharm?: boolean
  prizes?: {
    [userId: string]: ItemId[]
  }
  claimUsers?: string[]
  matchState?: {
    playerHps: number[]
    opponentHps: number[]
  }
  wishes: number
}

interface DbTradeRoomParticipant {
  id: string
  ldap: string
  hiddenItems: string[]
  offerSpecies: PokemonId | null
  offerItem: ItemId | null
  offerConfirmed: boolean
}

export interface DbTradeRoom {
  host: DbTradeRoomParticipant
  player?: DbTradeRoomParticipant
  active: boolean
  timestamp: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp
  trades: number | FirebaseFirestore.FieldValue
}
