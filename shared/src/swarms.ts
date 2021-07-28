import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Sandshrew,
  'Asia': P.Chikorita,
  'Australia / New Zealand': P.Gothita,
  'Mediterranean': P.Squirtle,
  'North America': P.Rufflet,
  "North Europe": P.Pikachu,
  "Pacific Islands": P.Dratini,
  "South America": P.Bulbasaur,
}
