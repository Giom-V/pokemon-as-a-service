import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-025 Pikachu (5)
potw-370 Luvdisc (4)
potw-585 Deerling (4)
potw-133 Eevee (3)
potw-116 Horsea (2)
potw-016 Pidgey (2)
potw-607 Litwick (2)
potw-004 Charmander (2)
41 votes in total
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Pidgey,
  'Asia': P.Pikachu,
  'Australia / New Zealand': Potw(P.Deerling, {form: 'winter'}),
  'Mediterranean': P.Horsea,
  'North America': P.Eevee,
  "North Europe": P.Litwick,
  "Pacific Islands": P.Luvdisc,
  "South America": P.Charmander,
}
