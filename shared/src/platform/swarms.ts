// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-001 Bulbasaur (3)
potw-004 Charmander (2)
potw-025 Pikachu (2)
potw-035 Clefairy (2)
potw-131 Lapras (1)
potw-133 Eevee (1)
potw-129-orange_white_and_black_calico Magikarp (1)
potw-441 Chatot (1)
---
potw-755 Morelull (1)
potw-822 Corvisquire (1)
potw-550-white_stripe Basculin (1)
potw-052-alolan Meowth (1)
potw-129-orange_mask Magikarp (1)
potw-393 Piplup (1)
potw-032 Nidoran♂ (1)
potw-349 Feebas (1)
potw-220 Swinub (1)
potw-1011 Dipplin (1)
potw-848 Toxel (1)
potw-263-galarian Zigzagoon (1)
potw-215-hisuian Sneasel (1)
potw-982 Dudunsparce (1)
potw-978 Tatsugiri (1)
potw-021 Spearow (1)
potw-081 Magnemite (1)
potw-016 Pidgey (1)
potw-198 Murkrow (1)
32 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Eevee,
  'Asia': P.Clefairy,
  'Australia / New Zealand': P.Chatot,
  'Mediterranean': P.Bulbasaur,
  'North America': P.Morelull,
  "North Europe": P.Charmander,
  "Pacific Islands": Potw(P.Basculin, {form: 'white_stripe'}),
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
  Cloudy: P.Piplup,
  'Diamond Dust': P.Swinub,
  Snow: P.Swinub,
  Fog: P.Dunsparce,
  'Heat Wave': P.Applin,
  Rain: Potw(P.Magikarp, {form: 'orange_white_and_black_calico'}),
  Sandstorm: P.Spearow,
  Thunderstorm: P.Magnemite,
  Windy: P.Rookidee,
  Sunny: P.Ditto // No-op
}
