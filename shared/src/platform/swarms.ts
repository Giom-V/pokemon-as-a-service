// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-774 Minior (4)
potw-025 Pikachu (3)
potw-013 Weedle (3)
potw-132 Ditto (2) (no)
potw-129-orange_two_tone Magikarp (1)
potw-024 Arbok (1)
potw-417 Pachirisu (1)
potw-669 Flabébé (1)
---
potw-025-unovan Pikachu (1)
potw-436 Bronzor (1)
potw-209 Snubbull (1)
potw-446 Munchlax (1)
potw-021 Spearow (1)
potw-025-sinnohian Pikachu (1)
potw-032 Nidoran♂ (1)
potw-765 Oranguru (1)
potw-019 Rattata (1)
potw-016 Pidgey (1)
potw-570-hisuian Zorua (1)
potw-129 Magikarp (1)
potw-370 Luvdisc (1)
potw-025-kantonian Pikachu (1)
potw-191 Sunkern (1)
potw-585 Deerling (1)
potw-328 Trapinch (1)
potw-025-phd Pikachu (1)
potw-999 Gimmighoul (1)
potw-873 Frosmoth (1)
potw-977 Dondozo (1)
potw-129-pink_orca Magikarp (1)
potw-443 Gible (1)
39 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Pachirisu,
  'Asia': Potw(P.Flabébé, {form:'blue'}),
  'Australia / New Zealand': P.Bronzor,
  'Mediterranean': Potw(P.Magikarp,{form:'orange_two_tone'}),
  'North America': P.Ekans,
  "North Europe": P.Weedle,
  "Pacific Islands": P.Pikachu,
  "South America": Potw(P.Minior,{form:'red_meteor'}),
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
  Cloudy: P.NidoranM,
  'Diamond Dust': P.Rattata,
  Snow: P.Rattata,
  Fog: P.Snubbull,
  'Heat Wave': P.Deerling,
  Rain: P.Luvdisc,
  Sandstorm: P.Sunkern,
  Thunderstorm: P.Munchlax,
  Windy: P.Pidgey,
  Sunny: P.Ditto // No-op
}
