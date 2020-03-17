const HELD_TYPE_ITEM = (label) => {
    return {
        label,
        category: 'battle',
        buy: 4, sell: 3,
    };
};
const APRICORN_BALL = (label) => {
    return {
        label,
        category: 'balls',
        buy: 0, sell: 2,
    };
};
const ITEMS_POKEBALLS = {
    // Pokeballs
    pokeball: {
        label: 'Pokeball',
        category: 'balls',
        buy: 1, sell: 1,
    },
    greatball: {
        label: 'Greatball',
        category: 'balls',
        buy: 3, sell: 3,
    },
    ultraball: {
        label: 'Ultra Ball',
        category: 'balls',
        buy: 8, sell: 8,
    },
    masterball: {
        label: 'Master Ball',
        category: 'balls',
        buy: 24, sell: 24,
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
};
const ITEMS_TREASURE = {
    tinymushroom: {
        label: 'Tiny Mushroom',
        category: 'treasure',
        buy: 0, sell: 2,
    },
    bigmushroom: {
        label: 'Big Mushroom',
        category: 'treasure',
        buy: 0, sell: 3,
    },
    nugget: {
        label: 'Nugget',
        category: 'treasure',
        buy: 0, sell: 3,
    },
    // bignugget: {
    //   label: 'Big Nugget',
    //   category: 'treasure',
    //   buy: 0, sell: 5,
    // },
    pearl: {
        label: 'Pearl',
        category: 'treasure',
        buy: 0, sell: 2
    },
    // bigpearl: {
    //   label: 'Big Pearl',
    //   category: 'treasure',
    //   buy: 0, sell: 4,
    // },
    stardust: {
        label: 'Stardust',
        category: 'treasure',
        buy: 0, sell: 2
    },
};
const ITEMS_HOLD = {
    kingsrock: {
        label: 'Kings Rock',
        category: 'hold',
        buy: 24, sell: 24
    },
    metalcoat: {
        label: 'Metal Coat',
        category: 'hold',
        buy: 24, sell: 24
    },
    dragonscale: {
        label: 'Dragon Scale',
        category: 'hold',
        buy: 48, sell: 48
    },
    upgrade: {
        label: 'Upgrade',
        category: 'hold',
        buy: 48, sell: 48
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
        label: 'Thunderstone',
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
    }
};
const BERRY = (label) => {
    return {
        label,
        category: 'berry',
        buy: 60, sell: 4,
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
};
const ITEMS_BATTLE = {
    blackbelt: HELD_TYPE_ITEM('Black Belt'),
    blackglasses: HELD_TYPE_ITEM('Black Glasses'),
    dragonfang: HELD_TYPE_ITEM('Dragon Fang'),
    hardstone: HELD_TYPE_ITEM('Hard Stone'),
    miracleseed: HELD_TYPE_ITEM('Miracle Seed'),
    mysticwater: HELD_TYPE_ITEM('Mystic Water'),
    nevermeltice: HELD_TYPE_ITEM('Never Melt Ice'),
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
        buy: 10, sell: 5
    },
    focusband: {
        label: 'Focus Band',
        category: 'battle',
        buy: 10, sell: 5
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
        buy: 24, sell: 12
    },
    amuletcoin: {
        label: 'Amulet Coin',
        category: 'battle',
        buy: 24, sell: 12
    },
};
const ITEMS_MOVES = {
    'tm-Hyper Beam': {
        label: 'TM-001 Hyper Beam',
        category: 'tms',
        buy: 0, sell: 20
    },
    'tr-String Shot': {
        label: 'TR-001 String Shot',
        category: 'trs',
        buy: 0, sell: 10
    },
};
export const ITEMS = Object.assign({}, ITEMS_POKEBALLS, ITEMS_TREASURE, ITEMS_OTHER, ITEMS_HOLD, ITEMS_BERRIES, ITEMS_BATTLE, ITEMS_MOVES);
//# sourceMappingURL=items-list.js.map