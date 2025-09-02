// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-004 Charmander (4)
potw-025 Pikachu (4)
potw-001 Bulbasaur (3)
potw-845 Cramorant (2)
potw-999-roaming Gimmighoul (2)
potw-214 Heracross (2)
potw-010 Caterpie (2)
potw-174 Igglybuff (1)
---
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
potw-029 Nidoran♀ (1)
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
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Heracross,
  'Asia': P.Charmander,
  'Australia / New Zealand': P.Bulbasaur,
  'Mediterranean': P.Pikachu,
  'North America': Potw(P.Gimmighoul, {form:'roaming'}),
  "North Europe": P.Cramorant,
  "Pacific Islands": P.Caterpie,
  "South America": P.Igglybuff,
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
  Cloudy: P.Oranguru,
  'Diamond Dust': P.Squirtle,
  Snow: P.Squirtle,
  Fog: P.Ralts,
  'Heat Wave': P.Growlithe,
  Rain: P.Froakie,
  Sandstorm: P.Trapinch,
  Thunderstorm: P.Skarmory,
  Windy: P.Rufflet,
  Sunny: P.Ditto // No-op
}
