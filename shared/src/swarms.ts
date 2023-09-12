// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-001 Bulbasaur (2)
 * potw-116 Horsea (2)
 * potw-133 Eevee (2)
 * potw-610 Axew (1)
 * potw-010 Caterpie (1)
 * potw-575 Gothorita (1)
 * potw-050 Diglett (1)
 * potw-025-alolan Pikachu (1)
 * **30** votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Bulbasaur,
  'Asia': P.Gothorita,
  'Australia / New Zealand': P.Eevee,
  'Mediterranean': P.Horsea,
  'North America': P.Caterpie,
  "North Europe": P.Diglett,
  "Pacific Islands": Potw(P.Pikachu, {form: 'alolan'}),
  "South America": P.Axew,
}
