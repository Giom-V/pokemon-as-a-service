const functions = require('firebase-functions')
const admin = require('firebase-admin');
const FieldValue = admin.firestore.FieldValue;
const Utils = require('./utils')

exports.dowse = functions.https.onRequest((request, response) => {
  Utils.middleware(response)
  const {hiddenId, userId} = JSON.parse(request.body)

  db.collection('hiddenItems').doc(hiddenId).get().then(doc => {
    if (doc.exists) {
      const hiddenItem = doc.id;
      const {item, egg, encounter} = doc.data();
      if (item) {
        foundItem(userId, item, hiddenItem, response);
      } else if (egg) {
        foundEgg(userId, egg, hiddenItem, response);
      } else if (encounter) {
        foundPokemon(userId, encounter, hiddenItem, response);
      } else {
        response.status(200).send({
          html: `Nothing was found nearby.`
        })
      }
    } else {
      response.status(404).send({
        html: `Nothing was found nearby.`
      })
    }
  });
});

const foundItem = (userId, item, hiddenItem, response) => {
  // Check if the user has already gotten this item
  db.collection('users').doc(userId).get().then(doc => {
    const {items, hiddenItemsFound} = doc.data();
    if (hiddenItemsFound && hiddenItemsFound.includes(hiddenItem)) {
      response.status(200).send({
        html: `There was something here before, but you have picked it up.`
      })
    } else {
      hiddenItemsFound.push(hiddenItem);
      items[item] = !items[item] ? 1 : items[item] + 1;
      db.collection('users').doc(userId).update({
        hiddenItemsFound,
        items
      })
      console.log(item);
      Utils.getItemBadge(item)
        .then(url => {
          response.status(200).send({
            html: `You found a ${item}! The ${item} was placed in your bag.<br>
            <img src="${url}" title="${item}" />`
          })
        })
    }
  });
}

const foundEgg = (userId, egg, hiddenItem, response) => {
  // Check if the user has already gotten this Pokemon
  db.collection('users').doc(userId).get().then(doc => {
    const {currentBadges, eggs, hiddenItemsFound} = doc.data();
    if (currentBadges.includes(egg) || eggs[egg]) {
      response.status(200).send({
        html: `There was Pokemon nest here, but it is empty now.`
      })
    } else {
      eggs[egg] = {laid: FieldValue.serverTimestamp()};
      hiddenItemsFound.push(hiddenItem);
      db.collection('users').doc(userId).update({
        eggs,
        hiddenItemsFound
      })
      console.log(egg);
      response.status(200).send({
        html: `You found an egg! You carefully picked up the egg.<br>
        <img src="https://firebasestorage.googleapis.com/v0/b/` +
        `pokemon-of-the-week.appspot.com/o/badges%2Fpotw-egg-g7.png`+
        `?alt=media&token=9669453b-2845-4361-bee8-22276a03b20b" title="Egg" />`
      })
    }
  });
}

const foundPokemon = (userId, pokemon, hiddenItem, response) => {
  // Check if the user has already gotten this Pokemon
  db.collection('users').doc(userId).get().then(doc => {
    const {currentBadges, hiddenItemsFound} = doc.data();
    if (currentBadges.includes(pokemon)) {
      response.status(200).send({
        html: `You spotted some footprints, but the owner appears to be long gone.`
      })
    } else {
      currentBadges.push(pokemon);
      hiddenItemsFound.push(hiddenItem);
      db.collection('users').doc(userId).update({
        currentBadges,
        hiddenItemsFound
      })
      db.collection('badges').doc(pokemon).get().then(doc => {
        const {species} = doc.data();
        console.log(pokemon);
        Utils.getPokemonBadge(pokemon)
          .then(url => {
            response.status(200).send({
              html: `You found a wild ${species}! Looks like it wants to stay with you.<br>
              <img src="${url}" title="${species}" />`
            })
          })
      });
    }
  });
}