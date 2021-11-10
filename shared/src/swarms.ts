import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-007 Squirtle (5)
potw-370 Luvdisc (5)
potw-016 Pidgey (5)
potw-453 Croagunk (5)
potw-025 Pikachu (5)
potw-116 Horsea (3)
potw-001 Bulbasaur (3)
potw-066 Machop (3)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Pidgey,
  'Asia': P.Squirtle,
  'Australia / New Zealand': P.Croagunk,
  'Mediterranean': P.Luvdisc,
  'North America': P.Machop,
  "North Europe": P.Bulbasaur,
  "Pacific Islands": P.Horsea,
  "South America": P.Machop,
}
