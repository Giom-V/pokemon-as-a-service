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
  P.Beldum,
]

/**
 * For labeling purposes, the parents who may be bred together.
 * Note that this only is for labels, and has no pragmatic effect.
 */
export const parents: BadgeId[] = [
  Pokemon(P.Metang, {var: 1}),
  Pokemon(P.Metang, {var: 2}),
  Pokemon(P.Metagross, {var: 1}),
  Pokemon(P.Metagross, {var: 2}),
]
