/**
 * @fileoverview Pokemon that you can put in the Breeding Club
 * (see pokemon-daycare.js)
 */

import { Pokemon } from './badge'
import * as P from './type-pokemon'

export const babyProduced = [
  P.Poliwag, P.Wingull
]

export const parents = [
  Pokemon(P.Poliwrath, {var: 1}),
  Pokemon(P.Pelipper, {var: 1}),
]
