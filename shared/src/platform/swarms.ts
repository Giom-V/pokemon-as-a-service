// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-001 Bulbasaur (3)
potw-868 Milcery (3)
potw-004 Charmander (3)
potw-066 Machop (2)
potw-133 Eevee (2)
potw-016 Pidgey (1)
potw-025-kantonian Pikachu (1)
potw-050 Diglett (1)
---
potw-035 Clefairy (1)
potw-885 Dreepy (1)
potw-058 Growlithe (1)
potw-032 Nidoran♂ (1)
potw-236 Tyrogue (1)
potw-869 Alcremie (1)
potw-877 Morpeko (1)
potw-007 Squirtle (1)
potw-765 Oranguru (1)
potw-363 Spheal (1)
potw-025 Pikachu (1)
potw-347 Anorith (1)
28 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Diglett,
  'Asia': Potw(P.Pikachu,{form:'kantonian'}),
  'Australia / New Zealand': P.Pidgey,
  'Mediterranean': P.Eevee,
  'North America': P.Machop,
  "North Europe": P.Milcery,
  "Pacific Islands": P.Bulbasaur,
  "South America": P.Charmander,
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
  Cloudy: P.Clefairy,
  'Diamond Dust': P.Spheal,
  Snow: P.Spheal,
  Fog: P.Dreepy,
  'Heat Wave': P.Growlithe,
  Rain: P.Squirtle,
  Sandstorm: P.Anorith,
  Thunderstorm: P.Morpeko,
  Windy: P.Starly,
  Sunny: P.Ditto // No-op
}
