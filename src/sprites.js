import { Badge } from './badge';
import { MoveTypeMap } from './type-move-meta';
export const DOWSING_MCHN = 'https://firebasestorage.googleapis.com/v0/b/' +
    'pokemon-of-the-week.appspot.com/o/Key_Dowsing_MCHN_Sprite.png?alt=media';
export const EGG = 'https://firebasestorage.googleapis.com/v0/b/' +
    'pokemon-of-the-week.appspot.com/o/badges%2Fpotw-egg-g2.png?alt=media';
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
        return `/images/sprites/potw-item-tm-${type}.png`;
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
        return `/images/sprites/potw-item-tr-${type}.png`;
    }
    const sprite = item;
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
        `potw-item-${sprite}.png?alt=media`;
}
export function pkmn(poke) {
    const sprite = Badge.toSprite(poke);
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