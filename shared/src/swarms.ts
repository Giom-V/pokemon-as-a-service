import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-004 Charmander (4)
potw-001 Bulbasaur (4)
potw-618 Stunfisk (3)
potw-025 Pikachu (2)
potw-658 Greninja (2) <- Downgrading...
potw-610 Axew (2)
potw-013 Weedle (2)
potw-116 Horsea (2)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Bulbasaur,
  'Asia': P.Axew,
  'Australia / New Zealand': P.Pikachu,
  'Mediterranean': P.Horsea,
  'North America': P.Charmander,
  "North Europe": P.Stunfisk,
  "Pacific Islands": P.Froakie,
  "South America": P.Weedle,
}
