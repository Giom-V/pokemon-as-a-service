// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-032 Nidoran♂ (2)
potw-447 Riolu (2)
potw-027 Sandshrew (1)
potw-133 Eevee (1)
potw-947 Brambleghast (1)
potw-988 Slither Wing (1) <-- no
potw-664 Scatterbug (1)
potw-004 Charmander (1)
---
potw-132 Ditto (1)
potw-072 Tentacool (1)
potw-052-galarian Meowth (1)
potw-931 Squawkabilly (1)
potw-122-galarian Mr. Mime (1)
potw-869 Alcremie (1)
potw-025-alolan Pikachu (1)
potw-211-hisuian Qwilfish (1)
potw-198 Murkrow (1)
potw-025-belle Pikachu (1)
potw-086 Seel (1)
potw-077-galarian Ponyta (1)
potw-023 Ekans (1)
potw-025 Pikachu (1)
potw-037-alolan Vulpix (1)
potw-050 Diglett (1)
potw-129-skelly Magikarp (1)
potw-285 Shroomish (1)
potw-818 Inteleon (1)
29 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Sandshrew,
  'Asia': P.Eevee,
  'Australia / New Zealand': P.Charmander,
  'Mediterranean': P.NidoranM,
  'North America': P.Riolu,
  "North Europe": P.Scatterbug,
  "Pacific Islands": Potw(P.Magikarp, {form:'skelly'}),
  "South America": P.Brambleghast,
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
  'Diamond Dust': Potw(P.Mr_Mime,{form:'galarian'}),
  Snow: Potw(P.Mr_Mime,{form:'galarian'}),
  Fog: P.Murkrow,
  'Heat Wave': P.Shroomish,
  Rain: P.Tentacool,
  Sandstorm: P.Diglett,
  Thunderstorm: Potw(P.Meowth, {form:'galarian'}),
  Windy: P.Squawkabilly,
  Sunny: P.Ditto // No-op
}
