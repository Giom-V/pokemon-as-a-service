// import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-010 Caterpie (3)
 * potw-001 Bulbasaur (3)
 * potw-016 Pidgey (2)
 * potw-004 Charmander (2)
 * potw-129 Magikarp (2)
 * potw-007 Squirtle (1)
 * potw-042 Golbat (1)
 * potw-100 Voltorb (1)
 * 32 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Pidgey,
  'Asia': P.Caterpie,
  'Australia / New Zealand': P.Charmander,
  'Mediterranean': P.Magikarp,
  'North America': P.Voltorb,
  "North Europe": P.Golbat,
  "Pacific Islands": P.Magikarp,
  "South America": P.Squirtle,
}
