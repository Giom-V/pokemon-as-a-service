import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import {
  SQUIRTBOTTLE,
  DEVONSCOPE,
  POKEDOLL,
  MAGNETTRAIN_PASS,
  DITTOS,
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
import { haircutBrosArray, radioQuizHiddenIds, radioQuizQuestions } from './game-config'
import { SHINY_LIST } from './shiny';
import { Badge } from './badge';
import { ITEMS } from './items-list'
import { captureKyogre, captureGroudon, captureRayquaza, captureJirachi, captureDeoxys, captureRegice, captureRegirock, captureRegisteel } from './secret-quests'
import { LocationDoc, UserDoc } from './db-types'
import { ItemId } from './type-item'
import * as P from './type-pokemon'
import { captureMewtwo, PokemonQuestArgs, OptCapt, oneWeekAgo } from './dowsing-machine.utils'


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
  noShare?: boolean
  item: string
}

interface DowsePokemonDoc {
  active: boolean
  noShare?: boolean
  encounter: string
}

interface DowseEggDoc {
  active: boolean
  noShare?: boolean
  egg: string
}

exports.dowse = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {hiddenId} = data
  console.info(`Hidden Id ${hiddenId}`)
  await gameConfigLoad()

  const doc = await db.collection('hiddenItems').doc(hiddenId.replace('?', '')).get()
  if (doc.exists) {
    const hiddenItem = doc.id;
    const data = doc.data() as DowseItemDoc | DowsePokemonDoc | DowseEggDoc
    if (!data.active) {
      throw new functions.https.HttpsError('failed-precondition', 'There is nothing here.');
    }
    if (data.noShare) {
      throw new functions.https.HttpsError('failed-precondition', 'There is nothing here.');
    }
    try {
      if (data['item']) {
        return await foundItem(userId, data as DowseItemDoc, hiddenItem);
      } else if (data['egg']) {
        return await foundEgg(userId, data as DowseEggDoc, hiddenItem);
      } else if (data['encounter']) {
        return await foundPokemon(userId, data as DowsePokemonDoc, hiddenItem);
      } else {
        return await foundHiddenItem(userId, hiddenItem);
      }
    } catch (e) {
      return {
        html: `Error: ${e}`
      }
    }
  } else {
    console.error('Hidden ID doc', hiddenId, 'does not exist')
    throw new functions.https.HttpsError('not-found', 'Nothing was found nearby.');
  }
})

const foundItem = async (userId: string, data: DowseItemDoc, hiddenItem: string) => {
  // Check if the user has already gotten this item
  const item = data.item as ItemId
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
      const badge = Badge.toBadge(egg)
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

export const LEGENDARY_QUESTS = {
  [Q.MEWTWO]: captureMewtwo,
  [Q.MEW]: captureMew,
  [Q.LUGIA]: captureLugia,
  [Q.HO_OH]: captureHoOh,
  [Q.GS_BALL]: captureCelebi,
  [Q.KYOGRE]: captureKyogre,
  [Q.GROUDON]: captureGroudon,
  [Q.RAYQUAZA]: captureRayquaza,
  [Q.REGIROCK]: captureRegirock,
  [Q.REGICE]: captureRegice,
  [Q.REGISTEEL]: captureRegisteel,
  [Q.JIRACHI]: captureJirachi,
  [Q.DEOXYS]: captureDeoxys,
  [Q.DEOXYS_ATK]: captureDeoxys,
  [Q.DEOXYS_DEF]: captureDeoxys,
  [Q.DEOXYS_SPE]: captureDeoxys,
}

const foundPokemon = async (userId: string, data: DowsePokemonDoc, hiddenItem: string) => {
  // Check if the user has already gotten this Pokemon
  const userRef = db.collection('users').doc(userId)
  let pokemon = data.encounter as P.BadgeId

  const encounteredPokemon = Pkmn.get(pokemon)
  if (!encounteredPokemon) {
    throw new functions.https.HttpsError('not-found',
      `There is something here that should be a Pokemon but is not: ${pokemon}`)
  }

  const transactionResult = await db.runTransaction(async (t) => {
    const user = await t.get(userRef)
    const {
      currentBadges, hiddenItemsFound, items,
      lastPokeball, location, battleStadiumRecord,
      researchCompleted, raidRecord,
    } = user.data()

    if (hiddenItemsFound.includes(hiddenItem)) {
      throw new functions.https.HttpsError('already-exists', 
        'You return to the area. You spot the footprints where the Pokemon once was.');
    } 

    const userJoin = (() => {
      if (lastPokeball.toMillis) {
        return lastPokeball.toMillis()
      }
      console.info('lastPokeball not a timestamp', lastPokeball)
      return lastPokeball
    })()
    const locationDoc = await (async () => {
      if (location) {
        return (await db.collection('locations').doc(location).get()).data()
      }
      return (await db.collection('locations').doc('US-MTV').get()).data()
    })() as LocationDoc

    const questArgs: PokemonQuestArgs = {
      userJoinedDate: userJoin,
      location: locationDoc,
      currentBadges,
      items,
      hiddenItemsFound,
      battleStadiumRecord,
      id: hiddenItem,
      researchCompleted,
      raidRecord,
    }

    // Conditional capture
    if (hiddenItem in LEGENDARY_QUESTS) {
      const cap = await LEGENDARY_QUESTS[hiddenItem](questArgs)
      if (cap) { return cap }
    } else if (magnetTrainIds()[hiddenItem]) {
      const cap = captureMagnetTrainPass(questArgs, items)
      if (cap) { return cap }
    } else if (sudowoodoArray().includes(hiddenItem)) {
      const cap = captureSudowoodo(hiddenItemsFound)
      if (cap) { return cap }
    } else if (kecleonArray().includes(hiddenItem)) {
      const cap = captureKecleon(hiddenItemsFound)
      if (cap) { return cap }
    }

    if (SHINY_LIST.includes(pokemon) && Math.random() < SHINY_RATE(hiddenItemsFound)) {
      // It is shiny!!
      const badge = Badge.toBadge(pokemon)
      badge.shiny = true
      pokemon = Badge.toString(badge) as P.BadgeId
    }
    currentBadges.push(pokemon)
    hiddenItemsFound.push(hiddenItem)
    // Perform DB transaction
    await t.update(userRef, {
      currentBadges,
      hiddenItemsFound,
      items
    })
  }) as OptCapt | undefined

  if (transactionResult !== undefined) {
    console.info('Transaction result', transactionResult)
    return transactionResult // OptCapt value directly
  }

  const {species} = encounteredPokemon
  console.log(pokemon)

  // Come up with a nice visual to show the player
  const url = Sprite.pkmn(pokemon)
  if (hiddenItem === Q.MEWTWO) {
    // Mewtwo
    return {
      html: `<img src="${Sprite.badge('potw-mail-mewtwo')}" /><br>` +
        `<img src="${Sprite.pkmn('potw-150')}" /><br>` +
        `Mewtwo has appeared in front of you. It seems intrigued by you.`
    }
  }

  if (hiddenItem === Q.MEW) {
    // Mew
    return {
      html: `<img src="${Sprite.pkmn('potw-151')}" /><br>` + 
      'The truck is pushed out of the way and a small creature begins to float ' +
        'in the air. It seems to be in a good mood.'
    }
  }

  if (hiddenItem === Q.LUGIA) {
    return {
      html: `<img src="${Sprite.pkmn('potw-249')}" /><br>` + 
      'A gust of wind blows past you, and you look up to find the source. ' +
        'The creature that dropped the silvery wing sees you, ' +
        'and you can tell it senses your strength.'
    }
  }

  if (hiddenItem === Q.HO_OH) {
    return {
      html: `<img src="${Sprite.pkmn('potw-250')}" /><br>` + 
      'You see a shadow as a large being flies above a rainbow. It turns around and returns ' +
        'to look at you. It seems to be impressed by you.'
    }
  }

  if (hiddenItem === Q.GS_BALL) {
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
      html: `<img src="${Sprite.pkmn(P.Groudon)}" /><br>
        A giant beast emerges from the volcanic lava and appears attracted
        to the ruby luster of the Red Orb.`
    }
  }

  if (hiddenItem === Q.KYOGRE) {
    return {
      html: `<img src="${Sprite.pkmn(P.Kyogre)}" /><br>
        A large creature emerges from the raging sea and appears attracted
        to the sapphire glow of the Blue Orb.`
    }
  }

  if (hiddenItem === Q.RAYQUAZA) {
    return {
      html: `<img src="${Sprite.pkmn(P.Rayquaza)}" /><br>
        From the peak of Sky Pillar you see a dragon descending to meet you.
        As it hovers above you, you can feel its breath. It seems drawn to you.`
    }
  }

  if (hiddenItem === Q.JIRACHI) {
    return {
      html: `<img src="${Sprite.pkmn(P.Jirachi)}" /><br>
        A shooting star flies overhead. As you begin to make a wish, it stops
        and descends in front of you. The star unfurls itself to reveal a small
        being with its three eyes closed. It wakes up and stares at you quietly.`
    }
  }

  if (hiddenItem === Q.DEOXYS) {
    return {
      html: `<img src="${Sprite.pkmn(P.Deoxys)}" /><br>
        A burst of light shoots out of the meteorite and a lifeform assembles itself.
        It looks around at its surroundings with an air of curiosity. It seems to find you
        to be the most curious.`
    }
  }

  if (hiddenItem === Q.DEOXYS_ATK) {
    return {
      html: `<img src="${Sprite.pkmn(P.Deoxys_Attack)}" /><br>
        Through the chaos of its attacks, it stops when it spots you. The
        lifeform appears to be intimidated by you, and it calms down.`
    }
  }

  if (hiddenItem === Q.DEOXYS_DEF) {
    return {
      html: `<img src="${Sprite.pkmn(P.Deoxys_Defense)}" /><br>
        The lifeform's barriers seem impenetrable. Yet, when it sees you nearby,
        the barriers go away and it seems to await your response.`
    }
  }

  if (hiddenItem === Q.DEOXYS_SPE) {
    return {
      html: `<img src="${Sprite.pkmn(P.Deoxys_Speed)}" /><br>
        While others search far and wide for the missing lifeform, it appears to
        have retreated into the meteorite. It reforms as it detects your presence.`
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

  console.info('Base case, finding wild', species)
  return {
    html: `You found a wild ${species}! Looks like it wants to stay with you.<br>
      <img src="${url}" title="${species}" />`
  }
}

interface RadioQuestion {
  question: string,
  answer: string,
  options: string[]
}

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

function captureMew(quest: PokemonQuestArgs): OptCapt | void {
  const {userJoinedDate, hiddenItemsFound, currentBadges} = quest
  // Mew
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: 'There is a truck.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Machamp)) {
    return {
      html: 'There is a truck. It is too heavy to move. If only you had a ' +
        'strong Pokemon that could use its Strength...'
    }
  }
  if (!hiddenItemsFound.includes(Q.MEWTWO) || !hiddenItemsFound.includes(Q.BEAD_MAIL) ||
      !hiddenItemsFound.includes(Q.DREAM_MAIL) || !hiddenItemsFound.includes(Q.FAB_MAIL)) {
    // You have not unlocked Mew yet.
    return {
      html: 'The truck was pushed forward. There is nothing under the truck.'
    }
  }
}

function captureMagnetTrainPass(quest: PokemonQuestArgs, items: {[item in ItemId]: number}): OptCapt | void {
  const {hiddenItemsFound, id} = quest
  // Pokedoll/Magnet train pass
  if (!hiddenItemsFound.includes(POKEDOLL)) {
    // You do not have the train pass
    return {
      html: 'You do not have a ticket to board the train.'
    }
  }
  const {itemGift} = magnetTrainIds()[id] as {itemGift: ItemId}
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

function captureLugia(quest: PokemonQuestArgs) {
  return captureLugiaHoOh(quest, 'Lugia')
}

function captureHoOh(quest: PokemonQuestArgs) {
  return captureLugiaHoOh(quest, 'HoOh')
}

function captureLugiaHoOh(quest: PokemonQuestArgs, which: 'Lugia' | 'HoOh'): OptCapt | void {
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

  const {userJoinedDate, battleStadiumRecord, hiddenItemsFound} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: msgMap[which]
    }
  }

  if (!battleStadiumRecord) {
    return { html: msgMap[which] }
  }

  // Check battle stadium record, with two tiers depending on which you get first
  if ((which === 'Lugia' && hiddenItemsFound.includes(Q.HO_OH)) ||
      (which === 'HoOh' && hiddenItemsFound.includes(Q.LUGIA))) {
    // Tier 2 - 18 wins
    if (battleStadiumRecord[1] < 18) {
      return { html: msgMap[which] }
    }
  } else {
    // Tier 1 - 6 wins
    if (battleStadiumRecord[1] < 6) {
      return { html: msgMap[which] }
    }
  }

  if (battleStadiumRecord[2] < 1) {
    // Be humble. Lose once.
    return { html: humilityMap[which] }
  }
}

function captureCelebi(quest: PokemonQuestArgs): OptCapt | void {
  const {userJoinedDate, currentBadges, items} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: 'You want to craft something, but you do not know how. ' +
        'You may need to visit a library and read for a while.'
    }
  }

  // Check that we have a Farfetch'd
  if (!Badge.containsExactSpecies(currentBadges, P.Farfetchd)) {
    return {
      html: 'You want to build something out of wood, but you will need some help cutting down trees.'
    }
  }

  // Check that we have a Heracross, proxy for headbutting
  if (!Badge.containsExactSpecies(currentBadges, P.Heracross)) {
    return {
      html: 'As you approach the trees, you hear something buzzing inside. You should probably find ' +
        'out what is hiding in the trees.'
    }
  }

  // Check that we have caught Apricorn-exclusive Pokemon
  if (!Badge.containsExactSpecies(currentBadges, P.Jumpluff) ||
      !Badge.containsExactSpecies(currentBadges, P.Togetic) ||
      !Badge.containsExactSpecies(currentBadges, P.Pupitar) ||
      !Badge.containsExactSpecies(currentBadges, P.Flaaffy) ||
      !Badge.containsExactSpecies(currentBadges, P.Miltank) ||
      !Badge.containsExactSpecies(currentBadges, P.Chinchou) ||
      !Badge.containsExactSpecies(currentBadges, P.Qwilfish) ||
      !Badge.containsExactSpecies(currentBadges, P.Murkrow)
  ) {
    return {
      html: 'The tree dropped several apricorns. These may be good to turn into Pokeballs.'
    }
  }

  // Check that we have Yanma, proxy for bug catching
  if (!Badge.containsExactSpecies(currentBadges, P.Yanma)) {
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
    let {shinyMew} = globalDoc.data()
    const total = GLOBAL_QUESTS[0].count
    if (shinyMew > total) {
      throw new functions.https.HttpsError('invalid-argument', 'The goal has already been met!')
    }
    const toDonate = Math.min(total - shinyMew, donations)
    items.pokeball -= toDonate
    shinyMew += toDonate
    transaction.update(globalDoc.ref, {shinyMew})
    transaction.update(user.ref, {items})
    return shinyMew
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
