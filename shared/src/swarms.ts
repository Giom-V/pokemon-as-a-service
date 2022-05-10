import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-004 Charmander (8)
potw-001 Bulbasaur (4)
potw-025 Pikachu (3)
potw-007 Squirtle (2)
potw-132 Ditto (2)
potw-303 Mawile (2)
potw-214 Heracross (2)
potw-092 Horsea (2)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Pikachu,
  'Asia': P.Bulbasaur,
  'Australia / New Zealand': P.Charmander,
  'Mediterranean': P.Ditto,
  'North America': P.Mawile,
  "North Europe": P.Squirtle,
  "Pacific Islands": P.Horsea,
  "South America": P.Heracross,
}
