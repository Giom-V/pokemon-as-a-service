import { BadgeId, PokemonDoc } from './pokemon/types'
import { ItemId } from './items-list'
import * as Prizes from './prizes'
import {sinnoh, unova, hoenn, johto, kanto} from './pokemon';

export type Tier =
  'Traditional' |
  'Red Cup' |
  'Emerald Cup' |
  'Platinum Cup' |
  'Plasma Cup' |
  'Kalos Cup' |
  'Tiny Cup' |
  'Sky Cup' |
  'Arceus Cup' |
  'Beginners Cup'

function fromDatabase(tier: Tier): BadgeId[] {
  return [
    ...fromRegion(kanto, tier),
    ...fromRegion(johto, tier),
    ...fromRegion(hoenn, tier),
    ...fromRegion(sinnoh, tier),
    ...fromRegion(unova, tier),
  ]
}

function fromRegion(region: {[key in BadgeId]?: PokemonDoc}, tier: Tier): BadgeId[] {
  const ids: BadgeId[] = []
  const entries = Object.entries(region)
  entries.forEach(value => {
    const [key, pokemon] = value
    if (pokemon!.tiers?.includes(tier)) {
      ids.push(key as BadgeId)
    }
  })
  return ids
}

export interface Rules {
  /**
   * Number of Pokémon that ea ch side must select.
   */
  slots: number
  /**
   * Number of Pokémon on the field at one time. Used for AOE calculations.
   * (AOE is not available yet, so this field doesn't matter right now.)
   */
  fieldSize: number
  /**
   * Whether Mega Evolutions are allowed in this format.
   */
  mega: boolean
  /**
   * Max number of allowed wins, or 0 for no limit.
   */
  maxWins: number
}

/**
 * Represents a style of battle in the Battle Stadium.
 */
export interface BattleTier {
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
  rules: Rules,
  /**
   * Optional prizes that can only be won from this tier.
   */
  keyItemPrizes?: ItemId[]
  /**
   * Prizes that are awarded for this tier at varying win levels.
   * This is from a refactoring of functions/src/battle/prizes.ts.
   * Required Wins: -1, 6, 24, winTier(X)
   */
  prizes: PrizeList
}

type PrizeList = {
  wins: number
  items: ItemId[]
}[]

const TraditionalPrizeList: PrizeList = [{
  wins: -1,
  items: ['pokeball', 'tinymushroom']
}, {
  wins: 6,
  items: ['pokeball', ...Prizes.TYPE_ITEMS_A],
}, {
  wins: 24,
  items: [...Prizes.BALLS_A, ...Prizes.TYPE_ITEMS],
}, {
  wins: Prizes.winTier(0),
  items: [...Prizes.BALLS_A, ...Prizes.BALLS_B, ...Prizes.TYPE_ITEMS],
}, {
  wins: Prizes.winTier(1),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS],
}, {
  wins:Prizes.winTier(2),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD]
}, {
  wins:Prizes.winTier(3),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_GSC_BERRY]
}, {
  wins:Prizes.winTier(4),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_GSC_BERRY, ...Prizes.TYPE_GSC_BERRY_B]
}, {
  wins:Prizes.winTier(5),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin']
}, {
  wins:Prizes.winTier(6),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB]
}, {
  wins:Prizes.winTier(7),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS]
}, {
  wins:Prizes.winTier(8),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE]
}, {
  wins:Prizes.winTier(9),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.DPP_EVOS]
}, {
  wins:Prizes.winTier(10),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt, ...Prizes.DPP_EVOS]
}, {
  wins:Prizes.winTier(11),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt, ...Prizes.DPP_EVOS, ...Prizes.TYPE_DPPT_HOLD]
}, {
  wins:Prizes.winTier(12),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt, ...Prizes.DPP_EVOS, ...Prizes.TYPE_DPPT_HOLD,
    ...Prizes.TYPE_ELEMENTAL_BERRY]
}, {
  wins:Prizes.winTier(13),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt, ...Prizes.DPP_EVOS, ...Prizes.TYPE_DPPT_HOLD,
    ...Prizes.TYPE_ELEMENTAL_BERRY, ...Prizes.TYPE_PINCH_BERRY]
}, {
  wins:Prizes.winTier(14),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt, ...Prizes.DPP_EVOS, ...Prizes.TYPE_DPPT_HOLD,
    ...Prizes.TYPE_ELEMENTAL_BERRY, ...Prizes.TYPE_PINCH_BERRY,
    ...Prizes.TYPE_TREASURE_BERRY]
}, {
  wins:Prizes.winTier(15),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt, ...Prizes.DPP_EVOS, ...Prizes.TYPE_DPPT_HOLD,
    ...Prizes.TYPE_ELEMENTAL_BERRY, ...Prizes.TYPE_PINCH_BERRY,
    ...Prizes.TYPE_TREASURE_BERRY,
    ...Prizes.TMS_BW, ...Prizes.TRS_BW, ...Prizes.TREASURE_RARE]
}, {
  wins:Prizes.winTier(16),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt, ...Prizes.DPP_EVOS, ...Prizes.TYPE_DPPT_HOLD,
    ...Prizes.TYPE_ELEMENTAL_BERRY, ...Prizes.TYPE_PINCH_BERRY,
    ...Prizes.TYPE_TREASURE_BERRY,
    ...Prizes.TMS_BW, ...Prizes.TRS_BW, ...Prizes.TREASURE_RARE, ...Prizes.TYPE_BW_HOLD]
}, {
  wins:Prizes.winTier(16),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt, ...Prizes.DPP_EVOS, ...Prizes.TYPE_DPPT_HOLD,
    ...Prizes.TYPE_ELEMENTAL_BERRY, ...Prizes.TYPE_PINCH_BERRY,
    ...Prizes.TYPE_TREASURE_BERRY,
    ...Prizes.TMS_BW, ...Prizes.TRS_BW, ...Prizes.TYPE_BW_HOLD,
    ...Prizes.TREASURE_RARE]
}, {
  wins:Prizes.winTier(17),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt, ...Prizes.DPP_EVOS, ...Prizes.TYPE_DPPT_HOLD,
    ...Prizes.TYPE_ELEMENTAL_BERRY, ...Prizes.TYPE_PINCH_BERRY,
    ...Prizes.TYPE_TREASURE_BERRY,
    ...Prizes.TMS_BW, ...Prizes.TRS_BW,
    ...Prizes.TRS_XY,
    ...Prizes.TREASURE_RARE, ...Prizes.TYPE_BW_HOLD,
    ...Prizes.MEGA_STONES]
}, {
  wins:Prizes.winTier(18),
  items: [...Prizes.BALLS_C, ...Prizes.TYPE_ITEMS, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...Prizes.TMS_RB, ...Prizes.TMS_GS,
    ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt, ...Prizes.DPP_EVOS, ...Prizes.TYPE_DPPT_HOLD,
    ...Prizes.TYPE_ELEMENTAL_BERRY, ...Prizes.TYPE_PINCH_BERRY,
    ...Prizes.TYPE_TREASURE_BERRY,
    ...Prizes.TMS_BW, ...Prizes.TRS_BW,
    ...Prizes.TRS_XY,
    ...Prizes.TREASURE_RARE, ...Prizes.TYPE_BW_HOLD,
    ...Prizes.MEGA_STONES,
    ...Prizes.TMS_XY,]
},]

const RedCupPrizeList: PrizeList = [{
  wins: -1,
  items: ['pokeball', 'tinymushroom', 'stardust'],
}, {
  wins: 6,
  items: ['greatball', 'tinymushroom', 'stardust', 'nugget'],
}, {
  wins: 24,
  items: ['ultraball', 'bigmushroom', 'starpiece', 'nugget'],
}, {
  wins: Prizes.winTier(1),
  items: ['ultraball', ...Prizes.TREASURE],
}, {
  wins: Prizes.winTier(2),
  items: [...Prizes.TREASURE, ...Prizes.TMS_RB],
}, {
  wins: Prizes.winTier(3),
  items: [...Prizes.TREASURE, ...Prizes.TMS_RB, ...Prizes.TRS_RB],
}, {
  wins: Prizes.winTier(4),
  items: [...Prizes.TREASURE, ...Prizes.TMS_RB, ...Prizes.TRS_RB,
    ...Prizes.TREASURE_RARE],
}]

const EmeraldCupPrizeList: PrizeList = [{
  wins: -1,
  items: ['pokeball', 'heartscale'],
}, {
  wins: 6,
  items: ['greatball', 'heartscale', 'tinymushroom', 'stardust', 'nugget'],
}, {
  wins: 24,
  items: ['ultraball', 'heartscale', 'bigmushroom', 'starpiece', 'nugget'],
}, {
  wins: Prizes.winTier(1),
  items: ['ultraball', ...Prizes.TREASURE],
}, {
  wins: Prizes.winTier(2),
  items: [...Prizes.TREASURE, ...Prizes.TMS_RSE],
}, {
  wins: Prizes.winTier(3),
  items: [...Prizes.TREASURE, ...Prizes.TMS_RSE, ...Prizes.TRS_RSE],
}, {
  wins: Prizes.winTier(4),
  items: [...Prizes.TREASURE, ...Prizes.TMS_RSE, ...Prizes.TRS_RSE,
    ...Prizes.TYPE_RSE_BERRY],
}, {
  wins: Prizes.winTier(5),
  items: [...Prizes.TREASURE, ...Prizes.TMS_RSE, ...Prizes.TRS_RSE,
    ...Prizes.TYPE_RSE_BERRY, ...Prizes.TYPE_TREASURE_BERRY],
}, {
  wins: Prizes.winTier(5),
  items: [...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TMS_RSE, ...Prizes.TRS_RSE,
    ...Prizes.TYPE_RSE_BERRY, ...Prizes.TYPE_TREASURE_BERRY],
}]

const PlatinumCupPrizeList: PrizeList = [{
  wins: -1,
  items: ['pokeball', 'tinymushroom', 'stardust'],
}, {
  wins: 6,
  items: ['greatball', 'tinymushroom', 'stardust', 'nugget'],
}, {
  wins: 24,
  items: ['ultraball', 'bigmushroom', 'starpiece', 'nugget'],
}, {
  wins: Prizes.winTier(1),
  items: ['ultraball', ...Prizes.TREASURE],
}, {
  wins: Prizes.winTier(2),
  items: [...Prizes.TREASURE, ...Prizes.TMS_DPPt],
}, {
  wins: Prizes.winTier(3),
  items: [...Prizes.TREASURE, ...Prizes.TMS_DPPt, ...Prizes.TRS_DPPt],
}, {
  wins: Prizes.winTier(4),
  items: [...Prizes.TREASURE, ...Prizes.TMS_DPPt, ...Prizes.TRS_DPPt,
    ...Prizes.TYPE_DPPT_HOLD,
    'lustrousorb', 'adamantorb'],
}, {
  wins: Prizes.winTier(5),
  items: [...Prizes.TREASURE, ...Prizes.TMS_DPPt, ...Prizes.TRS_DPPt,
    ...Prizes.TYPE_DPPT_HOLD, ...Prizes.TYPE_ELEMENTAL_BERRY,
    'lustrousorb', 'adamantorb'],
}, {
  wins: Prizes.winTier(6),
  items: [...Prizes.TREASURE, ...Prizes.TMS_DPPt, ...Prizes.TRS_DPPt,
    ...Prizes.TYPE_DPPT_HOLD, ...Prizes.TYPE_ELEMENTAL_BERRY,
    ...Prizes.TYPE_PINCH_BERRY, 'lustrousorb', 'adamantorb'],
}, {
  wins: Prizes.winTier(7),
  items: [...Prizes.TREASURE, ...Prizes.TMS_DPPt, ...Prizes.TRS_DPPt,
    ...Prizes.TYPE_DPPT_HOLD, ...Prizes.TYPE_ELEMENTAL_BERRY,
    ...Prizes.TYPE_PINCH_BERRY, ...Prizes.DPP_EVOS,
    'lustrousorb', 'adamantorb'],
}, {
  wins: Prizes.winTier(8),
  items: [...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TMS_DPPt, ...Prizes.TRS_DPPt,
    ...Prizes.TYPE_DPPT_HOLD, ...Prizes.TYPE_ELEMENTAL_BERRY,
    ...Prizes.TYPE_PINCH_BERRY, ...Prizes.DPP_EVOS,
    'lustrousorb', 'adamantorb'],
}]

const PlasmaCupPrizeList: PrizeList = [{
  wins: -1,
  items: ['pokeball', 'stardust', 'prettywing'],
}, {
  wins: 6,
  items: ['greatball', 'tinymushroom', 'stardust', 'nugget', 'prettywing'],
}, {
  wins: 24,
  items: ['ultraball', 'bigmushroom', 'starpiece', 'nugget', 'prettywing'],
}, {
  wins: Prizes.winTier(1),
  items: ['ultraball', ...Prizes.TREASURE],
}, {
  wins: Prizes.winTier(2),
  items: [...Prizes.TREASURE, ...Prizes.TMS_BW],
}, {
  wins: Prizes.winTier(3),
  items: [...Prizes.TREASURE, ...Prizes.TMS_BW, ...Prizes.TRS_BW,
    ...Prizes.TREASURE_RELIC],
}, {
  wins: Prizes.winTier(4),
  items: [...Prizes.TREASURE, ...Prizes.TMS_BW, ...Prizes.TRS_BW,
    ...Prizes.TYPE_BW_HOLD, ...Prizes.TREASURE_RELIC],
}, {
  wins: Prizes.winTier(5),
  items: [...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TMS_BW, ...Prizes.TRS_BW,
    ...Prizes.TYPE_BW_HOLD, ...Prizes.TREASURE_RELIC],
}, {
  wins: Prizes.winTier(6),
  items: [...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TMS_BW, ...Prizes.TRS_BW,
    ...Prizes.TYPE_BW_HOLD, ...Prizes.TREASURE_RELIC,
    ...Prizes.TYPE_GEMS],
}]

const KalosCupPrizeList: PrizeList = [{
  wins: -1,
  items: ['pokeball', 'stardust', 'prettywing'],
}, {
  wins: 6,
  items: ['greatball', 'tinymushroom', 'stardust', 'nugget', 'prettywing'],
}, {
  wins: 24,
  items: ['ultraball', 'bigmushroom', 'starpiece', 'nugget', 'prettywing'],
}, {
  wins: Prizes.winTier(1),
  items: ['ultraball', ...Prizes.TREASURE],
}, {
  wins: Prizes.winTier(2),
  items: [...Prizes.TREASURE, ...Prizes.TMS_XY],
}, {
  wins: Prizes.winTier(3),
  items: [...Prizes.TREASURE, ...Prizes.TMS_XY, ...Prizes.TRS_XY],
}, {
  wins: Prizes.winTier(4),
  items: [...Prizes.TREASURE, ...Prizes.TMS_XY, ...Prizes.TRS_XY],
}, {
  wins: Prizes.winTier(5),
  items: [...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TMS_XY, ...Prizes.TRS_XY,
  ]
}, {
  wins: Prizes.winTier(6),
  items: [...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TMS_XY, ...Prizes.TRS_XY],
}, {
  wins: Prizes.winTier(7),
  items: [...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TMS_XY, ...Prizes.TRS_XY, ...Prizes.TYPE_XY_ITEMS],
}, {
  wins: Prizes.winTier(8),
  items: [...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TMS_XY, ...Prizes.TRS_XY,  ...Prizes.TYPE_XY_ITEMS,
    ...Prizes.MEGA_STONES],
}]

const ArceusCupPrizeList: PrizeList = [{
  wins: -1,
  items: ['pokeball', 'stardust'],
}, {
  wins: 6,
  items: ['greatball', 'nugget', 'stardust'],
}, {
  wins: 24,
  items: ['ultraball', 'starpiece', 'nugget'],
}, {
  wins: Prizes.winTier(1),
  items: ['ultraball', ...Prizes.TREASURE, ...Prizes.TYPE_RSE_BERRY],
}, {
  wins: Prizes.winTier(2),
  items: [...Prizes.TREASURE, ...Prizes.TYPE_RSE_BERRY],
}, {
  wins: Prizes.winTier(3),
  items: [...Prizes.TREASURE, ...Prizes.TYPE_RSE_BERRY],
}, {
  wins: Prizes.winTier(4),
  items: [...Prizes.TREASURE, ...Prizes.TYPE_RSE_BERRY],
}, {
  wins: Prizes.winTier(5),
  items: [...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TYPE_RSE_BERRY],
}, {
  wins: Prizes.winTier(6),
  items: [...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TYPE_RSE_BERRY],
}]

const TinyCupPrizeList: PrizeList = [{
  wins: -1,
  items: ['pokeball', 'tinymushroom'],
}, {
  wins: 6,
  items: ['greatball', 'tinymushroom', 'stardust', 'nugget'],
}, {
  wins: 24,
  items: ['ultraball', 'bigmushroom', 'starpiece', 'nugget'],
}, {
  wins: Prizes.winTier(1),
  items: ['ultraball', ...Prizes.TREASURE],
}, {
  wins: Prizes.winTier(2),
  items: [...Prizes.TREASURE, ...Prizes.TRS_RB],
}, {
  wins: Prizes.winTier(3),
  items: [...Prizes.TREASURE, ...Prizes.TRS_RB, ...Prizes.TRS_GS],
}, {
  wins: Prizes.winTier(4),
  items: [...Prizes.TREASURE, ...Prizes.TRS_RB, ...Prizes.TRS_GS,
    ...Prizes.INCENSE],
}, {
  wins: Prizes.winTier(5),
  items: [...Prizes.TREASURE, ...Prizes.TRS_RB, ...Prizes.TRS_GS,
    ...Prizes.TRS_RSE,
    ...Prizes.INCENSE],
}, {
  wins: Prizes.winTier(6),
  items: [...Prizes.TREASURE, ...Prizes.TRS_RB, ...Prizes.TRS_GS,
    ...Prizes.TRS_RSE, ...Prizes.TRS_DPPt,
    ...Prizes.INCENSE],
}, {
  wins: Prizes.winTier(7),
  items: [...Prizes.TREASURE, ...Prizes.TRS_RB, ...Prizes.TRS_GS,
    ...Prizes.TRS_RSE, ...Prizes.TRS_DPPt, ...Prizes.TRS_BW,
    ...Prizes.INCENSE],
}]

const Traditional: BattleTier = {
  label: 'Traditional',
  eligible: fromDatabase('Traditional'),
  rules: {
    slots: 1,
    fieldSize: 1,
    mega: false,
    maxWins: 0,
  },
  prizes: TraditionalPrizeList
}

const RedCup: BattleTier = {
  label: 'Red Cup',
  eligible: fromDatabase('Red Cup'),
  rules: {
    fieldSize: 1,
    slots: 1,
    mega: false,
    maxWins: 0,
  },
  prizes: RedCupPrizeList
}

const EmeraldCup: BattleTier = {
  label: 'Emerald Cup',
  eligible: fromDatabase('Emerald Cup'),
  rules: {
    fieldSize: 2,
    slots: 2,
    mega: false,
    maxWins: 0,
  },
  keyItemPrizes: ['redorb', 'blueorb'],
  prizes: EmeraldCupPrizeList,
}

const PlatinumCup: BattleTier = {
  label: 'Platinum Cup',
  eligible: fromDatabase('Platinum Cup'),
  rules: {
    fieldSize: 2,
    slots: 2,
    mega: false,
    maxWins: 0,
  },
  prizes: PlatinumCupPrizeList,
}

const PlasmaCup: BattleTier = {
  label: 'Plasma Cup',
  eligible: fromDatabase('Plasma Cup'),
  rules: {
    fieldSize: 3,
    slots: 3,
    mega: false,
    maxWins: 0,
  },
  prizes: PlasmaCupPrizeList,
}

const KalosCup: BattleTier = {
  label: 'Kalos Cup',
  eligible: fromDatabase('Kalos Cup'),
  rules: {
    fieldSize: 2,
    slots: 2,
    mega: true,
    maxWins: 0,
  },
  prizes: KalosCupPrizeList,
}

const SkyCup: BattleTier = {
  label: 'Sky Cup',
  eligible: fromDatabase('Sky Cup'),
  rules: {
    fieldSize: 1,
    slots: 1,
    mega: true,
    maxWins: 0,
  },
  prizes: KalosCupPrizeList,
}

const ArceusCup: BattleTier = {
  label: 'Arceus Cup',
  eligible: fromDatabase('Arceus Cup'),
  rules: {
    fieldSize: 1,
    slots: 1,
    mega: false,
    maxWins: 0,
  },
  prizes: ArceusCupPrizeList,
}


const TinyCup: BattleTier = {
  label: 'Tiny Cup',
  eligible: fromDatabase('Tiny Cup'),
  rules: {
    fieldSize: 1,
    slots: 1,
    mega: false,
    maxWins: 0,
  },
  prizes: TinyCupPrizeList,
}

const BeginnersCup: BattleTier = {
  label: 'Beginners Cup',
  eligible: fromDatabase('Traditional'),
  rules: {
    fieldSize: 1,
    slots: 1,
    mega: false,
    maxWins: 151,
  },
  prizes: TinyCupPrizeList,
}

export const BATTLE_TIERS: Record<Tier, BattleTier> = {
  Traditional,
  'Red Cup': RedCup,
  'Emerald Cup': EmeraldCup,
  'Platinum Cup': PlatinumCup,
  'Plasma Cup': PlasmaCup,
  'Kalos Cup': KalosCup,
  'Sky Cup': SkyCup,
  'Arceus Cup': ArceusCup,
  'Tiny Cup': TinyCup,
  'Beginners Cup': BeginnersCup,
}