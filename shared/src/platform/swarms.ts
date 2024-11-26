// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-978 Tatsugiri (2)
potw-931 Squawkabilly (2)
potw-741 Oricorio (1)
potw-004 Charmander (1)
potw-447 Riolu (1)
potw-868 Milcery (1)
potw-370 Luvdisc (1)
potw-079 Slowpoke (1)
---
potw-779 Bruxish (1)
potw-824 Blipbug (1)
potw-271 Lombre (1)
potw-676 Furfrou (1)
potw-039 Jigglypuff (1)
potw-129-orange_and_white_calico Magikarp (1)
potw-363 Spheal (1)
potw-010 Caterpie (1)
potw-263-galarian Zigzagoon (1)
potw-132 Ditto (1)
20 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Charmander,
  'Asia': P.Riolu,
  'Australia / New Zealand': P.Slowpoke,
  'Mediterranean': P.Tatsugiri,
  'North America': P.Luvdisc,
  "North Europe": P.Milcery,
  "Pacific Islands": P.Oricorio,
  "South America": P.Squawkabilly,
}

/**
 * Massive Mass Outbreaks are a feature that builds upon everyday swarms with
 * a more distinct appearance method. First, they are broken into applicable
 * weather types and selected from the same user polling with greater variety.
 * 
 * Second, their appearances are sudden and leave just as suddenly. You can
 * imagine as rain begins, a swarm of Pokémon suddenly come out of the
 * woodwork. So while their appearance depends on weather, it also depends
 * upon the location's latitude. For every decade of latitutde, that determines
 * the hour upon that outbreak. Additionally, the outbreak is confined to five
 * minutes before and after half-past a particular hour.
 */
export const MassiveOutbreaks: Record<WeatherType, BadgeId> = {
  Cloudy: P.Jigglypuff,
  'Diamond Dust': P.Spheal,
  Snow: P.Spheal,
  Fog: P.Furfrou,
  'Heat Wave': P.Blipbug,
  Rain: P.Lotad,
  Sandstorm: Potw(P.Zigzagoon, {form:'galarian'}),
  Thunderstorm: P.Bruxish,
  Windy: P.Caterpie,
  Sunny: P.Ditto // No-op
}
