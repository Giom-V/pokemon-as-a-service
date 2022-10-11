// import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-025 Pikachu (4)
 * potw-370 Luvdisc (3)
 * potw-010 Caterpie (2)
 * potw-676 Furfrou (2)
 * potw-280 Ralts (2)
 * potw-004 Charmander (2)
 * potw-664 Scatterbug (1)
 * potw-016 Pidgey (1)
 * 39 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Pikachu,
  'Asia': P.Pidgey,
  'Australia / New Zealand': P.Furfrou,
  'Mediterranean': P.Caterpie,
  'North America': P.Charmander,
  "North Europe": P.Ralts,
  "Pacific Islands": P.Scatterbug,
  "South America": P.Luvdisc,
}
