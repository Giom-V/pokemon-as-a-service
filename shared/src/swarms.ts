import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-004 Charmander (2)
 * potw-116 Horsea (1)
 * potw-631 Heatmor (1)
 * potw-036 Clefable (1)
 * potw-025 Pikachu (1)
 * X potw-025-libre Pikachu (1)
 * potw-129 Magikarp (1)
 * potw-007 Squirtle (1)
 * potw-074 Geodude (1)
 * 20 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Geodude,
  'Asia': P.Squirtle,
  'Australia / New Zealand': P.Squirtle,
  'Mediterranean': P.Magikarp,
  'North America': P.Clefairy,
  "North Europe": P.Pikachu,
  "Pacific Islands": P.Horsea,
  "South America": P.Charmander,
}
