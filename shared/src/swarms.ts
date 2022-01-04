import { Pokemon } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/*
potw-013 Weedle (3)
potw-636 Larvesta (3)
potw-025 Pikachu (3)
potw-001 Bulbasaur (2)
potw-366 Clamperl (2)
potw-016 Pidgey (1)
potw-412 Burmy (1)
potw-631 Heatmor (1)
*/

export const Swarms: {[region in RegionType]: BadgeId} = {
  'Africa / Middle East': P.Heatmor,
  'Asia': Pokemon(P.Burmy, {form: 'plant'}),
  'Australia / New Zealand': P.Larvesta,
  'Mediterranean': P.Clamperl,
  'North America': P.Pidgey,
  "North Europe": P.Bulbasaur,
  "Pacific Islands": P.Pikachu,
  "South America": P.Weedle,
}
