import { Badge } from './badge';
export const DOWSING_MCHN = 'https://firebasestorage.googleapis.com/v0/b/' +
    'pokemon-of-the-week.appspot.com/o/Key_Dowsing_MCHN_Sprite.png?alt=media';
export const EGG = 'https://firebasestorage.googleapis.com/v0/b/' +
    'pokemon-of-the-week.appspot.com/o/badges%2Fpotw-egg-g2.png?alt=media';
export function item(item) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
        `potw-item-${item}.png?alt=media`;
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