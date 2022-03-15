import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-304 Aron (2)
potw-021 Spearow (2)
potw-568 Trubbish (1)
potw-425 Drifloon (1)
potw-202 Wobbuffet (1)
potw-019 Rattata (1)
potw-627 Rufflet (1)
potw-043 Oddish (1)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Rufflet,
  'Asia': P.Wobbuffet,
  'Australia / New Zealand': P.Aron,
  'Mediterranean': P.Spearow,
  'North America': P.Trubbish,
  "North Europe": P.Rattata,
  "Pacific Islands": P.Drifloon,
  "South America": P.Oddish,
}
