import * as admin from 'firebase-admin'

const db = admin.firestore()

exports.getPokemonDetails = async (key) => {
  const doc = await db.collection('badges').doc(key).get()
  const {species, pokedex} = doc.data();
  return {species, pokedex}
}

exports.getPokemonBadge = (key) => {
  return `https://firebasestorage.googleapis.com/v0/b/` +
  `pokemon-of-the-week.appspot.com/o/badges%2F${key}.png` +
  `?alt=media&token=cbe2b867-cf92-4719-bff8-33f2d9ddfee7`
}

exports.getItemBadge = (key) => {
  return `https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-${key}.png` +
    `?alt=media`
}

exports.middleware = (res) => {
  res.set('Access-Control-Allow-Origin', "*")
  res.set('Access-Control-Allow-Methods', 'POST')
}

exports.randomItem = (array) => {
  return array[Math.floor(array.length * Math.random())]
}
