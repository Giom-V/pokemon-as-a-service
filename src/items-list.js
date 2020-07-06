"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const HELD_TYPE_ITEM = (label) => {
    return {
        label,
        category: 'battle',
        buy: 16, sell: 12,
        battle: true,
        daycare: true,
    };
};
const APRICORN_BALL = (label) => {
    return {
        label,
        category: 'balls',
        buy: 0, sell: 3,
        battle: false,
        daycare: false,
    };
};
const DEVON_BALL = (label) => {
    return {
        label,
        category: 'balls',
        buy: 4, sell: 3,
        battle: false,
        daycare: false,
    };
};
const TX = (cat, move) => {
    return `${cat}-${move}`;
};
const ITEMS_POKEBALLS = {
    // Pokeballs
    pokeball: {
        label: 'Poké Ball',
        category: 'balls',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    greatball: {
        label: 'Great Ball',
        category: 'balls',
        buy: 4, sell: 3,
        battle: false, daycare: false,
    },
    ultraball: {
        label: 'Ultra Ball',
        category: 'balls',
        buy: 8, sell: 6,
        battle: false, daycare: false,
    },
    masterball: {
        label: 'Master Ball',
        category: 'balls',
        buy: 24, sell: 20,
        battle: false, daycare: false,
    },
    safariball: APRICORN_BALL('Safari Ball'),
    fastball: APRICORN_BALL('Fast Ball'),
    friendball: APRICORN_BALL('Friend Ball'),
    heavyball: APRICORN_BALL('Heavy Ball'),
    levelball: APRICORN_BALL('Level Ball'),
    loveball: APRICORN_BALL('Love Ball'),
    lureball: APRICORN_BALL('Lure Ball'),
    moonball: APRICORN_BALL('Moon Ball'),
    competitionball: APRICORN_BALL('Sport Ball'),
    diveball: DEVON_BALL('Dive Ball'),
    luxuryball: DEVON_BALL('Luxury Ball'),
    nestball: DEVON_BALL('Nest Ball'),
    netball: DEVON_BALL('Net Ball'),
    repeatball: DEVON_BALL('Repeat Ball'),
    premierball: {
        label: 'Premier Ball',
        category: 'balls',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    }
};
const ITEMS_TREASURE = {
    tinymushroom: {
        label: 'Tiny Mushroom',
        category: 'treasure',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    bigmushroom: {
        label: 'Big Mushroom',
        category: 'treasure',
        buy: 0, sell: 10,
        battle: false, daycare: false,
    },
    nugget: {
        label: 'Nugget',
        category: 'treasure',
        buy: 0, sell: 10,
        battle: false, daycare: false,
    },
    // bignugget: {
    //   label: 'Big Nugget',
    //   category: 'treasure',
    //   buy: 0, sell: 20,
    // },
    pearl: {
        label: 'Pearl',
        category: 'treasure',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    bigpearl: {
        label: 'Big Pearl',
        category: 'treasure',
        buy: 0, sell: 10,
        battle: false, daycare: false,
    },
    stardust: {
        label: 'Stardust',
        category: 'treasure',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    starpiece: {
        label: 'Star Piece',
        category: 'treasure',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    redshard: {
        label: 'Red Shard',
        category: 'treasure',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    greenshard: {
        label: 'Green Shard',
        category: 'treasure',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    blueshard: {
        label: 'Blue Shard',
        category: 'treasure',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    yellowshard: {
        label: 'Yellow Shard',
        category: 'treasure',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    heartscale: {
        label: 'Heart Scale',
        category: 'treasure',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    shoalsalt: {
        label: 'Shoal Salt',
        category: 'treasure',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    shoalshell: {
        label: 'Shoal Shell',
        category: 'treasure',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
};
const ITEMS_HOLD = {
    kingsrock: {
        label: `King's Rock`,
        category: 'hold',
        buy: 24, sell: 22,
        battle: true, daycare: false,
    },
    metalcoat: {
        label: 'Metal Coat',
        category: 'hold',
        buy: 24, sell: 22,
        battle: true, daycare: false,
    },
    dragonscale: {
        label: 'Dragon Scale',
        category: 'hold',
        buy: 48, sell: 44,
        battle: false, daycare: false,
    },
    upgrade: {
        label: 'Upgrade',
        category: 'hold',
        buy: 48, sell: 44,
        battle: false, daycare: false,
    }
};
const ITEMS_OTHER = {
    firestone: {
        label: 'Fire Stone',
        category: 'items',
        buy: 24, sell: 6,
        battle: false, daycare: true,
    },
    leafstone: {
        label: 'Leaf Stone',
        category: 'items',
        buy: 24, sell: 6,
        battle: false, daycare: false,
    },
    moonstone: {
        label: 'Moon Stone',
        category: 'items',
        buy: 24, sell: 6,
        battle: false, daycare: false,
    },
    sunstone: {
        label: 'Sun Stone',
        category: 'items',
        buy: 24, sell: 6,
        battle: false, daycare: true,
    },
    thunderstone: {
        label: 'Thunder Stone',
        category: 'items',
        buy: 24, sell: 6,
        battle: false, daycare: false,
    },
    waterstone: {
        label: 'Water Stone',
        category: 'items',
        buy: 24, sell: 6,
        battle: false, daycare: false,
    },
    everstone: {
        label: 'Everstone',
        category: 'items',
        buy: 6, sell: 6,
        battle: false, daycare: true,
    },
    prismscale: {
        label: 'Prism Scale',
        category: 'items',
        buy: 0, sell: 10,
        battle: false, daycare: false,
    },
    deepseatooth: {
        label: 'Deep Sea Tooth',
        category: 'items',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    deepseascale: {
        label: 'Deep Sea Scale',
        category: 'items',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    carbos: {
        label: 'Carbos',
        category: 'items',
        buy: 0, sell: 3,
        battle: false, daycare: false,
    },
    protein: {
        label: 'Protein',
        category: 'items',
        buy: 0, sell: 3,
        battle: false, daycare: false,
    },
    iron: {
        label: 'Iron',
        category: 'items',
        buy: 0, sell: 3,
        battle: false, daycare: false,
    },
    seaincense: {
        label: 'Sea Incense',
        category: 'items',
        buy: 0, sell: 12,
        battle: true, daycare: true,
    },
    laxincense: {
        label: 'Lax Incense',
        category: 'items',
        buy: 0, sell: 12,
        battle: true, daycare: true,
    },
    raidpass: {
        label: 'Raid Pass',
        category: 'items',
        buy: 150, sell: 0,
        battle: false, daycare: false,
    },
    wishingpiece: {
        label: 'Wishing Piece',
        category: 'items',
        buy: 75, sell: 1,
        battle: false, daycare: false,
    },
    expcandyxs: {
        label: 'Exp. Candy XS',
        category: 'items',
        buy: 0, sell: 1,
        battle: false, daycare: true,
    },
    expcandys: {
        label: 'Exp. Candy S',
        category: 'items',
        buy: 0, sell: 2,
        battle: false, daycare: true,
    },
    expcandym: {
        label: 'Exp. Candy M',
        category: 'items',
        buy: 0, sell: 4,
        battle: false, daycare: true,
    },
    expcandyl: {
        label: 'Exp. Candy L',
        category: 'items',
        buy: 0, sell: 6,
        battle: false, daycare: true,
    },
    expcandyxl: {
        label: 'Exp. Candy XL',
        category: 'items',
        buy: 0, sell: 8,
        battle: false, daycare: true,
    },
    rarecandy: {
        label: 'Rare Candy',
        category: 'items',
        buy: 0, sell: 12,
        battle: false, daycare: true,
    },
};
const BERRY = (label) => {
    return {
        label,
        category: 'berry',
        buy: 8, sell: 4,
        battle: true, daycare: false,
    };
};
const ITEMS_BERRIES = {
    pomeg: BERRY('Pomeg Berry'),
    kelpsy: BERRY('Kelpsy Berry'),
    oran: BERRY('Oran Berry'),
    sitrus: BERRY('Sitrus Berry'),
    aspear: BERRY('Aspear Berry'),
    cheri: BERRY('Cheri Berry'),
    rawst: BERRY('Rawst Berry'),
    chesto: BERRY('Chesto Berry'),
    lum: BERRY('Lum Berry'),
    pecha: BERRY('Pecha Berry'),
    leppa: BERRY('Leppa Berry'),
    persim: BERRY('Persim Berry'),
    chilan: {
        label: 'Chilan Berry',
        category: 'berry',
        buy: 0, sell: 0,
        battle: true, daycare: false,
    },
};
const ITEMS_BATTLE = {
    blackbelt: HELD_TYPE_ITEM('Black Belt'),
    blackglasses: HELD_TYPE_ITEM('Black Glasses'),
    dragonfang: HELD_TYPE_ITEM('Dragon Fang'),
    hardstone: HELD_TYPE_ITEM('Hard Stone'),
    miracleseed: HELD_TYPE_ITEM('Miracle Seed'),
    mysticwater: HELD_TYPE_ITEM('Mystic Water'),
    nevermeltice: HELD_TYPE_ITEM('Never-Melt Ice'),
    softsand: HELD_TYPE_ITEM('Soft Sand'),
    silkscarf: HELD_TYPE_ITEM('Silk Scarf'),
    silverpowder: HELD_TYPE_ITEM('Silver Powder'),
    spelltag: HELD_TYPE_ITEM('Spell Tag'),
    charcoal: HELD_TYPE_ITEM('Charcoal'),
    magnet: HELD_TYPE_ITEM('Magnet'),
    poisonbarb: HELD_TYPE_ITEM('Poison Barb'),
    sharpbeak: HELD_TYPE_ITEM('Sharp Beak'),
    twistedspoon: HELD_TYPE_ITEM('Twisted Spoon'),
    brightpowder: {
        label: 'Bright Powder',
        category: 'battle',
        buy: 18, sell: 9,
        battle: true, daycare: false,
    },
    focusband: {
        label: 'Focus Band',
        category: 'battle',
        buy: 18, sell: 6,
        battle: true, daycare: false,
    },
    luckypunch: {
        label: 'Lucky Punch',
        category: 'battle',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    thickclub: {
        label: 'Thick Club',
        category: 'battle',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    leek: {
        label: 'Leek',
        category: 'battle',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    metalpowder: {
        label: 'Metal Powder',
        category: 'battle',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    lightball: {
        label: 'Light Ball',
        category: 'battle',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    leftovers: {
        label: 'Leftovers',
        category: 'battle',
        buy: 24, sell: 12,
        battle: true, daycare: false,
    },
    quickclaw: {
        label: 'Quick Claw',
        category: 'battle',
        buy: 24, sell: 12,
        battle: true, daycare: false,
    },
    scopelens: {
        label: 'Scope Lens',
        category: 'battle',
        buy: 36, sell: 18,
        battle: true, daycare: false,
    },
    amuletcoin: {
        label: 'Amulet Coin',
        category: 'battle',
        buy: 36, sell: 18,
        battle: true, daycare: false,
    },
    lifeorb: {
        label: 'Life Orb',
        category: 'battle',
        buy: 0, sell: 0,
        battle: true, daycare: false,
    },
    shellbell: {
        label: 'Shell Bell',
        category: 'battle',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    souldew: {
        label: 'Soul Dew',
        category: 'battle',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
};
const ITEMS_MOVES = {
    [TX('tm', 'Hyper Beam')]: {
        label: 'TM-000 Hyper Beam',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Solar Beam')]: {
        label: 'TM-001 Solar Beam',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Ice Punch')]: {
        label: 'TM-002 Ice Punch',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Thunder Punch')]: {
        label: 'TM-003 Thunder Punch',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Fire Punch')]: {
        label: 'TM-004 Fire Punch',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dream Eater')]: {
        label: 'TM-005 Dream Eater',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Snore')]: {
        label: 'TM-006 Snore',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Tri Attack')]: {
        label: 'TM-007 Tri Attack',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Double-Edge')]: {
        label: 'TM-008 Double-Edge',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dive')]: {
        label: 'TM-009 Dive',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dig')]: {
        label: 'TM-010 Dig',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Bide')]: {
        label: 'TM-011 Bide',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Bubble Beam')]: {
        label: 'TM-012 Bubble Beam',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Thunderbolt')]: {
        label: 'TM-013 Thunderbolt',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Mega Drain')]: {
        label: 'TM-014 Mega Drain',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Sludge')]: {
        label: 'TM-015 Sludge',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Psywave')]: {
        label: 'TM-016 Psywave',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Fire Blast')]: {
        label: 'TM-017 Fire Blast',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Earthquake')]: {
        label: 'TM-018 Earthquake',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Zap Cannon')]: {
        label: 'TM-019 Zap Cannon',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Steel Wing')]: {
        label: 'TM-020 Steel Wing',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Mud-Slap')]: {
        label: 'TM-021 Mud-Slap',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Fury Cutter')]: {
        label: 'TM-022 Fury Cutter',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Rollout')]: {
        label: 'TM-023 Rollout',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Shadow Ball')]: {
        label: 'TM-024 Shadow Ball',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dynamic Punch')]: {
        label: 'TM-025 Dynamic Punch',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Iron Tail')]: {
        label: 'TM-026 Iron Tail',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Icy Wind')]: {
        label: 'TM-027 Icy Wind',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dragon Breath')]: {
        label: 'TM-028 Dragon Breath',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Egg Bomb')]: {
        label: 'TM-029 Egg Bomb',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Swift')]: {
        label: 'TM-030 Swift',
        category: 'tms',
        buy: 40, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Rock Tomb')]: {
        label: 'TM-031 Rock Tomb',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    // 'tm-Focus Punch': {
    //   label: 'TM-032 Focus Punch',
    //   category: 'tms',
    //   buy: 0, sell: 20
    // },
    [TX('tm', 'Shock Wave')]: {
        label: 'TM-033 Shock Wave',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Overheat')]: {
        label: 'TM-034 Overheat',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Facade')]: {
        label: 'TM-035 Facade',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Aerial Ace')]: {
        label: 'TM-036 Aerial Ace',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Extrasensory')]: {
        label: 'TM-037 Extrasensory',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Water Pulse')]: {
        label: 'TM-038 Water Pulse',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Rock Slide')]: {
        label: 'TM-039 Rock Slide',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Volt Tackle')]: {
        label: 'TM-040 Volt Tackle',
        category: 'tms',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Smelling Salts')]: {
        label: 'TM-049 Smelling Salts',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Hyper Voice')]: {
        label: 'TM-050 Hyper Voice',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Petal Blizzard')]: {
        label: 'TM-059 Petal Blizzard',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Rock Blast')]: {
        label: 'TM-060 Rock Blast',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Spark')]: {
        label: 'TM-069 Spark',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Giga Impact')]: {
        label: 'TM-070 Giga Impact',
        category: 'tms',
        buy: 0, sell: 20,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dragon Rage')]: {
        label: 'TM-078 Dragon Rage',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Fly')]: {
        label: 'TM-079 Fly',
        category: 'tms',
        buy: 0, sell: 8,
        battle: true, daycare: false,
    },
    //
    /* TRs */
    [TX('tr', 'String Shot')]: {
        label: 'TR-000 String Shot',
        category: 'trs',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Protect')]: {
        label: 'TR-001 Protect',
        category: 'trs',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Swagger')]: {
        label: 'TR-002 Swagger',
        category: 'trs',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Defense Curl')]: {
        label: 'TR-003 Defense Curl',
        category: 'trs',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Swords Dance')]: {
        label: 'TR-004 Swords Dance',
        category: 'trs',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Mimic')]: {
        label: 'TR-005 Mimic',
        category: 'trs',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Self-Destruct')]: {
        label: 'TR-006 Self-Destruct',
        category: 'trs',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Thunder Wave')]: {
        label: 'TR-007 Thunder Wave',
        category: 'trs',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Metronome')]: {
        label: 'TR-008 Metronome',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tr', 'Hypnosis')]: {
        label: 'TR-009 Hypnosis',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tr', 'Will-O-Wisp')]: {
        label: 'TR-010 Will-o-wisp',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tr', 'Poison Powder')]: {
        label: 'TR-011 Poison Powder',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    // 'tr-Endure': {
    //   label: 'TR-012 Endure',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    [TX('tr', 'Bulk Up')]: {
        label: 'TR-013 Bulk Up',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Calm Mind')]: {
        label: 'TR-014 Calm Mind',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Dragon Dance')]: {
        label: 'TR-015 Dragon Dance',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    // 'tr-Fake Out': {
    //   label: 'TR-016 Fake Out',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Frenzy Plant': {
    //   label: 'TR-017 Frenzy Plant',
    //   category: 'trs',
    //   buy: 0, sell: 16,
    // },
    // 'tr-Blast Burn': {
    //   label: 'TR-018 Blast Burn',
    //   category: 'trs',
    //   buy: 0, sell: 16,
    // },
    // 'tr-Hydro Cannon': {
    //   label: 'TR-019 Hydro Cannon',
    //   category: 'trs',
    //   buy: 0, sell: 16,
    // },
    // 'tr-Draco Meteor': {}
    [TX('tr', 'Iron Defense')]: {
        label: 'TR-021 Iron Defense',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tr', 'Agility')]: {
        label: 'TR-022 Agility',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    // 'tr-Tickle': {
    //   label: 'TR-022 Tickle',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Fake Tears': {
    //   label: 'TR-023 Fake Tears',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Featherdance': {
    //   label: 'TR-024 Featherdance',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Endeavor': {
    //   label: 'TR-025 Endeavor',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Ingrain': {
    //   label: 'TR-026 Ingrain',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Knock Off': {
    //   label: 'TR-027 Knock Off',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Imprison': {
    //   label: 'TR-028 Imprison',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Wish': {
    //   label: 'TR-029 Wish',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    [TX('tr', 'Flatter')]: {
        label: 'TR-030 Flatter',
        category: 'trs',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
};
exports.ITEMS = Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, ITEMS_POKEBALLS), ITEMS_TREASURE), ITEMS_OTHER), ITEMS_HOLD), ITEMS_BERRIES), ITEMS_BATTLE), ITEMS_MOVES);
exports.BAZAAR_OPEN = 0;
exports.BAZAAR_CLOSED = 1;
exports.BAZAAR_SOLDOUT = 2;
const generalMoveTutors = [{
        name: 'tm-Rock Slide',
        rate: 5
    }, {
        name: 'tm-Smelling Salts',
        rate: 5
    }, {
        name: 'tm-Hyper Voice',
        rate: 5
    }, {
        name: 'tm-Petal Blizzard',
        rate: 5
    }, {
        name: 'tm-Rock Blast',
        rate: 5
    }, {
        name: 'tm-Spark',
        rate: 5
    }, {
        name: 'tm-Giga Impact',
        rate: 5
    }, {
        name: 'tm-Fly',
        rate: 3
    }, {
        name: 'tr-Bulk Up',
        rate: 3
    }, {
        name: 'tr-Calm Mind',
        rate: 3
    }, {
        name: 'tr-Dragon Dance',
        rate: 3
    }];
exports.BAZAAR = {
    moveTutorLance: {
        name: 'Lance, the move expert',
        isOpen: (date) => {
            // Monday
            return new Date(date).getDay() === 1 ? exports.BAZAAR_OPEN : exports.BAZAAR_CLOSED;
        },
        currency: 'redshard',
        items: generalMoveTutors
    },
    moveTutorLance2: {
        name: 'Lance, the move expert',
        isOpen: (date) => {
            // Friday
            return new Date(date).getDay() === 5 ? exports.BAZAAR_OPEN : exports.BAZAAR_CLOSED;
        },
        currency: 'yellowshard',
        items: generalMoveTutors
    },
    moveTutorSteven: {
        name: 'Steven, the move expert',
        isOpen: (date) => {
            // Tuesday
            return new Date(date).getDay() === 2 ? exports.BAZAAR_OPEN : exports.BAZAAR_CLOSED;
        },
        currency: 'greenshard',
        items: generalMoveTutors
    },
    moveTutorCynthia: {
        name: 'Cynthia, the move expert',
        isOpen: (date) => {
            // Wednesday
            return new Date(date).getDay() === 3 ? exports.BAZAAR_OPEN : exports.BAZAAR_CLOSED;
        },
        currency: 'heartscale',
        items: generalMoveTutors
    },
    moveTutorAlder: {
        name: 'Alder, the move expert',
        isOpen: (date) => {
            // Thursday
            return new Date(date).getDay() === 4 ? exports.BAZAAR_OPEN : exports.BAZAAR_CLOSED;
        },
        currency: 'blueshard',
        items: generalMoveTutors
    },
    moveTutorHayley: {
        name: 'Hayley, the expert breeder',
        isOpen: (date) => {
            // Wednesday
            return new Date(date).getDay() === 3 ? exports.BAZAAR_OPEN : exports.BAZAAR_CLOSED;
        },
        currency: 'heartscale',
        items: [{
                name: 'tm-Volt Tackle',
                rate: 4
            }, {
                name: 'tr-Protect',
                rate: 2
            }, {
                name: 'tr-Defense Curl',
                rate: 2
            }, {
                name: 'tr-Swagger',
                rate: 2
            }, {
                name: 'tr-Flatter',
                rate: 2
            }]
    },
    apricornDudeKurt: {
        name: 'Kurt, the expert Pokeball maker',
        isOpen: (date, items) => {
            const now = new Date(date);
            const dow = now.getDay();
            if (dow === 0 || dow === 6) {
                // The weekend
                return exports.BAZAAR_CLOSED;
            }
            if (now.getDate() % 3 !== 0) {
                // Appears every three days otherwise
                return exports.BAZAAR_CLOSED;
            }
            if (items.fastball >= 5 &&
                items.friendball >= 5 &&
                items.heavyball >= 5 &&
                items.levelball >= 5 &&
                items.loveball >= 5 &&
                items.lureball >= 5 &&
                items.moonball >= 5) {
                return exports.BAZAAR_SOLDOUT;
            }
            return exports.BAZAAR_OPEN;
        },
        maxItems: 5,
        currency: 'pokeball',
        items: [{
                name: 'fastball',
                rate: 4,
            }, {
                name: 'friendball',
                rate: 4
            }, {
                name: 'heavyball',
                rate: 4
            }, {
                name: 'levelball',
                rate: 4
            }, {
                name: 'loveball',
                rate: 4
            }, {
                name: 'lureball',
                rate: 4
            }, {
                name: 'moonball',
                rate: 4
            }]
    },
    bugcatcher: {
        name: 'Bugcatcher Arnie',
        isOpen: (date, items) => {
            const dow = new Date(date).getDay();
            if (dow !== 1 && dow !== 3) {
                // Mondays and Wednesdays only
                return exports.BAZAAR_CLOSED;
            }
            if (items.competitionball >= 10) {
                return exports.BAZAAR_SOLDOUT;
            }
            return exports.BAZAAR_OPEN;
        },
        maxItems: 10,
        currency: 'pokeball',
        items: [{
                name: 'silverpowder',
                rate: 13
            }, {
                name: 'competitionball',
                rate: 4
            }]
    },
    shellcollectorLow: {
        name: 'Low Tide Shell Merchant',
        isOpen: (date) => {
            const hours = new Date(date).getUTCHours();
            // Low
            if (hours < 3 || (hours < 15 && hours >= 9) || hours > 21) {
                return exports.BAZAAR_CLOSED;
            }
            return exports.BAZAAR_OPEN;
        },
        currency: 'shoalsalt',
        items: [{
                name: 'shellbell',
                rate: 4
            }]
    },
    shellcollectorHigh: {
        name: 'High Tide Shell Merchant',
        isOpen: (date) => {
            const hours = new Date(date).getUTCHours();
            // Low
            if ((hours >= 3 && hours < 9) || (hours >= 15 && hours < 21)) {
                return exports.BAZAAR_CLOSED;
            }
            return exports.BAZAAR_OPEN;
        },
        currency: 'shoalshell',
        items: [{
                name: 'shellbell',
                rate: 4
            }]
    },
    vitaminClerk: {
        name: 'Vitamin Clerk',
        isOpen: (date, items) => {
            const hours = new Date(date).getUTCHours();
            // Open at seedy hours
            if (hours > 3 && hours < 21) {
                return exports.BAZAAR_CLOSED;
            }
            if (items.protein >= 5 && items.iron >= 5 && items.carbos >= 5) {
                return exports.BAZAAR_SOLDOUT;
            }
            return exports.BAZAAR_OPEN;
        },
        maxItems: 5,
        currency: 'pokeball',
        items: [{
                name: 'carbos',
                rate: 3,
            }, {
                name: 'protein',
                rate: 3,
            }, {
                name: 'iron',
                rate: 3,
            }]
    },
};
//# sourceMappingURL=items-list.js.map