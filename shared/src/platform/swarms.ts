// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-868 Milcery (2)
potw-092 Gastly (2)
potw-001 Bulbasaur (2)
potw-007 Squirtle (2)
potw-025 Pikachu (2)
potw-852 Clobbopus (1)
potw-761 Bounsweet (1)
potw-390 Chimchar (1)
---
potw-077-galarian Ponyta (1)
potw-079-galarian Slowpoke (1)
potw-765 Oranguru (1)
potw-679 Honedge (1)
potw-023 Ekans (1)
potw-774 Minior (1)
potw-129 Magikarp (1)
potw-025-libre Pikachu (1)
potw-817 Drizzile (1)
potw-370 Luvdisc (1)
potw-052-alolan Meowth (1)
potw-025-pop_star Pikachu (1)
potw-025-belle Pikachu (1)
potw-559 Scraggy (1)
potw-131 Lapras (1)
28 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Milcery,
  'Asia': P.Chimchar,
  'Australia / New Zealand': P.Clobbopus,
  'Mediterranean': P.Bounsweet,
  'North America': P.Pikachu,
  "North Europe": Potw(P.Ponyta, {form: 'galarian'}),
  "Pacific Islands": Potw(P.Slowpoke, {form: 'galarian'}),
  "South America": P.Gastly,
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
  Cloudy: P.Ekans,
  'Diamond Dust': P.Lapras,
  Snow: P.Lapras,
  Fog: P.Oranguru,
  'Heat Wave': P.Bulbasaur,
  Rain: P.Squirtle,
  Sandstorm: P.Scraggy,
  Thunderstorm: P.Honedge,
  Windy: P.Minior,
  Sunny: P.Ditto // No-op
}
