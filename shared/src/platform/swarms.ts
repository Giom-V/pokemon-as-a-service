// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (6)
potw-025-libre Pikachu (2)
potw-010 Caterpie (2)
potw-412 Burmy (1)
potw-129-violet_raindrop Magikarp (1)
potw-304 Aron (1)
potw-347 Anorith (1)
potw-942 Maschiff (1)
---
potw-025-rock_star Pikachu (1)
potw-129-orange_and_white_calico Magikarp (1)
potw-037-alolan Vulpix (1)
potw-129-pink_orca Magikarp (1)
potw-627 Rufflet (1)
potw-345 Lileep (1)
potw-129-skelly Magikarp (1)
potw-869 Alcremie (1)
potw-172-spiky Pichu (1)
potw-441 Chatot (1)
potw-885 Dreepy (1)
potw-025-hoennian Pikachu (1)
potw-029 Nidoran♀ (1)
potw-001 Bulbasaur (1)
potw-007 Squirtle (1)
potw-443 Gible (1)
potw-447 Riolu (1)
potw-204 Pineco (1)
potw-320 Wailmer (1)
potw-664 Scatterbug (1)
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Maschiff,
  'Asia': Potw(P.Pikachu,{form:'libre'}),
  'Australia / New Zealand': P.Anorith,
  'Mediterranean': P.Burmy,
  'North America': P.Caterpie,
  "North Europe": P.Aron,
  "Pacific Islands": Potw(P.Magikarp,{form:'violet_raindrop'}),
  "South America": Potw(P.Vulpix,{form:'alolan'}),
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
  Cloudy: P.Milcery,
  'Diamond Dust': P.Rufflet,
  Snow: P.Rufflet,
  Fog: P.Pineco,
  'Heat Wave': P.Scatterbug,
  Rain: P.Wailmer,
  Sandstorm: P.Gible,
  Thunderstorm: P.Lileep,
  Windy: P.Chatot,
  Sunny: P.Ditto // No-op
}
