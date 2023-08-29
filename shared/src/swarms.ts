// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * - potw-001 Bulbasaur (4)
 * - potw-025 Pikachu (2)
 * - potw-744 Rockruff (1)
 * - potw-303 Mawile (1)
 * - potw-129 Magikarp (1)
 * - potw-436 Bronzor (1)
 * - potw-007 Squirtle (1)
 * - potw-199-galarian Slowking (1) <- no
 * - potw-656 Froakie (1)
 * **24** votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Squirtle,
  'Asia': P.Pikachu,
  'Australia / New Zealand': P.Rockruff,
  'Mediterranean': P.Magikarp,
  'North America': P.Mawile,
  "North Europe": P.Bronzor,
  "Pacific Islands": P.Froakie,
  "South America": P.Bulbasaur,
}
