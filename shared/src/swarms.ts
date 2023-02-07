import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-116 Horsea (3)
 * potw-439 Mime Jr. (2)
 * potw-007 Squirtle (2)
 * [x] potw-025 Pikachu (2)
 * potw-025-kantonian Pikachu (1)
 * potw-602 Tynamo (1)
 * potw-010 Caterpie (1)
 * potw-656 Froakie (1)
 * potw-290 Nincada (1)
 * 30 votes in total
 * ```
 */
export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Squirtle,
  'Asia': Potw(P.Pikachu, {form: 'kantonian'}),
  'Australia / New Zealand': P.Horsea,
  'Mediterranean': P.Tynamo,
  'North America': P.Caterpie,
  "North Europe": P.Nincada,
  "Pacific Islands": P.Froakie,
  "South America": P.Mr_Mime,
}
