import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Blitzle,
  'Asia': P.Pikachu,
  'Australia / New Zealand': P.Arbok,
  'Mediterranean': P.Phione,
  'North America': P.Starly,
  "North Europe": P.Eevee,
  "Pacific Islands": P.Luvdisc,
  "South America": P.Primeape,
}
