import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-116 Horsea (4)
 * potw-001 Bulbasaur (4)
 * potw-007 Squirtle (4)
 * potw-021 Spearow (2)
 * potw-074 Geodude (2)
 * potw-025 Pikachu (2)
 * potw-013 Weedle (2)
 * potw-132 Ditto (2)
 * 52 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Ditto,
  'Asia': P.Bulbasaur,
  'Australia / New Zealand': P.Spearow,
  'Mediterranean': P.Horsea,
  'North America': P.Pikachu,
  "North Europe": P.Geodude,
  "Pacific Islands": P.Squirtle,
  "South America": P.Weedle,
}
