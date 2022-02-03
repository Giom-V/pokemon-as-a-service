import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-001 Bulbasaur (9)
potw-025 Pikachu (6)
potw-116 Horsea (3)
potw-636 Larvesta (2)
potw-004 Charmander (2)
potw-451 Skorupi (2)
potw-010 Caterpie (2)
potw-129 Magikarp (2)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Skorupi,
  'Asia': P.Pikachu,
  'Australia / New Zealand': P.Horsea,
  'Mediterranean': P.Magikarp,
  'North America': P.Bulbasaur,
  "North Europe": P.Caterpie,
  "Pacific Islands": P.Charmander,
  "South America": P.Larvesta,
}
