import * as P from './type-pokemon'
import {kanto} from './pokemon/kanto'
import {johto} from './pokemon/johto'
import {hoenn} from './pokemon/hoenn'
import {sinnoh} from './pokemon/sinnoh'
import { unova } from './pokemon/unova'
import { BadgeId, PokemonData } from './pokemon/types'
import { BLUE_ORB, RED_ORB } from './legendary-quests'

export type Tier =
  'Traditional' |
  'Red Cup' |
  'Emerald Cup' |
  'Platinum Cup' |
  'Plasma Cup' |
  'Tiny Cup'

function fromDatabase(tier: Tier): BadgeId[] {
  return [
    ...fromRegion(kanto, tier),
    ...fromRegion(johto, tier),
    ...fromRegion(hoenn, tier),
    ...fromRegion(sinnoh, tier),
    ...fromRegion(unova, tier),
  ]
}

function fromRegion(region: PokemonData, tier: Tier): BadgeId[] {
  const ids: BadgeId[] = []
  const entries = Object.entries(region)
  entries.forEach(value => {
    const [key, pokemon] = value
    if (pokemon.tiers?.includes(tier)) {
      ids.push(key as BadgeId)
    }
  })
  return ids
}

/**
 * Represents a style of battle in the Battle Stadium.
 */
interface BattleTier {
  /**
   * User-friendly name of the tier.
   */
  label: string
  /**
   * List of simple Badge IDs for who is eligible to compete.
   * This should be represented as an array of tiers in each <region>.ts file.
   * They are then read into here for convenience.
   */
  eligible: BadgeId[]
  /**
   * Sprite image URL to represent this tier. Currently not implemented.
   */
  icon?: string
  /**
   * Series of rules for this cup.
   */
  rules: {
    /**
     * Number of Pokémon that each side must select.
     */
    slots: number
    /**
     * Number of Pokémon on the field at one time. Used for AOE calculations.
     * (AOE is not available yet, so this field doesn't matter right now.)
     */
    fieldSize: number
  }
  /**
   * Optional prizes that can only be won from this tier.
   */
  prizes?: {
    label: string, giftId: string
  }[]
}

const Traditional: BattleTier = {
  label: 'Traditional',
  eligible: fromDatabase('Traditional'),
  rules: {
    slots: 1,
    fieldSize: 1,
  }
}

const RedCup: BattleTier = {
  label: 'Red Cup',
  eligible: fromDatabase('Red Cup'),
  rules: {
    fieldSize: 1,
    slots: 1,
  }
}

const EmeraldCup: BattleTier = {
  label: 'Emerald Cup',
  eligible: fromDatabase('Emerald Cup'),
  rules: {
    fieldSize: 2,
    slots: 2,
  },
  prizes: [{
    label: 'redorb',
    giftId: RED_ORB
  }, {
    label: 'blueorb',
    giftId: BLUE_ORB
  }]
}

const PlatinumCup: BattleTier = {
  label: 'Platinum Cup',
  eligible: fromDatabase('Platinum Cup'),
  rules: {
    fieldSize: 2,
    slots: 2,
  },
}

const PlasmaCup: BattleTier = {
  label: 'Plasma Cup',
  eligible: fromDatabase('Plasma Cup'),
  rules: {
    fieldSize: 3,
    slots: 3,
  },
}

const TinyCup: BattleTier = {
  label: 'Tiny Cup',
  eligible: fromDatabase('Tiny Cup'),
  rules: {
    fieldSize: 1,
    slots: 1,
  }
}

export const BATTLE_TIERS: Record<Tier, BattleTier> = {
  Traditional,
  'Red Cup': RedCup,
  'Emerald Cup': EmeraldCup,
  'Platinum Cup': PlatinumCup,
  'Plasma Cup': PlasmaCup,
  'Tiny Cup': TinyCup,
}