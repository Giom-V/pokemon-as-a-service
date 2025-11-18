// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-039 Jigglypuff (3)
potw-131 Lapras (2)
potw-570-hisuian Zorua (1)
potw-120 Staryu (1)
potw-052 Meowth (1)
potw-390 Chimchar (1)
potw-007 Squirtle (1)
potw-328 Trapinch (1)
---
potw-010 Caterpie (1)
potw-054 Psyduck (1)
potw-074 Geodude (1)
potw-191 Sunkern (1)
potw-209 Snubbull (1)
potw-661 Fletchling (1)
potw-016 Pidgey (1)
potw-179 Mareep (1)
potw-175 Togepi (1)
20 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Staryu,
  'Asia': Potw(P.Zorua, {form:'hisuian'}),
  'Australia / New Zealand': P.Chimchar,
  'Mediterranean': P.Squirtle,
  'North America': P.Trapinch,
  "North Europe": P.Meowth,
  "Pacific Islands": P.Lapras,
  "South America": P.Jigglypuff,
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
  Cloudy: P.Psyduck,
  'Diamond Dust': P.Togepi,
  Snow: P.Togepi,
  Fog: P.Fletchling,
  'Heat Wave': P.Sunkern,
  Rain: P.Snubbull,
  Sandstorm: P.Geodude,
  Thunderstorm: P.Mareep,
  Windy: P.Caterpie,
  Sunny: P.Ditto // No-op
}
