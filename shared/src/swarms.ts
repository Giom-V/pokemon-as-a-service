import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-025 Pikachu (4)
potw-007 Squirtle (3)
potw-021 Spearow (2)
potw-010 Caterpie (2)
potw-116 Horsea (2)
potw-636 Larvesta (2)
potw-370 Luvdisc (1)
potw-058 Growlithe (1)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Larvesta,
  'Asia': P.Caterpie,
  'Australia / New Zealand': P.Squirtle,
  'Mediterranean': P.Horsea,
  'North America': P.Pikachu,
  "North Europe": P.Growlithe,
  "Pacific Islands": P.Luvdisc,
  "South America": P.Spearow,
}
