import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-025 Pikachu (3)
potw-001 Bulbasaur (3)
potw-422 Shellos (3)
potw-111 Rhyhorn (1)
potw-023 Ekans (1)
potw-174 Igglybuff (1)
potw-027 Sandshrew (1)
potw-393 Piplup (1)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Rhyhorn,
  'Asia': P.Ekans,
  'Australia / New Zealand': P.Pikachu,
  'Mediterranean': P.Piplup,
  'North America': P.Igglybuff,
  "North Europe": P.Sandshrew,
  "Pacific Islands": Potw(P.Shellos, {form: 'eastsea'}),
  "South America": P.Bulbasaur,
}
