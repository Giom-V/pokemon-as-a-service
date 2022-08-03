import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-025 Pikachu (4)
potw-001 Bulbasaur (3)
potw-131 Lapras (2)
potw-027 Sandshrew (2)
potw-370 Luvdisc (2)
potw-155 Cyndaquil (2)
potw-050 Diglett (2)
potw-258 Mudkip (1)
44 votes in total
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Sandshrew,
  'Asia': P.Luvdisc,
  'Australia / New Zealand': P.Cyndaquil,
  'Mediterranean': P.Mudkip,
  'North America': P.Diglett,
  "North Europe": P.Pikachu,
  "Pacific Islands": P.Lapras,
  "South America": P.Bulbasaur,
}
