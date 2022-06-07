import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-001 Bulbasaur (3)
potw-025 Pikachu (3)
potw-004 Charmander (3)
potw-239 Elekid (2)
potw-447 Riolu (2)
potw-131 Lapras (2)
potw-706 Goodra (2)
potw-039 Jigglypuff (2)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Pikachu,
  'Asia': P.Charmander,
  'Australia / New Zealand': P.Jigglypuff,
  'Mediterranean': P.Goomy,
  'North America': P.Elekid,
  "North Europe": P.Bulbasaur,
  "Pacific Islands": P.Lapras,
  "South America": P.Riolu,
}
