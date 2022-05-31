/* eslint-disable @typescript-eslint/no-namespace */
import { PokemonId, Type } from "./pokemon/types"
import { BerryId, ItemId } from "./type-item"
import { Location, RegionType, WeatherType } from "./locations-list"
import { BadgeId } from './pokemon/types';
import { Tier } from "./battle-tiers"
import { LocationId } from "./type-location";
import { TPokemon } from "./badge-inflate";

export type UserItems = {[key in ItemId]?: number}

export namespace Users {
  export type Items = {[item in ItemId]?: number}
  export interface Egg {
    hatch?: number
    laid?: number
    species: BadgeId
  }

  export interface Doc {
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
     * Array of captured Pokemon.
     * @deprecated Use Pokemon map
     */
    currentBadges?: BadgeId[]
    /**
     * Map of Pokemon the user has available and how many of them.
     */
    pokemon: TPokemon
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
       * Theme value.
       */
      theme: 'light' | 'dark' | 'default'
      /**
       * Common Expression Langauge
       */
      flagSearch2: boolean
      /**
       * Text & autocomplete to select user location
       */
      flagLocation2: boolean
      /**
       * Feature flag for tags
       */
      flagTag: boolean
      /**
       * Feature flag to DISABLE the Achievements Service popup
       */
      flagAchievementService: boolean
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
    moveTutors: number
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
  }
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

export namespace F {
  export namespace BerryHarvest {
    export interface Req {
      index: number | number[]
    }

    export interface Res {
      /** Legacy badge format */
      badge: BadgeId[]
      /** New badge format */
      species: PokemonId[]
      berryYield: number[]
      berry: BerryId[]
      weed: ItemId[]
    }
  }
}
