import { Badge } from './badge';
import { BadgeId } from './type-pokemon';
import { ItemId } from './type-item';
import { MoveTypeMap } from './type-move-meta';
import { ITEMS } from './items-list';

export const DOWSING_MCHN = 'https://firebasestorage.googleapis.com/v0/b/' +
  'pokemon-of-the-week.appspot.com/o/Key_Dowsing_MCHN_Sprite.png?alt=media'

export const EGG = 'https://firebasestorage.googleapis.com/v0/b/' +
  'pokemon-of-the-week.appspot.com/o/badges%2Fpotw-egg-g2.png?alt=media'

const publicItems = [
  'dawnstone'
]
export function item(item: ItemId): string {
  if (item?.startsWith('tm-')) {
    // Lookup type
    // tm-Leaf Storm
    //    ^^^^^^^^^^
    if (!MoveTypeMap[item.substr(3)]) {
      console.error(`${item} DNE`)
      return `tm-Normal`
    }
    const {type} = MoveTypeMap[item.substr(3)]
    // Should load from hosting
    return `/images/sprites/items/potw-item-tm-${type}.png`
  }
  if (item?.startsWith('tr-')) {
    // Lookup type
    // tr-Rock Polish
    //    ^^^^^^^^^^^
    if (!MoveTypeMap[item.substr(3)]) {
      console.error(`${item} DNE`)
      return `tr-Normal`
    }
    const {type} = MoveTypeMap[item.substr(3)]
    // Should load from hosting
    return `/images/sprites/items/potw-item-tr-${type}.png`
  }
  if (publicItems.includes(item)) {
    return `/images/sprites/items/potw-item-${item}.png`
  }
  if (ITEMS[item] && ITEMS[item].category === 'berry') {
    return `/images/sprites/berries/${item}.png`
  }
  const sprite = item
  return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
      `potw-item-${sprite}.png?alt=media`
}

export function pkmn(poke: BadgeId): string {
  const badge = Badge.toBadge(poke)
  const sprite = Badge.toSprite(poke)
  if (badge.id > 492) {
    return `/images/sprites/pokemon/${sprite}.png`
  }
  if (badge.id === 327) {
    return `/images/sprites/pokemon/${sprite}.png`
  }
  return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
  `${sprite}.png?alt=media`
}

export function pkmnBadge(poke: Badge): string {
  return pkmn(Badge.toString(poke))
}

export function badge(badgeId: string): string {
  return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
  `${badgeId}.png?alt=media`
}

export function img(url: string): string {
  return `<img src="${url}" />`
}
