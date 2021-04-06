/**
 * @fileoverview Pokemon that you can put in the Breeding Club
 * (see pokemon-daycare.js)
 */

import { Pokemon } from './badge'
import * as P from './type-pokemon'

export const babyProduced = [
  P.Snorunt
]

export const parents = [
  Pokemon(P.Glalie, {var: 1}),
  Pokemon(P.Glalie, {var: 2}),
]
