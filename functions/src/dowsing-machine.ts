import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import {
  MEW, 
  SQUIRTBOTTLE,
  DEVONSCOPE,
  POKEDOLL,
  MAGNETTRAIN_PASS,
  DITTOS,
  MEWTWO,
  BEAD_MAIL,
  DREAM_MAIL,
  FAB_MAIL,
  LUGIA,
  HO_OH,
  GS_BALL,
  SHINY_CHARM,
  GLOBAL_QUESTS
} from './quests'
import * as Q from './quests'
import {
  sudowoodoArray,
  magnetTrainIds,
  gameConfigLoad,
  kecleonArray,
} from './game-config'
import * as Utils from './utils'
import * as Sprite from './sprites'
import * as Pkmn from './pokemon'

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue

const SHINY_RATE = (hiddenItemsFound: string[]) => {
  if (hiddenItemsFound.includes(SHINY_CHARM)) {
    return 3/256
  }
  return 1/256
}

interface DowseItemDoc {
  active: boolean
  item: string
}

interface DowsePokemonDoc {
  active: boolean
  encounter: string
}

interface DowseEggDoc {
  active: boolean
  egg: string
}

exports.dowse = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {hiddenId} = data
  await gameConfigLoad

  const doc = await db.collection('hiddenItems').doc(hiddenId).get()
  if (doc.exists) {
    const hiddenItem = doc.id;
    const data = doc.data() as DowseItemDoc | DowsePokemonDoc | DowseEggDoc
    if (!data.active) {
      throw new functions.https.HttpsError('failed-precondition', 'There is nothing here.');
    }
    if (data['noShare']) {
      throw new functions.https.HttpsError('failed-precondition', 'There is nothing here.');
    }
    if (data['item']) {
      return await foundItem(userId, data as DowseItemDoc, hiddenItem);
    } else if (data['egg']) {
      return await foundEgg(userId, data as DowseEggDoc, hiddenItem);
    } else if (data['encounter']) {
      return await foundPokemon(userId, data as DowsePokemonDoc, hiddenItem);
    } else {
      return await foundHiddenItem(userId, hiddenItem);
    }
  } else {
    throw new functions.https.HttpsError('not-found', 'Nothing was found nearby.');
  }
})

const foundItem = async (userId: string, data: DowseItemDoc, hiddenItem: string) => {
  // Check if the user has already gotten this item
  const item = data.item
  const userRef = db.collection('users').doc(userId)

  return await db.runTransaction(async (t) => {
    const user = await t.get(userRef)
    const {items, hiddenItemsFound} = user.data();
    if (hiddenItemsFound && hiddenItemsFound.includes(hiddenItem)) {
      throw new functions.https.HttpsError('already-exists', 
        'There was something here before, but you have picked it up.');
    } else {
      hiddenItemsFound.push(hiddenItem);
      items[item] = !items[item] ? 1 : items[item] + 1;
      await t.update(userRef, {
        hiddenItemsFound,
        items
      })
      console.log(item);
      const url = Sprite.item(item)
      return {
        html: `You found a ${item}! The ${item} was placed in your bag.<br>
          <img src="${url}" title="${item}" />`
      }
    }
  })
}

const foundEgg = async (userId: string, data: DowseEggDoc, hiddenItem: string) => {
  // Check if the user has already gotten this Pokemon
  const userRef = db.collection('users').doc(userId)
  let egg = data.egg

  return await db.runTransaction(async (t) => {
    const user = await t.get(userRef)
    const {hiddenItemsFound} = user.data()
    if (SHINY_LIST.includes(egg) && Math.random() < SHINY_RATE(hiddenItemsFound)) {
      // It is shiny!!
      const badge = Badge.toBadge(pokemon)
      badge.shiny = true
      egg = Badge.toString(badge)
    }
  
    let eggs = []
    if (user.data().eggs && Array.isArray(user.data().eggs)) {
      eggs = user.data().eggs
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
    await t.update(userRef, {
      eggs,
      hiddenItemsFound
    })
    console.log(egg);
    return {
      html: `You found an egg! You carefully picked up the egg.<br>
        <img src="${Sprite.EGG}" title="Egg" />`
    }
  })
}

const foundPokemon = async (userId: string, data: DowsePokemonDoc, hiddenItem: string) => {
  // Check if the user has already gotten this Pokemon
  const userRef = db.collection('users').doc(userId)
  let pokemon = data.encounter

  return db.runTransaction(async (t) => {
    const user = await t.get(userRef)
    const {hiddenItemsFound, items, lastPokeball, location} = user.data();
    const currentBadges = user.data().currentBadges.map(badge => Badge.toSimpleString(badge))
    const userJoin = new Date(lastPokeball._seconds * 1000)
    const locationDoc = (await (async () => {
      if (location) {
        return (await db.collection('locations').doc(location).get()).data()
      }
      return (await db.collection('locations').doc('US-MTV').get()).data()
    })()).data()

    // Conditional capture
    if (hiddenItem === MEWTWO) {
      const cap = captureMewtwo(userJoin, currentBadges, userId)
      if (cap) { return cap }
    } else if (hiddenItem === MEW) {
      const cap = captureMew(userJoin, currentBadges, hiddenItemsFound)
      if (cap) { return cap }
    } else if (hiddenItem === LUGIA) {
      const cap = captureLugiaHoOh(userJoin, 'Lugia', hiddenItemsFound, user.data())
      if (cap) { return cap }
    } else if (hiddenItem === HO_OH) {
      const cap = captureLugiaHoOh(userJoin, 'HoOh', hiddenItemsFound, user.data())
      if (cap) { return cap }
    } else if (hiddenItem === GS_BALL) {
      const cap = captureCelebi(userJoin, currentBadges, items)
      if (cap) { return cap }
    } else if (magnetTrainIds()[hiddenItem]) {
      const cap = captureMagnetTrainPass(hiddenItem, hiddenItemsFound, items)
      if (cap) { return cap }
    } else if (sudowoodoArray().includes(hiddenItem)) {
      const cap = captureSudowoodo(hiddenItemsFound)
      if (cap) { return cap }
    } else if (kecleonArray().includes(hiddenItem)) {
      const cap = captureKecleon(hiddenItemsFound)
      if (cap) { return cap }
    } else if (hiddenItem === Q.GROUDON) {
      const cap = captureGroudon(userJoin, currentBadges, hiddenItemsFound, locationDoc)
      if (cap) { return cap }
    } else if (hiddenItem === Q.KYOGRE) {
      const cap = captureKyogre(userJoin, currentBadges, hiddenItemsFound, locationDoc)
      if (cap) { return cap }
    } else if (hiddenItem === Q.RAYQUAZA) {
      const cap = captureRayquaza(userJoin, currentBadges, hiddenItemsFound, locationDoc)
      if (cap) { return cap }
    } else if (hiddenItem === Q.JIRACHI) {
      const cap = captureJirachi(userJoin, [], currentBadges)
      if (cap) { return cap }
    } else if (hiddenItem === Q.DEOXYS) {
      const cap = captureDeoxys(userJoin, [], currentBadges)
      if (cap) { return cap }
    } else if (hiddenItem === Q.DEOXYS_ATK) {
      const cap = captureDeoxys(userJoin, [], currentBadges)
      if (cap) { return cap }
    } else if (hiddenItem === Q.DEOXYS_DEF) {
      const cap = captureDeoxys(userJoin, [], currentBadges)
      if (cap) { return cap }
    } else if (hiddenItem === Q.DEOXYS_SPE) {
      const cap = captureDeoxys(userJoin, [], currentBadges)
      if (cap) { return cap }
    } else if (hiddenItem === Q.REGICE) {
      const cap = captureRegice(userJoin, currentBadges, items, locationDoc)
      if (cap) { return cap }
    } else if (hiddenItem === Q.REGIROCK) {
      const cap = captureRegirock(userJoin, currentBadges, items, locationDoc)
      if (cap) { return cap }
    } else if (hiddenItem === Q.REGISTEEL) {
      const cap = captureRegisteel(userJoin, currentBadges, items, locationDoc)
      if (cap) { return cap }
    }

    if (hiddenItemsFound.includes(hiddenItem)) {
      throw new functions.https.HttpsError('already-exists', 
        'You return to the area. You spot the footprints where the Pokemon once was.');
    } else {
      if (SHINY_LIST.includes(pokemon) && Math.random() < SHINY_RATE(hiddenItemsFound)) {
        // It is shiny!!
        const badge = Badge.toBadge(pokemon)
        badge.shiny = true
        pokemon = Badge.toString(badge)
      }
      currentBadges.push(pokemon)
      hiddenItemsFound.push(hiddenItem)
      // Perform DB transaction
      await t.update(userRef, {
        currentBadges,
        hiddenItemsFound,
        items
      })
      const {species} = Pkmn.get(pokemon)
      console.log(pokemon)

      // Come up with a nice visual to show the player
      const url = Sprite.pkmn(pokemon)
      if (hiddenItem === MEWTWO) {
        // Mewtwo
        return {
          html: `<img src="${Sprite.badge('potw-mail-mewtwo')}" /><br>` +
            `<img src="${Sprite.pkmn('potw-150')}" /><br>` +
            `Mewtwo has appeared in front of you. It seems intrigued by you.`
        }
      }
      if (hiddenItem === MEW) {
        // Mew
        return {
          html: `<img src="${Sprite.pkmn('potw-151')}" /><br>` + 
          'The truck is pushed out of the way and a small creature begins to float ' +
            'in the air. It seems to be in a good mood.'
        }
      }
      if (hiddenItem === LUGIA) {
        return {
          html: `<img src="${Sprite.pkmn('potw-249')}" /><br>` + 
          'A gust of wind blows past you, and you look up to find the source. ' +
            'The creature that dropped the silvery wing sees you, ' +
            'and you can tell it senses your strength.'
        }
      }
      if (hiddenItem === HO_OH) {
        return {
          html: `<img src="${Sprite.pkmn('potw-250')}" /><br>` + 
          'You see a shadow as a large being flies above a rainbow. It turns around and returns ' +
            'to look at you. It seems to be impressed by you.'
        }
      }
      if (hiddenItem === GS_BALL) {
        return {
          html: `<img src="${Sprite.pkmn('potw-251')}" /><br>` + 
          'The gold and silver ball is placed neatly in the center of the shrine you have built. ' +
            'Suddenly a ' +
            'burst of light flashes in front of you. You see a small Pokemon circle around the ' +
            'shrine and land on top. It seems to appreciate your handiwork.'
        }
      }
      if (hiddenItem === Q.GROUDON) {
        return {
          html: `TODO`
        }
      }
      if (DITTOS[hiddenItem]) {
        const disguise = DITTOS[hiddenItem]
        return {
          html: `<img src="${Sprite.pkmn('potw-132')}" /><br>` +
          `The ${disguise} turned out to be a Ditto! It appears to enjoy playing with you.`
        }
      }
      if (magnetTrainIds()[hiddenItem]) {
        const item = magnetTrainIds()[hiddenItem].itemGift
        const itemLabel = ITEMS[item].label
        return {
          html: `You found a wild ${species}! Looks like it wants to stay with you.<br>
            <img src="${url}" title="${species}" /><br>
            It is holding a <strong>${itemLabel}</strong>`
        }
      }
      return {
        html: `You found a wild ${species}! Looks like it wants to stay with you.<br>
          <img src="${url}" title="${species}" />`
      }
    }
  })
}

interface RadioQuestion {
  question: string,
  answer: string,
  options: string[]
}


import { haircutBrosArray, radioQuizHiddenIds, radioQuizQuestions } from './game-config'
import { SHINY_LIST } from './shiny';
import { Badge } from './badge';
import { ITEMS } from './items-list'
import { captureKyogre, captureGroudon, captureRayquaza, captureJirachi, captureDeoxys, captureRegice, captureRegirock, captureRegisteel } from './secret-quests'
import { Quagsire } from './type-pokemon'

const foundHiddenItem = async (userId: string, hiddenItem: string) => {
  console.log('Found hidden item', hiddenItem)
  // Check if the user has already gotten this Pokemon
  const userRef = db.collection('users').doc(userId)
  return await db.runTransaction(async (t) => {
    const user = await t.get(userRef)
    const {hiddenItemsFound} = user.data()

    if (hiddenItemsFound.includes(hiddenItem)) {
      throw new functions.https.HttpsError('already-exists', 'There is nothing else here.')
    } else {
      hiddenItemsFound.push(hiddenItem);
      // Pokedoll
      if (hiddenItem === POKEDOLL) {
        // Also add magnet train pass
        hiddenItemsFound.push(MAGNETTRAIN_PASS)
      } else if (haircutBrosArray().includes(hiddenItem)) {
        return await runHaircutShop(t, user, hiddenItem)
      } else if (radioQuizHiddenIds().includes(hiddenItem)) {
        return await runRadioQuiz(hiddenItem)
      }
      await t.update(userRef, {
        hiddenItemsFound
      })
      // Get HTML from database
      const hiddenDoc = await db.collection('hiddenItems').doc(hiddenItem).get()
      const {image, text} = hiddenDoc.data()
      return {
        html: `<img src="${image}" /><br>${text}`
      }
    }
  })
}

const oneWeekAgo = new Date(new Date().getTime() - 1000 * 60 * 60 * 24 * 7)

export interface OptCapt {
  html: string
}

export function captureMewtwo(join: Date, badges: string[], userId: string): OptCapt | void {
  if (join > oneWeekAgo) {
    console.error(`User ID ${userId} is trying to get Mewtwo but is a noob.`)
    return {
      html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
    }
  }
  if (!badges.includes('potw-095')) {
    return {
      html: 'Have you battled the Gym Leader Brock? He has a powerful <b>Onix</b>.'
    }
  }
  if (!badges.includes('potw-121')) {
    return {
      html: 'Have you battled the Gym Leader Misty? She has a strong <b>Starmie</b>.'
    }
  }
  if (!badges.includes('potw-026')) {
    return {
      html: 'Have you battled the Gym Leader Lt. Surge? He has a capable <b>Raichu</b>.'
    }
  }
  if (!badges.includes('potw-045')) {
    return {
      html: 'Have you battled the Gym Leader Erika? She has an intimidating <b>Vileplume</b>.'
    }
  }
}

function captureMew(join: Date, badges: string[], hiddenItems: string[]): OptCapt | void {
  // Mew
  if (join > oneWeekAgo) {
    return {
      html: 'There is a truck.'
    }
  }
  if (!badges.includes('potw-068')) {
    return {
      html: 'There is a truck. It is too heavy to move. If only you had a ' +
        'strong Pokemon that could use its Strength...'
    }
  }
  if (!hiddenItems.includes(MEWTWO) || !hiddenItems.includes(BEAD_MAIL) ||
      !hiddenItems.includes(DREAM_MAIL) || !hiddenItems.includes(FAB_MAIL)) {
    // You have not unlocked Mew yet.
    return {
      html: 'The truck was pushed forward. There is nothing under the truck.'
    }
  }
}

function captureMagnetTrainPass(id: string, hiddenItems: string[], items: {[key:string]: number}): OptCapt | void {
  // Pokedoll/Magnet train pass
  if (!hiddenItems.includes(POKEDOLL)) {
    // You do not have the train pass
    return {
      html: 'You do not have a ticket to board the train.'
    }
  }
  const {itemGift} = magnetTrainIds()[id]
  if (items[itemGift]) {
    items[itemGift]++
  } else {
    items[itemGift] = 1
  }
}

function captureSudowoodo(hiddenItems: string[]): OptCapt | void {
  // Sudowoodo & squirt bottle
  if (!hiddenItems.includes(SQUIRTBOTTLE)) {
    // You do not have a squirt bottle
    return {
      html: `<img src="${Sprite.badge('potw-encounter-weirdtree')}" /><br>` +
        'You see a tree in front of you.'
    }
  }
}

function captureKecleon(hiddenItems: string[]): OptCapt | void {
  // Kecleon & devon scope
  if (!hiddenItems.includes(DEVONSCOPE)) {
    // You do not have a devon scope
    return {
      html: `<img src="${Sprite.badge('potw-encounter-nothing')}" /><br>` +
        'You see nothing front of you. It is blocking your path.'
    }
  }
}

function captureLugiaHoOh(join: Date, which: 'Lugia' | 'HoOh', hiddenItems: string[], userData: any): OptCapt | void {
  const msgMap = {
    Lugia: 'You pick up the wing. It has a metallic look. You can sense it came from something ' +
      `mysterious, although it doesn't seem to think you're very strong.`,
    HoOh: 'You pick up the feather. It has a magnificient glow. You know it was dropped by a ' +
      'strong Pokemon. However, it seems to be ignoring you.'
  }
  const humilityMap = {
    Lugia: 'You feel a powerful being hovering above you. It seems intrigued by you, but sees you as ' +
      'overconfident.',
    HoOh: 'You notice a large presence flying in front of you. It looks with some interest, but ' +
      'does not know whether you are humble.'
  }

  if (join > oneWeekAgo) {
    return {
      html: msgMap[which]
    }
  }

  if (!userData.battleStadiumRecord) {
    return { html: msgMap[which] }
  }

  // Check battle stadium record, with two tiers depending on which you get first
  if ((which === 'Lugia' && hiddenItems.includes(HO_OH)) ||
      (which === 'HoOh' && hiddenItems.includes(LUGIA))) {
    // Tier 2 - 18 wins
    if (userData.battleStadiumRecord[1] < 18) {
      return { html: msgMap[which] }
    }
  } else {
    // Tier 1 - 6 wins
    if (userData.battleStadiumRecord[1] < 6) {
      return { html: msgMap[which] }
    }
  }

  if (userData.battleStadiumRecord[2] < 1) {
    // Be humble. Lose once.
    return { html: humilityMap[which] }
  }
}

function captureCelebi(join: Date, currentBadges: string[], items: {[key: string]: number}): OptCapt | void {
  if (join > oneWeekAgo) {
    return {
      html: 'You want to craft something, but you do not know how. ' +
        'You may need to visit a library and read for a while.'
    }
  }

  // Check that we have a Farfetch'd
  if (!currentBadges.includes('potw-083')) {
    return {
      html: 'You want to build something out of wood, but you will need some help cutting down trees.'
    }
  }

  // Check that we have a Heracross, proxy for headbutting
  if (!currentBadges.includes('potw-214')) {
    return {
      html: 'As you approach the trees, you hear something buzzing inside. You should probably find ' +
        'out what is hiding in the trees.'
    }
  }

  // Check that we have caught Apricorn-exclusive Pokemon
  if (!currentBadges.includes('potw-189') || !currentBadges.includes('potw-176') ||
      !currentBadges.includes('potw-247') || !currentBadges.includes('potw-180') ||
      !currentBadges.includes('potw-241') || !currentBadges.includes('potw-170') ||
      !currentBadges.includes('potw-211') || !currentBadges.includes('potw-198')) {
    return {
      html: 'The tree dropped several apricorns. These may be good to turn into Pokeballs.'
    }
  }

  // Check that we have Yanma, proxy for bug catching
  if (!currentBadges.includes('potw-193')) {
    return {
      html: 'You take a step back. You have finished the woodwork on your shrine. It is a good ' +
        'time to take a break. The park is close.'
    }
  }

  // Check that we have a bigmushroom
  if (!items.bigmushroom || items.bigmushroom <= 0) {
    return {
      html: 'Your shrine looks good, but a bit sparse. It may be good to add a decoration to ' +
        'give it more of a forest-y aesthetic.'
    }
  }
  
  // Check that we have charcoal
  if (!items.charcoal || items.charcoal <= 0) {
    return {
      html: 'You are happy with how the shrine looks. You shiver. It is getting pretty cold. You ' +
        'should find some way to keep warm.'
    }
  }
}

async function runHaircutShop(t: FirebaseFirestore.Transaction, 
    user: FirebaseFirestore.DocumentSnapshot, hiddenItem: string): Promise<OptCapt> {
  const {hiddenItemsFound, items} = user.data()
  hiddenItemsFound.push(hiddenItem)
  const dayOfWeek = new Date().getDay()

  // Sunday, Wednesday, Friday
  if (dayOfWeek === 0 || dayOfWeek === 3 || dayOfWeek === 5) {
    // Younger brother
    if (items['pomeg']) {
      items['pomeg']++
    } else {
      items['pomeg'] = 1
    }
    await t.update(user.ref, {
      hiddenItemsFound,
      items
    })
    return {
      html: `Take this <strong>Pomeg Berry</strong>. Your Pokemon will enjoy eating it, and` +
        ` it will increase your friendship.<br><br>` +
        `<img src="${Sprite.item('pomeg')}" />`
   }
   // Tuesday, Thursday, Saturday
  } else if (dayOfWeek === 2 || dayOfWeek === 4 || dayOfWeek === 6) {
    // Younger brother
    if (items['kelpsy']) {
      items['kelpsy']++
    } else {
      items['kelpsy'] = 1
    }
    await t.update(user.ref, {
      hiddenItemsFound,
      items
    })
    return {
      html: `Take this <strong>Kelpsy Berry</strong>. Your Pokemon will be delighted to eat it, and` +
        ` it will strengthen your bond together.<br><br>` +
        `<img src="${Sprite.item('kelpsy')}" />`
    }
  } else {
    // Monday
    return {
      html: 'The haircut shop is closed for the day.'
    }
  }
}

async function runRadioQuiz(hiddenItem: string) {
  const radioQuestions = await radioQuizQuestions()
  const questionId = Utils.randomItem(radioQuestions)
  const doc = await db.collection('radioQuiz').doc(questionId).get()
  const question = doc.data() as RadioQuestion

  return {
    id: questionId,
    hiddenItem,
    question: question.question,
    options: question.options
  }
}

exports.quest_donate = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {donations} = data
  if (!Number.isInteger(donations) || donations <= 0) {
    throw new functions.https.HttpsError('invalid-argument', 'Do not do this please')
  }

  // Get our global counter for *SHINY MEWTWO*
  const total = await db.runTransaction(async transaction => {
    const globalDoc = await transaction.get(db.collection('test').doc('global'))
    const user = await transaction.get(db.collection('users').doc(userId))
    const {items} = user.data()
    if (items.pokeball < donations) {
      throw new functions.https.HttpsError('invalid-argument', 'You are donating too much')
    }
    let {shinyMewtwo} = globalDoc.data()
    const total = GLOBAL_QUESTS[0].count
    if (shinyMewtwo > total) {
      throw new functions.https.HttpsError('invalid-argument', 'The goal has already been met!')
    }
    const toDonate = Math.min(total - shinyMewtwo, donations)
    items.pokeball -= toDonate
    shinyMewtwo += toDonate
    transaction.update(globalDoc.ref, {shinyMewtwo})
    transaction.update(user.ref, {items})
    return shinyMewtwo
  })

  return {
    total
  }
})

exports.trainer_list = functions.https.onRequest(async (request, response) => {
  Utils.middleware(response)
  // const querySnapshot = await db.collection('users').get()
  // const usersRegistered = querySnapshot.docs.filter(doc => doc.id.indexOf('npc') === -1)

  response.status(200).send('Blocked')
})
