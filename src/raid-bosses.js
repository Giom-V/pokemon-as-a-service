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
            species: Pokemon(P.Elekid, { var: 2 })
        }, {
            species: Pokemon(P.Magby, { var: 2 })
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
            species: Pokemon(P.Latias, { var: 2 })
        }, {
            species: Pokemon(P.Latios, { var: 2 })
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
            species: Pokemon(P.Butterfree, { var: 2 })
        }, {
            species: Pokemon(P.Beedrill, { var: 2 })
        }],
    'South America': [{
            species: Pokemon(P.Arbok, { var: 2 })
        }, {
            species: Pokemon(P.Venomoth, { var: 2 })
        }],
    'North Europe': [{
            species: Pokemon(P.Golem, { var: 2 })
        }, {
            species: Pokemon(P.Cacturne, { var: 2 })
        }],
    'Mediterranean': [{
            species: Pokemon(P.Cloyster, { var: 2 })
        }, {
            species: Pokemon(P.Relicanth, { var: 2 })
        }],
    'Africa / Middle East': [{
            species: Pokemon(P.Dodrio, { var: 2 })
        }, {
            species: Pokemon(P.Houndoom, { var: 2 })
        }],
    'Asia': [{
            species: Pokemon(P.Primeape, { var: 2 })
        }, {
            species: Pokemon(P.Alakazam, { var: 2 })
        }],
    'Pacific Islands': [{
            species: Pokemon(P.Kingdra, { var: 2 })
        }, {
            species: Pokemon(P.Camerupt, { var: 2 })
        }],
    'Australia / New Zealand': [{
            species: Pokemon(P.Quagsire, { var: 2 })
        }, {
            species: Pokemon(P.Muk, { var: 2 })
        }],
};
// 3-4*
export const forecastBoss = {
    Cloudy: [{
            species: Pokemon(P.Banette, { var: 2 })
        }, {
            species: Pokemon(P.Farfetchd, { var: 2 })
        }],
    'Diamond Dust': [{
            species: Pokemon(P.Jynx, { var: 2 }),
        }, {
            species: Pokemon(P.Milotic, { var: 2 })
        }],
    Fog: [{
            species: Pokemon(P.Grumpig, { var: 2 })
        }, {
            species: Pokemon(P.Mawile, { var: 2 })
        }],
    'Heat Wave': [{
            species: Pokemon(P.Rapidash, { var: 2 })
        }, {
            species: Pokemon(P.Tropius, { var: 2 })
        }],
    Rain: [{
            species: Pokemon(P.Pelipper, { var: 2 })
        }, {
            species: Pokemon(P.Masquerain, { var: 2 })
        }],
    Sandstorm: [{
            species: Pokemon(P.Nidoqueen, { var: 2 })
        }, {
            species: Pokemon(P.Nidoking, { var: 2 })
        }],
    Snow: [{
            species: Pokemon(P.Jynx, { var: 2 })
        }, {
            species: Pokemon(P.Milotic, { var: 2 })
        }],
    Thunderstorm: [{
            species: Pokemon(P.Plusle, { var: 2 })
        }, {
            species: Pokemon(P.Minun, { var: 2 })
        }],
    Sunny: [{
            species: Pokemon(P.Tauros, { var: 2 })
        }, {
            species: Pokemon(P.Miltank, { var: 2 })
        }]
};
// 2-4*
export const terrainBoss = {
    Bay: [{
            species: Pokemon(P.Ludicolo, { var: 2 })
        }, {
            species: Pokemon(P.Swellow, { var: 2 })
        }],
    Beach: [{
            species: Pokemon(P.Sharpedo, { var: 2 })
        }, {
            species: Pokemon(P.Lanturn, { var: 2 })
        }],
    Mountain: [{
            species: Pokemon(P.Forretress, { var: 2 })
        }, {
            species: Pokemon(P.Machamp, { var: 2 })
        }],
    Tropical: [{
            species: Pokemon(P.Scizor, { var: 2 })
        }, {
            species: Pokemon(P.Crawdaunt, { var: 2 })
        }],
    Rural: [{
            species: Pokemon(P.Stantler, { var: 2 })
        }, {
            species: Pokemon(P.Ursaring, { var: 2 })
        }],
    Desert: [{
            species: Pokemon(P.Ninjask, { var: 2 })
        }, {
            species: Pokemon(P.Kecleon, { var: 2 })
        }],
    Grasslands: [{
            species: Pokemon(P.Girafarig, { var: 2 })
        }, {
            species: Pokemon(P.Dunsparce, { var: 2 })
        }],
    Gardens: [{
            species: Pokemon(P.Delcatty, { var: 2 })
        }, {
            species: Pokemon(P.Azumarill, { var: 2 })
        }],
    Forest: [{
            species: Pokemon(P.Noctowl, { var: 2 })
        }, {
            species: Pokemon(P.Golbat, { var: 2 })
        }],
    Urban: [{
            species: Pokemon(P.Swalot, { var: 2 })
        }, {
            species: Pokemon(P.Weezing, { var: 2 })
        }],
    Rainforest: [{
            species: Pokemon(P.Beautifly, { var: 2 })
        }, {
            species: Pokemon(P.Dustox, { var: 2 })
        }],
    Oceanic: [{
            species: Pokemon(P.Huntail, { var: 2 })
        }, {
            species: Pokemon(P.Gorebyss, { var: 2 })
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
    [`${P.Raichu}-var2`]: ['lightball'],
    [`${P.Nidoran_M}-var1`]: ['moonstone'],
    [`${P.Clefable}-var2`]: ['moonstone'],
    [`${P.Golbat}-var1`]: ['poisonbarb'],
    [`${P.Weepinbell}-var1`]: ['leafstone'],
    [`${P.Graveler}-var1`]: ['pewtercrunchies'],
    [`${P.Gengar}-var2`]: ['sunstone'],
    [`${P.Lickitung}-var1`]: ['tm-Rollout'],
    [`${P.Lickitung}-var2`]: ['tm-Rollout'],
    [`${P.Rhydon}-var1`]: ['protector'],
    [`${P.Rhydon}-var2`]: ['protector'],
    [`${P.Tangela}-var1`]: ['tm-Ancient Power'],
    [`${P.Tangela}-var2`]: ['tm-Ancient Power'],
    [`${P.Mr_Mime}-var1`]: ['oddincense'],
    [`${P.Mr_Mime}-var2`]: ['oddincense'],
    [`${P.Electabuzz}-var1`]: ['electirizer'],
    [`${P.Electabuzz}-var2`]: ['electirizer'],
    [`${P.Magmar}-var1`]: ['magmarizer'],
    [`${P.Magmar}-var2`]: ['magmarizer'],
    [`${P.Porygon}-var1`]: ['upgrade'],
    [`${P.Porygon}-var2`]: ['upgrade'],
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
    [`${P.Sneasel}-var1`]: ['razorclaw'],
    [`${P.Piloswine}-var1`]: ['tm-Ancient Power'],
    [`${P.Piloswine}-var2`]: ['tm-Ancient Power'],
    [`${P.Mantine}-var1`]: ['waveincense'],
    [`${P.Mantine}-var2`]: ['waveincense'],
    [`${P.Porygon2}-var1`]: ['dubiousdisc'],
    [`${P.Porygon2}-var2`]: ['dubiousdisc'],
    [`${P.Smeargle}-var1`]: ['ragecandybar'],
    [`${P.Blissey}-var1`]: ['luckincense', 'ovalstone'],
    [`${P.Blissey}-var2`]: ['luckincense', 'ovalstone'],
    [`${P.Roselia}-var1`]: ['shinystone', 'roseincense'],
    [`${P.Roselia}-var2`]: ['shinystone', 'roseincense'],
    [`${P.Camerupt}-var1`]: ['lavacookie'],
    [`${P.Spiritomb}-var1`]: ['reapercloth'],
};
//# sourceMappingURL=raid-bosses.js.map