// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-004 Charmander (5)
potw-025 Pikachu (5)
potw-007 Squirtle (4)
potw-984 Great Tusk (3) (no)
potw-016 Pidgey (3)
potw-001 Bulbasaur (3)
potw-032 Nidoran♂ (2)
potw-092 Gastly (2)
---
potw-050 Diglett (2)
potw-054 Psyduck (2)
potw-132 Ditto (2) (no)
potw-025-rock_star Pikachu (2)
potw-025-pop_star Pikachu (2)
potw-035 Clefairy (2)
potw-877 Morpeko (1)
potw-999-chest Gimmighoul (1)
potw-876 Indeedee (1)
potw-757-female Salandit (1)
potw-859 Impidimp (1)
potw-921 Pawmi (1)
potw-066 Machop (1)
potw-974 Cetoddle (1)
potw-840 Applin (1)
potw-194 Wooper (1)
potw-513 Pansear (1)
potw-875-noice_face Eiscue (1)
potw-052 Meowth (1)
potw-039 Jigglypuff (1)
potw-104 Cubone (1)
potw-058-hisuian Growlithe (1)
potw-370 Luvdisc (1)
potw-875 Eiscue (1)
potw-131 Lapras (1)
potw-175 Togepi (1)
potw-554-galarian Darumaka (1)
potw-129 Magikarp (1)
potw-019 Rattata (1)
potw-765 Oranguru (1)
potw-328 Trapinch (1)
potw-999-roaming Gimmighoul (1)
potw-501 Oshawott (1)
potw-908 Meowscarada (1)
potw-774-violet_core Minior (1)
potw-177 Natu (1)
potw-393 Piplup (1)
potw-622 Golett (1)
potw-223 Remoraid (1)
potw-276 Taillow (1)
potw-133 Eevee (1)
potw-290 Nincada (1)
potw-074 Geodude (1)
potw-069 Bellsprout (1)
potw-258 Mudkip (1)
potw-280 Ralts (1)
potw-215 Sneasel (1)
potw-1012-artisan Poltchageist (1)
potw-027 Sandshrew (1)
potw-873 Frosmoth (1)
potw-095 Onix (1)
potw-403 Shinx (1)
potw-924 Tandemaus (1)
potw-042 Golbat (1)
potw-361 Snorunt (1)
potw-078-galarian Rapidash (1)
potw-023 Ekans (1)
potw-024 Arbok (1)
potw-438 Bonsly (1)
potw-079 Slowpoke (1)
potw-010 Caterpie (1)
potw-129-violet_blue Magikarp (1)
95 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Gastly,
  'Asia': P.NidoranM,
  'Australia / New Zealand': P.Pidgey,
  'Mediterranean': P.Squirtle,
  'North America': P.Diglett,
  "North Europe": P.Pikachu,
  "Pacific Islands": P.Charmander,
  "South America": P.Bulbasaur,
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
  'Diamond Dust': P.Cetoddle,
  Snow: P.Cetoddle,
  Fog: P.Applin,
  'Heat Wave': P.Tandemaus,
  Rain: P.Psyduck,
  Sandstorm: P.Cubone,
  Thunderstorm: P.Morpeko,
  Windy: P.Machop,
  Sunny: P.Ditto // No-op
}
