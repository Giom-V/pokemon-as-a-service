import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-025 Pikachu (7)
potw-116 Horsea (4)
potw-001 Bulbasaur (4)
potw-010 Caterpie (4)
potw-120 Staryu (2)
potw-320 Wailmer (2)
potw-016 Pidgey (2)
potw-370 Luvdisc (2)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Pikachu,
  'Asia': P.Staryu,
  'Australia / New Zealand': P.Wailmer,
  'Mediterranean': P.Luvdisc,
  'North America': P.Pidgey,
  "North Europe": P.Bulbasaur,
  "Pacific Islands": P.Horsea,
  "South America": P.Caterpie,
}
