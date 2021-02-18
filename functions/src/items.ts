import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge } from './badge';
import * as Sprite from './sprites';
import {Availability, ItemAvailability, EvolutionEntryFunction} from './items-availablity'
import { BadgeId } from './type-pokemon';
import * as Pkmn from './pokemon'
import { UserDoc } from './db-types';
import { Globe } from './locations-list';
import * as P from './type-pokemon'
import { user } from 'firebase-functions/lib/providers/auth';
import { tradeEvolution } from './gts.utils';
import { ItemId } from './type-item';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;

export interface ItemEntry {
  item: string
  userId: string
  target?: string
  seekingPkmn?: string
  offeredPkmn?: string
  timestamp: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp | number
}

export interface ItemEntryAdventureLog {
  timestamp: number
  item: string
  target: string
}

export const genAdventureLog = (docs: ItemEntry[]) => {
  // Design it to be a single doc
  // Primarily used for Pokédex registration
  //   also includes some historical information
  const adventureLogSet = new Set<any>()
  const timestamps: number[] = []
  docs.forEach(doc => {
    const payload = {
      target: doc.target || doc.offeredPkmn,
      item: doc.item
    }
    if (!adventureLogSet.has(payload)) {
      // Only keep important entries in adventure log
      // Silently drop others
      adventureLogSet.add(payload)
      if (typeof doc.timestamp === 'number') {
        timestamps.unshift(doc.timestamp)
      } else {
        const time = doc.timestamp as FirebaseFirestore.Timestamp
        timestamps.unshift(time.toMillis())
      }
    }
  })
  const adventureDoc: ItemEntryAdventureLog[] = [...adventureLogSet]
    .filter(entry => entry.target)
    .map(entry => {
      return {
        ...entry,
        timestamp: timestamps.pop() // Get timestamps from reverse order
      }
    })
  return adventureDoc
}

interface UseItemRequest {
  item: ItemId,
  target: BadgeId,
  hours: number
}

const locationSpecificPokemon = [P.Magneton, P.Nosepass, P.Eevee]

function processTarget(target: BadgeId) {
  const badge = Badge.toBadge(target)
  badge.variant = undefined
  badge.gender = undefined
  badge.shiny = undefined
  return Badge.toString(badge) // Remove everything but ID & form
}

exports.use_item = functions.https.onCall(async (data: UseItemRequest, context) => {
  const userId = context.auth.uid
  const {item, target, hours} = data
  const simpleTarget = processTarget(target)
  console.log(`Use ${item} on ${target} at ${hours} hours`)

  if (!item) {
    throw new functions.https.HttpsError('invalid-argument', 'Item does not exist');
  }

  const {transform, currentBadge} = await db.runTransaction(async t => {
    const doc = await t.get(db.collection('users').doc(userId))
    if (!doc.exists) {
      throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
    }
    const {items, currentBadges, location} = doc.data() as UserDoc

    const userLocation = Globe[location || 'US-MTV']

    const availablity: Availability = ItemAvailability[item]
    // if (availablity && availablity.filter.includes(simpleTarget) && availablity.usable(simpleTarget, currentBadges as BadgeId[], hours)) {
    if (availablity && Badge.containsExactSpecies(availablity.filter, target) && availablity.usable(target as BadgeId, currentBadges as BadgeId[], hours)) {
      if (!items[item] || items[item] <= 0) {
        console.error(`${item} is not available for this user`)
        throw new functions.https.HttpsError('invalid-argument', 
          `Item ${item} cannot be found`);
      }

      if (availablity.consumes(simpleTarget)) {
        items[item]-- // Remove item from your bag
      }

      if (!currentBadges.includes(target)) {
        console.error(`User does not have ${target}`)
        throw new functions.https.HttpsError('invalid-argument', 
          `Pokémon ${target} cannot be found`);
      }

      const index = currentBadges.indexOf(target)
      let transform;

      // Add in location-specific evolutions here
      if (item.includes('candy') && locationSpecificPokemon.includes(simpleTarget)) {
        // eg. If you have a Magneton and it is not in a magnetic field, do nothing here
        if (simpleTarget === P.Magneton && userLocation.magneticField) {
          transform = { badge: P.Magnezone }
        } else if (simpleTarget === P.Nosepass && userLocation.magneticField) {
          transform = { badge: P.Probopass }
        } else if (simpleTarget === P.Eevee && userLocation.mossyRock) {
          transform = { badge: P.Leafeon }
        } else if (simpleTarget === P.Eevee && userLocation.icyRock) {
          transform = { badge: P.Glaceon }
        } else {
          throw new functions.https.HttpsError('invalid-argument',
            `Item ${item} cannot be used in this location`);
        }
      }
      else if (typeof availablity.pokemon[simpleTarget] === 'object') {
        transform = availablity.pokemon[simpleTarget]
      } else if (typeof availablity.pokemon[simpleTarget] === 'function') {
        // Evaluate based on the time.
        const evoFunction = availablity.pokemon[simpleTarget] as EvolutionEntryFunction
        transform = evoFunction(hours, Pkmn.get(simpleTarget))
      }
      const transformBadge = Badge.toBadge(transform.badge)
      const currentBadge = Badge.toBadge(currentBadges[index])
      currentBadge.id = transformBadge.id
      if (transformBadge.form) {
        currentBadge.form = transformBadge.form
      }
      currentBadges[index] = Badge.toString(currentBadge)

      // Nincada evolution logic
      const targetBadge = Badge.toBadge(target)
      if (targetBadge.id === 290) { // Nincada
        if (items.pokeball > 0) {
          items.pokeball--
          const shedinja = targetBadge
          shedinja.id = 292 // Shedinja
          currentBadges.push(Badge.toString(shedinja)) // Add Shedinja
        }
      }

      await t.update(doc.ref, {
        items,
        currentBadges
      })
      return { transform, currentBadge }
    }
    return { transform: undefined }
  })

  if (!transform) {
    throw new functions.https.HttpsError('invalid-argument',
        `There's a time and place for everything, but not now.`);
  }

  const itemEntry: ItemEntry = {
    item,
    userId,
    target,
    timestamp: FieldValue.serverTimestamp(),
  }
  await db.collection('items-history').add(itemEntry)

  try {
    const simpleItemEntry: ItemEntryAdventureLog = {
      timestamp: Date.now(),
      target,
      item,
    }
    await db.collection('users').doc(userId).collection('adventureLog').doc('itemHistory').update({
      upToDate: true,
      items: FieldValue.arrayUnion(simpleItemEntry)
    })
  } catch (e) {
    console.warn('Items - User does not have an adventure log', e)
  }

  const name1 = Pkmn.get(target).species
  const name2 = Pkmn.get(transform.badge).species
  return {
    target,
    transform,
    name1,
    name2,
    html: `Congratulations! Your ${name1} has evolved into ${name2}!` +
      `<br><img src="${Sprite.pkmnBadge(currentBadge)}" />`,
  }
});
