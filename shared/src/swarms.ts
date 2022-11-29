// import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-025 Pikachu (4)
 * potw-132 Ditto (3)
 * potw-401 Kricketot (2)
 * potw-527 Woobat (2)
 * potw-116 Horsea (2)
 * potw-252 Treecko (1)
 * potw-019 Rattata (1)
 * potw-370 Luvdisc (1)
 * 39 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Pikachu,
  'Asia': P.Ditto,
  'Australia / New Zealand': P.Woobat,
  'Mediterranean': P.Horsea,
  'North America': P.Rattata,
  "North Europe": P.Kricketot,
  "Pacific Islands": P.Luvdisc,
  "South America": P.Treecko,
}
