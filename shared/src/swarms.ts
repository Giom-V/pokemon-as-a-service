// import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-370 Luvdisc (4)
 * potw-116 Horsea (4)
 * potw-133 Eevee (3)
 * potw-025 Pikachu (3)
 * potw-001 Bulbasaur (3)
 * potw-155 Cyndaquil (2)
 * potw-010 Caterpie (2)
 * potw-351 Castform (2)
 * 61 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Eevee,
  'Asia': P.Castform,
  'Australia / New Zealand': P.Pikachu,
  'Mediterranean': P.Bulbasaur,
  'North America': P.Caterpie,
  "North Europe": P.Cyndaquil,
  "Pacific Islands": P.Luvdisc,
  "South America": P.Horsea,
}
