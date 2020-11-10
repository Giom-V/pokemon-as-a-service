import * as P from './type-pokemon';
import * as L from './legendary-quests';
import { Badge } from './badge';
import * as Q from './quests';
export const standardBosses = [
    [],
    /* 1-Star */
    [{
            species: `${P.Bulbasaur}-var1`,
        }, {
            species: `${P.Charmander}-var1`
        }, {
            species: `${P.Squirtle}-var1`
        }, {
            species: `${P.Kabuto}-var1`
        }, {
            species: `${P.Omanyte}-var1`
        }, {
            species: `${P.Eevee}-var1`
        }],
    /* 2-Star */
    [{
            species: `${P.Ivysaur}-var1`,
        }, {
            species: `${P.Charmeleon}-var1`,
        }, {
            species: `${P.Wartortle}-var1`,
        }, {
            species: `${P.Kabuto}-var1`
        }, {
            species: `${P.Omanyte}-var1`
        }, {
            species: `${P.Spinda}-d-var1`
        }, {
            species: `${P.Eevee}-var1`
        }],
    /* 3-Star */
    [{
            species: `${P.Venusaur}-var1`,
        }, {
            species: `${P.Charizard}-var1`,
        }, {
            species: `${P.Blastoise}-var1`,
        }, {
            species: `${P.Omastar}-var1`,
        }, {
            species: `${P.Kabutops}-var1`,
        }, {
            species: `${P.Spinda}-d-var1`
        }],
    /* 4-Star */
    [{
            species: `${P.Lapras}-var2`
        }, {
            species: `${P.Metagross}-var1`
        }, {
            species: `${P.Flygon}-var2`
        }, {
            species: `${P.Snorlax}-var2`
        }],
    /* 5-Star */
    [{
            species: `${P.Articuno}-var2`
        }, {
            species: `${P.Zapdos}-var2`
        }, {
            species: `${P.Moltres}-var2`
        }],
    /* 6-Star */
    [{
            species: Q.GLOBAL_QUESTS[0].boss,
        }]
];
// 1-2*
export const timeBoss = {
    'Day': [{
            species: `${P.Pidgeotto}-var1`
        }, {
            species: `${P.Espeon}-var1`
        }],
    'Night': [{
            species: `${P.Golbat}-var1`
        }, {
            species: `${P.Umbreon}-var1`
        }]
};
// 1-3*
export const regionBoss = {
    'North America': [{
            species: `${P.Heracross}-var2`,
        }, {
            species: `${P.Xatu}-var2`
        }],
    'South America': [{
            species: `${P.Volbeat}-var2`
        }, {
            species: `${P.Illumise}-var2`
        }],
    'North Europe': [{
            species: `${P.Marowak}-var2`,
        }, {
            species: `${P.Breloom}-var2`
        }],
    'Mediterranean': [{
            species: `${P.Seaking}-var2`
        }, {
            species: `${P.Shuckle}-var2`
        }],
    'Africa / Middle East': [{
            species: `${P.Absol}-var2`
        }, {
            species: `${P.Furret}-var2`
        }],
    'Asia': [{
            species: `${P.Hitmontop}-var1`,
        }, {
            species: `${P.Hypno}-var2`
        }],
    'Pacific Islands': [{
            species: `${P.Starmie}-var2`,
        }, {
            species: `${P.Magcargo}-var2`
        }],
    'Australia / New Zealand': [{
            species: `${P.Seviper}-var2`
        }, {
            species: `${P.Zangoose}-var2`
        }],
};
// 3-4*
export const forecastBoss = {
    Cloudy: [{
            species: `${P.Castform}-var1`,
        }, {
            species: `${P.Fearow}-var2`
        }],
    'Diamond Dust': [{
            species: `${P.Piloswine}-var1`,
        }, {
            species: `${P.Sneasel}-var2`
        }],
    Fog: [{
            species: `${P.Banette}-var1`
        }, {
            species: `${P.Dusclops}-var1`
        }],
    'Heat Wave': [{
            species: `${P.Sunflora}-var1`,
        }, {
            species: `${P.Arcanine}-var2`
        }],
    Rain: [{
            species: `${P.Castform_Rainy}-var1`
        }, {
            species: `${P.Slowbro}-var2`
        }],
    Sandstorm: [{
            species: `${P.Golem}-var1`,
        }, {
            species: `${P.Whiscash}-var2`
        }],
    Snow: [{
            species: `${P.Piloswine}-var1`,
        }, {
            species: `${P.Sneasel}-var2`
        }],
    Thunderstorm: [{
            species: `${P.Electrode}-var1`,
        }, {
            species: `${P.Manectric}-var2`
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
            species: `${P.Poliwrath}-var2`
        }, {
            species: `${P.Ledian}-var2`
        }],
    Beach: [{
            species: `${P.Politoed}-var2`
        }, {
            species: `${P.Donphan}-var2`
        }],
    Mountain: [{
            species: `${P.Skarmory}-var2`
        }, {
            species: `${P.Nosepass}-var2`
        }],
    Tropical: [{
            species: `${P.Victreebel}-var2`
        }, {
            species: `${P.Torkoal}-var2`
        }],
    Rural: [{
            species: `${P.Persian}-var2`
        }, {
            species: `${P.Claydol}-var2`
        }],
    Desert: [{
            species: `${P.Dugtrio}-var2`
        }, {
            species: `${P.Magneton}-var2`
        }],
    Grasslands: [{
            species: `${P.Jumpluff}-var2`
        }, {
            species: `${P.Wigglytuff}-var2`
        }],
    Gardens: [{
            species: `${P.Mr_Mime}-var2`
        }, {
            species: `${P.Sunflora}-var2`
        }],
    Forest: [{
            species: `${P.Shiftry}-var2`
        }, {
            species: `${P.Ariados}-var2`
        }],
    Urban: [{
            species: `${P.Sableye}-var1`
        }, {
            species: `${P.Sableye}-var2`
        }],
    Rainforest: [{
            species: `${P.Slaking}-var2`
        }, {
            species: `${P.Parasect}-var2`
        }],
    Oceanic: [{
            species: `${P.Golduck}-var2`
        }, {
            species: `${P.Dewgong}-var2`
        }]
};
const isHalloweenish = () => {
    const date = new Date();
    return date.getMonth() === 9 && // October
        date.getDate() >= 30; // October 30th/31st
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
// Additional T5 raids
export const conditionalBosses = {
    [`${P.Deoxys_Attack}-var1`]: L.captureDeoxysAtk,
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
    [`${P.Golbat}-var1`]: ['poisonbarb'],
    [`${P.Espeon}-var1`]: ['sunstone'],
    [`${P.Umbreon}-var1`]: ['moonstone'],
    [`${P.Spiritomb}-var1`]: ['reapercloth'],
};
//# sourceMappingURL=raid-bosses.js.map