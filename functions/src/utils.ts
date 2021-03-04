import * as Pkmn from './shared/pokemon'

export const getPokemonDetails = (key: string) => {
  const {species, pokedex} = Pkmn.get(key)
  return {species, pokedex}
}

export const middleware = (res) => {
  res.set('Access-Control-Allow-Origin', "*")
  res.set('Access-Control-Allow-Methods', 'POST')
}

export const randomItem = (array: any[]) => {
  return array[Math.floor(array.length * Math.random())]
}

export const delay = async function(length: number): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve()
    }, length)
  })
}
