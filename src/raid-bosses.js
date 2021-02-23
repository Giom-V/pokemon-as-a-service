import * as P from './type-pokemon';
import * as L from './legendary-quests';
import { Badge, Pokemon } from './badge';
import * as Q from './quests';
export const standardBosses = [
    [],
    /* 1-Star */
    [{
            species: Pokemon(P.Chikorita, { var: 2 }),
        }, {
            species: Pokemon(P.Cyndaquil, { var: 2 })
        }, {
            species: Pokemon(P.Totodile, { var: 2 })
        }, {
            species: Pokemon(P.Pichu, { var: 1 })
        }, {
            species: Pokemon(P.Pichu, { var: 2 })
        }],
    /* 2-Star */
    [{
            species: Pokemon(P.Bayleef, { var: 2 })
        }, {
            species: Pokemon(P.Quilava, { var: 2 })
        }, {
            species: Pokemon(P.Croconaw, { var: 2 })
        }, {
            species: Pokemon(P.Lileep, { var: 1 })
        }, {
            species: Pokemon(P.Anorith, { var: 1 })
        }, {
            species: `${P.Spinda}-g-var1`
        }],
    /* 3-Star */
    [{
            species: Pokemon(P.Typhlosion, { var: 2 })
        }, {
            species: Pokemon(P.Meganium, { var: 2 })
        }, {
            species: Pokemon(P.Feraligatr, { var: 2 })
        }, {
            species: Pokemon(P.Cradily, { var: 1 })
        }, {
            species: Pokemon(P.Armaldo, { var: 1 })
        }, {
            species: `${P.Spinda}-g-var1`
        }],
    /* 4-Star */
    [{
            species: Pokemon(P.Hitmonchan, { var: 2 })
        }, {
            species: Pokemon(P.Hitmonlee, { var: 2 })
        }, {
            species: Pokemon(P.Hitmontop, { var: 2 })
        }, {
            species: Pokemon(P.Hariyama, { var: 2 })
        }],
    /* 5-Star */
    [{
            species: Pokemon(P.Pikachu, { var: 1 })
        }, {
            species: Pokemon(P.Pikachu, { var: 2 })
        }, {
            species: Pokemon(P.Venusaur, { var: 2 })
        }, {
            species: Pokemon(P.Charizard, { var: 2 })
        }, {
            species: Pokemon(P.Blastoise, { var: 2 })
        }, {
            species: Pokemon(P.Ditto, { shiny: true })
        }],
    /* 6-Star */
    [{
            species: Q.GLOBAL_QUESTS[0].boss,
        }]
];
// 1-2*
export const timeBoss = {
    'Day': [{
            species: Pokemon(P.Solrock, { var: 2 })
        }],
    'Night': [{
            species: Pokemon(P.Lunatone, { var: 2 })
        }]
};
// 1-3*
export const regionBoss = {
    'North America': [{
            species: Pokemon(P.Beedrill, { var: 1 })
        }, {
            species: Pokemon(P.Heracross, { var: 2 })
        }],
    'South America': [{
            species: Pokemon(P.Muk, { var: 1 })
        }, {
            species: Pokemon(P.Tentacruel, { var: 2 })
        }],
    'North Europe': [{
            species: Pokemon(P.Camerupt, { var: 1 })
        }, {
            species: Pokemon(P.Tangela, { var: 1 })
        }],
    'Mediterranean': [{
            species: Pokemon(P.Sudowoodo, { var: 1 })
        }, {
            species: Pokemon(P.Corsola, { var: 1 })
        }],
    'Africa / Middle East': [{
            species: Pokemon(P.Stantler, { var: 1 })
        }, {
            species: Pokemon(P.Mightyena, { var: 2 })
        }],
    'Asia': [{
            species: Pokemon(P.Medicham, { var: 2 })
        }, {
            species: Pokemon(P.Slowbro, { var: 1 })
        }],
    'Pacific Islands': [{
            species: Pokemon(P.Dewgong, { var: 1 })
        }, {
            species: Pokemon(P.Nosepass, { var: 2 })
        }],
    'Australia / New Zealand': [{
            species: Pokemon(P.Weezing, { var: 1 })
        }, {
            species: Pokemon(P.Gligar, { var: 1 })
        }],
};
// 3-4*
export const forecastBoss = {
    Cloudy: [{
            species: Pokemon(P.Umbreon, { var: 2 })
        }, {
            species: Pokemon(P.Misdreavus, { var: 1 })
        }],
    'Diamond Dust': [{
            species: Pokemon(P.Glaceon, { var: 2 }),
        }, {
            species: Pokemon(P.Piloswine, { var: 1 })
        }],
    Fog: [{
            species: Pokemon(P.Espeon, { var: 2 })
        }, {
            species: Pokemon(P.Togetic, { var: 1 })
        }],
    'Heat Wave': [{
            species: Pokemon(P.Flareon, { var: 2 })
        }, {
            species: Pokemon(P.Sunflora, { var: 1 })
        }],
    Rain: [{
            species: Pokemon(P.Vaporeon, { var: 2 })
        }, {
            species: Pokemon(P.Starmie, { var: 2 })
        }],
    Sandstorm: [{
            species: Pokemon(P.Steelix, { var: 2 })
        }, {
            species: Pokemon(P.Marowak, { var: 2 })
        }],
    Snow: [{
            species: Pokemon(P.Glaceon, { var: 2 })
        }, {
            species: Pokemon(P.Piloswine, { var: 1 })
        }],
    Thunderstorm: [{
            species: Pokemon(P.Jolteon, { var: 2 })
        }, {
            species: Pokemon(P.Magneton, { var: 1 })
        }],
    Sunny: [{
            species: Pokemon(P.Leafeon, { var: 2 })
        }, {
            species: Pokemon(P.Aipom, { var: 1 })
        }]
};
// 2-4*
export const terrainBoss = {
    Bay: [{
            species: Pokemon(P.Luvdisc, { var: 2 })
        }, {
            species: Pokemon(P.Pelipper, { var: 2 })
        }],
    Beach: [{
            species: Pokemon(P.Octillery, { var: 1 })
        }, {
            species: Pokemon(P.Walrein, { var: 1 })
        }],
    Mountain: [{
            species: Pokemon(P.Metagross, { var: 1 })
        }, {
            species: Pokemon(P.Skarmory, { var: 1 })
        }],
    Tropical: [{
            species: Pokemon(P.Pinsir, { var: 2 })
        }, {
            species: Pokemon(P.Torkoal, { var: 1 })
        }],
    Rural: [{
            species: Pokemon(P.Persian, { var: 1 })
        }, {
            species: Pokemon(P.Absol, { var: 2 })
        }],
    Desert: [{
            species: Pokemon(P.Dugtrio, { var: 1 })
        }, {
            species: Pokemon(P.Cacturne, { var: 2 })
        }],
    Grasslands: [{
            species: Pokemon(P.Lickitung, { var: 2 })
        }, {
            species: Pokemon(P.Kangaskhan, { var: 2 })
        }],
    Gardens: [{
            species: Pokemon(P.Smeargle, { var: 2 })
        }, {
            species: Pokemon(P.Roselia, { var: 2 })
        }],
    Forest: [{
            species: Pokemon(P.Yanma, { var: 2 })
        }, {
            species: Pokemon(P.Swellow, { var: 2 })
        }],
    Urban: [{
            species: Pokemon(P.Exploud, { var: 2 })
        }, {
            species: Pokemon(P.Gengar, { var: 1 })
        }],
    Rainforest: [{
            species: Pokemon(P.Slaking, { var: 2 })
        }, {
            species: Pokemon(P.Forretress, { var: 1 })
        }],
    Oceanic: [{
            species: Pokemon(P.Kingdra, { var: 1 })
        }, {
            species: Pokemon(P.Wailord, { var: 2 })
        }]
};
const isHalloweenish = () => {
    const date = new Date();
    return date.getMonth() === 9 && // October
        date.getDate() >= 30; // October 30th/31st
};
const isThanksgivingish = () => {
    const date = new Date();
    return date.getMonth() === 10 && // November
        date.getDate() >= 23 && // November 23rd
        date.getDate() <= 30; // November 30th
};
const isFebruary = () => {
    const date = new Date();
    return date.getMonth() === 2; // Feb
};
const captureSpiritomb = {
    hints: [{
            completed: (r) => isHalloweenish(),
            msg: 'The souls are not restless',
        }, {
            completed: (r) => r.currentBadges.length >= 108,
            msg: 'You need to have connected with 108 souls',
        }]
};
const captureStaraptor = {
    hints: [{
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Pidgeot),
            msg: 'Have you seen a large Pigeon?',
        }, {
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Noctowl),
            msg: 'Have you seen a hypnotic owl?',
        }, {
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Swellow),
            msg: 'Have you seen an intimidating swallow?',
        }, {
            completed: (r) => isThanksgivingish(),
            msg: 'Are you feeling thankful?',
        }]
};
const capturePokemonDay = {
    hints: [{
            completed: (r) => isFebruary(),
            msg: 'Pokemon day has come and gone.'
        }]
};
// Additional T5 raids
export const conditionalBosses = {
    // [`${P.Deoxys_Attack}-var1`]: L.captureDeoxysAtk,
    [`${P.Deoxys_Defense}-var1`]: L.captureDeoxysDef,
    // [`${P.Deoxys_Speed}-var1`]: captureDeoxys,
    // [`${P.Latias}-var1`]: captureLatias,
    // [`${P.Latios}-var1`]: captureLatios,
    // [`${P.Spiritomb}-var1`]: captureSpiritomb,
    [Pokemon(P.Staraptor, { var: 1, gender: 'male' })]: captureStaraptor,
    [Pokemon(P.Staraptor, { var: 1, gender: 'female' })]: captureStaraptor,
    [Pokemon(P.Ditto, { shiny: true })]: capturePokemonDay,
    [Pokemon(P.Pikachu, { shiny: true, var: 1 })]: capturePokemonDay,
    [Pokemon(P.Pikachu, { shiny: true, var: 2 })]: capturePokemonDay,
};
const captureUnown = {
    hints: [{
            completed: (r) => {
                const { currentBadges } = r;
                const unownSet = new Set();
                currentBadges.forEach(id => {
                    const badge = Badge.toBadge(id);
                    const isUnown = badge.id === 201; // Unown
                    if (isUnown) {
                        unownSet.add(badge.form);
                    }
                });
                return unownSet.size >= 28;
            },
            msg: 'The quick fox jumps over the lazy dog?!'
        }]
};
// Will be reset upon importing, which may not directly align with days
const dayOfMonth = new Date().getDate();
// a-z => days 1-26 (and day 0)
// !-? => days 27-31 (up to 31 days/month)
const unownForm = ['a', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k',
    'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
    '!', '?', '!', '?', '!'];
conditionalBosses[`${P.Unown}-${unownForm[dayOfMonth]}`] = captureUnown;
export const bossPrizes = {
    [P.Venusaur]: ['tr-Frenzy Plant'],
    [P.Charizard]: ['tr-Blast Burn'],
    [P.Blastoise]: ['tr-Hydro Cannon'],
    [P.Butterfree]: ['charti'],
    [P.Pidgeotto]: ['sharpbeak'],
    [P.Pichu]: ['lightball', 'tm-Volt Tackle'],
    [P.Pikachu]: ['lightball', 'tm-Volt Tackle'],
    [P.Raichu]: ['lightball'],
    [P.Nidoran_M]: ['moonstone'],
    [P.Clefable]: ['moonstone'],
    [P.Wigglytuff]: ['babiri'],
    [P.Golbat]: ['poisonbarb'],
    [P.Parasect]: ['occa', 'coba'],
    [P.Machamp]: ['expertbelt'],
    [P.Alakazam]: ['kasib'],
    [P.Weepinbell]: ['leafstone'],
    [P.Graveler]: ['pewtercrunchies', 'passho', 'rindo'],
    [P.Golem]: ['pewtercrunchies', 'passho', 'rindo'],
    [P.Muk]: ['blacksludge'],
    [P.Gengar]: ['colbur'],
    [P.Onix]: ['passho', 'rindo'],
    [P.Exeggutor]: ['tanga'],
    [P.Hitmonlee]: ['protein'],
    [P.Hitmonchan]: ['iron'],
    [P.Lickitung]: ['tm-Rollout'],
    [P.Rhydon]: ['protector', 'passho', 'rindo'],
    [P.Tangela]: ['tm-Ancient Power'],
    [P.Mr_Mime]: ['oddincense'],
    [P.Electabuzz]: ['electirizer'],
    [P.Magmar]: ['magmarizer'],
    [P.Gyarados]: ['ragecandybar'],
    [P.Ditto]: ['metalpowder', 'rarecandy'],
    [P.Porygon]: ['upgrade'],
    [P.Omastar]: ['rindo'],
    [P.Kabutops]: ['rindo'],
    [P.Snorlax]: ['fullincense'],
    [P.Articuno]: ['charti'],
    [P.Moltres]: ['charti'],
    [P.Dragonite]: ['yache'],
    [P.Ledian]: ['charti'],
    [P.Crobat]: ['poisonbarb'],
    [P.Togetic]: ['shinystone'],
    [P.Sudowoodo]: ['rockincense'],
    [P.Yanma]: ['tm-Ancient Power'],
    [P.Espeon]: ['sunstone'],
    [P.Umbreon]: ['moonstone'],
    [P.Murkrow]: ['duskstone'],
    [P.Misdreavus]: ['duskstone'],
    [P.Forretress]: ['occa'],
    [P.Gligar]: ['yache'],
    [P.Scizor]: ['metalcoat', 'occa'],
    [P.Sneasel]: ['razorclaw', 'chople'],
    [P.Heracross]: ['coba'],
    [P.Magcargo]: ['passho', 'shuca'],
    [P.Piloswine]: ['tm-Ancient Power'],
    [P.Corsola]: ['rindo'],
    [P.Mantine]: ['waveincense'],
    [P.Delibird]: ['charti'],
    [P.Kingdra]: ['haban'],
    [P.Porygon2]: ['dubiousdisc'],
    [P.Hitmontop]: ['carbos'],
    [P.Smeargle]: ['ragecandybar'],
    [P.Blissey]: ['luckincense', 'ovalstone'],
    [P.Celebi]: ['tanga'],
    [P.Beautifly]: ['charti'],
    [P.Shiftry]: ['tanga'],
    [P.Pelipper]: ['wacan'],
    [P.Breloom]: ['coba'],
    // [P.Sableye]: ['roseli'],
    [P.Aggron]: ['chople'],
    [P.Roselia]: ['shinystone', 'roseincense'],
    [P.Illumise]: ['tanga'],
    [P.Volbeat]: ['tanga'],
    [P.Camerupt]: ['lavacookie', 'passho'],
    // [P.Wormadam]: ['occa'],
    [P.Mothim]: ['charti'],
    // [P.Vespiquen]: ['charti'],
    // [P.Bastiodon]: ['chople', 'shuca'],
    [P.Kricketune]: ['metronome'],
    [P.Spiritomb]: ['reapercloth'],
    [P.Toxicroak]: ['payapa'],
    [P.Garchomp]: ['yache'],
    [P.Abomasnow]: ['occa'],
    [P.Weavile]: ['chople'],
    [P.Probopass]: ['chople', 'shuca'],
};
//# sourceMappingURL=raid-bosses.js.map