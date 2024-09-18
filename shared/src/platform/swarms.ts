// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-023 Ekans (2)
potw-001 Bulbasaur (2)
potw-025 Pikachu (2)
potw-133 Eevee (2)
potw-122-galarian Mr. Mime (1)
potw-1012-artisan Poltchageist (1)
potw-025-alolan Pikachu (1)
potw-964-hero Palafin (1)
---
potw-027-alolan Sandshrew (1)
potw-025-belle Pikachu (1)
potw-029 Nidoran♀ (1)
potw-037-alolan Vulpix (1)
potw-447 Riolu (1)
potw-393 Piplup (1)
potw-025-kalosian Pikachu (1)
potw-004 Charmander (1)
potw-875-noice_face Eiscue (1)
potw-270 Lotad (1)
potw-876-female Indeedee (1)
potw-025-phd Pikachu (1)
potw-315 Roselia (1)
potw-007 Squirtle (1)
potw-032 Nidoran♂ (1)
potw-285 Shroomish (1)
28 votes in total
29 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Ekans,
  'Asia': Potw(P.Sandshrew,{form:'alolan'}),
  'Australia / New Zealand': P.Ekans,
  'Mediterranean': P.Finizen,
  'North America': P.Eevee,
  "North Europe": P.Poltchageist,
  "Pacific Islands": Potw(P.Pikachu, {form:'alolan'}),
  "South America": P.Bulbasaur,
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
  Cloudy: P.Riolu,
  'Diamond Dust': P.Piplup,
  Snow: P.Piplup,
  Fog: P.Indeedee,
  'Heat Wave': P.Charmander,
  Rain: P.Lotad,
  Sandstorm: P.NidoranF,
  Thunderstorm: P.NidoranM,
  Windy: P.Shroomish,
  Sunny: P.Ditto // No-op
}
