import * as P from './type-pokemon';
function gen(min, max) {
    const arr = [];
    for (let i = min; i <= max; i++) {
        arr.push(`potw-${i.toString().padStart(3, '0')}`);
    }
    return arr;
}
export const SHINY_LIST_KANTO = [
    ...gen(1, 9),
    ...gen(13, 143),
    ...gen(147, 149),
];
export const SHINY_LIST_JOHTO = [
    ...gen(152, 200),
    ...gen(202, 242),
    ...gen(246, 248),
];
export const SHINY_LIST_HOENN = [
    ...gen(252, 376),
    'potw-386', 'potw-386-attack', 'potw-386-defense', 'potw-386-speed',
];
// Generally available shiny Pokemon, for encounters and eggs and such
export const SHINY_LIST = [
    ...SHINY_LIST_KANTO,
    ...SHINY_LIST_JOHTO,
    ...SHINY_LIST_HOENN,
];
// Additionally available shiny Pokemon in other situations
// Need to be marked to show up in the Pokedex
// Also used for syncing to Teams badges
export const SHINY_KANTO_EXTRA = [
    // 'potw-010', // 'potw-011',
    P.Butterfree,
    P.Articuno, P.Zapdos, P.Moltres,
    P.Mewtwo, P.Mew,
];
export const SHINY_JOHTO_EXTRA = [
    'potw-243', 'potw-244', 'potw-245',
];
export const SHINY_HOENN_EXTRA = [];
export const SHINY_KANTO = SHINY_LIST_KANTO.length + SHINY_KANTO_EXTRA.length;
export const SHINY_JOHTO = SHINY_LIST_JOHTO.length + SHINY_JOHTO_EXTRA.length;
export const SHINY_HOENN = SHINY_LIST_HOENN.length + SHINY_HOENN_EXTRA.length;
export const SHINY_LIST_ALL = [
    ...SHINY_LIST,
    ...SHINY_KANTO_EXTRA,
    ...SHINY_JOHTO_EXTRA,
    ...SHINY_HOENN_EXTRA,
];
//# sourceMappingURL=shiny.js.map