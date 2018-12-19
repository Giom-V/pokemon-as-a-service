exports.getPokemonDetails = (key) => {
  return new Promise((resolve, reject) => {
    db.collection('badges').doc(key).get().then(doc => {
      const {species, pokedex} = doc.data();
      resolve({species, pokedex});
    });
  });
}

exports.getPokemonBadge = (key) => {
  return Promise.resolve(`https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2F${key}.png` +
    `?alt=media&token=cbe2b867-cf92-4719-bff8-33f2d9ddfee7`);
}

exports.getItemBadge = (key) => {
  return Promise.resolve(`https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-${key}.png` +
    `?alt=media`)
}

exports.middleware = (res) => {
  res.set('Access-Control-Allow-Origin', "*")
  res.set('Access-Control-Allow-Methods', 'POST')
}