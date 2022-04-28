import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-004 Charmander (5)
potw-001 Bulbasaur (4)
potw-025 Pikachu (2)
potw-187 Hoppip (1)
potw-133 Eevee (1)
potw-443 Gible (1)
potw-328 Trapinch (1)
potw-214 Heracross (1)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Trapinch,
  'Asia': P.Charmander,
  'Australia / New Zealand': P.Gible,
  'Mediterranean': P.Eevee,
  'North America': P.Bulbasaur,
  "North Europe": P.Pikachu,
  "Pacific Islands": P.Hoppip,
  "South America": P.Heracross,
}
