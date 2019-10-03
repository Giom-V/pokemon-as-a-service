const dbCache = new Date().getTime() - 1000 * 60 * 60 * 24 * 7 // 1 week

async function readEveryEntry(db) {
  const pokemon = {}
  const collection = await db.collection('badges').get()
  collection.docs.forEach(doc => {
    const {pokedex, species, type1, type2} = doc.data();
    pokemon[doc.id] = {
      pokedex,
      type1,
      type2,
      species
    }
  })
  console.log('Processed the world of Pokemon')
  if (!window.localStorageDisabled) {
    localStorage.pokemon = JSON.stringify(pokemon)
  }
  return pokemon;
}

export async function getPokemonStorage(db) {
  if (isNaN(parseInt(localStorage.dbCache))) {
    localStorage.dbCache = 0
  }
  if (!window.localStorageDisabled) {
    if (!localStorage.pokemon || localStorage.pokemon == '{}' ||
        new Date(parseInt(localStorage.dbCache)) < new Date(dbCache)) {
      localStorage.pokemon = '{}'
      localStorage.dbCache = new Date().getTime()
      return await readEveryEntry(db)
    } else {
      const pokemon = JSON.parse(localStorage.pokemon)
      if (!pokemon['potw-251']) {
        // We don't have them all
        return await readEveryEntry(db)
      }
      return pokemon
    }
  }
  return await readEveryEntry(db)
}
