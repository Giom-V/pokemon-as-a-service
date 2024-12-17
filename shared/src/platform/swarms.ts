// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-102 Exeggcute (2)
potw-679 Honedge (1)
potw-866 Mr. Rime (1)
potw-072 Tentacool (1)
potw-333 Swablu (1)
potw-622 Golett (1)
potw-746 Wishiwashi (1)
potw-495 Snivy (1)
---
potw-025 Pikachu (1)
potw-875 Eiscue (1)
potw-232 Donphan (1)
potw-035 Clefairy (1)
potw-194 Wooper (1)
potw-054 Psyduck (1)
potw-081 Magnemite (1)
potw-101 Electrode (1)
potw-116 Horsea (1)
potw-843 Silicobra (1)
potw-010 Caterpie (1)
potw-214 Heracross (1)
21 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Swablu,
  'Asia': P.Golett,
  'Australia / New Zealand': P.Snivy,
  'Mediterranean': P.Wishiwashi,
  'North America': P.Mime_Jr,
  "North Europe": P.Honedge,
  "Pacific Islands": P.Exeggcute,
  "South America": P.Tentacool,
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
  Cloudy: P.Wooper,
  'Diamond Dust': P.Psyduck,
  Snow: P.Psyduck,
  Fog: P.Clefairy,
  'Heat Wave': P.Phanpy,
  Rain: P.Horsea,
  Sandstorm: P.Silicobra,
  Thunderstorm: P.Magnemite,
  Windy: P.Eiscue,
  Sunny: P.Ditto // No-op
}
