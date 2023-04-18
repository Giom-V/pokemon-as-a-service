import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-004 Charmander (2)
 * potw-025 Pikachu (2)
 * potw-001 Bulbasaur (2)
 * potw-133 Eevee (2)
 * potw-010 Caterpie (2)
 * potw-522 Blitzle (1)
 * potw-366 Clamperl (1)
 * potw-129 Magikarp (1)
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Blitzle,
  'Asia': P.Caterpie,
  'Australia / New Zealand': P.Pikachu,
  'Mediterranean': P.Magikarp,
  'North America': P.Bulbasaur,
  "North Europe": P.Charmander,
  "Pacific Islands": P.Clamperl,
  "South America": P.Eevee,
}
