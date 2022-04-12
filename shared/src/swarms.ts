import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-004 Charmander (5)
potw-001 Bulbasaur (5)
potw-116 Horsea (2)
potw-023 Ekans (1)
potw-443 Gible (1)
potw-104 Cubone (1)
potw-060 Poliwag (1)
potw-449 Hippopotas (1)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Hippopotas,
  'Asia': P.Ekans,
  'Australia / New Zealand': P.Cubone,
  'Mediterranean': P.Poliwag,
  'North America': P.Charmander,
  "North Europe": P.Gible,
  "Pacific Islands": P.Horsea,
  "South America": P.Bulbasaur,
}
