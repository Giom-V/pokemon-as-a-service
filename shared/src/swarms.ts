import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-001 Bulbasaur (8)
potw-004 Charmander (4)
potw-025 Pikachu (4)
potw-570 Zorua (2)
potw-132 Ditto (2)
potw-104 Cubone (2)
potw-370 Luvdisc (2)
potw-007 Squirtle (2)
58 votes in total
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Zorua,
  'Asia': P.Ditto,
  'Australia / New Zealand': P.Squirtle,
  'Mediterranean': P.Luvdisc,
  'North America': P.Cubone,
  "North Europe": P.Charmander,
  "Pacific Islands": P.Pikachu,
  "South America": P.Bulbasaur,
}
