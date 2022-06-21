import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-370 Luvdisc (4)
potw-001 Bulbasaur (4)
potw-679 Honedge (4)
potw-025 Pikachu (2)
potw-007 Squirtle (2)
potw-058 Growlithe (2)
potw-116 Horsea (2)
potw-004 Charmander (2)
52 votes in total
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Squirtle,
  'Asia': P.Charmander,
  'Australia / New Zealand': P.Pikachu,
  'Mediterranean': P.Growlithe,
  'North America': P.Bulbasaur,
  "North Europe": P.Honedge,
  "Pacific Islands": P.Luvdisc,
  "South America": P.Horsea,
}
