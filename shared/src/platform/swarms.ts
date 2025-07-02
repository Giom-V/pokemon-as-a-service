// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (6)
potw-025-pop_star Pikachu (3)
potw-029 Nidoran♀ (2)
potw-390 Chimchar (2)
potw-001 Bulbasaur (2)
potw-023 Ekans (2)
potw-940 Wattrel (1)
potw-013 Weedle (1)
---
potw-875-noice_face Eiscue (1)
potw-239 Elekid (1)
potw-038-alolan Ninetales (1)
potw-092 Gastly (1)
potw-129-purple_bubbles Magikarp (1)
potw-007 Squirtle (1)
potw-439 Mime Jr. (1)
potw-054 Psyduck (1)
potw-615 Cryogonal (1)
potw-004 Charmander (1)
potw-152 Chikorita (1)
potw-622 Golett (1)
potw-010 Caterpie (1)
potw-021 Spearow (1)
potw-999-roaming Gimmighoul (1)
potw-761 Bounsweet (1)
potw-129-skelly Magikarp (1)
potw-063 Abra (1)
potw-155 Cyndaquil (1)
potw-404 Luxio (1)
potw-050 Diglett (1)
potw-387 Turtwig (1)
potw-024 Arbok (1)
potw-035 Clefairy (1)
potw-194 Wooper (1)
potw-158 Totodile (1)
potw-133 Eevee (1)
potw-765 Oranguru (1)
potw-924 Tandemaus (1)
potw-443 Gible (1)
potw-585 Deerling (1)
potw-179 Mareep (1)
potw-722 Rowlet (1)
potw-447 Riolu (1)
potw-128-blaze_breed Tauros (1)
54 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Pikachu,
  'Asia': P.NidoranF,
  'Australia / New Zealand': P.Chimchar,
  'Mediterranean': P.Wattrel,
  'North America': P.Weedle,
  "North Europe": P.Ekans,
  "Pacific Islands": P.Bulbasaur,
  "South America": P.Elekid,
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
  Cloudy: P.Golett,
  'Diamond Dust': Potw(P.Vulpix, {form:'alolan'}),
  Snow: Potw(P.Vulpix, {form:'alolan'}),
  Fog: P.Gastly,
  'Heat Wave': P.Charmander,
  Rain: P.Psyduck,
  Sandstorm: P.Wooper,
  Thunderstorm: P.Shinx,
  Windy: P.Rowlet,
  Sunny: P.Ditto // No-op
}
