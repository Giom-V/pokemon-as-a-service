/**
 * @fileoverview Finds any Pokemon who knows a spread move by default, which
 * may be bad for raids and other situations.
 */

import {Movepool} from '../functions/src/battle/movepool'
import * as pokemon from '../shared/src/pokemon'

const spreadCat = ['Everyone']

let i = 0
Object.values(pokemon.datastore).forEach(pokemon => {
  if (Array.isArray(pokemon.move)) {
    pokemon.move.forEach(move => {
      if (spreadCat.includes(Movepool[move].aoe)) {
        i++
        console.log(pokemon.species, move)
      }
    })
  } else {
    if (spreadCat.includes(Movepool[pokemon.move].aoe)) {
      i++
      console.log(pokemon.species, move)
    }
  }
})
console.log(`${i} / ${Object.keys(pokemon.datastore).length}`)
