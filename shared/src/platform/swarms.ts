// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (6)
potw-676 Furfrou (2)
potw-016 Pidgey (2)
potw-004 Charmander (2)
potw-116 Horsea (2)
potw-001 Bulbasaur (2)
potw-624 Pawniard (1)
potw-742 Cutiefly (1)
---
potw-585 Deerling (1)
potw-765 Oranguru (1)
potw-132 Ditto (1)
potw-328 Trapinch (1)
potw-025-galarian Pikachu (1)
potw-840 Applin (1)
potw-054 Psyduck (1)
potw-133 Eevee (1)
potw-449 Hippopotas (1)
potw-872 Snom (1)
potw-021 Spearow (1)
potw-194 Wooper (1)
potw-562-galarian Yamask (1)
potw-129-pink_orca Magikarp (1)
potw-037-alolan Vulpix (1)
potw-418 Buizel (1)
34 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Pidgey,
  'Asia': P.Bulbasaur,
  'Australia / New Zealand': P.Pawniard,
  'Mediterranean': P.Horsea,
  'North America': P.Charmander,
  "North Europe": P.Furfrou,
  "Pacific Islands": P.Cutiefly,
  "South America": P.Pikachu,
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
  Cloudy: P.Trapinch,
  'Diamond Dust': P.Snom,
  Snow: P.Snom,
  Fog: P.Psyduck,
  'Heat Wave': P.Applin,
  Rain: P.Wooper,
  Sandstorm: P.Hippopotas,
  Thunderstorm: P.Buizel,
  Windy: P.Spearow,
  Sunny: P.Ditto // No-op
}
