// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-021 Spearow (3)
potw-025 Pikachu (2)
potw-023 Ekans (2)
potw-116 Horsea (1)
potw-672 Skiddo (1)
potw-133 Eevee (1)
potw-131 Lapras (1)
potw-025-libre Pikachu (1)
---
potw-175 Togepi (1)
potw-845 Cramorant (1)
potw-191 Sunkern (1)
potw-592 Frillish (1)
potw-999-roaming Gimmighoul (1)
potw-544 Whirlipede (1)
potw-926 Fidough (1)
potw-908 Meowscarada (1)
potw-501 Oshawott (1)
potw-050 Diglett (1)
potw-019 Rattata (1)
potw-875-noice_face Eiscue (1)
potw-207 Gligar (1)
potw-206 Dunsparce (1)
potw-252 Treecko (1)
potw-066 Machop (1)
potw-025-galarian Pikachu (1)
potw-235 Smeargle (1)
30 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Ekans,
  'Asia': P.Spearow,
  'Australia / New Zealand': P.Skiddo,
  'Mediterranean': P.Horsea,
  'North America': P.Pikachu,
  "North Europe": P.Eevee,
  "Pacific Islands": P.Lapras,
  "South America": P.Togepi,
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
  Cloudy: Potw(P.Gimmighoul,{form:'roaming'}),
  'Diamond Dust': P.Dunsparce,
  Snow: P.Dunsparce,
  Fog: P.Fidough,
  'Heat Wave': P.Treecko,
  Rain: P.Cramorant,
  Sandstorm: P.Gligar,
  Thunderstorm: P.Venipede,
  Windy: P.Rattata,
  Sunny: P.Ditto // No-op
}
