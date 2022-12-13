// import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-039 Jigglypuff (3)
 * potw-004 Charmander (2)
 * potw-327 Spinda (1)
 * potw-155 Cyndaquil (1)
 * potw-016 Pidgey (1)
 * potw-024 Arbok (1)
 * potw-235 Smeargle (1)
 * potw-270 Lotad (1)
 * 28 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Ekans,
  'Asia': P.Smeargle,
  'Australia / New Zealand': P.Spinda,
  'Mediterranean': P.Pidgey,
  'North America': P.Lotad,
  "North Europe": P.Cyndaquil,
  "Pacific Islands": P.Jigglypuff,
  "South America": P.Charmander,
}
