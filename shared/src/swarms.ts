// import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-370 Luvdisc (5)
 * potw-004 Charmander (3)
 * potw-403 Shinx (2)
 * potw-037-alolan Vulpix (2)
 * potw-175 Togepi (2)
 * potw-010 Caterpie (2)
 * potw-025 Pikachu (2)
 * potw-255 Torchic (2)
 * 52 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Shinx,
  'Asia': P.Charmander,
  'Australia / New Zealand': P.Vulpix,
  'Mediterranean': P.Luvdisc,
  'North America': P.Caterpie,
  "North Europe": P.Pikachu,
  "Pacific Islands": P.Torchic,
  "South America": P.Togepi,
}
