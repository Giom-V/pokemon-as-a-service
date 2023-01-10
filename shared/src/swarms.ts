import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-782 Jangmo-o (2)
 * potw-037-alolan Vulpix (2)
 * potw-025 Pikachu (2)
 * potw-021 Spearow (2)
 * potw-133 Eevee (1)
 * potw-007 Squirtle (1)
 * potw-054 Psyduck (1)
 * potw-370 Luvdisc (1)
 * potw-004 Charmander (1)
 * 27 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Eevee,
  'Asia': P.Psyduck,
  'Australia / New Zealand': Potw(P.Vulpix, {form: 'alolan'}),
  'Mediterranean': P.Luvdisc,
  'North America': P.Spearow,
  "North Europe": P.Charmander,
  "Pacific Islands": P.Squirtle,
  "South America": P.Pikachu,
}
