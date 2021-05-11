/**
 * @fileoverview Description of this file.
 */

// ---
const {Movepool} = require('./functions/lib/battle/movepool')
const pokemon = require('./functions/lib/shared/pokemon')

function addMove(move) {
  if (usedMap.has(move)) {
    usedMap.set(move, usedMap.get(move) + 1)
  } else {
    usedMap.set(move, 1)
  }
}

const listOfMoves = Object.keys(Movepool)
const usedMap = new Map()
Object.values(pokemon.datastore).forEach(pokemon => {
    if (Array.isArray(pokemon.move)) {
        pokemon.move.forEach(move => {
            addMove(move)
        })
    } else {
      addMove(pokemon.move)
    }
    pokemon.moveTMs.forEach(move => {
      addMove(move)
    })
    if (pokemon.novelMoves) {
        pokemon.novelMoves.forEach(moveset => {
            if (moveset) {
                moveset.forEach(move => {
                  addMove(move)
                })
            } else {
                console.log('No moveset for ', pokemon.species)
            }
        })
    }
})

let i = 0
listOfMoves.forEach(move => {
    if (!usedMap.has(move)) {
        console.log(`No Pokémon has ${move}`)
        i++
    }
})
console.log(`${i} / ${listOfMoves.length}`)
console.log()

// Print usage map
usedMap[Symbol.iterator] = function* () {
  yield* [...this.entries()].sort((a, b) => a[1] - b[1]);
}

for (let [move, number] of usedMap) {
  console.log(`${move} (${Movepool[move].type})  ${number}`);
}
