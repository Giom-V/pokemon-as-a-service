import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-039 Jigglypuff (2)
 * potw-010 Caterpie (2)
 * potw-001 Bulbasaur (2)
 * potw-443 Gible (2)
 * potw-519 Pidove (1)
 * potw-241 Miltank (1)
 * [x] potw-774-blue_core Minior (1)
 * potw-025-belle Pikachu (1)
 * ---
 * [x] potw-779 Bruxish (1)
 * potw-111 Rhyhorn (1)
 * 30 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Rhyhorn,
  'Asia': P.Caterpie,
  'Australia / New Zealand': P.Jigglypuff,
  'Mediterranean': P.Pikachu,
  'North America': P.Pidove,
  "North Europe": P.Bulbasaur,
  "Pacific Islands": P.Gible,
  "South America": P.Miltank,
}
