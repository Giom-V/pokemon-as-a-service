import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

export const Swarms: {[region in RegionType]: BadgeId} = {
  /*'Africa / Middle East': P.Durant,
  'Asia': P.Togepi,
  'Australia / New Zealand': P.Pikachu,
  'Mediterranean': P.Squirtle,
  'North America': P.Gastly,
  "North Europe": P.Bulbasaur,
  "Pacific Islands": P.Lapras,
  "South America": P.Caterpie,*/
  'Africa / Middle East': P.Growlithe,
  'Asia': P.Chikorita,
  'Australia / New Zealand': P.Larvitar,
  'Mediterranean': P.Squirtle,
  'North America': P.Rufflet,
  "North Europe": P.Sudowoodo,
  "Pacific Islands": P.Corsola,
  "South America": P.Sigilyph,
}
