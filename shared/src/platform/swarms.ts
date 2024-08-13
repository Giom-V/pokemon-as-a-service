// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-133 Eevee (2)
potw-872 Snom (1)
potw-007 Squirtle (1)
potw-021 Spearow (1)
potw-561 Sigilyph (1)
potw-013 Weedle (1)
potw-447 Riolu (1)
potw-258 Mudkip (1)
---
potw-023 Ekans (1)
potw-027 Sandshrew (1)
potw-813 Scorbunny (1)
potw-393 Piplup (1)
potw-622 Golett (1)
potw-038-alolan Ninetales (1)
potw-037-alolan Vulpix (1)
potw-027-alolan Sandshrew (1)
potw-158 Totodile (1)
potw-749 Mudbray (1)
potw-664 Scatterbug (1)
potw-039 Jigglypuff (1)
potw-029 Nidoran♀ (1)
potw-025-pop_star Pikachu (1)
potw-131 Lapras (1)
potw-264-galarian Linoone (1)
potw-431 Glameow (1)
potw-025-alolan Pikachu (1)
potw-032 Nidoran♂ (1)
potw-856 Hatenna (1)
potw-406 Budew (1)
30 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Riolu,
  'Asia': P.Mudkip,
  'Australia / New Zealand': P.Snom,
  'Mediterranean': P.Piplup,
  'North America': P.Weedle,
  "North Europe": P.Spearow,
  "Pacific Islands": P.Eevee,
  "South America": P.Sigilyph,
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
  Cloudy: P.Glameow,
  'Diamond Dust': P.Lapras,
  Snow: P.Lapras,
  Fog: P.Hatenna,
  'Heat Wave': P.Mudbray,
  Rain: P.Totodile,
  Sandstorm: P.NidoranM,
  Thunderstorm: P.NidoranF,
  Windy: P.Budew,
  Sunny: P.Ditto // No-op
}
