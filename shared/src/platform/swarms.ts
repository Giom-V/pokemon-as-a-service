// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (2)
potw-618 Stunfisk (1)
potw-850 Sizzlipede (1)
potw-877-hangry Morpeko (1)
potw-025-libre Pikachu (1) [x]
potw-906 Sprigatito (1)
potw-909 Fuecoco (1)
potw-088-alolan Grimer (1)
---
potw-387 Turtwig (1)
potw-824 Blipbug (1)
potw-133 Eevee (1)
potw-194-paldean Wooper (1)
potw-551 Sandile (1)
potw-501 Oshawott (1)
potw-498 Tepig (1)
potw-393 Piplup (1)
potw-132 Ditto (1)
potw-032 Nidoran♂ (1)
potw-007 Squirtle (1)
potw-175 Togepi (1)
potw-025-belle Pikachu (1)
potw-058 Growlithe (1)
potw-940 Wattrel (1)
potw-155 Cyndaquil (1)
potw-001 Bulbasaur (1)
potw-231 Phanpy (1)
27 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Sandile,
  'Asia': P.Pikachu,
  'Australia / New Zealand': P.Fuecoco,
  'Mediterranean': P.Sizzlipede,
  'North America': P.Morpeko,
  "North Europe": P.Sprigatito,
  "Pacific Islands": Potw(P.Grimer, {form:'alolan'}),
  "South America": P.Blipbug,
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
  Cloudy: P.Piplup,
  'Diamond Dust': P.NidoranM,
  Snow: P.NidoranM,
  Fog: P.Togepi,
  'Heat Wave': P.Growlithe,
  Rain: P.Oshawott,
  Sandstorm: P.Phanpy,
  Thunderstorm: P.Wattrel,
  Windy: P.Eevee,
  Sunny: P.Ditto // No-op
}
