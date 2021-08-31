import { ItemId } from "./type-item"

export const BALLS_A: ItemId[] = [
  'pokeball', 'lureball', 'levelball', 'loveball', 'moonball'
]

export const BALLS_B: ItemId[] = [
  'heavyball', 'fastball', 'friendball'
]

export const BALLS_C: ItemId[] = [
  'greatball', 'ultraball'
]

export const BALLS_D: ItemId[] = [
  'quickball', 'duskball', 'repeatball',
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
  'thickclub', 'leek', 'metalpowder', 'lightball',
]

export const TYPE_GSC_BERRY: ItemId[] = [
  'oran', 'pecha', 'aspear', 'rawst', 'pecha', 'cheri', 'chesto'
]

export const TYPE_GSC_BERRY_B: ItemId[] = ['lum', 'sitrus']

export const TYPE_RSE_BERRY: ItemId[] = [
  'oran', 'pecha', 'aspear', 'rawst', 'pecha', 'cheri', 'chesto', 'lum', 'sitrus', 'figy'
]

export const TYPE_ELEMENTAL_BERRY: ItemId[] = [
  'occa', 'passho', 'wacan', 'rindo', 'yache', 'chople', 'kebia', 'shuca',
  'coba', 'payapa', 'tanga', 'charti', 'kasib', 'haban', 'colbur', 'roseli',
  'growthmulch', 'dampmulch', 'stablemulch', 'gooeymulch', 'amazemulch',
  'richmulch',
]

export const TYPE_PINCH_BERRY: ItemId[] = [
  'liechi', 'ganlon', 'salac', 'petaya', 'micle', 'cutsap', 'jaboca', 'rowap',
]

export const TYPE_TREASURE_BERRY: ItemId[] = [
  'belue', 'bluk', 'cornn', 'durin', 'magost', 'nanab', 'nomel', 'pamtre',
  'pinap', 'rabuta', 'razz', 'spelon', 'watmel', 'wepear', 'kee', 'maranga',
  'aguav', 'grepa', 'hondew', 'iapapa', 'mago', 'qualot', 'tamato', 'wiki',
]

export const TYPE_DPPT_HOLD: ItemId[] = [
  'scopelens', 'widelens', 'lifeorb', 'toxicorb', 'flameorb', 'choiceband',
  'choicescarf', 'choicespecs', 'blacksludge', 'expertbelt', 'metronome',
]

export const TYPE_BW_HOLD: ItemId[] = [
  'airballoon', 'healthwing', 'musclewing', 'resistwing', 'geniuswing',
  'cleverwing', 'swiftwing',
]

export const TYPE_ITEMS = [...TYPE_ITEMS_A, ...TYPE_ITEMS_B]

export const TMS_RB: ItemId[] = [
  'tm-Hyper Beam', 'tm-Ice Punch', 'tm-Thunder Punch', 'tm-Fire Punch',
  'tm-Dream Eater', 'tm-Snore', 'tm-Tri Attack', 'tm-Double-Edge',
  'tm-Dragon Rage', 'tm-Dig',
  'tm-Bide', 'tm-Bubble Beam', 'tm-Thunderbolt', 'tm-Mega Drain',
  'tm-Sludge', 'tm-Psywave', 'tm-Fire Blast', 'tm-Earthquake',
  'tm-Egg Bomb', 'tm-Fire Spin',
]

export const TMS_GS: ItemId[] = [
  'tm-Mud-Slap', 'tm-Fury Cutter', 'tm-Rollout', 'tm-Shadow Ball',
  'tm-Dynamic Punch', 'tm-Iron Tail', 'tm-Icy Wind', 'tm-Dragon Breath',
  'tm-Zap Cannon', 'tm-Steel Wing', 'tm-Swift', 'tm-Ancient Power',
]

export const TMS_RSE: ItemId[] = [
  'tm-Rock Tomb', 'tm-Focus Punch', 'tm-Shock Wave', 'tm-Overheat',
  'tm-Facade', 'tm-Aerial Ace', 'tm-Extrasensory', 'tm-Water Pulse',
  'tm-Dive', 'tm-Nature Power', 'tm-Secret Power', 'tm-Sand Tomb',
  'tm-Weather Ball',
]

export const TMS_DPPt: ItemId[] = [
  'tm-Double Hit', 'tm-Stone Edge', 'tm-Leaf Storm', 'tm-Close Combat',
  'tm-Brine', 'tm-Shadow Claw', 'tm-Flash Cannon', 'tm-Ice Shard',
  'tm-Charge Beam', 'tm-Dark Pulse',
]

export const TMS_BW: ItemId[] = [
  'tm-Sludge Wave', 'tm-Chip Away', 'tm-Steamroller', 'tm-Electroweb',
  'tm-Bulldoze', 'tm-Sky Drop', 'tm-Frost Breath', 'tm-Dual Chop',
]

export const TRS_RB: ItemId[] = [
  'tr-String Shot', 'tr-Swords Dance', 'tr-Mimic', 'tr-Self-Destruct',
  'tr-Thunder Wave', 'tr-Metronome', 'tr-Agility', 'tr-Mimic',
  'tr-Poison Powder', 'tr-Haze', 'tr-Leech Seed',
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
  'tr-Endeavor', 'tr-Fake Out',
]

export const TRS_DPPt: ItemId[] = [
  'tr-Nasty Plot', 'tr-Embargo', 'tr-Defog', 'tr-Rock Polish', 'tr-Acupressure',
  'tr-Power Trick', 'tr-Power Swap', 'tr-Guard Swap', 'tr-Switcheroo',
  'tr-Trick Room', 'tr-Tailwind',
]

export const TRS_BW: ItemId[] = [
  'tr-Telekinesis', 'tr-Autotomize', 'tr-Cotton Guard', 'tr-Work Up', 'tr-Shift Gear',
  'tr-Shell Smash', 'tr-Coil', 'tr-Soak', 'tr-Magic Room', 'tr-Wonder Room',
  'tr-Guard Split', 'tr-Power Split', 'tr-Quick Guard', 'tr-Hone Claws',
]

export const TREASURE: ItemId[] = [
  'bigmushroom', 'bigpearl', 'nugget', 'redshard', 'greenshard', 'blueshard',
  'yellowshard', 'heartscale', 'shoalsalt', 'shoalshell',
]

export const TREASURE_RARE: ItemId[] = [
  'bignugget', 'pearlstring', 'balmmushroom', 'cometshard',
]

export const TREASURE_RELIC: ItemId[] = [
  'reliccopper', 'reliccopper', 'reliccopper',
  'relicsilver', 'relicsilver', 'relicgold',
  'relicvase', 'relicband', 'relicstatue', 'reliccrown',
]

export const RAIDS_1: ItemId[] = [
  'expcandyxs', 'expcandys', 'expcandym',
]

export const RAIDS_2: ItemId[] = [
  'wishingpiece', 'expcandym', 'expcandyl', 'expcandyxl',
]

// For special raids: 7+
export const RAIDS_3: ItemId[] = [
  'raidpass', 'expcandyl', 'expcandyxl', 'rarecandy'
]

export const DPP_EVOS: ItemId[] = [
  'reapercloth', 'tm-Rollout', 'tr-Mimic', 'tm-Double Hit', 'tm-Ancient Power',
  'razorclaw', 'razorfang', 'duskstone', 'shinystone', 'ovalstone', 'electirizer',
  'protector', 'dubiousdisc', 'magmarizer', 'dawnstone',
]

export const INCENSE: ItemId[] = [
  'seaincense', 'laxincense', 'rockincense', 'luckincense',
  'waveincense', 'fullincense', 'oddincense', 'roseincense',
]

export function winTier(tier: number) {
  return 12 * (Math.pow(tier, 2) - tier + 6)
}

// Pattern:
//   Wins = Wins(T-1) + X
//   where X = X(T-1) + 24
// Use https://docs.google.com/spreadsheets/d/1sq3WUxgAUupwLsM_0rSCwi8xN1Q6lrH3By-1nTFYUOU/edit?resourcekey=0-3zN2s_RGiJCKS6BxYkYWqg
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
  wins: winTier(0),
  items: [...BALLS_A, ...BALLS_B, ...TYPE_ITEMS]
}, {
  wins: winTier(1),
  items: [...BALLS_C, ...TYPE_ITEMS]
}, {
  wins: winTier(2),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD]
}, {
  wins: winTier(3),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_GSC_BERRY]
}, {
  wins: winTier(4),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_GSC_BERRY, ...TYPE_GSC_BERRY_B]
}, {
  wins: winTier(5),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin']
}, {
  wins: winTier(6),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB]
}, {
  wins: winTier(7),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS]
}, {
  wins: winTier(8),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE]
}, {
  wins: winTier(9),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE, ...DPP_EVOS]
}, {
  wins: winTier(10),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE, ...TMS_DPPt, ...DPP_EVOS]
}, {
  wins: winTier(11),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE, ...TMS_DPPt, ...DPP_EVOS, ...TYPE_DPPT_HOLD]
}, {
  wins: winTier(12),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE, ...TMS_DPPt, ...DPP_EVOS, ...TYPE_DPPT_HOLD,
    ...TYPE_ELEMENTAL_BERRY]
}, {
  wins: winTier(13),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE, ...TMS_DPPt, ...DPP_EVOS, ...TYPE_DPPT_HOLD,
    ...TYPE_ELEMENTAL_BERRY, ...TYPE_PINCH_BERRY]
}, {
  wins: winTier(14),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE, ...TMS_DPPt, ...DPP_EVOS, ...TYPE_DPPT_HOLD,
    ...TYPE_ELEMENTAL_BERRY, ...TYPE_PINCH_BERRY,
    ...TYPE_TREASURE_BERRY]
}, {
  wins: winTier(15),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE, ...TMS_DPPt, ...DPP_EVOS, ...TYPE_DPPT_HOLD,
    ...TYPE_ELEMENTAL_BERRY, ...TYPE_PINCH_BERRY,
    ...TYPE_TREASURE_BERRY,
    ...TMS_BW, ...TRS_BW, ...TREASURE_RARE]
}, {
  wins: winTier(16),
  items: [...BALLS_C, ...TYPE_ITEMS, ...TYPE_GSC_HOLD,
    ...TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...TMS_RB, ...TMS_GS,
    ...TMS_RSE, ...TMS_DPPt, ...DPP_EVOS, ...TYPE_DPPT_HOLD,
    ...TYPE_ELEMENTAL_BERRY, ...TYPE_PINCH_BERRY,
    ...TYPE_TREASURE_BERRY,
    ...TMS_BW, ...TRS_BW, ...TREASURE_RARE, ...TYPE_BW_HOLD]
}]
