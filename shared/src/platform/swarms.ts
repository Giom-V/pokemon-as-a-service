// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-921 Pawmi (3)
potw-131 Lapras (2)
potw-280 Ralts (2)
potw-957 Tinkatink (1)
potw-875 Eiscue (1)
potw-677 Espurr (1)
potw-979 Annihilape (1) (x)
potw-054y Psyduck (1)
---
potw-175 Togepi (1)
potw-925-family_of_three Maushold (1)
potw-001 Bulbasaur (1)
potw-054 Psyduck (1)
potw-351 Castform (1)
potw-004 Charmander (1)
potw-722 Rowlet (1)
potw-999-roaming Gimmighoul (1)
potw-132 Ditto (1)
potw-025 Pikachu (1)
potw-749 Mudbray (1)
potw-765 Oranguru (1)
potw-032 Nidoran♂ (1)
potw-077 Ponyta (1)
potw-588 Karrablast (1)
potw-327 Spinda (1)
potw-328 Trapinch (1)
29 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Pawmi,
  'Asia': P.Ralts,
  'Australia / New Zealand': P.Espurr,
  'Mediterranean': P.Lapras,
  'North America': P.Tinkatink,
  "North Europe": P.Psyduck,
  "Pacific Islands": P.Mankey,
  "South America": P.Eiscue,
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
  Cloudy: P.Castform,
  'Diamond Dust': P.Spinda,
  Snow: P.Spinda,
  Fog: P.Togepi,
  'Heat Wave': P.Bulbasaur,
  Rain: P.NidoranM,
  Sandstorm: P.Mudbray,
  Thunderstorm: P.Pichu,
  Windy: P.Rowlet,
  Sunny: P.Ditto // No-op
}
