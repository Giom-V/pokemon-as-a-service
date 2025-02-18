// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-957 Tinkatink (2)
potw-019 Rattata (2)
potw-023 Ekans (2)
potw-345 Lileep (1)
potw-129-black_mask Magikarp (1)
potw-999-chest Gimmighoul (1)
potw-133 Eevee (1)
potw-610 Axew (1)
---
potw-036 Clefable (1)
potw-746 Wishiwashi (1)
potw-370 Luvdisc (1)
potw-876 Indeedee (1)
potw-035 Clefairy (1)
potw-363 Spheal (1)
potw-622 Golett (1)
potw-025 Pikachu (1)
potw-118 Goldeen (1)
potw-273 Seedot (1)
potw-001 Bulbasaur (1)
22 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Axew,
  'Asia': P.Tinkatink,
  'Australia / New Zealand': P.Ekans,
  'Mediterranean': P.Wishiwashi,
  'North America': P.Eevee,
  "North Europe": Potw(P.Gimmighoul,{form:'roaming'}),
  "Pacific Islands": Potw(P.Magikarp,{form:'black_mask'}),
  "South America": P.Rattata,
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
  'Diamond Dust': P.Seedot,
  Snow: P.Seedot,
  Fog: P.Seedot,
  'Heat Wave': P.Bulbasaur,
  Rain: P.Luvdisc,
  Sandstorm: P.Lileep,
  Thunderstorm: P.Cleffa,
  Windy: P.Spearow,
  Sunny: P.Ditto // No-op
}
