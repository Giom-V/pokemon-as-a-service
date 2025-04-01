// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (4)
potw-984 Great Tusk (3) (no)
potw-007 Squirtle (3)
potw-032 Nidoran♂ (2)
potw-877 Morpeko (1)
potw-999-chest Gimmighoul (1)
potw-876 Indeedee (1)
potw-757-female Salandit (1)
---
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
potw-092 Gastly (1)
potw-875 Eiscue (1)
potw-131 Lapras (1)
potw-004 Charmander (1)
potw-175 Togepi (1)
potw-132 Ditto (1)
potw-554-galarian Darumaka (1)
potw-129 Magikarp (1)
potw-050 Diglett (1)
38 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Applin,
  'Asia': P.Impidimp,
  'Australia / New Zealand': P.NidoranM,
  'Mediterranean': Potw(P.Gimmighoul, {form:'chest'}),
  'North America': P.Salandit,
  "North Europe": P.Indeedee,
  "Pacific Islands": P.Squirtle,
  "South America": P.Pikachu,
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
  Cloudy: P.Gastly,
  'Diamond Dust': P.Lapras,
  Snow: P.Lapras,
  Fog: P.Togepi,
  'Heat Wave': P.Pansear,
  Rain: P.Luvdisc,
  Sandstorm: P.Diglett,
  Thunderstorm: P.Pawmi,
  Windy: P.Jigglypuff,
  Sunny: P.Ditto // No-op
}
