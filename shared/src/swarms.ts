import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-001 Bulbasaur (5)
 * [x] potw-1000 Gholdengo (3)
 * potw-004 Charmander (2)
 * [x] potw-025 Pikachu (2)
 * potw-025-unovan Pikachu (1)
 * potw-016 Pidgey (1)
 * potw-037-alolan Vulpix (1)
 * potw-318 Carvanha (1)
 * potw-417 Pachirisu (1)
 * potw-548 Petilil (1)
 * 30 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Pachirisu,
  'Asia': P.Bulbasaur,
  'Australia / New Zealand': P.Petilil,
  'Mediterranean': P.Carvanha,
  'North America': Potw(P.Pikachu, {form: 'unovan'}),
  "North Europe": P.Charmander,
  "Pacific Islands": Potw(P.Vulpix, {form: 'alolan'}),
  "South America": P.Pidgey,
}
