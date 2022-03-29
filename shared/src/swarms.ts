import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-025 Pikachu (5)
potw-001 Bulbasaur (5)
potw-004 Charmander (2)
potw-283 Surskit (2)
potw-116 Horsea (2)
potw-131 Lapras (1)
potw-133 Eevee (1)
potw-063 Abra (1)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Eevee,
  'Asia': P.Pikachu,
  'Australia / New Zealand': P.Bulbasaur,
  'Mediterranean': P.Surskit,
  'North America': P.Horsea,
  "North Europe": P.Abra,
  "Pacific Islands": P.Lapras,
  "South America": P.Charmander,
}
