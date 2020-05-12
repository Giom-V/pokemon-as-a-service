const HELD_TYPE_ITEM = (label) => {
    return {
        label,
        category: 'battle',
        buy: 16, sell: 12,
    };
};
const APRICORN_BALL = (label) => {
    return {
        label,
        category: 'balls',
        buy: 0, sell: 2,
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
    },
    greatball: {
        label: 'Great Ball',
        category: 'balls',
        buy: 4, sell: 3,
    },
    ultraball: {
        label: 'Ultra Ball',
        category: 'balls',
        buy: 8, sell: 6,
    },
    masterball: {
        label: 'Master Ball',
        category: 'balls',
        buy: 24, sell: 20,
    },
    safariball: APRICORN_BALL('Safari Ball'),
    fastball: APRICORN_BALL('Fast Ball'),
    friendball: APRICORN_BALL('Friend Ball'),
    heavyball: APRICORN_BALL('Heavy Ball'),
    levelball: APRICORN_BALL('Level Ball'),
    loveball: APRICORN_BALL('Love Ball'),
    lureball: APRICORN_BALL('Lure Ball'),
    moonball: APRICORN_BALL('Moon Ball'),
    competitionball: APRICORN_BALL('Competition Ball'),
    premierball: {
        label: 'Premier Ball',
        category: 'balls',
        buy: 0, sell: 0
    }
};
const ITEMS_TREASURE = {
    tinymushroom: {
        label: 'Tiny Mushroom',
        category: 'treasure',
        buy: 0, sell: 6,
    },
    bigmushroom: {
        label: 'Big Mushroom',
        category: 'treasure',
        buy: 0, sell: 10,
    },
    nugget: {
        label: 'Nugget',
        category: 'treasure',
        buy: 0, sell: 10,
    },
    // bignugget: {
    //   label: 'Big Nugget',
    //   category: 'treasure',
    //   buy: 0, sell: 20,
    // },
    pearl: {
        label: 'Pearl',
        category: 'treasure',
        buy: 0, sell: 6
    },
    bigpearl: {
        label: 'Big Pearl',
        category: 'treasure',
        buy: 0, sell: 10,
    },
    stardust: {
        label: 'Stardust',
        category: 'treasure',
        buy: 0, sell: 6
    },
    starpiece: {
        label: 'Star Piece',
        category: 'treasure',
        buy: 0, sell: 6,
    },
    redshard: {
        label: 'Red Shard',
        category: 'treasure',
        buy: 0, sell: 0
    },
    greenshard: {
        label: 'Green Shard',
        category: 'treasure',
        buy: 0, sell: 0
    },
    blueshard: {
        label: 'Blue Shard',
        category: 'treasure',
        buy: 0, sell: 0
    },
    yellowshard: {
        label: 'Yellow Shard',
        category: 'treasure',
        buy: 0, sell: 0
    },
    heartscale: {
        label: 'Heart Scale',
        category: 'treasure',
        buy: 0, sell: 0
    },
};
const ITEMS_HOLD = {
    kingsrock: {
        label: `King's Rock`,
        category: 'hold',
        buy: 24, sell: 22
    },
    metalcoat: {
        label: 'Metal Coat',
        category: 'hold',
        buy: 24, sell: 22
    },
    dragonscale: {
        label: 'Dragon Scale',
        category: 'hold',
        buy: 48, sell: 44
    },
    upgrade: {
        label: 'Upgrade',
        category: 'hold',
        buy: 48, sell: 44
    }
};
const ITEMS_OTHER = {
    firestone: {
        label: 'Fire Stone',
        category: 'items',
        buy: 24, sell: 6
    },
    leafstone: {
        label: 'Leaf Stone',
        category: 'items',
        buy: 24, sell: 6
    },
    moonstone: {
        label: 'Moon Stone',
        category: 'items',
        buy: 24, sell: 6,
    },
    sunstone: {
        label: 'Sun Stone',
        category: 'items',
        buy: 24, sell: 6
    },
    thunderstone: {
        label: 'Thunder Stone',
        category: 'items',
        buy: 24, sell: 6
    },
    waterstone: {
        label: 'Water Stone',
        category: 'items',
        buy: 24, sell: 6
    },
    everstone: {
        label: 'Everstone',
        category: 'items',
        buy: 6, sell: 6
    },
    carbos: {
        label: 'Carbos',
        category: 'items',
        buy: 0, sell: 3
    },
    protein: {
        label: 'Protein',
        category: 'items',
        buy: 0, sell: 3
    },
    iron: {
        label: 'Iron',
        category: 'items',
        buy: 0, sell: 3
    },
    seaincense: {
        label: 'Sea Incense',
        category: 'items',
        buy: 0, sell: 12
    },
    laxincense: {
        label: 'Lax Incense',
        category: 'items',
        buy: 0, sell: 12
    },
    raidpass: {
        label: 'Raid Pass',
        category: 'items',
        buy: 150, sell: 0,
    },
    wishingpiece: {
        label: 'Wishing Piece',
        category: 'items',
        buy: 75, sell: 1,
    },
    expcandyxs: {
        label: 'Exp. Candy XS',
        category: 'items',
        buy: 0, sell: 1,
    },
    expcandys: {
        label: 'Exp. Candy S',
        category: 'items',
        buy: 0, sell: 2,
    },
    expcandym: {
        label: 'Exp. Candy M',
        category: 'items',
        buy: 0, sell: 4,
    },
    expcandyl: {
        label: 'Exp. Candy L',
        category: 'items',
        buy: 0, sell: 6,
    },
    expcandyxl: {
        label: 'Exp. Candy XL',
        category: 'items',
        buy: 0, sell: 8,
    },
    rarecandy: {
        label: 'Rare Candy',
        category: 'items',
        buy: 0, sell: 12,
    },
};
const BERRY = (label) => {
    return {
        label,
        category: 'berry',
        buy: 8, sell: 4,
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
        buy: 18, sell: 9
    },
    focusband: {
        label: 'Focus Band',
        category: 'battle',
        buy: 18, sell: 6
    },
    luckypunch: {
        label: 'Lucky Punch',
        category: 'battle',
        buy: 12, sell: 6
    },
    thickclub: {
        label: 'Thick Club',
        category: 'battle',
        buy: 12, sell: 6,
    },
    leek: {
        label: 'Leek',
        category: 'battle',
        buy: 12, sell: 6
    },
    metalpowder: {
        label: 'Metal Powder',
        category: 'battle',
        buy: 12, sell: 6
    },
    lightball: {
        label: 'Light Ball',
        category: 'battle',
        buy: 12, sell: 6,
    },
    leftovers: {
        label: 'Leftovers',
        category: 'battle',
        buy: 24, sell: 12
    },
    quickclaw: {
        label: 'Quick Claw',
        category: 'battle',
        buy: 24, sell: 12
    },
    scopelens: {
        label: 'Scope Lens',
        category: 'battle',
        buy: 36, sell: 18
    },
    amuletcoin: {
        label: 'Amulet Coin',
        category: 'battle',
        buy: 36, sell: 18
    },
};
const ITEMS_MOVES = {
    [TX('tm', 'Hyper Beam')]: {
        label: 'TM-000 Hyper Beam',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Solar Beam')]: {
        label: 'TM-001 Solar Beam',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Ice Punch')]: {
        label: 'TM-002 Ice Punch',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Thunder Punch')]: {
        label: 'TM-003 Thunder Punch',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Fire Punch')]: {
        label: 'TM-004 Fire Punch',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Dream Eater')]: {
        label: 'TM-005 Dream Eater',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Snore')]: {
        label: 'TM-006 Snore',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Tri Attack')]: {
        label: 'TM-007 Tri Attack',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Double-Edge')]: {
        label: 'TM-008 Double-Edge',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Dragon Rage')]: {
        label: 'TM-009 Dragon Rage',
        category: 'tms',
        buy: 20, sell: 10
    },
    [TX('tm', 'Dig')]: {
        label: 'TM-010 Dig',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Bide')]: {
        label: 'TM-011 Bide',
        category: 'tms',
        buy: 0, sell: 15
    },
    [TX('tm', 'Bubble Beam')]: {
        label: 'TM-012 Bubble Beam',
        category: 'tms',
        buy: 0, sell: 15
    },
    [TX('tm', 'Thunderbolt')]: {
        label: 'TM-013 Thunderbolt',
        category: 'tms',
        buy: 0, sell: 15
    },
    [TX('tm', 'Mega Drain')]: {
        label: 'TM-014 Mega Drain',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Sludge')]: {
        label: 'TM-015 Sludge',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Psywave')]: {
        label: 'TM-016 Psywave',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Fire Blast')]: {
        label: 'TM-017 Fire Blast',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Earthquake')]: {
        label: 'TM-018 Earthquake',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Zap Cannon')]: {
        label: 'TM-019 Zap Cannon',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Steel Wing')]: {
        label: 'TM-020 Steel Wing',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Mud-Slap')]: {
        label: 'TM-021 Mud-Slap',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Fury Cutter')]: {
        label: 'TM-022 Fury Cutter',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Rollout')]: {
        label: 'TM-023 Rollout',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Shadow Ball')]: {
        label: 'TM-024 Shadow Ball',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Dynamic Punch')]: {
        label: 'TM-025 Dynamic Punch',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Iron Tail')]: {
        label: 'TM-026 Iron Tail',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Icy Wind')]: {
        label: 'TM-027 Icy Wind',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Dragon Breath')]: {
        label: 'TM-028 Dragon Breath',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Egg Bomb')]: {
        label: 'TM-029 Egg Bomb',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Swift')]: {
        label: 'TM-030 Swift',
        category: 'tms',
        buy: 40, sell: 20
    },
    [TX('tm', 'Rock Tomb')]: {
        label: 'TM-031 Rock Tomb',
        category: 'tms',
        buy: 0, sell: 20
    },
    // 'tm-Focus Punch': {
    //   label: 'TM-032 Focus Punch',
    //   category: 'tms',
    //   buy: 0, sell: 20
    // },
    [TX('tm', 'Shock Wave')]: {
        label: 'TM-033 Shock Wave',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Overheat')]: {
        label: 'TM-034 Overheat',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Facade')]: {
        label: 'TM-035 Facade',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Aerial Ace')]: {
        label: 'TM-036 Aerial Ace',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Extrasensory')]: {
        label: 'TM-037 Extrasensory',
        category: 'tms',
        buy: 0, sell: 20
    },
    [TX('tm', 'Water Pulse')]: {
        label: 'TM-038 Water Pulse',
        category: 'tms',
        buy: 0, sell: 20
    },
    // 'tm-Rock Slide': {
    //   label: 'TM-039 Rock Slide',
    //   category: 'tms',
    //   buy: 40, sell: 20
    // },
    [TX('tm', 'Volt Tackle')]: {
        label: 'TM-040 Volt Tackle',
        category: 'tms',
        buy: 20, sell: 10
    },
    // 'tm-Smelling Salts': {
    // 
    // },
    // 'tm-Hyper Voice': {
    // }
    // 'tm-Petal Blizzard': {
    // }
    // 'tm-Rock Blast': {
    // }
    // 'tm-Spark': {
    // }
    // 'tm-Giga Impact': {
    // }
    [TX('tr', 'String Shot')]: {
        label: 'TR-000 String Shot',
        category: 'trs',
        buy: 0, sell: 10
    },
    [TX('tr', 'Protect')]: {
        label: 'TR-001 Protect',
        category: 'trs',
        buy: 0, sell: 10
    },
    [TX('tr', 'Swagger')]: {
        label: 'TR-002 Swagger',
        category: 'trs',
        buy: 0, sell: 10
    },
    [TX('tr', 'Defense Curl')]: {
        label: 'TR-003 Defense Curl',
        category: 'trs',
        buy: 0, sell: 10
    },
    [TX('tr', 'Swords Dance')]: {
        label: 'TR-004 Swords Dance',
        category: 'trs',
        buy: 0, sell: 10
    },
    [TX('tr', 'Mimic')]: {
        label: 'TR-005 Mimic',
        category: 'trs',
        buy: 0, sell: 10
    },
    [TX('tr', 'Self-Destruct')]: {
        label: 'TR-006 Self-Destruct',
        category: 'trs',
        buy: 0, sell: 10
    },
    [TX('tr', 'Thunder Wave')]: {
        label: 'TR-007 Thunder Wave',
        category: 'trs',
        buy: 0, sell: 10
    },
    [TX('tr', 'Metronome')]: {
        label: 'TR-008 Metronome',
        category: 'trs',
        buy: 16, sell: 8,
    },
    [TX('tr', 'Hypnosis')]: {
        label: 'TR-009 Hypnosis',
        category: 'trs',
        buy: 16, sell: 8,
    },
    // 'tr-Will-o-wisp': {
    //   label: 'TR-010 Will-o-wisp',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Poisonpowder': {
    //   label: 'TR-011 Poisonpowder',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Endure': {
    //   label: 'TR-012 Endure',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Bulk Up': {
    //   label: 'TR-013 Bulk Up',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Calm Mind': {
    //   label: 'TR-014 Calm Mind',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Fake Out': {
    //   label: 'TR-015 Fake Out',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
    // 'tr-Dragon Dance': {
    //   label: 'TR-016 Dragon Dance',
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
    [TX('tr', 'Iron Defense')]: {
        label: 'TR-020 Iron Defense',
        category: 'trs',
        buy: 16, sell: 8,
    },
    // 'tr-Agility': {
    //   label: 'TR-021 Agility',
    //   category: 'trs',
    //   buy: 16, sell: 8,
    // },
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
        buy: 16, sell: 8,
    },
};
export const ITEMS = Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, ITEMS_POKEBALLS), ITEMS_TREASURE), ITEMS_OTHER), ITEMS_HOLD), ITEMS_BERRIES), ITEMS_BATTLE), ITEMS_MOVES);
//# sourceMappingURL=items-list.js.map