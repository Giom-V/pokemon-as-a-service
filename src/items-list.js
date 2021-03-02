const HELD_TYPE_ITEM = (label, type) => {
    return {
        label,
        category: 'battle',
        buy: 16, sell: 12,
        description: `An item to be held by a Pokémon. It increases the power of ${type}-type attacks.`,
        battle: true,
        daycare: true,
    };
};
const APRICORN_BALL = (label) => {
    return {
        label,
        category: 'balls',
        description: 'A Poké Ball made from an Apricorn that can catch certain Pokémon',
        buy: 0, sell: 3,
        battle: false,
        daycare: false,
    };
};
const DEVON_BALL = (label) => {
    return {
        label,
        category: 'balls',
        description: 'A Poké Ball produced by the Devon Corporation that can catch certain Pokémon',
        buy: 4, sell: 3,
        battle: false,
        daycare: false,
    };
};
const TX = (cat, move) => {
    return `${cat}-${move}`;
};
const ITEMS_POKEBALLS = {
    // Poké Balls
    pokeball: {
        label: 'Poké Ball',
        category: 'balls',
        description: 'A common Poké Ball used to catch Pokémon',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    greatball: {
        label: 'Great Ball',
        category: 'balls',
        description: 'An uncommon Poké Ball used to catch stronger Pokémon',
        buy: 4, sell: 3,
        battle: false, daycare: false,
    },
    ultraball: {
        label: 'Ultra Ball',
        category: 'balls',
        description: 'A rare Poké Ball used to catch rare Pokémon',
        buy: 8, sell: 6,
        battle: false, daycare: false,
    },
    masterball: {
        label: 'Master Ball',
        category: 'balls',
        description: 'A special Poké Ball used to catch Pokémon considered legendary',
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
        description: 'A Poké Ball to commemorate a special occasion. It can catch common Pokémon.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    duskball: {
        label: 'Dusk Ball',
        category: 'balls',
        description: 'A Poké Ball that catches Pokémon well during the night.',
        buy: 6, sell: 4,
        battle: false, daycare: false,
    },
    quickball: {
        label: 'Quick Ball',
        category: 'balls',
        description: 'A Poké Ball that catches certain Pokémon.',
        buy: 6, sell: 4,
        battle: false, daycare: false,
    },
};
const ITEMS_TREASURE = {
    tinymushroom: {
        label: 'Tiny Mushroom',
        category: 'treasure',
        description: 'A small fungus that is highly sought after by collectors',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    bigmushroom: {
        label: 'Big Mushroom',
        category: 'treasure',
        description: 'A large fungus that is highly sought after by collectors',
        buy: 0, sell: 10,
        battle: false, daycare: false,
    },
    nugget: {
        label: 'Nugget',
        category: 'treasure',
        description: 'A piece of gold that is highly sought after by collectors',
        buy: 0, sell: 10,
        battle: false, daycare: false,
    },
    // bignugget: {
    //   label: 'Big Nugget',
    //   category: 'treasure',
    // description: 'A large chunk of gold that is highly sought after by collectors',
    //   buy: 0, sell: 20,
    // },
    pearl: {
        label: 'Pearl',
        category: 'treasure',
        description: 'A shiny pearl that is highly sought after by collectors',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    bigpearl: {
        label: 'Big Pearl',
        category: 'treasure',
        description: 'A lustrous pearl that is highly sought after by collectors',
        buy: 0, sell: 10,
        battle: false, daycare: false,
    },
    stardust: {
        label: 'Stardust',
        category: 'treasure',
        description: 'Red sand that feels silky to the touch. It can be sold to shopkeepers.',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    starpiece: {
        label: 'Star Piece',
        category: 'treasure',
        description: 'A red gem that glistens brightly. It can be sold to shopkeepers.',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    redshard: {
        label: 'Red Shard',
        category: 'treasure',
        description: 'A small red shared from an ancient item. It may be used as a bartering item.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    greenshard: {
        label: 'Green Shard',
        category: 'treasure',
        description: 'A small green shared from a valuable antique. It may be used as a bartering item.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    blueshard: {
        label: 'Blue Shard',
        category: 'treasure',
        description: 'A small blue shared from ancient pottery. It may be used as a bartering item.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    yellowshard: {
        label: 'Yellow Shard',
        category: 'treasure',
        description: 'A small yellow shared from an old discarded item. It may be used as a bartering item.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    heartscale: {
        label: 'Heart Scale',
        category: 'treasure',
        description: 'A colorful fishy scale that has a familiar shape. It may be used as a bartering item.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    shoalsalt: {
        label: 'Shoal Salt',
        category: 'treasure',
        description: 'A deposit of salt from the ocean. It may be useful in building simple tools.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    shoalshell: {
        label: 'Shoal Shell',
        category: 'treasure',
        description: 'A small shell from the ocean. It may be useful in building simple tools.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
};
const ITEMS_HOLD = {
    kingsrock: {
        label: `King's Rock`,
        category: 'hold',
        description: 'An item to be held by a Pokémon. It increases the odds of flinching.',
        buy: 24, sell: 22,
        battle: true, daycare: false,
    },
    metalcoat: {
        label: 'Metal Coat',
        category: 'hold',
        description: 'An item to be held by a Pokémon. It increases damage done by Steel-type attacks.',
        buy: 24, sell: 22,
        battle: true, daycare: false,
    },
    dragonscale: {
        label: 'Dragon Scale',
        category: 'hold',
        description: 'A scaly item that is enjoyed by certain Pokémon.',
        buy: 48, sell: 44,
        battle: false, daycare: false,
    },
    upgrade: {
        label: 'Upgrade',
        category: 'hold',
        description: 'A software update that is enjoyed by certain Pokémon.',
        buy: 48, sell: 44,
        battle: false, daycare: false,
    },
    deepseatooth: {
        label: 'Deep Sea Tooth',
        category: 'hold',
        description: 'A large sharp tooth from the ocean depths. A certain Pokémon enjoys holding it.',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    deepseascale: {
        label: 'Deep Sea Scale',
        category: 'hold',
        description: 'A rough scale from the ocean depths. A certain Pokémon enjoys holding it.',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    reapercloth: {
        label: 'Reaper Cloth',
        category: 'hold',
        description: `A shredded piece of cloth that gives off bad vibes. A certain Pokémon seems to enjoy it, oddly enough.`,
        buy: 0, sell: 10,
        battle: false, daycare: false,
    },
    razorfang: {
        label: 'Razor Fang',
        category: 'hold',
        description: 'A sharp fang that a certain Pokémon enjoys. It boosts the chance of flinching if held.',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    razorclaw: {
        label: 'Razor Claw',
        category: 'hold',
        description: 'A hooked claw that a certain Pokémon enjoys. It boosts the chance of critical hits if held.',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    protector: {
        label: 'Protector',
        category: 'hold',
        description: 'A protective item that a certain Pokémon enjoys.',
        buy: 0, sell: 12,
        battle: false, daycare: false,
    },
    dubiousdisc: {
        label: 'Dubious Disc',
        category: 'hold',
        description: 'A clear disc that contains malware. A certain Pokémon enjoys it.',
        buy: 0, sell: 12,
        battle: false, daycare: false,
    },
    electirizer: {
        label: 'Electirizer',
        category: 'hold',
        description: 'A box that contains high voltage. A certain Pokémon enjoys it.',
        buy: 0, sell: 12,
        battle: false, daycare: false,
    },
    magmarizer: {
        label: 'Magmarizer',
        category: 'hold',
        description: 'A box that contains a boiling furnace. A certain Pokémon enjoys it.',
        buy: 0, sell: 12,
        battle: false, daycare: false,
    },
};
const ITEMS_OTHER = {
    firestone: {
        label: 'Fire Stone',
        category: 'items',
        description: 'A fiery red stone that has a strange effect on certain Pokémon.',
        buy: 24, sell: 6,
        battle: false, daycare: true,
    },
    leafstone: {
        label: 'Leaf Stone',
        category: 'items',
        description: 'An organic green stone that has a strange effect on certain Pokémon.',
        buy: 24, sell: 6,
        battle: false, daycare: false,
    },
    moonstone: {
        label: 'Moon Stone',
        category: 'items',
        description: 'A lunar gray stone that has a strange effect on certain Pokémon.',
        buy: 24, sell: 6,
        battle: false, daycare: false,
    },
    sunstone: {
        label: 'Sun Stone',
        category: 'items',
        description: 'A bright orange stone that has a strange effect on certain Pokémon.',
        buy: 24, sell: 6,
        battle: false, daycare: true,
    },
    thunderstone: {
        label: 'Thunder Stone',
        category: 'items',
        description: 'A highly-charged yellow stone that has a strange effect on certain Pokémon.',
        buy: 24, sell: 6,
        battle: false, daycare: false,
    },
    waterstone: {
        label: 'Water Stone',
        category: 'items',
        description: 'A moist blue stone that has a strange effect on certain Pokémon.',
        buy: 24, sell: 6,
        battle: false, daycare: false,
    },
    everstone: {
        label: 'Everstone',
        category: 'items',
        description: 'A dull stone that prevents evolution in the Pokémon holding it.',
        buy: 6, sell: 6,
        battle: false, daycare: true,
    },
    duskstone: {
        label: 'Dusk Stone',
        category: 'items',
        description: 'A dark stone that has a duskly effect on certain Pokémon.',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    shinystone: {
        label: 'Shiny Stone',
        category: 'items',
        description: 'A bright stone that has a bright effect on certain Pokémon.',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    dawnstone: {
        label: 'Dawn Stone',
        category: 'items',
        description: 'A vivid stone that has a novel effect on certain Pokémon.',
        buy: 0, sell: 6,
        battle: false, daycare: false,
    },
    ovalstone: {
        label: 'Oval Stone',
        category: 'items',
        description: 'A stone that looks like an egg. A certain Pokémon enjoys carrying it around.',
        buy: 0, sell: 4,
        battle: false, daycare: false,
    },
    prismscale: {
        label: 'Prism Scale',
        category: 'items',
        description: 'A scale in an assortment of colors that is enjoyed by a certain Pokémon.',
        buy: 0, sell: 10,
        battle: false, daycare: false,
    },
    carbos: {
        label: 'Carbos',
        category: 'items',
        description: 'A vitamin that increases the speed of a Pokémon.',
        buy: 0, sell: 3,
        battle: false, daycare: false,
    },
    protein: {
        label: 'Protein',
        category: 'items',
        description: 'A vitamin that increases the attack of a Pokémon.',
        buy: 0, sell: 3,
        battle: false, daycare: false,
    },
    iron: {
        label: 'Iron',
        category: 'items',
        description: 'A vitamin that increases the defense of a Pokémon.',
        buy: 0, sell: 3,
        battle: false, daycare: false,
    },
    seaincense: {
        label: 'Sea Incense',
        category: 'items',
        description: 'An item that may be held. Its aroma boosts the power of Water-type attacks.',
        buy: 0, sell: 12,
        battle: true, daycare: true,
    },
    laxincense: {
        label: 'Lax Incense',
        category: 'items',
        description: 'An item that may be held. Its aroma can cause the accuracy of moves to reduce.',
        buy: 0, sell: 12,
        battle: true, daycare: true,
    },
    rockincense: {
        label: 'Rock Incense',
        category: 'items',
        description: 'An item that may be held. Its aroma boosts the power of Rock-type moves.',
        buy: 0, sell: 12,
        battle: true, daycare: true,
    },
    oddincense: {
        label: 'Odd Incense',
        category: 'items',
        description: 'An item that may be held. Its aroma boosts the power of Psychic-type moves.',
        buy: 0, sell: 12,
        battle: true, daycare: true,
    },
    fullincense: {
        label: 'Full Incense',
        category: 'items',
        description: 'An item that may be held. Its aroma makes the holder bloated and slow moving.',
        buy: 0, sell: 12,
        battle: true, daycare: true,
    },
    roseincense: {
        label: 'Rose Incense',
        category: 'items',
        description: 'An item that may be held. Its aroma boosts the power of Grass-type moves.',
        buy: 0, sell: 12,
        battle: true, daycare: true,
    },
    pureincense: {
        label: 'Pure Incense',
        category: 'items',
        // In video games it repels Pokémon. Can this effect be implemented here?
        description: 'An item that may be held. Its aroma is sweet.',
        buy: 0, sell: 12,
        battle: false, daycare: true,
    },
    luckincense: {
        label: 'Luck Incense',
        category: 'items',
        // May one day have something to do with amulet coin?
        description: 'An item that may be held. Its aroma is citrusy.',
        buy: 0, sell: 12,
        battle: false, daycare: true,
    },
    waveincense: {
        label: 'Wave Incense',
        category: 'items',
        description: 'An item to be held. Its aroma boosts the power of Water-type moves.',
        buy: 0, sell: 12,
        battle: true, daycare: true,
    },
    raidpass: {
        label: 'Raid Pass',
        category: 'items',
        description: 'A ticket that grants a player access to a raid. Some raids may require several.',
        buy: 150, sell: 0,
        battle: false, daycare: false,
    },
    wishingpiece: {
        label: 'Wishing Piece',
        category: 'items',
        description: 'An unusual stone that can cause a raid to begin or cause a new raid boss to appear.',
        buy: 75, sell: 1,
        battle: false, daycare: false,
    },
    expcandyxs: {
        label: 'Exp. Candy XS',
        category: 'items',
        description: 'A sweet treat that has a tiny chance of a Pokémon evolving.',
        buy: 0, sell: 1,
        battle: false, daycare: true,
    },
    expcandys: {
        label: 'Exp. Candy S',
        category: 'items',
        description: 'A sweet treat that has a small chance of a Pokémon evolving.',
        buy: 0, sell: 2,
        battle: false, daycare: true,
    },
    expcandym: {
        label: 'Exp. Candy M',
        category: 'items',
        description: 'A sweet treat that has a fair chance of a Pokémon evolving.',
        buy: 0, sell: 4,
        battle: false, daycare: true,
    },
    expcandyl: {
        label: 'Exp. Candy L',
        category: 'items',
        description: 'A sweet treat that has a good chance of a Pokémon evolving.',
        buy: 0, sell: 6,
        battle: false, daycare: true,
    },
    expcandyxl: {
        label: 'Exp. Candy XL',
        category: 'items',
        description: 'A sweet treat that has a great chance of a Pokémon evolving.',
        buy: 0, sell: 8,
        battle: false, daycare: true,
    },
    rarecandy: {
        label: 'Rare Candy',
        category: 'items',
        description: 'A sweet treat that has a guaranteed chance of a Pokémon evolving.',
        buy: 0, sell: 12,
        battle: false, daycare: true,
    },
};
const BERRY_SIMPLE = (label, description) => {
    return {
        label, category: 'berry',
        description,
        buy: 8, sell: 4,
        battle: true, daycare: false,
        growTime: 36, yield: { min: 4, max: 10 },
    };
};
const BERRY_TYPE = (label, type) => {
    return {
        label,
        category: 'berry',
        description: `A berry that reduces the damage done by a ${type}-Type move once.`,
        buy: 0, sell: 5,
        battle: true, daycare: false,
        growTime: 48, yield: { min: 2, max: 6 },
    };
};
const BERRY_PINCH = (label, type) => {
    return {
        label,
        category: 'berry',
        description: `A berry that raises the ${type} stat in a pinch.`,
        buy: 0, sell: 6,
        battle: true, daycare: false,
        growTime: 96, yield: { min: 4, max: 10 },
    };
};
const BERRY_FRIENDSHIP = (label) => {
    return {
        label, category: 'berry',
        description: 'A berry that improves the bond between trainer and Pokémon.',
        battle: true, daycare: false,
        buy: 10, sell: 5,
        growTime: 48, yield: { min: 5, max: 14 },
    };
};
const ITEMS_BERRIES = {
    oran: BERRY_SIMPLE('Oran Berry', 'A berry that heals some health in a pinch.'),
    aspear: BERRY_SIMPLE('Aspear Berry', 'A berry that treats freezing when eaten.'),
    cheri: BERRY_SIMPLE('Cheri Berry', 'A berry that treats paralysis when eaten.'),
    rawst: BERRY_SIMPLE('Rawst Berry', 'A berry that treats burns when eaten.'),
    chesto: BERRY_SIMPLE('Chesto Berry', 'A berry that treats sleep when eaten.'),
    lum: BERRY_SIMPLE('Lum Berry', 'A berry that heals any status condition when eaten.'),
    pecha: BERRY_SIMPLE('Pecha Berry', 'A berry that treats poison when eaten.'),
    leppa: BERRY_SIMPLE('Leppa Berry', 'A berry that admittedly does not really do anything when eaten.'),
    persim: BERRY_SIMPLE('Persim Berry', 'A berry that treats confusion when eaten.'),
    pomeg: BERRY_FRIENDSHIP('Pomeg Berry'),
    kelpsy: BERRY_FRIENDSHIP('Kelpsy Berry'),
    sitrus: {
        label: 'Sitrus Berry', category: 'berry',
        description: 'A berry that heals health in a pinch.',
        buy: 10, sell: 5,
        battle: true, daycare: false,
        growTime: 48, yield: { min: 5, max: 15 },
    },
    figy: {
        label: 'Figy Berry', category: 'berry',
        description: 'A berry that can be held which greatly heals in a pinch. However, it will cause confusion.',
        buy: 10, sell: 5,
        battle: true, daycare: false,
        growTime: 36, yield: { min: 3, max: 9 },
    },
    chilan: BERRY_TYPE('Chilan Berry', 'Normal'),
    wacan: BERRY_TYPE('Wacan Berry', 'Electric'),
    passho: BERRY_TYPE('Passho Berry', 'Water'),
    occa: BERRY_TYPE('Occa Berry', 'Fire'),
    rindo: BERRY_TYPE('Rindo Berry', 'Grass'),
    yache: BERRY_TYPE('Yache Berry', 'Ice'),
    chople: BERRY_TYPE('Chople Berry', 'Fighting'),
    kebia: BERRY_TYPE('Kebia Berry', 'Poison'),
    shuca: BERRY_TYPE('Shuca Berry', 'Ground'),
    coba: BERRY_TYPE('Coba Berry', 'Flying'),
    payapa: BERRY_TYPE('Payapa Berry', 'Psychic'),
    tanga: BERRY_TYPE('Tanga Berry', 'Bug'),
    charti: BERRY_TYPE('Charti Berry', 'Rock'),
    kasib: BERRY_TYPE('Kasib Berry', 'Ghost'),
    haban: BERRY_TYPE('Haban Berry', 'Dragon'),
    colbur: BERRY_TYPE('Colbur Berry', 'Dark'),
    babiri: BERRY_TYPE('Babiri Berry', 'Steel'),
    liechi: BERRY_PINCH('Liechi Berry', 'Attack'),
    ganlon: BERRY_PINCH('Ganlon Berry', 'Defense'),
    salac: BERRY_PINCH('Salac Berry', 'Speed'),
    petaya: BERRY_PINCH('Petaya Berry', 'Sp attack'),
};
const ITEMS_FERTILIZER = {
    growthmulch: {
        label: 'Growth Mulch', category: 'fertilizer',
        description: 'A mulch that decreases growth time and yield',
        buy: 3, sell: 1,
        battle: false, daycare: false,
    },
    dampmulch: {
        label: 'Damp Mulch', category: 'fertilizer',
        description: 'A mulch that increases growth time and yield',
        buy: 3, sell: 1,
        battle: false, daycare: false,
    },
    stablemulch: {
        label: 'Stable Mulch', category: 'fertilizer',
        description: 'A mulch that removes the chance of mutations',
        buy: 3, sell: 1,
        battle: false, daycare: false,
    },
    gooeymulch: {
        label: 'Gooey Mulch', category: 'fertilizer',
        description: 'A mulch that slightly increases mutation rate and yield',
        buy: 3, sell: 1,
        battle: false, daycare: false,
    },
    amazemulch: {
        label: 'Amaze Mulch', category: 'fertilizer',
        description: 'A mulch that doubles the chance of mutation',
        buy: 3, sell: 1,
        battle: false, daycare: false,
    },
    boostmulch: {
        label: 'Boost Mulch', category: 'fertilizer',
        description: 'A mulch that decreases growth time',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    richmulch: {
        label: 'Rich Mulch', category: 'fertilizer',
        description: 'A mulch that increases yield',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    surprisemulch: {
        label: 'Surprise Mulch', category: 'fertilizer',
        description: 'A mulch that guarantees mutations',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    honey: {
        label: 'Sweet Honey', category: 'fertilizer',
        description: 'A mulch that triples the chance of mutations',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    apricorncompost: {
        label: 'Apricorn Compost', category: 'fertilizer',
        description: 'A nutty compost that decreases the time and increases the yield for Apricorns',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    featheredmulch: {
        label: 'Feathered Mulch', category: 'fertilizer',
        description: 'A mulch that seems to have loose feathers. It increases growth time and yield.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    classicmulch: {
        label: 'Classic Mulch', category: 'fertilizer',
        description: 'A mulch that smells unpleasant. It decreases growth time.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    pokefood: {
        label: 'Pokefood', category: 'fertilizer',
        description: 'Shreds of food that increase yield slightly.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    berrymulch: {
        label: 'Berry Mulch', category: 'fertilizer',
        description: 'A mulch made from berries that increases yield slightly.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    },
    pokebeans: {
        label: 'Beans', category: 'fertilizer',
        description: 'A mulch made of ground-up beans. It decreases growth time.',
        buy: 0, sell: 0,
        battle: false, daycare: false,
    }
};
const ITEMS_BATTLE = {
    blackbelt: HELD_TYPE_ITEM('Black Belt', 'Fighting'),
    blackglasses: HELD_TYPE_ITEM('Black Glasses', 'Dark'),
    dragonfang: HELD_TYPE_ITEM('Dragon Fang', 'Dragon'),
    hardstone: HELD_TYPE_ITEM('Hard Stone', 'Rock'),
    miracleseed: HELD_TYPE_ITEM('Miracle Seed', 'Grass'),
    mysticwater: HELD_TYPE_ITEM('Mystic Water', 'Water'),
    nevermeltice: HELD_TYPE_ITEM('Never-Melt Ice', 'Ice'),
    softsand: HELD_TYPE_ITEM('Soft Sand', 'Ground'),
    silkscarf: HELD_TYPE_ITEM('Silk Scarf', 'Normal'),
    silverpowder: HELD_TYPE_ITEM('Silver Powder', 'Bug'),
    spelltag: HELD_TYPE_ITEM('Spell Tag', 'Ghost'),
    charcoal: HELD_TYPE_ITEM('Charcoal', 'Fire'),
    magnet: HELD_TYPE_ITEM('Magnet', 'Electric'),
    poisonbarb: HELD_TYPE_ITEM('Poison Barb', 'Poison'),
    sharpbeak: HELD_TYPE_ITEM('Sharp Beak', 'Flying'),
    twistedspoon: HELD_TYPE_ITEM('Twisted Spoon', 'Psychic'),
    brightpowder: {
        label: 'Bright Powder',
        category: 'battle',
        description: 'A flashy powder that reduces the accuracy of moves against the Pokémon holding it.',
        buy: 18, sell: 9,
        battle: true, daycare: false,
    },
    focusband: {
        label: 'Focus Band',
        category: 'battle',
        description: 'A band that Pokémon may hold in battle. It may prevent a Pokémon from fainting.',
        buy: 18, sell: 6,
        battle: true, daycare: false,
    },
    luckypunch: {
        label: 'Lucky Punch',
        category: 'battle',
        description: 'An item to be held by Chansey. It increases the critical-hit ratio.',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    thickclub: {
        label: 'Thick Club',
        category: 'battle',
        description: 'An item to be held by Cubone or Marowak. It increases its attack.',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    leek: {
        label: 'Leek',
        category: 'battle',
        description: `An item to be held by Farfetch'd. It increases the critical-hit ratio.`,
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    metalpowder: {
        label: 'Metal Powder',
        category: 'battle',
        description: 'An item to be held by Ditto. It increases its bulkiness.',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    lightball: {
        label: 'Light Ball',
        category: 'battle',
        description: 'An item to be held by Pikachu. It increases its power.',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    leftovers: {
        label: 'Leftovers',
        category: 'battle',
        description: 'A small snack that periodically restores the health of a Pokémon',
        buy: 24, sell: 12,
        battle: true, daycare: false,
    },
    quickclaw: {
        label: 'Quick Claw',
        category: 'battle',
        description: 'An item that may allow a Pokémon to move first in battle.',
        buy: 24, sell: 12,
        battle: true, daycare: false,
    },
    scopelens: {
        label: 'Scope Lens',
        category: 'battle',
        description: 'A lens with a large zoom. It increases the likelihood of critical hits.',
        buy: 36, sell: 18,
        battle: true, daycare: false,
    },
    amuletcoin: {
        label: 'Amulet Coin',
        category: 'battle',
        description: 'A lucky coin. It seems to allow you to earn more rewards.',
        buy: 36, sell: 18,
        battle: true, daycare: false,
    },
    lifeorb: {
        label: 'Life Orb',
        category: 'battle',
        description: 'A mysterious orb that increases the power of moves, but exacts a cost each time.',
        buy: 36, sell: 18,
        battle: true, daycare: false,
    },
    shellbell: {
        label: 'Shell Bell',
        category: 'battle',
        description: 'A bell that sounds like the ocean. It increases the health of a Pokémon after it uses a move.',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    souldew: {
        label: 'Soul Dew',
        category: 'battle',
        description: 'An item to be held by Latias or Latios. It increases the power of their moves.',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    widelens: {
        label: 'Wide Lens',
        category: 'battle',
        description: 'An item that boosts the accuracy of using moves when held.',
        buy: 36, sell: 18,
        battle: true, daycare: false,
    },
    pewtercrunchies: {
        label: 'Pewter Crunchies',
        category: 'battle',
        description: 'A crunchy snack from Kanto that will heal the status condition when held.',
        buy: 4, sell: 2,
        battle: true, daycare: false,
    },
    ragecandybar: {
        label: 'Rage Candy Bar',
        category: 'battle',
        description: 'A chocolate bar from Johto that will heal the status condition when held.',
        buy: 4, sell: 2,
        battle: true, daycare: false,
    },
    lavacookie: {
        label: 'Lava Cookie',
        category: 'battle',
        description: 'A spicy baked good from Hoenn that will heal the status condition when held.',
        buy: 4, sell: 2,
        battle: true, daycare: false,
    },
    oldgateau: {
        label: 'Old Gateau',
        category: 'battle',
        description: 'A sticky candy from Sinnoh that will heal the status condition when held.',
        buy: 4, sell: 2,
        battle: true, daycare: false,
    },
    choiceband: {
        label: 'Choice Band',
        category: 'battle',
        description: 'An item that boosts physical prowess, but locks the holder into their first move.',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    choicespecs: {
        label: 'Choice Specs',
        category: 'battle',
        description: 'An item that boosts special stength, but locks the holder into their first move.',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    choicescarf: {
        label: 'Choice Scarf',
        category: 'battle',
        description: 'An item that increases speed, but locks the holder into their first move.',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    expertbelt: {
        label: 'Expert Belt',
        category: 'battle',
        description: 'An item that, when worn, boosts the damage by super-effective moves.',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    blacksludge: {
        label: 'Black Sludge',
        category: 'battle',
        description: 'An item that, if held by a Poison-type, heals damage each turn.',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    flameorb: {
        label: 'Flame Orb',
        category: 'battle',
        description: 'An item that will burn whoever holds it.',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    toxicorb: {
        label: 'Toxic Orb',
        category: 'battle',
        description: 'An item that will poison whoever holds it.',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    metronome: {
        label: 'Metronome',
        category: 'battle',
        description: 'An item that will gradually increase the power of moves, but locks the holder into their first move.',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    stickybarb: {
        label: 'Sticky Barb',
        category: 'battle',
        description: 'Cannot implement this until contact moves are a detail that is tracked.',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    adamantorb: {
        label: 'Adamant Orb',
        category: 'battle',
        description: 'A crystalline orb that should be held by Dialga to boost its power.',
        buy: 0, sell: 0,
        battle: true, daycare: false,
    },
    griseousorb: {
        label: 'Greseous Orb',
        category: 'battle',
        description: 'A glowing orb that should be held by Girantina to boost its power.',
        buy: 0, sell: 0,
        battle: true, daycare: false,
    },
    lustrousorb: {
        label: 'Lustrous Orb',
        category: 'battle',
        description: 'A smooth orb that should be held by Palkia to boost its power.',
        buy: 0, sell: 0,
        battle: true, daycare: false,
    }
};
const ITEMS_TMS = {
    [TX('tm', 'Hyper Beam')]: {
        label: 'TM-000 Hyper Beam',
        category: 'tms',
        buy: 24, sell: 12,
        battle: true, daycare: false,
    },
    [TX('tm', 'Solar Beam')]: {
        label: 'TM-001 Solar Beam',
        category: 'tms',
        buy: 24, sell: 12,
        battle: true, daycare: false,
    },
    [TX('tm', 'Ice Punch')]: {
        label: 'TM-002 Ice Punch',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Thunder Punch')]: {
        label: 'TM-003 Thunder Punch',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Fire Punch')]: {
        label: 'TM-004 Fire Punch',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dream Eater')]: {
        label: 'TM-005 Dream Eater',
        category: 'tms',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tm', 'Snore')]: {
        label: 'TM-006 Snore',
        category: 'tms',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tm', 'Tri Attack')]: {
        label: 'TM-007 Tri Attack',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Double-Edge')]: {
        label: 'TM-008 Double-Edge',
        category: 'tms',
        buy: 20, sell: 10,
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
        buy: 20, sell: 10,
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
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Sludge')]: {
        label: 'TM-015 Sludge',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Psywave')]: {
        label: 'TM-016 Psywave',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Fire Blast')]: {
        label: 'TM-017 Fire Blast',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Earthquake')]: {
        label: 'TM-018 Earthquake',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Zap Cannon')]: {
        label: 'TM-019 Zap Cannon',
        category: 'tms',
        buy: 40, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Steel Wing')]: {
        label: 'TM-020 Steel Wing',
        category: 'tms',
        buy: 40, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Mud-Slap')]: {
        label: 'TM-021 Mud-Slap',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Fury Cutter')]: {
        label: 'TM-022 Fury Cutter',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Rollout')]: {
        label: 'TM-023 Rollout',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Shadow Ball')]: {
        label: 'TM-024 Shadow Ball',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dynamic Punch')]: {
        label: 'TM-025 Dynamic Punch',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Iron Tail')]: {
        label: 'TM-026 Iron Tail',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Icy Wind')]: {
        label: 'TM-027 Icy Wind',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dragon Breath')]: {
        label: 'TM-028 Dragon Breath',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Egg Bomb')]: {
        label: 'TM-029 Egg Bomb',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Swift')]: {
        label: 'TM-030 Swift',
        category: 'tms',
        buy: 40, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Rock Tomb')]: {
        label: 'TM-031 Rock Tomb',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Focus Punch')]: {
        label: 'TM-032 Focus Punch',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Shock Wave')]: {
        label: 'TM-033 Shock Wave',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Overheat')]: {
        label: 'TM-034 Overheat',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Facade')]: {
        label: 'TM-035 Facade',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Aerial Ace')]: {
        label: 'TM-036 Aerial Ace',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Extrasensory')]: {
        label: 'TM-037 Extrasensory',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Water Pulse')]: {
        label: 'TM-038 Water Pulse',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Rock Slide')]: {
        label: 'TM-039 Rock Slide',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Volt Tackle')]: {
        label: 'TM-040 Volt Tackle',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Stone Edge')]: {
        label: 'TM-041 Stone Edge',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Leaf Storm')]: {
        label: 'TM-042 Leaf Storm',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Close Combat')]: {
        label: 'TM-043 Close Combat',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Brine')]: {
        label: 'TM-044 Brine',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Shadow Claw')]: {
        label: 'TM-045 Shadow Claw',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Flash Cannon')]: {
        label: 'TM-046 Flash Cannon',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Smelling Salts')]: {
        label: 'TM-049 Smelling Salts',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Hyper Voice')]: {
        label: 'TM-050 Hyper Voice',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Petal Blizzard')]: {
        label: 'TM-059 Petal Blizzard',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Rock Blast')]: {
        label: 'TM-060 Rock Blast',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Spark')]: {
        label: 'TM-069 Spark',
        category: 'tms',
        buy: 0, sell: 15,
        battle: true, daycare: false,
    },
    [TX('tm', 'Giga Impact')]: {
        label: 'TM-070 Giga Impact',
        category: 'tms',
        buy: 0, sell: 15,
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
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dazzling Gleam')]: {
        label: 'TM-080 Dazzling Gleam',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Double Hit')]: {
        label: 'TM-081 Double Hit',
        category: 'tms',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Dark Pulse')]: {
        label: 'TM-089 Dark Pulse',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Nature Power')]: {
        label: 'TM-090 Nature Power',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Secret Power')]: {
        label: 'TM-091 Secret Power',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Ancient Power')]: {
        label: 'TM-092 Ancient Power',
        category: 'tms',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tm', 'Superpower')]: {
        label: 'TM-093 Superpower',
        category: 'tms',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
};
const ITEMS_TRS = {
    /* TRs */
    [TX('tr', 'String Shot')]: {
        label: 'TR-000 String Shot',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Protect')]: {
        label: 'TR-001 Protect',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Swagger')]: {
        label: 'TR-002 Swagger',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Defense Curl')]: {
        label: 'TR-003 Defense Curl',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Swords Dance')]: {
        label: 'TR-004 Swords Dance',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Mimic')]: {
        label: 'TR-005 Mimic',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Self-Destruct')]: {
        label: 'TR-006 Self-Destruct',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Thunder Wave')]: {
        label: 'TR-007 Thunder Wave',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Metronome')]: {
        label: 'TR-008 Metronome',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Hypnosis')]: {
        label: 'TR-009 Hypnosis',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Will-O-Wisp')]: {
        label: 'TR-010 Will-o-wisp',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Poison Powder')]: {
        label: 'TR-011 Poison Powder',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Confuse Ray')]: {
        label: 'TR-012 Confuse Ray',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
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
    [TX('tr', 'Mud Sport')]: {
        label: 'TR-016 Mud Sport',
        category: 'trs',
        buy: 0, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Frenzy Plant')]: {
        label: 'TR-017 Frenzy Plant',
        category: 'trs',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    [TX('tr', 'Blast Burn')]: {
        label: 'TR-018 Blast Burn',
        category: 'trs',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    [TX('tr', 'Hydro Cannon')]: {
        label: 'TR-019 Hydro Cannon',
        category: 'trs',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    [TX('tr', 'Draco Meteor')]: {
        label: 'TR-020 Draco Meteor',
        category: 'trs',
        buy: 0, sell: 12,
        battle: true, daycare: false,
    },
    [TX('tr', 'Iron Defense')]: {
        label: 'TR-021 Iron Defense',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Agility')]: {
        label: 'TR-022 Agility',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Tickle')]: {
        label: 'TR-023 Tickle',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Fake Tears')]: {
        label: 'TR-024 Fake Tears',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Feather Dance')]: {
        label: 'TR-025 Feather Dance',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Defog')]: {
        label: 'TR-026 Defog',
        category: 'trs',
        buy: 0, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Hail')]: {
        label: 'TR-027 Hail',
        category: 'trs',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Sandstorm')]: {
        label: 'TR-028 Sandstorm',
        category: 'trs',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Sunny Day')]: {
        label: 'TR-029 Sunny Day',
        category: 'trs',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Rain Dance')]: {
        label: 'TR-030 Rain Dance',
        category: 'trs',
        buy: 20, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Knock Off')]: {
        label: 'TR-031 Knock Off',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tr', 'Flatter')]: {
        label: 'TR-032 Flatter',
        category: 'trs',
        buy: 0, sell: 10,
        battle: true, daycare: false,
    },
    [TX('tr', 'Nasty Plot')]: {
        label: 'TR-033 Nasty Plot',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tr', 'Grass Whistle')]: {
        label: 'TR-034 Grass Whistle',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tr', 'Reflect')]: {
        label: 'TR-035 Reflect',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tr', 'Light Screen')]: {
        label: 'TR-036 Light Screen',
        category: 'trs',
        buy: 16, sell: 8,
        battle: true, daycare: false,
    },
    [TX('tr', 'Belly Drum')]: {
        label: 'TR-037 Belly Drum',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Cotton Spore')]: {
        label: 'TR-038 Cotton Spore',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Haze')]: {
        label: 'TR-039 Haze',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Safeguard')]: {
        label: 'TR-040 Safeguard',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Screech')]: {
        label: 'TR-041 Screech',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Aqua Ring')]: {
        label: 'TR-042 Aqua Ring',
        category: 'trs',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Ingrain')]: {
        label: 'TR-043 Ingrain',
        category: 'trs',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Quick Attack')]: {
        label: 'TR-044 Quick Attack',
        category: 'trs',
        buy: 12, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Embargo')]: {
        label: 'TR-045 Embargo',
        category: 'trs',
        buy: 0, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Charm')]: {
        label: 'TR-046 Charm',
        category: 'trs',
        buy: 10, sell: 5,
        battle: true, daycare: false,
    },
    [TX('tr', 'Rock Polish')]: {
        label: 'TR-047 Rock Polish',
        category: 'trs',
        buy: 0, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Acupressure')]: {
        label: 'TR-048 Acupressure',
        category: 'trs',
        buy: 0, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Power Trick')]: {
        label: 'TR-049 Power Trick',
        category: 'trs',
        buy: 0, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Power Swap')]: {
        label: 'TR-050 Power Swap',
        category: 'trs',
        buy: 0, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Guard Swap')]: {
        label: 'TR-051 Guard Swap',
        category: 'trs',
        buy: 0, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Switcheroo')]: {
        label: 'TR-052 Switcheroo',
        category: 'trs',
        buy: 0, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Trick Room')]: {
        label: 'TR-053 Trick Room',
        category: 'trs',
        buy: 0, sell: 6,
        battle: true, daycare: false,
    },
    [TX('tr', 'Tailwind')]: {
        label: 'TR-054 Tailwind',
        category: 'trs',
        buy: 0, sell: 6,
        battle: true, daycare: false,
    },
};
const ITEMS_KEY = {
    brokenmicrowave: {
        label: 'Broken Microwave', category: 'key',
        description: 'A broken appliance. Maybe a Pokémon can get into it.',
        battle: false, daycare: false,
        buy: 0, sell: 0,
    },
    brokenfan: {
        label: 'Broken Fan', category: 'key',
        description: 'A broken appliance. Maybe a Pokémon can get into it.',
        battle: false, daycare: false,
        buy: 0, sell: 0,
    },
    brokenfridge: {
        label: 'Broken Refrigerator', category: 'key',
        description: 'A broken appliance. Maybe a Pokémon can get into it.',
        battle: false, daycare: false,
        buy: 0, sell: 0,
    },
    brokenwasher: {
        label: 'Broken Washer', category: 'key',
        description: 'A broken appliance. Maybe a Pokémon can get into it.',
        battle: false, daycare: false,
        buy: 0, sell: 0,
    },
    brokenmower: {
        label: 'Broken Lawn Mower', category: 'key',
        description: 'A broken appliance. Maybe a Pokémon can get into it.',
        battle: false, daycare: false,
        buy: 0, sell: 0,
    },
    brokenlight: {
        label: 'Broken Lightbulb', category: 'key',
        description: 'A broken appliance. Maybe a Pokémon can get into it.',
        battle: false, daycare: false,
        buy: 0, sell: 0,
    }
};
export const ITEMS = Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, ITEMS_POKEBALLS), ITEMS_TREASURE), ITEMS_OTHER), ITEMS_HOLD), ITEMS_BERRIES), ITEMS_FERTILIZER), ITEMS_BATTLE), ITEMS_TMS), ITEMS_TRS), ITEMS_KEY);
export const BAZAAR_OPEN = 0;
export const BAZAAR_CLOSED = 1;
export const BAZAAR_SOLDOUT = 2;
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
    }, {
        name: 'tr-Mud Sport',
        rate: 3,
    }];
// Treasure changes every day
const platinumTreasure = [
    'nugget', 'razorclaw', 'razorfang', 'reapercloth', 'ovalstone',
    'electirizer', 'dubiousdisc', 'protector', 'magmarizer',
];
export const BAZAAR = {
    moveTutorLance: {
        name: 'Lance, the move expert',
        isOpen: (date) => {
            // Monday
            return new Date(date).getDay() === 1 ? BAZAAR_OPEN : BAZAAR_CLOSED;
        },
        currency: 'redshard',
        items: generalMoveTutors
    },
    moveTutorLance2: {
        name: 'Lance, the move expert',
        isOpen: (date) => {
            // Friday
            return new Date(date).getDay() === 5 ? BAZAAR_OPEN : BAZAAR_CLOSED;
        },
        currency: 'yellowshard',
        items: generalMoveTutors
    },
    moveTutorSteven: {
        name: 'Steven, the move expert',
        isOpen: (date) => {
            // Tuesday
            return new Date(date).getDay() === 2 ? BAZAAR_OPEN : BAZAAR_CLOSED;
        },
        currency: 'greenshard',
        items: generalMoveTutors
    },
    moveTutorCynthia: {
        name: 'Cynthia, the move expert',
        isOpen: (date) => {
            // Wednesday
            return new Date(date).getDay() === 3 ? BAZAAR_OPEN : BAZAAR_CLOSED;
        },
        currency: 'heartscale',
        items: [
            ...generalMoveTutors,
            {
                name: 'tm-Double Hit',
                rate: 5,
            }, {
                name: 'tm-Ancient Power',
                rate: 5,
            }, {
                name: 'tm-Rollout',
                rate: 5,
            }, {
                name: 'tr-Mimic',
                rate: 3,
            }
        ]
    },
    moveTutorAlder: {
        name: 'Alder, the move expert',
        isOpen: (date) => {
            // Thursday
            return new Date(date).getDay() === 4 ? BAZAAR_OPEN : BAZAAR_CLOSED;
        },
        currency: 'blueshard',
        items: generalMoveTutors
    },
    moveTutorHayley: {
        name: 'Hayley, the expert breeder',
        isOpen: (date) => {
            // Wednesday
            return new Date(date).getDay() === 3 ? BAZAAR_OPEN : BAZAAR_CLOSED;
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
            }, {
                name: 'tr-Frenzy Plant',
                rate: 4,
            }, {
                name: 'tr-Blast Burn',
                rate: 4
            }, {
                name: 'tr-Hydro Cannon',
                rate: 4,
            }, {
                name: 'tr-Draco Meteor',
                rate: 4,
            }]
    },
    apricornDudeKurt: {
        name: 'Kurt, the expert Poké Ball maker',
        isOpen: (date, items) => {
            const now = new Date(date);
            const dow = now.getDay();
            if (dow === 0 || dow === 6) {
                // The weekend
                return BAZAAR_CLOSED;
            }
            if (now.getDate() % 3 !== 0) {
                // Appears every three days otherwise
                return BAZAAR_CLOSED;
            }
            if (items.fastball >= 5 &&
                items.friendball >= 5 &&
                items.heavyball >= 5 &&
                items.levelball >= 5 &&
                items.loveball >= 5 &&
                items.lureball >= 5 &&
                items.moonball >= 5) {
                return BAZAAR_SOLDOUT;
            }
            return BAZAAR_OPEN;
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
                return BAZAAR_CLOSED;
            }
            if (items.competitionball >= 10) {
                return BAZAAR_SOLDOUT;
            }
            return BAZAAR_OPEN;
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
                return BAZAAR_CLOSED;
            }
            return BAZAAR_OPEN;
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
            // High
            if ((hours >= 3 && hours < 9) || (hours >= 15 && hours < 21)) {
                return BAZAAR_CLOSED;
            }
            return BAZAAR_OPEN;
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
                return BAZAAR_CLOSED;
            }
            if (items.protein >= 5 && items.iron >= 5 && items.carbos >= 5) {
                return BAZAAR_SOLDOUT;
            }
            return BAZAAR_OPEN;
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
    incenseClerk: {
        name: 'Pokémon Breeder Isaac',
        isOpen: (date, items) => {
            const timestamp = new Date(date);
            const dow = timestamp.getUTCDay();
            const hours = timestamp.getUTCHours();
            // Tuesdays, Thursdays b/w 12-4[ap]m
            if (dow !== 2 && dow !== 4) {
                return BAZAAR_CLOSED;
            }
            if (items.laxincense >= 3 && items.seaincense >= 3) {
                return BAZAAR_SOLDOUT;
            }
            if (hours >= 0 && hours <= 4) {
                return BAZAAR_OPEN;
            }
            if (hours >= 12 && hours <= 15) {
                return BAZAAR_OPEN;
            }
            return BAZAAR_CLOSED;
        },
        currency: 'pokeball',
        maxItems: 3,
        items: [{
                name: 'laxincense',
                rate: 15,
            }, {
                name: 'seaincense',
                rate: 15,
            }]
    },
    incenseClerkDppt: {
        name: 'Pokémon Breeder Amber',
        isOpen: (date, items) => {
            const timestamp = new Date(date);
            const dow = timestamp.getUTCDay();
            const hours = timestamp.getUTCHours();
            // Wednesdays, Fridays b/w 1-3[ap]m
            if (dow !== 3 && dow !== 5) {
                return BAZAAR_CLOSED;
            }
            if (items.rockincense >= 3 && items.oddincense >= 3 &&
                items.fullincense >= 3 && items.roseincense >= 3 &&
                items.pureincense >= 3 && items.luckincense >= 3 &&
                items.waveincense >= 3) {
                return BAZAAR_SOLDOUT;
            }
            if (hours <= 1 || hours >= 3) {
                return BAZAAR_OPEN;
            }
            if (hours <= 13 || hours >= 15) {
                return BAZAAR_OPEN;
            }
            return BAZAAR_CLOSED;
        },
        currency: 'pokeball',
        maxItems: 3,
        items: [{
                name: 'rockincense',
                rate: 20,
            }, {
                name: 'oddincense',
                rate: 20,
            }, {
                name: 'fullincense',
                rate: 20,
            }, {
                name: 'roseincense',
                rate: 20,
            }, {
                name: 'pureincense',
                rate: 20,
            }, {
                name: 'luckincense',
                rate: 20,
            }, {
                name: 'waveincense',
                rate: 20,
            }]
    },
    platinumTreasureHunter: {
        name: 'Platinum Treasure Hunter',
        isOpen: (date, items) => {
            const timestamp = new Date(date);
            const hours = timestamp.getUTCHours();
            const treasure = platinumTreasure[timestamp.getUTCDate() % platinumTreasure.length];
            if (items[treasure] >= 1) {
                return BAZAAR_SOLDOUT;
            }
            // Daily b/w 9-5am
            if (hours >= 9 && hours <= 17) {
                return BAZAAR_OPEN;
            }
            // Daily between 1-4am
            if (hours >= 1 && hours <= 4) {
                return BAZAAR_OPEN;
            }
            return BAZAAR_CLOSED;
        },
        currency: 'heartscale',
        maxItems: 1,
        items: (() => {
            const timestamp = new Date();
            const treasure = platinumTreasure[timestamp.getUTCDate() % platinumTreasure.length];
            return [{
                    name: treasure,
                    rate: 4,
                }];
        })()
    },
};
//# sourceMappingURL=items-list.js.map