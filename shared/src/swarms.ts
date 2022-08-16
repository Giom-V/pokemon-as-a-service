import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-001 Bulbasaur (3)
 * potw-025 Pikachu (2)
 * potw-004 Charmander (2)
 * potw-133 Eevee (1)
 * potw-276 Taillow (1)
 * potw-682 Spritzee (1)
 * potw-456 Finneon (1)
 * potw-054 Psyduck (1)
 * 43 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Charmander,
  'Asia': P.Eevee,
  'Australia / New Zealand': P.Spritzee,
  'Mediterranean': P.Psyduck,
  'North America': P.Taillow,
  "North Europe": P.Bulbasaur,
  "Pacific Islands": P.Finneon,
  "South America": P.Pikachu,
}
