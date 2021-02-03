/**
 * @fileoverview Description of this file.
 */

// ---
const {Movepool} = require('./functions/lib/battle/movepool')
const pokemon = require('./functions/lib/pokemon')

const listOfMoves = Object.keys(Movepool)
const usedSet = new Set()
Object.values(pokemon.datastore).forEach(pokemon => {
    if (Array.isArray(pokemon.move)) {
        pokemon.move.forEach(move => {
            usedSet.add(move)
        })
    } else {
        usedSet.add(pokemon.move)
    }
    pokemon.moveTMs.forEach(move => {
        usedSet.add(move)
    })
    if (pokemon.novelMoves) {
        pokemon.novelMoves.forEach(moveset => {
            if (moveset) {
                moveset.forEach(move => {
                    usedSet.add(move)
                })
            } else {
                console.log('No moveset for ', pokemon.species)
            }
        })
    }
})

let i = 0
listOfMoves.forEach(move => {
    if (!usedSet.has(move)) {
        console.log(`No Pokémon has ${move}`)
        i++
    }
})
console.log(`${i} / ${listOfMoves.length}`)

