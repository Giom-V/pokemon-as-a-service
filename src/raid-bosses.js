import * as P from './type-pokemon';
import * as L from './legendary-quests';
import { Badge, Pokemon } from './badge';
import * as Q from './quests';
export const standardBosses = [
    [],
    /* 1-Star */
    [{
            species: Pokemon(P.Treecko, { var: 1 }),
        }, {
            species: Pokemon(P.Torchic, { var: 1 })
        }, {
            species: Pokemon(P.Mudkip, { var: 1 })
        }, {
            species: Pokemon(P.Lileep, { var: 2 })
        }, {
            species: Pokemon(P.Anorith, { var: 2 })
        }],
    /* 2-Star */
    [{
            species: Pokemon(P.Grovyle, { var: 1 })
        }, {
            species: Pokemon(P.Combusken, { var: 1 })
        }, {
            species: Pokemon(P.Marshtomp, { var: 1 })
        }, {
            species: Pokemon(P.Lileep, { var: 2 })
        }, {
            species: Pokemon(P.Anorith, { var: 2 })
        }, {
            species: Pokemon(P.Delibird, { var: 2 })
        }],
    /* 3-Star */
    [{
            species: Pokemon(P.Sceptile, { var: 1 })
        }, {
            species: Pokemon(P.Blaziken, { var: 1 })
        }, {
            species: Pokemon(P.Swampert, { var: 1 })
        }, {
            species: Pokemon(P.Cradily, { var: 2 })
        }, {
            species: Pokemon(P.Armaldo, { var: 2 })
        }, {
            species: Pokemon(P.Delibird, { var: 2 })
        }],
    /* 4-Star */
    [{
            species: Pokemon(P.Metagross, { var: 2 })
        }, {
            species: Pokemon(P.Raichu, { var: 2 })
        }, {
            species: Pokemon(P.Togetic, { var: 1 })
        }, {
            species: Pokemon(P.Alakazam, { var: 1 })
        }],
    /* 5-Star */
    [{
            species: Pokemon(P.Zapdos, { var: 2 })
        }, {
            species: Pokemon(P.Articuno, { var: 2 })
        }, {
            species: Pokemon(P.Moltres, { var: 2 })
        }],
    /* 6-Star */
    [{
            species: Q.GLOBAL_QUESTS[0].boss,
        }]
];
// 1-2*
export const timeBoss = {
    'Day': [{
            species: Pokemon(P.Nidoran_M, { var: 1 })
        }, {
            species: Pokemon(P.Exeggutor, { var: 1 })
        }],
    'Night': [{
            species: Pokemon(P.Zubat, { var: 1 })
        }, {
            species: Pokemon(P.Murkrow, { var: 1 })
        }]
};
// 1-3*
export const regionBoss = {
    'North America': [{
            species: Pokemon(P.Breloom, { var: 1 })
        }, {
            species: Pokemon(P.Camerupt, { var: 1 })
        }],
    'South America': [{
            species: Pokemon(P.Shuckle, { var: 1 })
        }, {
            species: Pokemon(P.Ariados, { var: 1 })
        }],
    'North Europe': [{
            species: Pokemon(P.Mr_Mime, { var: 1 })
        }, {
            species: Pokemon(P.Sandslash, { var: 1 })
        }],
    'Mediterranean': [{
            species: Pokemon(P.Kingler, { var: 1 })
        }, {
            species: Pokemon(P.Poliwrath, { var: 1 })
        }],
    'Africa / Middle East': [{
            species: Pokemon(P.Arbok, { var: 1 })
        }, {
            species: Pokemon(P.Fearow, { var: 1 })
        }],
    'Asia': [{
            species: Pokemon(P.Goldeen, { var: 1 })
        }, {
            species: Pokemon(P.Meowth, { var: 1 })
        }],
    'Pacific Islands': [{
            species: Pokemon(P.Mantine, { var: 1 })
        }, {
            species: Pokemon(P.Gyarados, { var: 2 })
        }],
    'Australia / New Zealand': [{
            species: Pokemon(P.Kangaskhan, { var: 1 })
        }, {
            species: Pokemon(P.Kangaskhan, { var: 2 })
        }],
};
// 3-4*
export const forecastBoss = {
    Cloudy: [{
            species: Pokemon(P.Swellow, { var: 1 })
        }, {
            species: Pokemon(P.Volbeat, { var: 1 })
        }],
    'Diamond Dust': [{
            species: Pokemon(P.Sneasel, { var: 1 }),
        }, {
            species: Pokemon(P.Castform_Snowy, { var: 1 })
        }],
    Fog: [{
            species: Pokemon(P.Hypno, { var: 1 })
        }, {
            species: Pokemon(P.Kadabra, { var: 1 })
        }],
    'Heat Wave': [{
            species: Pokemon(P.Castform_Sunny, { var: 1 })
        }, {
            species: Pokemon(P.Magmar, { var: 1 })
        }],
    Rain: [{
            species: Pokemon(P.Mightyena, { var: 1 })
        }, {
            species: Pokemon(P.Xatu, { var: 1 })
        }],
    Sandstorm: [{
            species: Pokemon(P.Graveler, { var: 1 })
        }, {
            species: Pokemon(P.Sudowoodo, { var: 1 })
        }],
    Snow: [{
            species: Pokemon(P.Sneasel, { var: 1 })
        }, {
            species: Pokemon(P.Castform_Snowy, { var: 1 })
        }],
    Thunderstorm: [{
            species: Pokemon(P.Magneton, { var: 1 })
        }, {
            species: Pokemon(P.Nosepass, { var: 1 })
        }],
    Sunny: [{
            species: Pokemon(P.Ninetales, { var: 2 })
        }, {
            species: Pokemon(P.Lickitung, { var: 1 })
        }]
};
// 2-4*
export const terrainBoss = {
    Bay: [{
            species: Pokemon(P.Kingler, { var: 2 })
        }, {
            species: Pokemon(P.Qwilfish, { var: 1 })
        }],
    Beach: [{
            species: Pokemon(P.Slowpoke, { var: 1 })
        }, {
            species: Pokemon(P.Krabby, { var: 1 })
        }],
    Mountain: [{
            species: Pokemon(P.Magcargo, { var: 1 })
        }, {
            species: Pokemon(P.Skarmory, { var: 1 })
        }],
    Tropical: [{
            species: Pokemon(P.Heracross, { var: 1 })
        }, {
            species: Pokemon(P.Beautifly, { var: 1 })
        }],
    Rural: [{
            species: Pokemon(P.Mankey, { var: 1 })
        }, {
            species: Pokemon(P.Linoone, { var: 1 })
        }],
    Desert: [{
            species: Pokemon(P.Torkoal, { var: 1 })
        }, {
            species: Pokemon(P.Diglett, { var: 1 })
        }],
    Grasslands: [{
            species: Pokemon(P.Tangela, { var: 1 })
        }, {
            species: Pokemon(P.Ursaring, { var: 1 })
        }],
    Gardens: [{
            species: Pokemon(P.Smeargle, { var: 1 })
        }, {
            species: Pokemon(P.Ekans, { var: 1 })
        }],
    Forest: [{
            species: Pokemon(P.Noctowl, { var: 1 })
        }, {
            species: Pokemon(P.Yanma, { var: 1 })
        }],
    Urban: [{
            species: Pokemon(P.Exploud, { var: 2 })
        }, {
            species: Pokemon(P.Machoke, { var: 1 })
        }],
    Rainforest: [{
            species: Pokemon(P.Venomoth, { var: 1 })
        }, {
            species: Pokemon(P.Victreebel, { var: 1 })
        }],
    Oceanic: [{
            species: Pokemon(P.Wailord, { var: 1 })
        }, {
            species: Pokemon(P.Pelipper, { var: 1 })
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
    [`${P.Sneasel}-var1`]: ['razorclaw'],
    [`${P.Piloswine}-var1`]: ['tm-Ancient Power'],
    [`${P.Piloswine}-var2`]: ['tm-Ancient Power'],
    [`${P.Mantine}-var1`]: ['waveincense'],
    [`${P.Mantine}-var2`]: ['waveincense'],
    [`${P.Smeargle}-var1`]: ['ragecandybar'],
    [`${P.Blissey}-var1`]: ['luckincense', 'ovalstone'],
    [`${P.Blissey}-var2`]: ['luckincense', 'ovalstone'],
    [`${P.Roselia}-var1`]: ['shinystone', 'roseincense'],
    [`${P.Roselia}-var2`]: ['shinystone', 'roseincense'],
    [`${P.Camerupt}-var1`]: ['lavacookie'],
    [`${P.Spiritomb}-var1`]: ['reapercloth'],
};
//# sourceMappingURL=raid-bosses.js.map