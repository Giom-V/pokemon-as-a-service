/**
 * @fileoverview Description of this file.
 */

// ---
import * as pokemon from '../shared/src/pokemon'
import { PokemonDoc } from '../shared/src/pokemon/types'

const unusedSet = new Set<PokemonDoc>()
Object.values(pokemon.datastore).forEach(pokemon => {
    if (!pokemon.novelMoves || !pokemon.novelMoves.length) {
        unusedSet.add(pokemon)
    }
})

console.log('Raid Boss Sheet: https://docs.google.com/spreadsheets/d/1wOuobwahhZE46u9VLXYZsYpILSiVVONAcPmA_s48nJk/edit#gid=0')
console.log('Consult community sheet: https://docs.google.com/spreadsheets/d/1fNqPOewe7g9KyRb2rpuMyN_SgsQ65bYBm38MpOk4r0E/edit#gid=1003675223')
console.log('')

unusedSet.forEach((pkmn: PokemonDoc) => {
    console.log(`${pkmn.species} var1 (${pkmn.type1} / ${pkmn.type2})`)
})
console.log(`No variants: ${unusedSet.size} / ${Object.keys(pokemon.datastore).length}`)
console.log('\n')

/// VAR0
const var0set = new Set<PokemonDoc>()
Object.values(pokemon.datastore).forEach(pokemon => {
    if (pokemon.novelMoves && pokemon.novelMoves.length === 1) {
        var0set.add(pokemon)
    }
    if (pokemon.novelMoves && !pokemon.novelMoves[0]) {
        console.error(`Pokemon ${pokemon.species} has weird state`)
    }
    if (pokemon.novelMoves && pokemon.novelMoves[0]?.length) {
        var0set.add(pokemon)
    }
})

var0set.forEach((pkmn: PokemonDoc) => {
    console.log(`${pkmn.species} var0 (${pkmn.type1} / ${pkmn.type2})`)
})
console.log(`Exploit variant: ${var0set.size} / ${Object.keys(pokemon.datastore).length}`)
console.log()

const MAX_VAR = 5
const labels = ['Explot', 'One', 'Two', 'Three', 'Four', 'Five']
let totalVariants = 0
for (let i = 1; i < MAX_VAR; i++) {
  const varSet = new Set<PokemonDoc>()
  Object.values(pokemon.datastore).forEach(pokemon => {
    if (pokemon.novelMoves && pokemon.novelMoves.length === i + 1) {
        varSet.add(pokemon)
    }
  })

  varSet.forEach((pkmn: PokemonDoc) => {
      console.log(`${pkmn.species} var${i + 1} (${pkmn.type1} / ${pkmn.type2})`)
  })
  console.log(`${labels[i]} variant: ${varSet.size} / ${Object.keys(pokemon.datastore).length}`)
  console.log('')
  totalVariants =+ varSet.size * i
}

console.log(`Total variants #: ${totalVariants}`)
