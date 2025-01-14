// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (4)
potw-102 Exeggcute (2)
potw-010 Caterpie (2)
potw-054 Psyduck (2)
potw-679 Honedge (1)
potw-866 Mr. Rime (1)
potw-072 Tentacool (1)
potw-333 Swablu (1)
---
potw-622 Golett (1)
potw-746 Wishiwashi (1)
potw-495 Snivy (1)
potw-875 Eiscue (1)
potw-232 Donphan (1)
potw-035 Clefairy (1)
potw-194 Wooper (1)
potw-081 Magnemite (1)
potw-101 Electrode (1)
potw-116 Horsea (1)
potw-843 Silicobra (1)
potw-214 Heracross (1)
potw-058-hisuian Growlithe (1)
potw-266 Silcoon (1)
potw-443 Gible (1)
potw-868 Milcery (1)
potw-074-alolan Geodude (1)
potw-129-skelly Magikarp (1)
potw-029 Nidoran♀ (1)
potw-261 Poochyena (1)
potw-129 Magikarp (1)
potw-255 Torchic (1)
potw-001 Bulbasaur (1)
potw-007 Squirtle (1)
potw-194-paldean Wooper (1)
potw-058 Growlithe (1)
potw-848 Toxel (1)
potw-038-alolan Ninetales (1)
42 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Pikachu,
  'Asia': P.Tentacool,
  'Australia / New Zealand': P.Honedge,
  'Mediterranean': P.Psyduck,
  'North America': P.Caterpie,
  "North Europe": P.Exeggcute,
  "Pacific Islands": P.Swablu,
  "South America": P.Mime_Jr,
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
  Cloudy: P.Wurmple,
  'Diamond Dust': P.Magnemite,
  Snow: P.Magnemite,
  Fog: P.Milcery,
  'Heat Wave': P.Torchic,
  Rain: P.Horsea,
  Sandstorm: P.Gible,
  Thunderstorm: Potw(P.Geodude, {form:'alolan'}),
  Windy: P.Snivy,
  Sunny: P.Ditto // No-op
}
