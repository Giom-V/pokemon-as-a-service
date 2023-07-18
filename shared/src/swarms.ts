import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-004 Charmander (5)
 * potw-887 Dragapult (4) <- nope
 * potw-001 Bulbasaur (2)
 * potw-155 Cyndaquil (2)
 * potw-133 Eevee (2)
 * potw-007 Squirtle (2)
 * potw-025 Pikachu (2)
 * potw-050 Diglett (2)
 * potw-399 Bidoof (1)
 * 45 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Cyndaquil,
  'Asia': P.Diglett,
  'Australia / New Zealand': P.Charmander,
  'Mediterranean': P.Pikachu,
  'North America': P.Bidoof,
  "North Europe": P.Eevee,
  "Pacific Islands": P.Squirtle,
  "South America": P.Bulbasaur,
}
