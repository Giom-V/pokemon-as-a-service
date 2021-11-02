/**
 * @fileoverview Pokemon that you can put in the Breeding Club
 * (see pokemon-daycare.js)
 */

import { Pokemon } from './badge2'
import { BadgeId } from './pokemon/types'
import * as P from './type-pokemon'

/**
 * Simple badge IDs for the species that have a 4x shiny chance.
 */
export const babyProduced: BadgeId[] = [
  P.Finneon,
  P.Frillish,
]

/**
 * For labeling purposes, the parents who may be bred together.
 * Note that this only is for labels, and has no pragmatic effect.
 */
export const parents: BadgeId[] = [
  Pokemon(P.Finneon, {var: 1}),
  Pokemon(P.Finneon, {var: 2}),
  Pokemon(P.Jellicent, {var: 1}),
  Pokemon(P.Jellicent, {var: 2}),
]

export const history: BadgeId[] = [
  P.Igglybuff,
  P.Cleffa,
  P.Pichu,
  P.Togepi,
  P.Tyrogue,
  P.Elekid,
  P.Charmander,
  Pokemon(P.Dratini, {var: 1}),
  Pokemon(P.Magby, {var: 1}),
  Pokemon(P.Meditite, {var: 1}),
  Pokemon(P.Growlithe, {var: 1}),
  Pokemon(P.Phanpy, {var: 1}),
  Pokemon(P.Poochyena, {var: 1}),
  Pokemon(P.Zigzagoon, {var: 1}),
  Pokemon(P.Magikarp, {var: 1}),
  Pokemon(P.Magikarp, {var: 2}),
  Pokemon(P.Carvanha, {var: 1}),
  Pokemon(P.Seel, {var: 1}),
  Pokemon(P.Eevee, {var: 1}),
  Pokemon(P.Pichu, {var: 1}),
  Pokemon(P.Mareep, {var: 1}),
  Pokemon(P.Horsea, {var: 1}),
  Pokemon(P.Feebas, {var: 1}),
  Pokemon(P.Scyther, {var: 1}),
  Pokemon(P.Nincada, {var: 1}),
  Pokemon(P.Bagon, {var: 1}),
  Pokemon(P.Bagon, {var: 2}),
  Pokemon(P.Seedot, {var: 1}),
  Pokemon(P.Slakoth, {var: 1}),
  Pokemon(P.Larvitar, {var: 1}),
  Pokemon(P.Aron, {var: 1}),
  Pokemon(P.Pidgey, {var: 1}),
  Pokemon(P.Spearow, {var: 1}),
  Pokemon(P.Natu, {var: 1}),
  Pokemon(P.Taillow, {var: 1}),
  Pokemon(P.Snubbull, {var: 1}),
  Pokemon(P.Snubbull, {var: 2}),
  Pokemon(P.Marill, {var: 1}),
  Pokemon(P.Marill, {var: 2}),
  Pokemon(P.Azurill, {var: 1}),
  Pokemon(P.Azurill, {var: 2}),
  Pokemon(P.Rhyhorn, {var: 1}),
  Pokemon(P.Rhyhorn, {var: 2}),
  Pokemon(P.Oddish, {var: 1}),
  Pokemon(P.Oddish, {var: 2}),
  Pokemon(P.Cleffa, {var: 1}),
  Pokemon(P.Cleffa, {var: 2}),
  Pokemon(P.Cleffa, {var: 1}),
  Pokemon(P.Snorunt, {var: 2}),
  Pokemon(P.Poliwag, {var: 1}),
  Pokemon(P.Wingull, {var: 1}),
  Pokemon(P.Chansey, {var: 1}),
  Pokemon(P.Chansey, {var: 2}),
  Pokemon(P.Happiny, {var: 1}),
  Pokemon(P.Happiny, {var: 2}),
  Pokemon(P.Shellos, {var: 1}),
  Pokemon(P.Riolu, {var: 1}),
  Pokemon(P.Beldum, {var: 1}),
  Pokemon(P.Beldum, {var: 2}),
  Pokemon(P.Magnemite, {var: 1}),
  Pokemon(P.Magnemite, {var: 2}),
  Pokemon(P.Magneton, {var: 1}),
  Pokemon(P.Magneton, {var: 2}),
  Pokemon(P.Magnezone, {var: 1}),
  Pokemon(P.Magnezone, {var: 2}),
  Pokemon(P.Slowpoke, {var: 1}),
  Pokemon(P.Slowpoke, {var: 2}),
  Pokemon(P.Slowpoke, {var: 3}),
  Pokemon(P.Slowbro, {var: 1}),
  Pokemon(P.Slowbro, {var: 2}),
  Pokemon(P.Slowbro, {var: 3}),
  Pokemon(P.Slowking, {var: 1}),
  Pokemon(P.Slowking, {var: 2}),
  Pokemon(P.Slowking, {var: 3}),
  Pokemon(P.Luxray, {var: 1}),
  Pokemon(P.Luxray, {var: 2}),
  Pokemon(P.Snover, {var: 1}),
  Pokemon(P.Snover, {var: 2}),
  Pokemon(P.Abomasnow, {var: 1}),
  Pokemon(P.Abomasnow, {var: 2}),
  Pokemon(P.Graveler, {var: 1}),
  Pokemon(P.Graveler, {var: 2}),
  Pokemon(P.Graveler, {var: 3}),
  Pokemon(P.Golem, {var: 1}),
  Pokemon(P.Golem, {var: 2}),
  Pokemon(P.Golem, {var: 3}),
  Pokemon(P.Croagunk, {var: 1}),
  Pokemon(P.Croagunk, {var: 2}),
  Pokemon(P.Croagunk, {var: 3}),
  Pokemon(P.Toxicroak, {var: 1}),
  Pokemon(P.Toxicroak, {var: 2}),
  Pokemon(P.Toxicroak, {var: 3}),
]
