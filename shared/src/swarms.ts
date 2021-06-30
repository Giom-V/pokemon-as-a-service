import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Caterpie,
  'Asia': P.Caterpie,
  'Australia / New Zealand': P.Caterpie,
  'Mediterranean': P.Caterpie,
  'North America': P.Caterpie,
  "North Europe": P.Caterpie,
  "Pacific Islands": P.Caterpie,
  "South America": P.Caterpie,
}
