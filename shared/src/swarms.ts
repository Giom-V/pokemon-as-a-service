import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-116 Horsea (2)
 * potw-010 Caterpie (2)
 * potw-252 Treecko (2)
 * potw-239 Elekid (1)
 * potw-063 Abra (1)
 * potw-782 Jangmo-o (1)
 * potw-016 Pidgey (1)
 * potw-759 Stufful (1)
 * 25 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Caterpie,
  'Asia': P.Abra,
  'Australia / New Zealand': P.Stufful,
  'Mediterranean': P.Horsea,
  'North America': P.Elekid,
  "North Europe": P.Pidgey,
  "Pacific Islands": P.Jangmo_o,
  "South America": P.Treecko,
}
