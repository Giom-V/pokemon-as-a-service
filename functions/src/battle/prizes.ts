import { ItemId } from "../type-item"

const BALLS_A: ItemId[] = [
  'pokeball', 'lureball', 'levelball', 'loveball', 'moonball'
]

const BALLS_B: ItemId[] = [
  'heavyball', 'fastball', 'friendball'
]

export const BALLS_C: ItemId[] = [
  'greatball', 'ultraball'
]

export const TYPE_ITEMS_A: ItemId[] = [
  'blackbelt', 'blackglasses', 'dragonfang', 'hardstone', 'miracleseed',
  'mysticwater', 'nevermeltice', 'softsand', 'silkscarf', 'silverpowder'
]

export const TYPE_ITEMS_B: ItemId[] = [
  'charcoal', 'magnet', 'poisonbarb', 'sharpbeak', 'twistedspoon', 'spelltag',
]

export const TYPE_GSC_HOLD: ItemId[] = [
  'brightpowder', 'focusband', 'kingsrock', 'luckypunch', 'leftovers', 'scopelens',
  'thickclub', 'leek', 'metalpowder', 'lightball'
]

export const TYPE_GSC_BERRY: ItemId[] = [
  'oran', 'pecha', 'aspear', 'rawst', 'pecha', 'cheri', 'chesto'
]

export const TYPE_GSC_BERRY_B: ItemId[] = ['lum', 'sitrus']

export const TYPE_RSE_BERRY: ItemId[] = [
  'oran', 'pecha', 'aspear', 'rawst', 'pecha', 'cheri', 'chesto', 'lum', 'sitrus', 'figy'
]

const TYPE_ITEMS = [...TYPE_ITEMS_A, ...TYPE_ITEMS_B]

export const TMS_RB: ItemId[] = [
  'tm-Hyper Beam', 'tm-Ice Punch', 'tm-Thunder Punch', 'tm-Fire Punch',
  'tm-Dream Eater', 'tm-Snore', 'tm-Tri Attack', 'tm-Double-Edge',
  'tm-Dragon Rage', 'tm-Dig',
  'tm-Bide', 'tm-Bubble Beam', 'tm-Thunderbolt', 'tm-Mega Drain',
  'tm-Sludge', 'tm-Psywave', 'tm-Fire Blast', 'tm-Earthquake',
  'tm-Egg Bomb',
]

export const TMS_GS: ItemId[] = [
  'tm-Mud-Slap', 'tm-Fury Cutter', 'tm-Rollout', 'tm-Shadow Ball',
  'tm-Dynamic Punch', 'tm-Iron Tail', 'tm-Icy Wind', 'tm-Dragon Breath',
  'tm-Zap Cannon', 'tm-Steel Wing', 'tm-Swift',
]

export const TMS_RSE: ItemId[] = [
  'tm-Rock Tomb', 'tm-Focus Punch', 'tm-Shock Wave', 'tm-Overheat',
  'tm-Facade', 'tm-Aerial Ace', 'tm-Extrasensory', 'tm-Water Pulse',
  'tm-Dive', 'tm-Nature Power', 'tm-Secret Power',
]

export const TRS_RB: ItemId[] = [
  'tr-String Shot', 'tr-Swords Dance', 'tr-Mimic', 'tr-Self-Destruct',
  'tr-Thunder Wave', 'tr-Metronome', 'tr-Agility', 'tr-Mimic',
  'tr-Poison Powder', 'tr-Haze',
]

export const TRS_GS: ItemId[] = [
  'tr-Protect', 'tr-Swagger', 'tr-Defense Curl', 'tr-Hypnosis',
  'tr-Confuse Ray', 'tr-Reflect', 'tr-Light Screen', 'tr-Belly Drum',
  'tr-Cotton Spore',
]

export const TRS_RSE: ItemId[] = [
  'tr-Iron Defense', 'tr-Flatter', 'tr-Bulk Up', 'tr-Calm Mind',
  'tr-Dragon Dance', 'tr-Grass Whistle', 'tr-Charm', 'tr-Feather Dance',
  'tr-Knock Off', 'tr-Fake Tears', 'tr-Tickle', 'tr-Mud Sport',
]

export const TRS_DPPt: ItemId[] = [
  'tr-Nasty Plot',
]

export const TREASURE: ItemId[] = [
  'bigmushroom', 'bigpearl', 'nugget', 'redshard', 'greenshard', 'blueshard',
  'yellowshard', 'heartscale', 'shoalsalt', 'shoalshell',
]

export const RAIDS_1: ItemId[] = [
  'expcandyxs', 'expcandys', 'expcandym',
]

export const RAIDS_2: ItemId[] = [
  'wishingpiece', 'expcandym', 'expcandyl', 'expcandyxl',
]

export const DPP_EVOS: ItemId[] = [
  'reapercloth', 'tm-Rollout', 'tr-Mimic',
]

// Pattern:
//   Wins = Wins(T-1) + X
//   where X = X(T-1) + 24
export const PRIZE_TIERS = [{
  wins: -1,
  items: ['pokeball']
}, {
  wins: 6,
  items: ['pokeball', ...TYPE_ITEMS_A]
}, {
  wins: 24,
  items: [...BALLS_A, ...TYPE_ITEMS]
}, {
  wins: 48,
  items: [...BALLS_A, ...BALLS_B, ...TYPE_ITEMS]
}, {
  wins: 96,
  items: [...BALLS_C, ...TYPE_ITEMS]
}, {
  wins: 144,
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD]
}, {
  wins: 216,
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_GSC_BERRY]
}, {
  wins: 312,
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_GSC_BERRY, ...TYPE_GSC_BERRY_B]
}, {
  wins: 432,
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin']
}, {
  wins: 576,
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB]
}, {
  wins: 744,
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS]
}, {
  wins: 936,
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE]
}, {
  wins: 1152,
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE, ...DPP_EVOS]
}]
