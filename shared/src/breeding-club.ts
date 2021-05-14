/**
 * @fileoverview Pokemon that you can put in the Breeding Club
 * (see pokemon-daycare.js)
 */

import { Pokemon } from './badge'
import * as P from './type-pokemon'

/**
 * Simple badge IDs for the species that have a 4x shiny chance.
 */
export const babyProduced = [
  P.Shellos,
]

/**
 * For labeling purposes, the parents who may be bred together.
 * Note that this only is for labels, and has no pragmatic effect.
 */
export const parents = [
  Pokemon(P.Gastrodon, {var: 1, form: 'eastsea'}),
  Pokemon(P.Gastrodon, {var: 1, form: 'westsea'}),
]
