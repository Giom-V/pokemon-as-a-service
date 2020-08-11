/**
 * @fileoverview Description of this file.
 */

// ---
const pokemon = require('./functions/lib/pokemon')

const unusedSet = new Set()
Object.values(pokemon.datastore).forEach(pokemon => {
    if (!pokemon.novelMoves || !pokemon.novelMoves.length) {
        unusedSet.add(pokemon)
    }
})

unusedSet.forEach(pkmn => {
    console.log(`${pkmn.species} var1 (${pkmn.type1} / ${pkmn.type2})`)
})
console.log(`No variants: ${unusedSet.size} / ${Object.keys(pokemon.datastore).length}`)
console.log('\n')

const var1set = new Set()
Object.values(pokemon.datastore).forEach(pokemon => {
    if (pokemon.novelMoves && pokemon.novelMoves.length === 2) {
        var1set.add(pokemon)
    }
})

var1set.forEach(pkmn => {
    console.log(`${pkmn.species} var1 (${pkmn.type1} / ${pkmn.type2})`)
})
console.log(`One variant: ${var1set.size} / ${Object.keys(pokemon.datastore).length}`)
