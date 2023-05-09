import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-007 Squirtle (4)
 * potw-016 Pidgey (2)
 * potw-004 Charmander (2)
 * potw-129 Magikarp (2)
 * potw-063 Abra (2)
 * potw-001 Bulbasaur (2)
 * potw-127 Pinsir (1)
 * potw-025 Tauros (1)
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Pidgey,
  'Asia': P.Bulbasaur,
  'Australia / New Zealand': P.Charmander,
  'Mediterranean': P.Squirtle,
  'North America': P.Abra,
  "North Europe": P.Pinsir,
  "Pacific Islands": P.Magikarp,
  "South America": P.Tauros,
}
