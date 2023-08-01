import { Potw } from "./badge2";
import { RegionType } from "./locations-list";
import { BadgeId } from "./pokemon/types";
import * as P from './type-pokemon'

/**
 * ```@markdown
 * potw-001 Bulbasaur (2)
 * potw-004 Charmander (2)
 * potw-682 Spritzee (1)
 * potw-161 Sentret (1)
 * potw-884 Duraludon (1)
 * potw-779 Bruxish (1)
 * potw-010 Caterpie (1)
 * potw-037-alolan Vulpix (1)
 * 26 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Bulbasaur,
  'Asia': P.Charmander,
  'Australia / New Zealand': P.Spritzee,
  'Mediterranean': P.Bruxish,
  'North America': P.Duraludon,
  "North Europe": P.Sentret,
  "Pacific Islands": Potw(P.Vulpix, {form: 'alolan'}),
  "South America": P.Caterpie,
}
