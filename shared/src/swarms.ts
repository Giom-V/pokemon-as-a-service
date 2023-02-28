import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-004 Charmander (4)
 * potw-001 Bulbasaur (3)
 * potw-349 Feebas (2)
 * potw-074 Geodude (1)
 * potw-333 Swablu (1)
 * potw-616 Shelmet (1)
 * potw-118 Goldeen (1)
 * potw-280 Ralts (1)
 * 35 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Ralts,
  'Asia': P.Bulbasaur,
  'Australia / New Zealand': P.Charmander,
  'Mediterranean': P.Feebas,
  'North America': P.Geodude,
  "North Europe": P.Goldeen,
  "Pacific Islands": P.Swablu,
  "South America": P.Shelmet,
}
