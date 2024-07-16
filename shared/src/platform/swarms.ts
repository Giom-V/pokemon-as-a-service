// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (4)
potw-132 Ditto (2)
potw-079-galarian Slowpoke (2)
potw-116 Horsea (2)
potw-932 Nacli (1)
potw-021 Spearow (1)
potw-495 Snivy (1)
potw-024 Arbok (1)
---
potw-007 Squirtle (1)
potw-524 Roggenrola (1)
potw-849 Toxtricity (1)
potw-004 Charmander (1)
potw-320 Wailmer (1)
potw-027-alolan Sandshrew (1)
potw-622 Golett (1)
potw-133 Eevee (1)
potw-554-galarian Darumaka (1)
potw-339 Barboach (1)
potw-458 Mantyke (1)
potw-131 Lapras (1)
potw-843 Silicobra (1)
potw-999-roaming Gimmighoul (1)
potw-669 Flabébé (1)
potw-025-pop_star Pikachu (1)
potw-325 Spoink (1)
31 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Ekans,
  'Asia': Potw(P.Slowpoke, {form: 'galarian'}),
  'Australia / New Zealand': P.Nacli,
  'Mediterranean': P.Horsea,
  'North America': P.Snivy,
  "North Europe": P.Pikachu,
  "Pacific Islands": P.Spearow,
  "South America": P.Squirtle,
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
  Cloudy: P.Spoink,
  'Diamond Dust': Potw(P.Sandshrew, {form:'alolan'}),
  Snow: Potw(P.Sandshrew, {form:'alolan'}),
  Fog: P.Roggenrola,
  'Heat Wave': P.Charmander,
  Rain: P.Mantyke,
  Sandstorm: P.Silicobra,
  Thunderstorm: P.Toxel,
  Windy: P.Flabébé,
  Sunny: P.Ditto // No-op
}
