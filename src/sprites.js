import { Badge } from './badge';
import { MoveTypeMap } from './type-move-meta';
import { ITEMS } from './items-list';
export const DOWSING_MCHN = '/images/sprites/potw-dowsing.png';
export const EGG = '/images/sprites/potw-egg-g2.png';
const publicItems = [
    'dawnstone'
];
export function item(item) {
    if (item === null || item === void 0 ? void 0 : item.startsWith('tm-')) {
        // Lookup type
        // tm-Leaf Storm
        //    ^^^^^^^^^^
        if (!MoveTypeMap[item.substr(3)]) {
            console.error(`${item} DNE`);
            return `tm-Normal`;
        }
        const { type } = MoveTypeMap[item.substr(3)];
        // Should load from hosting
        return `/images/sprites/items/potw-item-tm-${type}.png`;
    }
    if (item === null || item === void 0 ? void 0 : item.startsWith('tr-')) {
        // Lookup type
        // tr-Rock Polish
        //    ^^^^^^^^^^^
        if (!MoveTypeMap[item.substr(3)]) {
            console.error(`${item} DNE`);
            return `tr-Normal`;
        }
        const { type } = MoveTypeMap[item.substr(3)];
        // Should load from hosting
        return `/images/sprites/items/potw-item-tr-${type}.png`;
    }
    if (publicItems.includes(item)) {
        return `/images/sprites/items/potw-item-${item}.png`;
    }
    if (ITEMS[item] && ITEMS[item].category === 'berry') {
        return `/images/sprites/berries/${item}.png`;
    }
    const sprite = item;
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
        `potw-item-${sprite}.png?alt=media`;
}
export function pkmn(poke) {
    const badge = Badge.toBadge(poke);
    const sprite = Badge.toSprite(poke);
    if (badge.id > 492) {
        return `/images/sprites/pokemon/${sprite}.png`;
    }
    if (badge.id === 327) {
        return `/images/sprites/pokemon/${sprite}.png`;
    }
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
        `${sprite}.png?alt=media`;
}
export function pkmnBadge(poke) {
    return pkmn(Badge.toString(poke));
}
export function badge(badgeId) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
        `${badgeId}.png?alt=media`;
}
export function img(url) {
    return `<img src="${url}" />`;
}
//# sourceMappingURL=sprites.js.map