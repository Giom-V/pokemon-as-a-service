// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Potw } from "../badge2";
import { RegionType, WeatherType } from "../locations-list";
import { BadgeId } from "../pokemon/types";
import * as P from '../gen/type-pokemon'

/**
 * ```@markdown
potw-025 Pikachu (4)
potw-004 Charmander (3)
potw-669 Flabébé (2)
potw-063 Abra (2)
potw-969 Glimmet (2)
potw-228 Houndour (1)
potw-587 Emolga (1)
potw-864-galarian Cursola (1)
---
potw-019 Rattata (1)
potw-864 Cursola (1)
potw-749 Mudbray (1)
potw-443 Gible (1)
potw-855 Polteageist (1)
potw-129 Magikarp (1)
potw-077 Ponyta (1)
potw-172 Pichu (1)
potw-280 Ralts (1)
potw-155 Cyndaquil (1)
potw-060 Poliwag (1)
potw-040 Wigglytuff (1)
potw-184 Azumarill (1)
potw-016 Pidgey (1)
potw-084 Doduo (1)
potw-032 Nidoran♂ (1)
potw-778 Mimikyu (1)
potw-722 Rowlet (1)
potw-447 Riolu (1)
potw-861 Grimmsnarl (1)
potw-025-rock_star Pikachu (1)
potw-908 Meowscarada (1)
potw-177 Natu (1)
potw-001 Bulbasaur (1)
potw-862 Obstagoon (1)
potw-236 Tyrogue (1)
potw-158 Totodile (1)
potw-132 Ditto (1)
potw-831 Wooloo (1)
potw-172-spiky Pichu (1)
46 votes in total
 * ```
 */
export const Swarms: Record<RegionType, BadgeId> = {
  'Africa / Middle East': P.Pikachu,
  'Asia': P.Charmander,
  'Australia / New Zealand': P.Houndour,
  'Mediterranean': Potw(P.Corsola,{form:'galarian'}),
  'North America': P.Flabebe,
  "North Europe": P.Abra,
  "Pacific Islands":P.Emolga,
  "South America":P.Glimmet,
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
  Cloudy: P.Sinistea,
  'Diamond Dust': P.Marill,
  Snow: P.Marill,
  Fog: P.Ralts,
  'Heat Wave': P.Cyndaquil,
  Rain: P.Poliwag,
  Sandstorm: P.Gible,
  Thunderstorm: P.Riolu,
  Windy: P.Pidgey,
  Sunny: P.Ditto // No-op
}
