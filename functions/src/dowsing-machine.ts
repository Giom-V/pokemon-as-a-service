import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import {
  MEW, 
  sudowoodoArray,
  SQUIRTBOTTLE,
  POKEDOLL,
  MAGNETTRAIN_PASS,
  DITTOS,
  MEWTWO,
  BEAD_MAIL,
  DREAM_MAIL,
  FAB_MAIL
} from './game-config'

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue
const Utils = require('./utils')

exports.dowse = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {hiddenId} = data

  const docRef = db.collection('hiddenItems').doc(hiddenId)
  return await db.runTransaction(async transaction => {
    const doc = await transaction.get(docRef)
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
  const {hiddenItemsFound} = doc.data()

  if (SHINY_LIST.includes(egg) && Math.random() < SHINY_RATE) {
    // It is shiny!!
    const badge = Badge.toBadge(pokemon)
    badge.shiny = true
    egg = Badge.toString(badge)
  }

  let eggs = []
  if (doc.data().eggs && Array.isArray(doc.data().eggs)) {
    eggs = doc.data().eggs
  }

  if (hiddenItemsFound && hiddenItemsFound.includes(hiddenItem)) {
    throw new functions.https.HttpsError('already-exists', 
      'There is a Pokemon nest here. It is empty now.');
  }
  eggs.push({
    laid: new Date().getTime() / 1000, // Can't use timestamps in arrays?
    species: egg
  });
  hiddenItemsFound.push(hiddenItem);
  await db.collection('users').doc(userId).update({
    eggs,
    hiddenItemsFound
  })
  console.log(egg);
  return {
    html: `You found an egg! You carefully picked up the egg.<br>
      <img src="https://firebasestorage.googleapis.com/v0/b/` +
      `pokemon-of-the-week.appspot.com/o/badges%2Fpotw-egg-g2.png`+
      `?alt=media" title="Egg" />`
  }
}

// [key]: item (pokemon inferred from DB entry)
const magnetTrainMap = {
}

const SHINY_RATE = 1/256
const foundPokemon = async (userId, pokemon, hiddenItem) => {
  // Check if the user has already gotten this Pokemon
  const doc = await db.collection('users').doc(userId).get()
  const {currentBadges, hiddenItemsFound, items, lastPokeball} = doc.data();
  const userJoin = new Date(lastPokeball._seconds * 1000)
  const oneWeekAgo = new Date(new Date().getTime() - 1000 * 60 * 60 * 24 * 7)

  // Conditional capture
  if (hiddenItem === MEW) {
    // Mew
    if (userJoin > oneWeekAgo) {
      return {
        html: 'There is a truck.'
      }
    }
    if (!currentBadges.includes('potw-068')) {
      return {
        html: 'There is a truck. It is too heavy to move. If only you had a ' +
          'strong Pokemon that could use its Strength...'
      }
    }
    if (!hiddenItemsFound.includes(MEWTWO) ||
        !hiddenItemsFound.includes(BEAD_MAIL) ||
        !hiddenItemsFound.includes(DREAM_MAIL) ||
        !hiddenItemsFound.includes(FAB_MAIL)) {
          // You have not unlocked Mew yet.
          return {
            html: 'The truck was pushed forward. There is nothing under the truck.'
          }
    }
  } else if (magnetTrainMap[hiddenItem]) {
    // Pokedoll/Magnet train pass
    if (!hiddenItemsFound.includes('C4Nkyuy7Dsdpoutsv3K9')) {
      // You do not have the train pass
      return {
        html: 'You do not have a ticket to board the train.'
      }
    }
    const itemGift = magnetTrainMap[hiddenItem]
    if (items[magnetTrainMap[hiddenItem]]) {
      items[itemGift]++
    } else {
      items[itemGift] = 1
    }
  } else if (sudowoodoArray().includes(hiddenItem)) {
    console.log('Sudowoodo')
    // Sudowoodo & squirt bottle
    if (!hiddenItemsFound.includes(SQUIRTBOTTLE)) {
      // You do not have a squirt bottle
      return {
        html: '<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-encounter-weirdtree.png?alt=media" /><br>' +
          'You see a tree in front of you.'
      }
    }
  }

  if (hiddenItemsFound.includes(hiddenItem)) {
    throw new functions.https.HttpsError('already-exists', 
      'You return to the area. You spot the footprints where the Pokemon once was.');
  } else {
    if (SHINY_LIST.includes(pokemon) && Math.random() < SHINY_RATE) {
      // It is shiny!!
      const badge = Badge.toBadge(pokemon)
      badge.shiny = true
      pokemon = Badge.toString(badge)
    }
    currentBadges.push(pokemon);
    hiddenItemsFound.push(hiddenItem);
    await db.runTransaction(async (_) => {
      await db.collection('users').doc(userId).update({
        currentBadges,
        hiddenItemsFound,
        items
      })
    })
    const badgeDoc = await db.collection('badges').doc(pokemon).get()
    const {species} = badgeDoc.data();
    console.log(pokemon);
    const url = Utils.getPokemonBadge(pokemon)
    if (hiddenItem === MEWTWO) {
      if (userJoin > oneWeekAgo) {
        return {
          html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
        }
      }
      // Mewtwo
      return {
        html: `<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/potw-mail-mewtwo.png?alt=media&token=1c234f2c-76bc-4d1b-8541-256aea6f7f76" /><br>` +
          `<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-150.png?alt=media&token=dab69ba4-6f3a-4407-94e1-30186b64bd66" /><br>` +
          `Mewtwo has appeared in front of you. It seems intrigued by you.`
      }
    }
    if (hiddenItem === MEW) {
      // Mew
      return {
        html: '<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-151.png?alt=media" /><br>' + 
        'The truck is pushed out of the way and a small creature begins to float in the air. It seems to be in a good mood.'
      }
    }
    if (DITTOS[hiddenItem]) {
      const disguise = DITTOS[hiddenItem]
      return {
        html: `<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-132.png?alt=media" /><br>` +
        `The ${disguise} turned out to be a Ditto! It appears to enjoy playing with you.`
      }
    }
    if (magnetTrainMap[hiddenItem]) {
      return {
        html: `You found a wild ${species}! Looks like it wants to stay with you.<br>
          <img src="${url}" title="${species}" /><br>
          It is holding a <strong>${magnetTrainMap[hiddenItem]}</strong>`
      }
    }
    return {
      html: `You found a wild ${species}! Looks like it wants to stay with you.<br>
        <img src="${url}" title="${species}" />`
    }
  }
}

interface RadioQuestion {
  question: string,
  answer: string,
  options: string[]
}


import { haircutBrosArray, radioQuizHiddenIds, radioQuizQuestions } from './game-config'
import { SHINY_LIST } from './pokemon';
import { Badge } from './badge';

const foundHiddenItem = async (userId, hiddenItem) => {
  console.log('Found hidden item', hiddenItem)
  // Check if the user has already gotten this Pokemon
  const doc = await db.collection('users').doc(userId).get()
  const {hiddenItemsFound, items} = doc.data();

  if (hiddenItemsFound.includes(hiddenItem)) {
    throw new functions.https.HttpsError('already-exists', 
      'There is nothing else here.');
  } else {
    hiddenItemsFound.push(hiddenItem);
    // Pokedoll
    if (hiddenItem === POKEDOLL) {
      // Also add magnet train pass
      hiddenItemsFound.push(MAGNETTRAIN_PASS)
    } else if (haircutBrosArray().includes(hiddenItem)) {
      console.log('Haircut')
      const dayOfWeek = new Date().getDay()
      if (dayOfWeek === 0 || dayOfWeek === 3 || dayOfWeek === 5) {
        // Younger brother
        if (items['pomeg']) {
          items['pomeg']++
        } else {
          items['pomeg'] = 1
        }
        await db.collection('users').doc(userId).update({
          hiddenItemsFound,
          items
        })
        return {
          html: `Take this <strong>Pomeg Berry</strong>. Your Pokemon will enjoy eating it, and` +
            ` it will increase your friendship.<br><br>` +
            `<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-pomeg.png?alt=media" />`
        }
      } else if (dayOfWeek === 2 || dayOfWeek === 4 || dayOfWeek === 6) {
        // Younger brother
        if (items['kelpsy']) {
          items['kelpsy']++
        } else {
          items['kelpsy'] = 1
        }
        await db.collection('users').doc(userId).update({
          hiddenItemsFound,
          items
        })
        return {
          html: `Take this <strong>Kelpsy Berry</strong>. Your Pokemon will be delighted to eat it, and` +
            ` it will strengthen your bond together.<br><br>` +
            `<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-kelpsy.png?alt=media" />`
        }
      } else {
        return {
          html: 'The haircut shop is closed for the day.'
        }
      }
    } else if (radioQuizHiddenIds().includes(hiddenItem)) {
      const questionId = radioQuizQuestions()[Math.floor(Math.random() * radioQuizQuestions().length)]
      const doc = await db.collection('radioQuiz').doc(questionId).get()
      const question = doc.data() as RadioQuestion

      return {
        id: questionId,
        hiddenItem,
        question: question.question,
        options: question.options
      }
    }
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
