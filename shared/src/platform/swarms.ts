// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (7)
potw-004 Charmander (5)
potw-676 Furfrou (4)
potw-001 Bulbasaur (4)
potw-778 Mimikyu (3)
potw-010 Caterpie (3)
potw-845 Cramorant (2)
potw-999-roaming Gimmighoul (2)
---
potw-214 Heracross (2)
potw-029 Nidoran♀ (2)
potw-174 Igglybuff (1)
potw-765 Oranguru (1)
potw-280 Ralts (1)
potw-072 Tentacool (1)
potw-058 Growlithe (1)
potw-129-gray_diamonds Magikarp (1)
potw-412 Burmy (1)
potw-974 Cetoddle (1)
potw-328 Trapinch (1)
potw-234 Stantler (1)
potw-554 Darumaka (1)
potw-514 Simisear (1)
potw-007 Squirtle (1)
potw-092 Gastly (1)
potw-129-orange_mask Magikarp (1)
potw-370 Luvdisc (1)
potw-999 Gimmighoul (1)
potw-656 Froakie (1)
potw-725 Litten (1)
potw-158 Totodile (1)
potw-322 Numel (1)
potw-227 Skarmory (1)
potw-102 Exeggcute (1)
potw-868 Milcery (1)
potw-039 Jigglypuff (1)
potw-077 Ponyta (1)
potw-056 Mankey (1)
potw-054 Psyduck (1)
potw-013 Weedle (1)
potw-495 Snivy (1)
potw-627 Rufflet (1)
potw-025-pop_star Pikachu (1)
potw-128-blaze_breed Tauros (1)
potw-155 Cyndaquil (1)
potw-129-apricot_tiger Magikarp (1)
potw-025-alolan Pikachu (1)
potw-183 Marill (1)
potw-129-violet_blue Magikarp (1)
potw-213 Shuckle (1)
potw-063 Abra (1)
potw-315 Roselia (1)
potw-016 Pidgey (1)
potw-782 Jangmo-o (1)
potw-096 Drowzee (1)
78 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.NidoranF,
  'Asia': P.Cyndaquil,
  'Australia / New Zealand': P.Marill,
  'Mediterranean': P.Roselia,
  'North America': P.Pidgey,
  "North Europe": P.Jangmo_o,
  "Pacific Islands": P.Drowzee,
  "South America": P.Shuckle,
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
  Cloudy: P.Abra,
  'Diamond Dust': P.Psyduck,
  Snow: P.Psyduck,
  Fog: P.Weedle,
  'Heat Wave': P.Numel,
  Rain: P.Snivy,
  Sandstorm: P.Weedle,
  Thunderstorm: P.Totodile,
  Windy: P.Milcery,
  Sunny: P.Ditto // No-op
}
