import { Badge } from "./badge";
import { ITEMS } from "./items-list";
import * as Pkmn from './pokemon';
import * as P from './type-pokemon';
const HOUR = 1000 * 60 * 60;
const fertilizerGrowth = {
    oran: (n) => n,
    growthmulch: (n) => n - HOUR * 24,
    dampmulch: (n) => n + HOUR * 24,
    stablemulch: (n) => n,
    gooeymulch: (n) => n,
    amazemulch: (n) => n,
    boostmulch: (n) => n - HOUR * 24,
    richmulch: (n) => n,
    surprisemulch: (n) => n,
    honey: (n) => n,
    apricorncompost: (n) => n - HOUR * 12,
    featheredmulch: (n) => n + HOUR * 12,
    classicmulch: (n) => n - HOUR * 24,
    pokefood: (n) => n,
    berrymulch: (n) => n,
    pokebeans: (n) => n - HOUR * 24,
};
const fertilizerYield = {
    oran: (n) => n,
    growthmulch: (n) => n / 1.5,
    dampmulch: (n) => n * 1.5,
    stablemulch: (n) => n,
    gooeymulch: (n) => n + 1,
    amazemulch: (n) => n,
    boostmulch: (n) => n,
    richmulch: (n) => n + 3,
    surprisemulch: (n) => n,
    honey: (n) => n,
    apricorncompost: (n) => n + 1,
    featheredmulch: (n) => n * 1.5,
    classicmulch: (n) => n,
    pokefood: (n) => n + 1,
    berrymulch: (n) => n + 1,
    pokebeans: (n) => n,
};
const feritilizerPokemon = {
    oran: [],
    miracleseed: [P.Bulbasaur],
    growthmulch: [
        P.Starly, P.Kricketot, P.Roselia, /* P.Burmy */ , P.Wurmple,
        P.Pachirisu, P.Cherubi, P.Tangela,
    ],
    dampmulch: [
        P.Psyduck, P.Buizel, P.Goldeen, P.Barboach, P.Wooper, P.Wingull, P.Marill,
        P.Remoraid, P.Tentacool, P.Mantyke,
    ],
    stablemulch: [
        P.Geodude, P.Onix, P.Machop, P.Bonsly, P.Nosepass, P.Rhyhorn,
    ],
    gooeymulch: [
        P.Roselia, P.Cascoon, P.Stunky, P.Weedle, P.Venonat,
    ],
    amazemulch: [
        P.Marill, P.Ralts,
        P.Mawile, P.Snubbull, P.Mr_Mime,
        P.Jigglypuff,
    ],
    boostmulch: [
        P.Ledyba, P.Volbeat, P.Illumise,
    ],
    richmulch: [
        P.Mawile, /*P.Durant,*/ P.Aron, P.Magnemite,
    ],
    surprisemulch: [
        P.Meditite, /*P.Espurr,*/ P.Abra, P.Ralts, P.Spoink,
        P.Solrock, P.Lunatone,
        /*P.Gothita,*/ P.Wobbuffet, P.Slowpoke, P.Exeggcute, P.Jynx,
    ],
    honey: [
        P.Wurmple, /*P.Combee,*/ P.Aipom, /*P.Burmy,*/ P.Cherubi,
        P.Heracross, P.Munchlax,
    ],
    apricorncompost: [
        P.Caterpie, P.Metapod, P.Weedle, P.Kakuna, P.Spearow, P.Venonat,
        P.Exeggcute, P.Hoothoot, P.Ledyba, P.Spinarak, P.Aipom, P.Pineco,
        P.Wurmple, P.Seedot, P.Taillow, P.Shroomish, P.Slakoth, P.Starly,
        /*P.Burmy,*/ /*P.Combee,*/ P.Cherubi,
    ],
    featheredmulch: [
        P.Pidgey, P.Rattata, P.Spearow, P.Vulpix, P.Zubat, P.Oddish, P.Meowth,
        P.Psyduck, P.Mankey, P.Growlithe, P.Poliwag, P.Abra, P.Bellsprout,
        P.Tentacool, P.Ponyta, P.Slowpoke, P.Farfetchd, P.Doduo, P.Shellder,
        P.Gastly, P.Drowzee, P.Krabby, P.Exeggcute, P.Lickitung, P.Koffing,
        P.Rhyhorn, P.Tangela, P.Kangaskhan, P.Horsea, P.Goldeen, P.Staryu,
        P.Mr_Mime, P.Scyther, P.Tauros, P.Magikarp, P.Eevee, P.Dratini,
    ],
    classicmulch: [
        /*P.Lillipup,*/ /*P.Sewaddle,*/ /*P.Zorua,*/ /*P.Tympole,*/ /*P.Gothita,*/
        /*P.Shellos,*/ /*P.Chatot,*/ /*P.Pidove,*/ P.Krabby,
        /*P.Skrelp,*/ /*P.Clawitzer,*/ /*P.Trubbish,*/ /*P.Gible,*/ /*P.Sandile,*/
        /*P.Dwebble,*/ P.Ponyta, P.Tyrogue,
        /*P.Bouffalant,*/ /*P.Klefki,*/ P.Misdreavus, /*P.Skorupi,*/ P.Clefairy,
        P.Eevee, /*P.Joltik,*/ P.Rattata, P.Seel, /*P.Deerling,*/ P.Aipom,
        P.Drowzee,
    ],
    pokefood: [
        P.Sandshrew, P.Gligar, P.Trapinch, P.Hoppip, P.Phanpy, P.Surskit,
        P.Zubat, P.Aron, P.Wooper,
    ],
    berrymulch: [
        /*P.Skowvet,*/ P.Cherubi,
    ],
    pokebeans: [
        P.Spearow, P.Zubat, P.Poliwag, P.Magnemite, P.Shellder, P.Gastly,
        P.Staryu, P.Scyther, P.Pinsir, P.Murkrow, P.Skarmory, P.Wingull,
        P.Beldum, P.Drifloon,
    ]
};
export const fertilizerMutation = {
    oran: 1,
    growthmulch: 1,
    dampmulch: 1,
    stablemulch: 0,
    gooeymulch: 2,
    amazemulch: 2,
    boostmulch: 1,
    richmulch: 1,
    surprisemulch: Infinity,
    honey: 3,
    apricorncompost: 1.5,
    featheredmulch: 1.5,
    classicmulch: 1.5,
    pokefood: 1.5,
    berrymulch: 1.5,
    pokebeans: 1.5,
};
export function getTotalPlots(berryPlots = 0) {
    return 6 * berryPlots;
}
export function getNextPlotCost(berryPlots = 0) {
    return 50 * Math.pow(2, berryPlots);
}
export function getHarvestTime(berry, harvestTime, fertilizer = 'oran') {
    const berryMeta = ITEMS[berry];
    // Check on effect on mulch
    const timeDiff = fertilizerGrowth[fertilizer || 'oran'](berryMeta.growTime * HOUR);
    return timeDiff + harvestTime;
}
export function isBerryHarvestable(berry, harvestTime, fertilizer = 'oran') {
    return getHarvestTime(berry, harvestTime, fertilizer) <= Date.now();
}
export function parsePlot(berry) {
    // Parse entry
    if (berry === undefined) {
        return undefined;
    }
    const entries = Object.entries(berry);
    let item, harvest, fertilizer;
    for (const entry of entries) {
        if (entry[0] === 'fertilizer') {
            fertilizer = entry[1];
        }
        else {
            item = entry[0];
            harvest = entry[1];
        }
    }
    return {
        item, harvest, fertilizer,
    };
}
export function isEmptyPlot(plot) {
    const parse = parsePlot(plot);
    return !parse || !parse.item;
}
export function getYield(berry, fertilizer = 'oran') {
    let count = Math.random() * (berry.yield.max - berry.yield.min) + berry.yield.min;
    return Math.floor(fertilizerYield[fertilizer](count));
}
// =1/A2*POW(2,(A2-10)/10)
export function encounterRate(berryPlots = 1) {
    return Math.pow(2, (berryPlots - 20) / 20) / 5;
}
export function randomVariant(pkmn) {
    var _a;
    if (((_a = pkmn.novelMoves) === null || _a === void 0 ? void 0 : _a.length) > 1) {
        // Has var1 - varX
        return Math.max(1, Math.ceil(Math.random() * (pkmn.novelMoves.length - 1)));
    }
    return undefined; // No variant, not a var0
}
const randomItem = (array) => {
    return array[Math.floor(array.length * Math.random())];
};
export function getFertilizerPokemon(fertilizer = 'oran') {
    const pkmn = (() => {
        if (!fertilizer) {
            return undefined;
        }
        if (!feritilizerPokemon[fertilizer]) {
            return undefined;
        }
        if (!feritilizerPokemon[fertilizer].length) {
            return undefined;
        }
        return randomItem(feritilizerPokemon[fertilizer]);
    })();
    if (!pkmn) {
        return undefined;
    }
    const badge = Badge.toBadge(pkmn);
    badge.variant = randomVariant(Pkmn.get(pkmn));
    // TODO gender
    return badge;
}
//# sourceMappingURL=farming.js.map