import { ItemId } from './items-list';
import * as Prizes from './prizes'

// [star count]: ['prize 1', 'prize 2']
export const potentialPrizes: ItemId[][] = [
  ['pokeball'],
  /* 1-Star */
  [
    ...Prizes.TYPE_RSE_BERRY,
    ...Prizes.TRS_RB, ...Prizes.TRS_GS, ...Prizes.TRS_RSE, ...Prizes.TRS_DPPt,
    ...Prizes.TRS_BW, ...Prizes.TRS_XY,
    ...Prizes.BALLS_C, ...Prizes.BALLS_D,
    ...Prizes.TREASURE, ...Prizes.RAIDS_1
  ],
  /* 2-Star */
  [
    ...Prizes.TYPE_RSE_BERRY,
    ...Prizes.TMS_RB, ...Prizes.TMS_GS, ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt,
    ...Prizes.TMS_BW,  ...Prizes.TMS_XY, ...Prizes.HMS,
    ...Prizes.TYPE_ITEMS_A, ...Prizes.TYPE_ITEMS_B,
    ...Prizes.TREASURE, ...Prizes.RAIDS_1
  ],
  /* 3-Star */
  [
    ...Prizes.TYPE_GSC_BERRY, ...Prizes.TYPE_GSC_BERRY_B,
    ...Prizes.TREASURE, ...Prizes.TREASURE_RARE,
    ...Prizes.TRS_RB, ...Prizes.TRS_GS, ...Prizes.TRS_RSE, ...Prizes.TRS_DPPt,
    ...Prizes.TRS_BW, ...Prizes.TRS_XY,
    ...Prizes.RAIDS_2, ...Prizes.TYPE_ELEMENTAL_BERRY,
    ...Prizes.TYPE_PINCH_BERRY,
  ],
  /* 4-Star */
  [
    ...Prizes.TYPE_GSC_HOLD, ...Prizes.TYPE_DPPT_HOLD, ...Prizes.TYPE_BW_HOLD,
    ...Prizes.TYPE_PINCH_BERRY,
    ...Prizes.TRS_RB, ...Prizes.TRS_GS, ...Prizes.TRS_RSE, ...Prizes.TRS_DPPt,
    ...Prizes.TRS_BW, ...Prizes.TRS_XY,
    ...Prizes.RAIDS_2, ...Prizes.DPP_EVOS,
  ],
  /* 5-Star */
  [
    ...Prizes.TYPE_RSE_BERRY, ...Prizes.TYPE_ELEMENTAL_BERRY,
    ...Prizes.TMS_RB, ...Prizes.TMS_GS, ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt,
    ...Prizes.TMS_BW, ...Prizes.TMS_XY, ...Prizes.HMS,
    ...Prizes.RAIDS_2, ...Prizes.DPP_EVOS,
  ],
  /* 6-Star */
  [
    ...Prizes.TYPE_GSC_BERRY_B, ...Prizes.TYPE_RSE_BERRY,
    ...Prizes.TYPE_ELEMENTAL_BERRY,
    ...Prizes.TRS_RB, ...Prizes.TRS_GS, ...Prizes.TRS_RSE, ...Prizes.TRS_DPPt,
    ...Prizes.TMS_RB, ...Prizes.TMS_GS, ...Prizes.TMS_RSE, ...Prizes.TMS_DPPt,
    ...Prizes.TMS_BW, ...Prizes.TRS_BW, ...Prizes.TMS_XY, ...Prizes.TRS_XY,
    ...Prizes.RAIDS_2, ...Prizes.DPP_EVOS, ...Prizes.HMS,
  ],
  /* 7-Star (Tiny) */
  [
    ...Prizes.TYPE_PINCH_BERRY, ...Prizes.TYPE_ELEMENTAL_BERRY,
    ...Prizes.TYPE_RSE_BERRY,
    ...Prizes.RAIDS_3, ...Prizes.DPP_EVOS,
    ...Prizes.INCENSE, ...Prizes.TREASURE_RARE,
  ],
  /* 8-Star (Expert) */
  [
    ...Prizes.TYPE_DPPT_HOLD, ...Prizes.TYPE_GSC_HOLD, ...Prizes.TYPE_BW_HOLD,
    ...Prizes.RAIDS_3, ...Prizes.DPP_EVOS,
    ...Prizes.TRS_RB, ...Prizes.TRS_GS, ...Prizes.TRS_RSE, ...Prizes.TRS_DPPt,
    ...Prizes.TRS_BW, ...Prizes.TRS_XY,
    ...Prizes.TYPE_TREASURE_BERRY,
  ],
  /* 9-Star (Fossil) */
  [
    ...Prizes.TREASURE, ...Prizes.TREASURE_RARE, ...Prizes.FOSSILS, ...Prizes.EVO_STONES,
    ...Prizes.TRS_RB, ...Prizes.TRS_GS, ...Prizes.TRS_RSE, ...Prizes.TRS_DPPt,
    ...Prizes.TRS_BW, ...Prizes.TRS_XY,
    ...Prizes.RAIDS_3,
  ],
  /* 10-Star (Legendary) */
  [
    ...Prizes.TREASURE_RARE, ...Prizes.TREASURE_RELIC, ...Prizes.EVO_STONES,
    ...Prizes.DPP_EVOS, ...Prizes.TYPE_GEMS, ...Prizes.RAIDS_3, ...Prizes.MEGA_STONES,
  ]
]