// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * - potw-010 Caterpie (2)
 * - potw-133 Eevee (2)
 * - potw-001 Bulbasaur (2)
 * - potw-218 Slugma (1)
 * - potw-814 Raboot (1)
 * - potw-007 Squirtle (1)
 * - potw-393 Piplup (1)
 * - potw-036 Clefable (1)
 * **24** votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Slugma,
  'Asia': P.Eevee,
  'Australia / New Zealand': P.Bulbasaur,
  'Mediterranean': P.Squirtle,
  'North America': P.Scorbunny,
  "North Europe": P.Caterpie,
  "Pacific Islands": P.Clefairy,
  "South America": P.Piplup,
}
