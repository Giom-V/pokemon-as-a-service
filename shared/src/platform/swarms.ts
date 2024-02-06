// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-007 Squirtle (3)
potw-025 Pikachu (2)
potw-074-alolan Geodude (1)
potw-661 Fletchling (1)
potw-327 Spinda (1)
potw-753 Fomantis (1)
potw-133 Eevee (1)
potw-722 Rowlet (1)
33 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Pikachu,
  'Asia': P.Fletchling,
  'Australia / New Zealand': P.Squirtle,
  'Mediterranean': P.Fomantis,
  'North America': P.Spinda,
  "North Europe": P.Eevee,
  "Pacific Islands": Potw(P.Geodude, {form:'alolan'}),
  "South America": P.Rowlet,
}
