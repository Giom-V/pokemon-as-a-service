import * as admin from 'firebase-admin'

const db = admin.firestore()

export const getPokemonDetails = async (key: string) => {
  const doc = await db.collection('badges').doc(key).get()
  const {species, pokedex} = doc.data();
  return {species, pokedex}
}

export const middleware = (res) => {
  res.set('Access-Control-Allow-Origin', "*")
  res.set('Access-Control-Allow-Methods', 'POST')
}

export const randomItem = (array: any[]) => {
  return array[Math.floor(array.length * Math.random())]
}

export const delay = async function(length: number) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve()
    }, length)
  })
}
