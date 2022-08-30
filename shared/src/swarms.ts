import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-001 Bulbasaur (6)
 * potw-133 Eevee (4)
 * potw-132 Ditto (3)
 * potw-370 Luvdisc (3)
 * potw-004 Charmander (2)
 * potw-025 Pikachu (2)
 * potw-215 Sneasel (1)
 * potw-072 Tentacool (1)
 * 51 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Eevee,
  'Asia': P.Sneasel,
  'Australia / New Zealand': P.Bulbasaur,
  'Mediterranean': P.Pikachu,
  'North America': P.Charmander,
  "North Europe": P.Ditto,
  "Pacific Islands": P.Luvdisc,
  "South America": P.Tentacool,
}
