// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (12)
potw-001 Bulbasaur (4)
potw-778 Mimikyu (3)
potw-023 Ekans (3)
potw-092 Gastly (3)
potw-039 Jigglypuff (2)
potw-021 Spearow (2)
potw-131 Lapras (2)
---
potw-656 Froakie (2)
potw-845 Cramorant (1)
potw-610 Axew (1)
potw-924 Tandemaus (1)
potw-046 Paras (1)
potw-440 Happiny (1)
potw-025-hoennian Pikachu (1)
potw-999-roaming Gimmighoul (1)
potw-543 Venipede (1)
potw-351-snowy Castform (1)
potw-086 Seel (1)
potw-035 Clefairy (1)
potw-162 Furret (1)
potw-063 Abra (1)
potw-360 Wynaut (1)
potw-024 Arbok (1)
potw-133 Eevee (1)
potw-622 Golett (1)
potw-004 Charmander (1)
potw-025-kalosian Pikachu (1)
potw-074 Geodude (1)
potw-025-belle Pikachu (1)
potw-132 Ditto (1)
potw-746-school Wishiwashi (1)
potw-877-hangry Morpeko (1)
potw-025-alolan Pikachu (1)
potw-025-phd Pikachu (1)
potw-280 Ralts (1)
potw-155 Cyndaquil (1)
potw-875 Eiscue (1)
potw-999 Gimmighoul (1)
potw-363 Spheal (1)
potw-840 Applin (1)
potw-255 Torchic (1)
potw-447 Riolu (1)
potw-653 Fennekin (1)
potw-554 Darumaka (1)
potw-302 Sableye (1)
potw-725 Litten (1)
potw-129-purple_bubbles Magikarp (1)
potw-258 Mudkip (1)
73 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Spearow,
  'Asia': P.Ekans,
  'Australia / New Zealand': P.Jigglypuff,
  'Mediterranean': P.Gastly,
  'North America': P.Mimikyu,
  "North Europe": P.Pikachu,
  "Pacific Islands": P.Lapras,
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
  Cloudy: P.Paras,
  'Diamond Dust': P.Seel,
  Snow: P.Seel,
  Fog: P.Abra,
  'Heat Wave': P.Cyndaquil,
  Rain: P.Cramorant,
  Sandstorm: P.Tandemaus,
  Thunderstorm: P.Wynaut,
  Windy: P.Clefairy,
  Sunny: P.Ditto // No-op
}
