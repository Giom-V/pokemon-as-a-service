import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-066 Machop (3)
potw-116 Horsea (2)
potw-007 Squirtle (2)
potw-290 Nincada (2)
potw-582 Vanillite (2)
potw-001 Bulbasaur (2)
potw-370 Luvdisc (2)
potw-456 Finneon (2)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Machop,
  'Asia': P.Squirtle,
  'Australia / New Zealand': P.Horsea,
  'Mediterranean': P.Luvdisc,
  'North America': P.Bulbasaur,
  "North Europe": P.Vanillite,
  "Pacific Islands": P.Finneon,
  "South America": P.Nincada,
}
