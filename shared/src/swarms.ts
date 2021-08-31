import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Deino,
  'Asia': P.Togepi,
  'Australia / New Zealand': P.Pikachu,
  'Mediterranean': P.Axew,
  'North America': P.Rattata,
  "North Europe": P.Caterpie,
  "Pacific Islands": P.Lileep,
  "South America": P.Seviper,
}
