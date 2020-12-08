import * as P from './type-pokemon';
import * as L from './legendary-quests';
import { Badge, Pokemon } from './badge';
import * as Q from './quests';
export const standardBosses = [
    [],
    /* 1-Star */
    [{
            species: `${P.Chikorita}-var1`,
        }, {
            species: `${P.Cyndaquil}-var1`
        }, {
            species: `${P.Totodile}-var1`
        }, {
            species: `${P.Kabuto}-var2`
        }, {
            species: `${P.Omanyte}-var2`
        }],
    /* 2-Star */
    [{
            species: `${P.Bayleef}-var1`,
        }, {
            species: `${P.Quilava}-var1`,
        }, {
            species: `${P.Croconaw}-var1`,
        }, {
            species: `${P.Kabuto}-var2`
        }, {
            species: `${P.Omanyte}-var2`
        }, {
            species: `${P.Spinda}-e-var1`
        }],
    /* 3-Star */
    [{
            species: `${P.Meganium}-var1`,
        }, {
            species: `${P.Typhlosion}-var1`,
        }, {
            species: `${P.Feraligatr}-var1`,
        }, {
            species: `${P.Omastar}-var2`,
        }, {
            species: `${P.Kabutops}-var2`,
        }, {
            species: `${P.Spinda}-e-var1`
        }],
    /* 4-Star */
    [{
            species: `${P.Dragonite}-var1`
        }, {
            species: `${P.Tyranitar}-var1`
        }, {
            species: `${P.Salamence}-var1`
        }, {
            species: `${P.Wobbuffet}-var1`
        }],
    /* 5-Star */
    [{
            species: `${P.Suicune}-var2`
        }, {
            species: `${P.Entei}-var2`
        }, {
            species: `${P.Raikou}-var2`
        }],
    /* 6-Star */
    [{
            species: Q.GLOBAL_QUESTS[0].boss,
        }]
];
// 1-2*
export const timeBoss = {
    'Day': [{
            species: `${P.Clefable}-var2`
        }, {
            species: `${P.Espeon}-var1`
        }],
    'Night': [{
            species: `${P.Gengar}-var2`
        }, {
            species: `${P.Umbreon}-var1`
        }]
};
// 1-3*
export const regionBoss = {
    'North America': [{
            species: `${P.Yanma}-var2`,
        }, {
            species: `${P.Ledian}-var1`
        }],
    'South America': [{
            species: `${P.Muk}-var1`
        }, {
            species: `${P.Tentacruel}-var1`
        }],
    'North Europe': [{
            species: `${P.Gligar}-var2`,
        }, {
            species: `${P.Tangela}-var2`
        }],
    'Mediterranean': [{
            species: `${P.Mantine}-var2`
        }, {
            species: `${P.Rhydon}-var1`
        }],
    'Africa / Middle East': [{
            species: `${P.Blissey}-var2`
        }, {
            species: `${P.Murkrow}-var2`
        }],
    'Asia': [{
            species: `${P.Gardevoir}-var2`,
        }, {
            species: `${P.Hariyama}-var1`
        }],
    'Pacific Islands': [{
            species: `${P.Dewgong}-var1`,
        }, {
            species: `${P.Quagsire}-var1`
        }],
    'Australia / New Zealand': [{
            species: `${P.Weezing}-var1`
        }, {
            species: `${P.Qwilfish}-var2`
        }],
};
// 3-4*
export const forecastBoss = {
    Cloudy: [{
            species: Pokemon(P.Misdreavus, { var: 2 }),
        }, {
            species: Pokemon(P.Farfetchd, { var: 1 })
        }],
    'Diamond Dust': [{
            species: Pokemon(P.Piloswine, { var: 2 }),
        }, {
            species: Pokemon(P.Sneasel, { var: 2 })
        }],
    Fog: [{
            species: Pokemon(P.Togetic, { var: 2 })
        }, {
            species: Pokemon(P.Dusclops, { var: 2 })
        }],
    'Heat Wave': [{
            species: Pokemon(P.Roselia, { var: 2 })
        }, {
            species: Pokemon(P.Sunflora, { var: 1 })
        }],
    Rain: [{
            species: Pokemon(P.Huntail, { var: 1 })
        }, {
            species: Pokemon(P.Gorebyss, { var: 1 })
        }],
    Sandstorm: [{
            species: Pokemon(P.Sudowoodo, { var: 2 })
        }, {
            species: Pokemon(P.Marowak, { var: 1 })
        }],
    Snow: [{
            species: Pokemon(P.Piloswine, { var: 2 }),
        }, {
            species: Pokemon(P.Sneasel, { var: 2 })
        }],
    Thunderstorm: [{
            species: Pokemon(P.Electabuzz, { var: 1 })
        }, {
            species: Pokemon(P.Electrode, { var: 1 })
        }],
    Sunny: [{
            species: `${P.Lickitung}-var2`,
        }, {
            species: `${P.Aipom}-var2`
        }]
};
// 2-4*
export const terrainBoss = {
    Bay: [{
            species: `${P.Golduck}-var1`
        }, {
            species: `${P.Luvdisc}-var1`
        }],
    Beach: [{
            species: `${P.Walrein}-var1`
        }, {
            species: `${P.Octillery}-var1`
        }],
    Mountain: [{
            species: `${P.Aggron}-var1`
        }, {
            species: `${P.Nosepass}-var2`
        }],
    Tropical: [{
            species: `${P.Magmar}-var2`
        }, {
            species: `${P.Pinsir}-var2`
        }],
    Rural: [{
            species: `${P.Persian}-var1`
        }, {
            species: `${P.Kecleon}-var1`
        }],
    Desert: [{
            species: `${P.Cacturne}-var1`
        }, {
            species: `${P.Magneton}-var2`
        }],
    Grasslands: [{
            species: `${P.Tauros}-var1`
        }, {
            species: `${P.Miltank}-var1`
        }],
    Gardens: [{
            species: `${P.Mawile}-var1`
        }, {
            species: `${P.Granbull}-var1`
        }],
    Forest: [{
            species: `${P.Parasect}-var1`
        }, {
            species: `${P.Forretress}-var1`
        }],
    Urban: [{
            species: `${P.Dustox}-var1`
        }, {
            species: `${P.Chimecho}-var1`
        }],
    Rainforest: [{
            species: `${P.Scizor}-var1`
        }, {
            species: `${P.Exeggutor}-var2`
        }],
    Oceanic: [{
            species: `${P.Glalie}-var2`
        }, {
            species: `${P.Relicanth}-var1`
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
    [`${P.Pidgeotto}-var1`]: ['sharpbeak'],
    [`${P.Clefable}-var2`]: ['moonstone'],
    [`${P.Golbat}-var1`]: ['poisonbarb'],
    [`${P.Gengar}-var2`]: ['sunstone'],
    [`${P.Lickitung}-var1`]: ['tm-Rollout'],
    [`${P.Lickitung}-var2`]: ['tm-Rollout'],
    [`${P.Tangela}-var1`]: ['tm-Ancient Power'],
    [`${P.Tangela}-var2`]: ['tm-Ancient Power'],
    [`${P.Mr_Mime}-var1`]: ['oddincense'],
    [`${P.Mr_Mime}-var2`]: ['oddincense'],
    [`${P.Snorlax}-var1`]: ['fullincense'],
    [`${P.Snorlax}-var2`]: ['fullincense'],
    [`${P.Togetic}-var1`]: ['shinystone'],
    [`${P.Togetic}-var2`]: ['shinystone'],
    [`${P.Sudowoodo}-var1`]: ['rockincense'],
    [`${P.Sudowoodo}-var2`]: ['rockincense'],
    [`${P.Yanma}-var1`]: ['tm-Ancient Power'],
    [`${P.Yanma}-var2`]: ['tm-Ancient Power'],
    [`${P.Espeon}-var1`]: ['sunstone'],
    [`${P.Umbreon}-var1`]: ['moonstone'],
    [`${P.Murkrow}-var1`]: ['duskstone'],
    [`${P.Murkrow}-var2`]: ['duskstone'],
    [`${P.Misdreavus}-var1`]: ['moonstone'],
    [`${P.Misdreavus}-var2`]: ['moonstone'],
    [`${P.Piloswine}-var1`]: ['tm-Ancient Power'],
    [`${P.Piloswine}-var2`]: ['tm-Ancient Power'],
    [`${P.Mantine}-var1`]: ['waveincense'],
    [`${P.Mantine}-var2`]: ['waveincense'],
    [`${P.Blissey}-var1`]: ['luckincense', 'ovalstone'],
    [`${P.Blissey}-var2`]: ['luckincense', 'ovalstone'],
    [`${P.Roselia}-var1`]: ['shinystone', 'roseincense'],
    [`${P.Roselia}-var2`]: ['shinystone', 'roseincense'],
    [`${P.Spiritomb}-var1`]: ['reapercloth'],
};
//# sourceMappingURL=raid-bosses.js.map