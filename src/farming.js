import { ITEMS } from "./items-list";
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
export function getTotalPlots(berryPlots = 0) {
    return 6 * berryPlots;
}
export function getNextPlotCost(berryPlots = 0) {
    return 50 * Math.pow(2, berryPlots + 1);
}
export function getHarvestTime(berry, harvestTime, fertilizer = 'oran') {
    const berryMeta = ITEMS[berry];
    // Check on effect on mulch
    const timeDiff = fertilizerGrowth[fertilizer || 'oran'](harvestTime + berryMeta.growTime);
    return timeDiff + harvestTime;
}
export function isBerryHarvestable(berry, harvestTime, fertilizer = 'oran') {
    return getHarvestTime(berry, harvestTime, fertilizer) <= Date.now();
}
//# sourceMappingURL=farming.js.map