import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge } from './badge';
import * as Utils from './utils';
import * as Sprite from './sprites';
import { ENCOUNTERS, SHINY_RATE, HOLD_ITEMS_5, HOLD_ITEMS_15, } from './encounter'
import { UserDoc, ReleasedDoc } from './db-types';
import { gameConfigLoad } from './game-config';
import { SHINY_LIST } from './shiny';
import * as Pkmn from './pokemon'
import { BadgeId } from './type-pokemon';
import * as P from './type-pokemon'
import { accomodateResearch } from './research-quests';
import { ItemId } from './type-item';
import { getLocation } from './location';
import { ITEMS } from './items-list';
import { awardItem, calculateNetWorth } from './users.utils';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;
const HOLD_ITEM_POKEBALL = 0.005 // 0.5%
interface Egg {
  species: string,
  laid?: number,
  hatch?: number,
}

// Gotta remove the egg, gotta add a new badge
exports.hatch = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {key} = data
  let status = 'You do not have this egg.'
  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist.');
  }
  return await db.runTransaction(async transaction => {
    const doc = await transaction.get(db.collection('users').doc(userId))
    const {eggs, currentBadges} = doc.data();

    for (let i = 0; i < eggs.length; i++) {
      const egg: Egg = eggs[i]
      if (egg.species != key) continue
      if (egg.laid) {
        const eggDuration = 60 * 60 * 24 * 7; // 1 WEEK
        const age = Math.floor((new Date().getTime()/1000) - egg.laid);
        if (age < eggDuration) {
          status = 'The egg is not moving much.'
          continue
        }
      } else if (egg.hatch) {
        if (Math.floor((new Date().getTime()/1000)) < egg.hatch) {
          status = 'The egg is not moving much.'
          continue
        }
      }
    
      eggs.splice(i, 1)
      currentBadges.push(egg.species)
      await transaction.update(doc.ref, { eggs, currentBadges })

      // Add an item to the items-history collection for stats
      await db.collection('items-history').add({
        userId,
        item: 'incubator',
        target: egg.species,
        timestamp: FieldValue.serverTimestamp()
      })

      return {
        species: egg.species,
      }
    }
    throw new functions.https.HttpsError('failed-precondition', status);
  })
});

exports.shiny_metadata = functions.https.onCall(async (_, __) => {
  const shinyDoc = await db.collection('test').doc('shiny').get()
  const {avgDex} = shinyDoc.data()
  const count = SHINY_LIST.length
  return { avgDex, count }
})

interface FunctionThrowData {pokeball: ItemId, duplicates: boolean}
exports.throw = functions.https.onCall(async (data: FunctionThrowData, context) => {
  const userId = context.auth.uid
  const {pokeball, duplicates} = data
  await gameConfigLoad()
  let currentBadges;
  let items;
  // Get encounter table
  const group = ENCOUNTERS[pokeball]
  if (!group) {
    throw new functions.https.HttpsError('invalid-argument',
      `Category of Pokémon ${pokeball} is invalid`);
  }
  const {selectedPokemon, holdItem, userWorth} = await db.runTransaction(async (transaction) => {
    const doc = await transaction.get(db.collection('users').doc(userId))
    if (!doc.exists) {
      throw new functions.https.HttpsError('invalid-argument',
        'User does not exist');
    }
    const user = doc.data() as UserDoc
    currentBadges = user.currentBadges
    items = user.items
    const hiddenItemsFound = user.hiddenItemsFound
  
    if (!items[pokeball] || items[pokeball] <= 0) {
      console.error('No Poké Balls found');
      throw new functions.https.HttpsError('out-of-range',
        'No Poké Balls found');
    }
    // Check that the player has not captured too many Pokémon.
    // If they exceed the 1MB doc limit, bad things can happen.
    if (duplicates && JSON.stringify(user).length > 500 * 1024) {
      throw new functions.https.HttpsError('out-of-range',
        'You have caught so many Pokémon, we are worried about them becoming endangered!')
    }
  
    const location = await (async () => {
      if (user.location) {
        return await getLocation(user.location)
      }
      return undefined
    })()
    const now = new Date()
    const encounter = group(user, now, location)
  
    // Only make available Pokémon that the player does not currently have
    const simpleBadges = currentBadges.map(badgeId => {
      const badge = Badge.toBadge(badgeId)
      badge.gender = '' // Staravia-F -> Staravia
      return Badge.toString(badge)
    })
    const availablePokemon = duplicates ?
      encounter.list :
      encounter.list.filter(i => !simpleBadges.includes(i))
  
    if (availablePokemon.length === 0) {
      throw new functions.https.HttpsError('out-of-range',
        'Cannot find any Pokémon. Looks like you have caught them all.');
    }
  
    let selectedPokemon = availablePokemon[Math.floor(Math.random() * availablePokemon.length)];
    if (!selectedPokemon) {
      throw new functions.https.HttpsError('internal',
        'Selected Pokémon does not exist'); 
    }
    const guaranteedItem = encounter.guaranteedItem(selectedPokemon, now, location)
    // Shiny checker
    const shiny = SHINY_RATE(hiddenItemsFound) *
      // Diamond Dust special encounters
      (location && location.forecast === 'Diamond Dust' ? 3 : 1) *
      encounter.shinyMultipler // Some balls may have a higher shiny rate

    const badge = Badge.toBadge(selectedPokemon)
    if (SHINY_LIST.includes(selectedPokemon) && Math.random() < shiny) {
      // Oh wow it's a shiny!
      badge.shiny = true
    }
    if (Pkmn.get(selectedPokemon).gender) {
      // Give them a random gender if possible
      badge.gender = Utils.randomItem(Pkmn.get(selectedPokemon).gender)
    }
    selectedPokemon = Badge.toString(badge) as BadgeId
  
    // Add to database
    console.log(`Adding ${selectedPokemon}`);
    currentBadges.push(selectedPokemon)
  
    // Remove current ball from inventory
    console.log(`Remove 1 ${pokeball}`);
    items[pokeball]--;
  
    // Check for random hidden items
    let holdItem = guaranteedItem // Preload with guaranteed item if available from conditional logic
    if (Math.random() < HOLD_ITEM_POKEBALL) {
      // Pickup a Poké Ball
      holdItem = 'pokeball'
    }
    // 5% chance to get a hold item
    if (HOLD_ITEMS_5[selectedPokemon] && Math.random() < 0.05  /* 5% */) {
      holdItem = HOLD_ITEMS_5[selectedPokemon]
    }
    // 15% chance to get a hold item
    if (HOLD_ITEMS_15[selectedPokemon] && Math.random() < 0.15 /* 15% */) {
      holdItem = HOLD_ITEMS_15[selectedPokemon]
    } 
    
    // Add to bag
    if (holdItem) {
      if (items[holdItem] && items[holdItem] < 1_000) {
        awardItem(user, holdItem as ItemId)
      } else if (!items[holdItem]) {
        awardItem(user, holdItem as ItemId)
      }
    }
 
    const {researchCurrent} = accomodateResearch(user, selectedPokemon, pokeball)

    await transaction.update(doc.ref, {
      currentBadges,
      items,
      researchCurrent,
    })
    const userWorth = calculateNetWorth(user)
    return {selectedPokemon, holdItem, userWorth}
  })
  
  const url = Sprite.pkmn(selectedPokemon)
  const details = await Utils.getPokemonDetails(selectedPokemon)
  let html = `<img src="${url}" /><br>
    You caught a wild ${details.species}!<br>`
  if (holdItem) {
    const label = ITEMS[holdItem].label
    html += `<br>It was holding a <strong>${label}</strong>! You placed it in your bag.<br><br>`
  }
  html += `${details.species} was sent to the PC!`
  const pokedex = `${details.species}'s information was added to the Pokédex:<br>
    <em>${details.pokedex}</em>
    `

  if (userWorth > 1_000_000) {
    // Are there certain players who are catching too much via scripts?
    // This may result in database transactions failing elsewhere due to
    // contention.
    // await Utils.delay(1000) // Add a second to each function call
    // Hopefully this will be sufficient in creating enough of a buffer
    // to allow database events elsewhere to proceed.
  }

  return {
    html, pokedex, selectedPokemon, duplicates, holdItem
  }
})

const MAX_LENGTH = 5
const THRESHOLD = 60000 // 1 min
export function checkScripting(releasedTimes) {
  if (releasedTimes && releasedTimes.length >= MAX_LENGTH) {
    const lastReleaseDate = new Date(releasedTimes[MAX_LENGTH - 1])
    const now = new Date()
    if ((lastReleaseDate.getTime() + 1000 * 60 * 60 * 24 * 7) < now.getTime()) {
      return false // This is at least a week old, let them slide
    }
    let avg = (releasedTimes[MAX_LENGTH - 1] - releasedTimes[0]) / (releasedTimes.length - 1)
    if (avg < THRESHOLD) {
      return true
    }
  }
  return false
}

export const RELEASE_ULTRA = [ 'potw-003', 'potw-006', 'potw-009', 'potw-012', 'potw-015', 'potw-018',  'potw-031',
  'potw-034', 'potw-065', 'potw-068', 'potw-071', 'potw-076', 'potw-094', 'potw-122', 'potw-123',
  'potw-124', 'potw-125', 'potw-126', 'potw-144', 'potw-145', 'potw-146', 'potw-148', 'potw-149',
  'potw-150', 'potw-151', 'potw-154', 'potw-157', 'potw-160', 'potw-181', 'potw-189', 'potw-242', 'potw-243',
  'potw-244', 'potw-245', 'potw-248', 'potw-249', 'potw-250', 'potw-251',
  P.Kingdra, P.Steelix, P.Scizor, P.Porygon2, P.Slowking, P.Politoed,
  P.Sceptile, P.Blaziken, P.Swampert, P.Gardevoir, P.Slaking,
  P.Exploud, P.Aggron, P.Flygon, P.Walrein, P.Huntail,
  P.Gorebyss, P.Salamence, P.Metagross, P.Regirock, P.Regice,
  P.Registeel, P.Latias, P.Latios, P.Kyogre, P.Groudon,
  P.Rayquaza, P.Jirachi, P.Deoxys, P.Deoxys_Attack,
  P.Deoxys_Defense, P.Deoxys_Speed,
  P.Lickilicky,
]

const RELEASE_GREAT = [ 'potw-002', 'potw-005', 'potw-008', 'potw-011', 'potw-014', 'potw-017', 'potw-020', 'potw-022',
  'potw-025', 'potw-026', 'potw-030', 'potw-033', 'potw-037', 'potw-044', 'potw-045', 'potw-047', 'potw-049',
  'potw-053', 'potw-055', 'potw-059', 'potw-062', 'potw-064', 'potw-067', 'potw-070', 'potw-078', 'potw-080',
  'potw-082', 'potw-083', 'potw-085', 'potw-091', 'potw-093', 'potw-097', 'potw-103', 'potw-105', 'potw-106',
  'potw-107', 'potw-108', 'potw-112', 'potw-113', 'potw-114', 'potw-115', 'potw-119', 'potw-121', 'potw-130', 'potw-134',
  'potw-135', 'potw-136', 'potw-137', 'potw-138', 'potw-139', 'potw-140', 'potw-141', 'potw-142', 'potw-143',
  'potw-147', 'potw-153', 'potw-156', 'potw-159', 'potw-169', 'potw-171', 'potw-176', 'potw-180', 'potw-182', 'potw-185',
  'potw-188', 'potw-192', 'potw-195', 'potw-196', 'potw-197','potw-205',
  'potw-210', 'potw-217', 'potw-219', 'potw-221', 'potw-229', 'potw-237',
  'potw-247',
  P.Mightyena, P.Linoone, P.Beautifly, P.Dustox, P.Ludicolo,
  P.Shiftry, P.Swellow, P.Pelipper, P.Kirlia, P.Masquerain,
  P.Breloom, P.Vigoroth, P.Ninjask, P.Shedinja, P.Loudred,
  P.Hariyama, P.Delcatty, P.Lairon, P.Medicham, P.Manectric,
  P.Swalot, P.Sharpedo, P.Wailord, P.Camerupt, P.Grumpig,
  P.Vibrava, P.Cacturne, P.Altaria, P.Whiscash, P.Crawdaunt,
  P.Claydol, P.Cradily, P.Armaldo, P.Milotic, P.Banette,
  P.Dusclops, P.Tropius, P.Chimecho, P.Absol, P.Glalie,
  P.Sealeo, P.Relicanth, P.Shelgon, P.Metang,
  P.Spiritomb, P.Dusknoir,
]

const RELEASE_DEADLINE = 1000 * 60 * 60 // 1 Hour
exports.release = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const pokemon = data.pokemon
  // if (data.pokemon.length > 500) {
  //   throw new functions.https.HttpsError('failed-precondition',
  //         `You are releasing >500 Pokémon at once! This can create issues. See b/148856653.`)
  // }

  // Some cron tasks that manipulate items run at the top of the hour.
  // It is possible that these override the transaction that runs.
  // Let's check it.
  const now = new Date()
  if (now.getMinutes() < 5) {
    throw new functions.https.HttpsError('unavailable',
      'Please try this again at 5 minutes past the hour.')
  }

  const receivedItems = await db.runTransaction(async (t) => {
    const receivedItems = []
    const userDoc = await t.get(db.collection('users').doc(userId))
    if (!userDoc.exists) {
      throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
    }

    const releasedLog = await t.get(userDoc.ref.collection('adventureLog').doc('released'))
    if (releasedLog.exists) {
      const releasedDoc = releasedLog.data() as ReleasedDoc
      const timeDiff = Date.now() - releasedDoc.releasedTime
      const minutes = Math.ceil((RELEASE_DEADLINE - timeDiff) / (1000 * 60)) // MS -> Min
      if (timeDiff < RELEASE_DEADLINE) {
        throw new functions.https.HttpsError('failed-precondition',
          `You should wait a bit longer before doing this, maybe in ${minutes} minutes.`)
      }
    }

    const {currentBadges, items} = userDoc.data() as UserDoc

    for (const badgeId of pokemon) {
      if (!currentBadges.includes(badgeId)) {
        throw new functions.https.HttpsError('invalid-argument',
          `User does not have Pokémon ${badgeId}`);
      }
      const spliceIndex = currentBadges.indexOf(badgeId)
      currentBadges.splice(spliceIndex, 1)
      const item = (() => {
        const badgeString = Badge.toSimpleString(badgeId)
        if (RELEASE_ULTRA.includes(badgeString)) {
          return 'ultraball'
        } 
        if (RELEASE_GREAT.includes(badgeString)) {
          return 'greatball'
        }
        return 'pokeball'
      })()
      if (item) {
        receivedItems.push(item)
        if (items[item]) {
          items[item]++
        } else {
          items[item] = 1
        }
      }
    }

    console.log('Release', userId, pokemon, receivedItems, items)

    await t.update(userDoc.ref, {
      currentBadges,
      items
    })

    return receivedItems
  })

  const releasedLog = await db.collection('users').doc(userId).
    collection('adventureLog')
    .doc('released')
    .get()
  const uniqueReleases = new Set()
  if (releasedLog.exists) {
    // Append to current set
    const releasedBadgeSet = releasedLog.data().releasedBadges
    releasedBadgeSet.forEach(badge => {
      uniqueReleases.add(badge)
    })
    for (const species of pokemon) {
      uniqueReleases.add(species)
    }
    await releasedLog.ref.update({
      releasedBadges: Array.from(uniqueReleases),
      count: FieldValue.increment(pokemon.length),
      releasedTime: Date.now()
    })
  } else {
    // Generate adventure log
    for (const species of pokemon) {
      uniqueReleases.add(species)
    }
    await releasedLog.ref.set({
      releasedBadges: Array.from(uniqueReleases),
      count: FieldValue.increment(pokemon.length),
      releasedTime: Date.now()
    })
  }

  if (receivedItems.length) {
    if (receivedItems.length === 1) {
      const item = receivedItems[0]
      return {
        html: `${Sprite.img(Sprite.item(item))}<br>
          You said good-bye to your Pokémon.
          As you did, you found a <b>${item}</b> and placed it in your bag.`,
        debug: {
          receivedItems: 1,
          string: '=1'
        }
      }
    } else if (receivedItems.length < 10) {
      return {
        html: `You said farewell to your Pokémon.
          As you did, you found some treasure and placed the items in your bag.<br><br>
          ${receivedItems.map(item => Sprite.img(Sprite.item(item))).join('')}`,
        debug: {
          receivedItems: receivedItems.length,
          string: '<10'
        }
      }
    } else {
      // Create a Map of your items and their counts
      const itemMap: Map<string, number> = new Map()
      receivedItems.forEach(item => itemMap.has(item)
          ? itemMap.set(item, itemMap.get(item) + 1) : itemMap.set(item, 1)
      )
      const cPokeball = itemMap.get('pokeball') || 0
      const cGreatball = itemMap.get('greatball') || 0
      const cUltraball = itemMap.get('ultraball') || 0
      return {
        html: `You thanked your Pokémon and let them move along.
          As you stared off into the sunset, you found some treasure bag.<br><br>
          ${Sprite.img(Sprite.item('pokeball'))} x${cPokeball.toLocaleString()}<br>
          ${Sprite.img(Sprite.item('greatball'))} x${cGreatball.toLocaleString()}<br>
          ${Sprite.img(Sprite.item('ultraball'))} x${cUltraball.toLocaleString()}`,
        itemMap: {
          pokeball: itemMap.get('pokeball'),
          greatball: itemMap.get('greatball'),
          ultraball: itemMap.get('ultraball')
        },
        debug: {
          receivedItems: receivedItems.length,
          string: 'else'
        }
      }
    }
  } else {
    return {
      html: `You said good-bye to your Pokémon.`
    }
  }
})
