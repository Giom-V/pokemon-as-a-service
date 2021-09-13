import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Gible,
  'Asia': P.Bronzor,
  'Australia / New Zealand': P.Munchlax,
  'Mediterranean': P.Horsea,
  'North America': P.Caterpie,
  "North Europe": P.Pikachu,
  "Pacific Islands": P.Swablu,
  "South America": P.Arbok,
}
