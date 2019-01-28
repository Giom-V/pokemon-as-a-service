import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue
const Utils = require('./utils')

exports.dowse = functions.https.onRequest(async (request, response) => {
  Utils.middleware(response)
  const {hiddenId, userId} = JSON.parse(request.body)

  const doc = await db.collection('hiddenItems').doc(hiddenId).get()
  if (doc.exists) {
    const hiddenItem = doc.id;
    const {item, egg, encounter, active} = doc.data();
    if (!active) {
      response.status(200).send({
        html: `There is nothing here.`
      })
    }
    if (item) {
      await foundItem(userId, item, hiddenItem, response);
    } else if (egg) {
      await foundEgg(userId, egg, hiddenItem, response);
    } else if (encounter) {
      await foundPokemon(userId, encounter, hiddenItem, response);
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
})

const foundItem = async (userId, item, hiddenItem, response) => {
  // Check if the user has already gotten this item
  const doc = await db.collection('users').doc(userId).get()
  const {items, hiddenItemsFound} = doc.data();

  if (hiddenItemsFound && hiddenItemsFound.includes(hiddenItem)) {
    response.status(200).send({
      html: `There was something here before, but you have picked it up.`
    })
  } else {
    hiddenItemsFound.push(hiddenItem);
    items[item] = !items[item] ? 1 : items[item] + 1;
    await db.collection('users').doc(userId).update({
      hiddenItemsFound,
      items
    })
    console.log(item);
    const url = Utils.getItemBadge(item)
    response.status(200).send({
      html: `You found a ${item}! The ${item} was placed in your bag.<br>
        <img src="${url}" title="${item}" />`
    })
  }
}

const foundEgg = async (userId, egg, hiddenItem, response) => {
  // Check if the user has already gotten this Pokemon
  const doc = await db.collection('users').doc(userId).get()
  const {currentBadges, eggs, hiddenItemsFound} = doc.data()
  if (currentBadges.includes(egg) || eggs[egg]) {
    response.status(200).send({
      html: `There was Pokemon nest here, but it is empty now.`
    })
  } else {
    eggs[egg] = {laid: FieldValue.serverTimestamp()};
    hiddenItemsFound.push(hiddenItem);
    await db.collection('users').doc(userId).update({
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
}

const foundPokemon = async (userId, pokemon, hiddenItem, response) => {
  // Check if the user has already gotten this Pokemon
  const doc = await db.collection('users').doc(userId).get()
  const {currentBadges, hiddenItemsFound} = doc.data();

  if (hiddenItemsFound.includes(hiddenItem)) {
    response.status(200).send({
      html: `You spot the footprints where the Pokemon once was.`
    })
  } else {
    currentBadges.push(pokemon);
    hiddenItemsFound.push(hiddenItem);
    await db.collection('users').doc(userId).update({
      currentBadges,
      hiddenItemsFound
    })
    const badgeDoc = await db.collection('badges').doc(pokemon).get()
    const {species} = badgeDoc.data();
    console.log(pokemon);
    const url = Utils.getPokemonBadge(pokemon)
    response.status(200).send({
      html: `You found a wild ${species}! Looks like it wants to stay with you.<br>
        <img src="${url}" title="${species}" />`
    })
  }
}

exports.trainer_list = functions.https.onRequest(async (request, response) => {
  Utils.middleware(response)
  const querySnapshot = await db.collection('users').get()
  const usersRegistered = querySnapshot.docs.filter(doc => doc.id.indexOf('npc') === -1)

  response.status(200).send(usersRegistered.map(doc => {
    return {
      ldap: doc.data().ldap
    }
  }))
})