import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-004 Charmander (2)
 * potw-155 Cyndaquil (2)
 * potw-041 Zubat (1)
 * potw-131 Lapras (1)
 * potw-058 Growlithe (1)
 * potw-039 Jigglypuff (1)
 * potw-072 Tentacool (1)
 * potw-393 Piplup (1)
 * undefined votes in total
 * ^ the data structure was updated last time and I didn't update the script
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Cyndaquil,
  'Asia': P.Charmander,
  'Australia / New Zealand': P.Zubat,
  'Mediterranean': P.Lapras,
  'North America': P.Growlithe,
  "North Europe": P.Jigglypuff,
  "Pacific Islands": P.Piplup,
  "South America": P.Tentacool,
}
