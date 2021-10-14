import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Bulbasaur,
  'Asia': P.Abra,
  'Australia / New Zealand': P.Pikachu,
  'Mediterranean': P.Squirtle,
  'North America': P.Gastly,
  "North Europe": P.Geodude,
  "Pacific Islands": P.Luvdisc,
  "South America": P.Larvesta,
}
