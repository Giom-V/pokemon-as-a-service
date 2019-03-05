import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue
const Utils = require('./utils')

exports.dowse = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {hiddenId} = data

  const doc = await db.collection('hiddenItems').doc(hiddenId).get()
  if (doc.exists) {
    const hiddenItem = doc.id;
    const {item, egg, encounter, active} = doc.data();
    if (!active) {
      throw new functions.https.HttpsError('failed-precondition', 'There is nothing here.');
    }
    if (item) {
      return await foundItem(userId, item, hiddenItem);
    } else if (egg) {
      return await foundEgg(userId, egg, hiddenItem);
    } else if (encounter) {
      return await foundPokemon(userId, encounter, hiddenItem);
    } else if (active) {
      return await foundHiddenItem(userId, hiddenItem);
    } else {
      throw new functions.https.HttpsError('not-found', 'Nothing was found nearby.');
    }
  } else {
    throw new functions.https.HttpsError('not-found', 'Nothing was found nearby.');
  }
})

const foundItem = async (userId, item, hiddenItem) => {
  // Check if the user has already gotten this item
  const doc = await db.collection('users').doc(userId).get()
  const {items, hiddenItemsFound} = doc.data();

  if (hiddenItemsFound && hiddenItemsFound.includes(hiddenItem)) {
    throw new functions.https.HttpsError('already-exists', 
      'There was something here before, but you have picked it up.');
  } else {
    hiddenItemsFound.push(hiddenItem);
    items[item] = !items[item] ? 1 : items[item] + 1;
    await db.collection('users').doc(userId).update({
      hiddenItemsFound,
      items
    })
    console.log(item);
    const url = Utils.getItemBadge(item)
    return {
      html: `You found a ${item}! The ${item} was placed in your bag.<br>
        <img src="${url}" title="${item}" />`
    }
  }
}

const foundEgg = async (userId, egg, hiddenItem) => {
  // Check if the user has already gotten this Pokemon
  const doc = await db.collection('users').doc(userId).get()
  const {currentBadges, eggs, hiddenItemsFound} = doc.data()
  if (currentBadges.includes(egg) || eggs[egg]) {
    throw new functions.https.HttpsError('already-exists', 
      'There is a Pokemon nest here. It is empty now.');
  } else {
    eggs[egg] = {laid: FieldValue.serverTimestamp()};
    hiddenItemsFound.push(hiddenItem);
    await db.collection('users').doc(userId).update({
      eggs,
      hiddenItemsFound
    })
    console.log(egg);
    return {
      html: `You found an egg! You carefully picked up the egg.<br>
        <img src="https://firebasestorage.googleapis.com/v0/b/` +
        `pokemon-of-the-week.appspot.com/o/badges%2Fpotw-egg-g7.png`+
        `?alt=media&token=9669453b-2845-4361-bee8-22276a03b20b" title="Egg" />`
    }
  }
}

const dittoMap = {
  'eumLWmbJz5bTJtP3g9d1': 'Bulbasaur',
  'fkRVdArfT9Ar6LSBf9UO': 'Charmander',
  'jPtqR5h7bhZCQCWS0qdk': 'Squirtle',
  'ZgfdGOEsnr5Xa7DIjFBB': 'Caterpie',
}

const foundPokemon = async (userId, pokemon, hiddenItem) => {
  // Check if the user has already gotten this Pokemon
  const doc = await db.collection('users').doc(userId).get()
  const {currentBadges, hiddenItemsFound} = doc.data();

  // Conditional capture
  if(hiddenItem === 'RDYwoV8ZGOpBSdrp7vUc') {
    // Mew
    if (!hiddenItemsFound.includes('mKB5KRO0zXgdYRX5IT9u') ||
        !hiddenItemsFound.includes('hDcDXWmJgszg2w01NsYT') ||
        !hiddenItemsFound.includes('geEzpCyuSiPxeaVUuCen') ||
        !hiddenItemsFound.includes('Xv6mAuwg9cnNykghYYEl')) {
          // You have not unlocked Mew yet.
          return {
            html: 'There is nothing under the truck.'
          }
    }
  }

  if (hiddenItemsFound.includes(hiddenItem)) {
    throw new functions.https.HttpsError('already-exists', 
      'You return to the area. You spot the footprints where the Pokemon once was.');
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
    if (hiddenItem === 'mKB5KRO0zXgdYRX5IT9u') {
      // Mewtwo
      return {
        html: `<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/potw-mail-mewtwo.png?alt=media&token=1c234f2c-76bc-4d1b-8541-256aea6f7f76" /><br>` +
          `<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-150.png?alt=media&token=dab69ba4-6f3a-4407-94e1-30186b64bd66" /><br>` +
          `Mewtwo has appeared in front of you. It seems intrigued by you.`
      }
    }
    if (hiddenItem === 'RDYwoV8ZGOpBSdrp7vUc') {
      // Mew
      return {
        html: '<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-151.png?alt=media" /><br>' + 
        'The truck is pushed out of the way and a small creature begins to float in the air. It seems to be in a good mood.'
      }
    }
    if (dittoMap[hiddenItem]) {
      const disguise = dittoMap[hiddenItem]
      return {
        html: `<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-132.png?alt=media" /><br>` +
        `The ${disguise} turned out to be a Ditto! It appears to enjoy playing with you.`
      }
    }
    return {
      html: `You found a wild ${species}! Looks like it wants to stay with you.<br>
        <img src="${url}" title="${species}" />`
    }
  }
}

/*
 * Mew: [mKB5KRO0zXgdYRX5IT9u], hDcDXWmJgszg2w01NsYT, geEzpCyuSiPxeaVUuCen, Xv6mAuwg9cnNykghYYEl
 */
const foundHiddenItem = async (userId, hiddenItem) => {
  // Check if the user has already gotten this Pokemon
  const doc = await db.collection('users').doc(userId).get()
  const {hiddenItemsFound} = doc.data();

  if (hiddenItemsFound.includes(hiddenItem)) {
    throw new functions.https.HttpsError('already-exists', 
      'There is nothing else here.');
  } else {
    hiddenItemsFound.push(hiddenItem);
    await db.collection('users').doc(userId).update({
      hiddenItemsFound
    })
    // Get HTML from database
    const hiddenDoc = await db.collection('hiddenItems').doc(hiddenItem).get()
    const {image, text} = hiddenDoc.data()
    return {
      html: `<img src="${image}" /><br>${text}`
    }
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