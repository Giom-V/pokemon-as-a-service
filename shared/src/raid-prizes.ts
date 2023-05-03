import { ItemId, ITEMS } from './items-list';
import { Type } from './pokemon/types';
import * as Prizes from './prizes'
import { MoveId, MoveTypeMap } from './type-move-meta';

const commonBerries = [
  ...Prizes.TYPE_GSC_BERRY, ...Prizes.TYPE_GSC_BERRY_B, ...Prizes.TYPE_RSE_BERRY
]

const uncommonBerries = [
  ...Prizes.TYPE_PINCH_BERRY, ...Prizes.TYPE_TREASURE_BERRY,
]

const tms = [
  // ...Prizes.TMS_ALL
]

const trs = [
  // ...Prizes.TRS_ALL
]

const commonTreasure = [
  ...Prizes.RAIDS_1
]

const uncommonTreasure = [
  ...Prizes.TREASURE, ...Prizes.RAIDS_2
]

const rareTreasure = [
  ...Prizes.TREASURE_RARE, ...Prizes.RAIDS_3
]

const commonBalls = [
  ...Prizes.BALLS_C, ...Prizes.BALLS_D
]

const commonItems = [
  // ...Prizes.TYPE_ITEMS,
]

const evos = [
  // ...Prizes.DPP_EVOS, ...Prizes.EVO_STONES,
]

const bottleCaps: ItemId[] = [
  'bottlecapatk', 'bottlecapdef', 'bottlecaphp', 'bottlecapspa', 'bottlecapspd', 'bottlecapspe',
]

const trmsByType = (type: Type, cat: 'tms' | 'trs') => {
  return Object.entries(ITEMS)
    .filter(([k, i]) => i.category === cat)
    .filter(([k, i]) => MoveTypeMap[k.substring(3) as MoveId].type === type)
    .map(([k, i]) => k) as ItemId[]
}

const commonMap: Record<Type, ItemId[]> = {
  Bug: ['silverpowder'],
  Normal: ['silkscarf'],
  Fighting: ['blackbelt'],
  Flying: ['sharpbeak'],
  Fire: ['charcoal', 'rednectar'],
  Poison: ['poisonbarb'],
  Fairy: ['silkscarf', 'mistyseed'],
  Ghost: ['spelltag', 'purplenectar'],
  Psychic: ['twistedspoon', 'pinknectar', 'psychicseed'],
  Dark: ['blackglasses'],
  Dragon: ['dragonfang'],
  Steel: ['metalcoat'],
  Water: ['mysticwater', 'shoalshell', 'luminousmoss'],
  Grass: ['miracleseed', 'grassyseed'],
  Ice: ['nevermeltice', 'snowball'],
  Electric: ['magnet', 'yellownectar', 'electricseed'],
  Ground: ['softsand', 'soot'],
  Rock: ['hardstone', 'shoalsalt'],
  Status: [],
}

const uncommonMap: Record<Type, ItemId[]> = {
  Bug: ['stickybarb', 'tanga', 'buggem'],
  Normal: ['everstone', 'chilan', 'normalgem'],
  Fighting: ['expertbelt', 'chople', 'fightinggem', 'protectivepads'],
  Flying: ['prettywing', 'coba', 'flyinggem'],
  Fire: ['firestone', 'occa', 'firegem'],
  Poison: ['blacksludge', 'kebia', 'poisongem'],
  Fairy: ['shinystone', 'roseli', 'fairygem'],
  Ghost: ['mentalherb', 'kasib', 'ghostgem'],
  Psychic: ['dawnstone', 'payapa', 'psychicgem'],
  Dark: ['duskstone', 'colbur', 'darkgem'],
  Dragon: ['dragonscale', 'haban', 'dragongem'],
  Steel: ['ironball', 'babiri', 'steelgem'],
  Water: ['waterstone', 'passho', 'watergem'],
  Grass: ['leafstone', 'rindo', 'grassgem'],
  Ice: ['icestone', 'yache', 'icegem'],
  Electric: ['thunderstone', 'wacan', 'electricgem'],
  Ground: ['ovalstone', 'shuca', 'groundgem'],
  Rock: ['nugget', 'charti', 'rockgem'],
  Status: [],
}

const rareMap: Record<Type, ItemId[]> = {
  Bug: ['insectplate', 'zbuginium', 'bugmemory'],
  Normal: ['pixieplate','znormalium', 'normalgem'],
  Fighting: ['fistplate','zfightinium', 'fightingmemory'],
  Flying: ['skyplate','zflyinium', 'flyingmemory'],
  Fire: ['flameplate','zfirium', 'firememory'],
  Poison: ['toxicplate','zpoisonium', 'poisonmemory'],
  Fairy: ['pixieplate','zfairium', 'fairymemory'],
  Ghost: ['spookyplate','zghostium', 'ghostmemory'],
  Psychic: ['mindplate','zpsychicium', 'psychicmemory'],
  Dark: ['dreadplate','zdarkinium', 'darkmemory'],
  Dragon: ['dracoplate','zdragonium', 'dragonmemory'],
  Steel: ['ironplate','zsteelium', 'steelmemory'],
  Water: ['splashplate','zwaterium', 'watermemory'],
  Grass: ['meadowplate','zgrassium', 'grassmemory'],
  Ice: ['icicleplate','zicium', 'icememory'],
  Electric: ['zapplate','zelectrium', 'electricmemory'],
  Ground: ['earthplate','zgroundium', 'groundmemory'],
  Rock: ['stoneplate','zrockium', 'rockmemory'],
  Status: [],
}

export const allTypePrizes = [...Object.values(commonMap), ...Object.values(uncommonMap)]

export const typePrizes = (types: (Type | undefined)[], rarity: 'common' | 'uncommon' | 'rare'): ItemId[] => {
  const pool: ItemId[] = []
  const typeA = types[0] as Type
  const typeB = types[1] ?? types[0] as Type
  const prizesMap = (() => {
    if (rarity === 'common') return commonMap
    if (rarity === 'uncommon') return uncommonMap
    return rareMap
  })()
  pool.push(...(prizesMap[typeA] as unknown as ItemId[]))
  pool.push(...(prizesMap[typeB] as unknown as ItemId[]))
  if (rarity === 'uncommon') {
    pool.push(...trmsByType(typeA, 'trs'))
    pool.push(...trmsByType(typeB, 'trs'))
  }
  if (rarity === 'rare') {
    pool.push(...trmsByType(typeA, 'tms'))
    pool.push(...trmsByType(typeB, 'tms'))
  }
  return pool
}

const shards: ItemId[] = ['mysteriousshards', 'mysteriousshardl']

// [star count]: ['prize 1', 'prize 2']
type RaidPrizes = [ItemId[], ItemId[], ItemId[]]
export const potentialPrizes: RaidPrizes[] = [
  [['pokeball'], ['pokeball'], ['pokeball']],
  /* 1-Star */
  [
    [...commonBerries, ...commonTreasure, ...commonBalls],
    [...uncommonBerries, ...uncommonTreasure, ...trs],
    [...rareTreasure, ...tms],
  ],
  /* 2-Star */
  [
    [...commonBerries, ...commonTreasure, ...commonBalls, ...commonItems],
    [...uncommonBerries, ...uncommonTreasure, ...trs, ...Prizes.EVO_STONES],
    [...rareTreasure, ...tms],
  ],
  /* 3-Star */
  [
    [...commonBerries, ...commonTreasure, ...commonBalls, ...commonItems],
    [...uncommonBerries, ...uncommonTreasure, ...trs, ...Prizes.EVO_STONES],
    [...rareTreasure, ...tms],
  ],
  /* 4-Star */
  [
    [...commonBerries, ...commonTreasure, ...commonBalls, ...commonItems],
    [...uncommonBerries, ...uncommonTreasure, ...trs, ...evos],
    [...rareTreasure, ...tms],
  ],
  /* 5-Star */
  [
    [...commonBerries, ...commonTreasure],
    [...uncommonBerries, ...uncommonTreasure, ...trs, ...evos],
    [...rareTreasure, ...tms, ...Prizes.HMS, ...bottleCaps, ...Prizes.MINTS],
  ],
  /* 6-Star */
  [
    [...commonBerries, ...uncommonTreasure],
    [...uncommonBerries, ...rareTreasure, ...trs, ...evos],
    [...tms, ...Prizes.HMS, ...bottleCaps, ...Prizes.MINTS],
  ],
  /* 7-Star (Tiny) */
  [
    [...commonBerries, ...commonTreasure],
    [...uncommonBerries, ...uncommonTreasure, ...trs, ...evos, ...Prizes.INCENSE],
    [...tms, ...rareTreasure],
  ],
  /* 8-Star (Expert) */
  [
    [...commonBerries, ...commonTreasure],
    [...uncommonBerries, ...uncommonTreasure, ...trs, ...evos,
      ...Prizes.TYPE_DPPT_HOLD, ...Prizes.TYPE_GSC_HOLD, ...Prizes.TYPE_BW_HOLD, 'dynamaxcandy'],
    [...tms, ...rareTreasure, ...shards, ...Prizes.MINTS],
  ],
  /* 9-Star (Fossil) */
  [
    [...commonBerries, ...commonTreasure, ...Prizes.EVO_STONES],
    [...uncommonBerries, ...uncommonTreasure, ...trs, ...evos, ...Prizes.FOSSILS, 'dynamaxcandy'],
    [...tms, ...rareTreasure, ...shards, ...Prizes.TREASURE_RELIC],
  ],
  /* 10-Star (Legendary) */
  [
    [...commonBerries, ...uncommonTreasure],
    [...uncommonBerries, ...rareTreasure, ...trs, ...evos, 'dynamaxcandy'],
    [...tms, ...Prizes.TREASURE_RELIC, ...Prizes.MEGA_STONES, ...shards, ...Prizes.MINTS],
  ],
]
