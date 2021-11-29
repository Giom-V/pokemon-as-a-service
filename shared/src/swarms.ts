import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-023 Ekans (4)
potw-412 Burmy (3)
potw-004 Charmander (2)
potw-111 Rhyhorn (2)
potw-370 Luvdisc (2)
potw-063 Abra (2)
potw-056 Mankey (2)
potw-024 Arbok (2)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Rhyhorn,
  'Asia': P.Charmander,
  'Australia / New Zealand': P.Ekans,
  'Mediterranean': P.Mankey,
  'North America': P.Burmy,
  "North Europe": P.Abra,
  "Pacific Islands": P.Luvdisc,
  "South America": P.Arbok,
}
