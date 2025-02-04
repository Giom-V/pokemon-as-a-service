// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (6) [xxx]
potw-025-unovan Pikachu (2)
potw-965 Varoom (2)
potw-024 Arbok (2)
potw-131 Lapras (2)
potw-058 Growlithe (1)
potw-129-black_mask Magikarp (1)
potw-871 Pincurchin (1)
---
potw-010 Caterpie (1)
potw-133 Eevee (1)
potw-447 Riolu (1)
potw-054 Psyduck (1)
potw-765 Oranguru (1)
potw-845 Cramorant (1)
potw-052-alolan Meowth (1)
potw-869 Alcremie (1)
potw-001 Bulbasaur (1)
potw-042 Golbat (1)
potw-320 Wailmer (1)
potw-996 Frigibax (1)
potw-129-brown_tiger Magikarp (1)
potw-585 Deerling (1)
potw-035 Clefairy (1)
potw-132 Ditto (1)
potw-852 Clobbopus (1)
potw-043 Oddish (1)
potw-999-chest Gimmighoul (1)
potw-198 Murkrow (1)
potw-016 Pidgey (1)
potw-206 Dunsparce (1)
potw-959 Tinkaton (1)
potw-158 Totodile (1)
potw-557 Dwebble (1)
42 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Ekans,
  'Asia': P.Varoom,
  'Australia / New Zealand': P.Eevee,
  'Mediterranean': P.Pincurchin,
  'North America': Potw(P.Pikachu,{form:'unovan'}),
  "North Europe": P.Growlithe,
  "Pacific Islands": P.Lapras,
  "South America": Potw(P.Magikarp, {form:'black_mask'}),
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
  Cloudy: P.Zubat,
  'Diamond Dust': Potw(P.Deerling, {form:'winter'}),
  Snow: Potw(P.Deerling, {form:'winter'}),
  Fog: P.Caterpie,
  'Heat Wave': P.Pidgey,
  Rain: P.Cramorant,
  Sandstorm: P.Dunsparce,
  Thunderstorm: P.Psyduck,
  Windy: P.Eevee,
  Sunny: P.Ditto // No-op
}
