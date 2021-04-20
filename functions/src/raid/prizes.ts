import { ItemId } from "../shared/type-item";
import * as Prizes from '../battle/prizes'

// [star count]: ['prize 1', 'prize 2']
export const potentialPrizes: ItemId[][] = [
  ['pokeball'],
  /* 1-Star */
  [
    ...Prizes.BALLS_C, ...Prizes.TREASURE, ...Prizes.RAIDS_1
  ],
  /* 2-Star */
  [
    ...Prizes.TYPE_ITEMS_A, ...Prizes.TYPE_ITEMS_B, ...Prizes.TREASURE,
    ...Prizes.RAIDS_1
  ],
  /* 3-Star */
  [
    ...Prizes.TYPE_GSC_BERRY, ...Prizes.TYPE_GSC_BERRY_B, ...Prizes.TREASURE,
    ...Prizes.TRS_RB, ...Prizes.RAIDS_2, ...Prizes.TYPE_ELEMENTAL_BERRY,
    ...Prizes.TYPE_PINCH_BERRY,
  ],
  /* 4-Star */
  [
    ...Prizes.TYPE_GSC_HOLD, ...Prizes.TYPE_DPPT_HOLD,
    ...Prizes.TYPE_GSC_BERRY_B, ...Prizes.TYPE_ELEMENTAL_BERRY,
    ...Prizes.TYPE_PINCH_BERRY,
    ...Prizes.TRS_RB, ...Prizes.TRS_GS,
    ...Prizes.RAIDS_2, ...Prizes.DPP_EVOS,
  ],
  /* 5-Star */
  [
    ...Prizes.TYPE_RSE_BERRY,
    ...Prizes.TRS_RB, ...Prizes.TRS_GS, ...Prizes.TRS_RSE, ...Prizes.TRS_DPPt,
    ...Prizes.RAIDS_2, ...Prizes.DPP_EVOS,
  ],
  /* 6-Star */
  [
    ...Prizes.TYPE_GSC_BERRY_B,
    ...Prizes.TRS_RB, ...Prizes.TRS_GS, ...Prizes.TRS_RSE, ...Prizes.TRS_DPPt,
    ...Prizes.RAIDS_2, ...Prizes.DPP_EVOS,
  ],
  /* 7-Star */
  [
    ...Prizes.TYPE_PINCH_BERRY, ...Prizes.TYPE_ELEMENTAL_BERRY,
    ...Prizes.TYPE_RSE_BERRY,
    ...Prizes.RAIDS_3, ...Prizes.DPP_EVOS,
    'seaincense', 'laxincense', 'rockincense', 'luckincense',
    'waveincense', 'fullincense', 'oddincense', 'roseincense',
    'bluk', 'nanab', 'pinap', 'razz', 'wepear',
  ],
  /* 8-Star */
  [
    ...Prizes.TYPE_DPPT_HOLD, ...Prizes.TYPE_GSC_HOLD,
    ...Prizes.RAIDS_3, ...Prizes.DPP_EVOS,
    'belue', 'cornn', 'durin', 'nomel', 'pamtre', 'rabuta', 'spelon', 'watmel', 
  ],
]