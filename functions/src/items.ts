import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge } from './shared/badge';
import * as Sprite from './shared/sprites';
import {ItemUsageParams, useItem} from './shared/items-availablity'
import { BadgeId } from './shared/type-pokemon';
import * as Pkmn from './shared/pokemon'
import { UserDoc } from './db-types';
import { Globe } from './shared/locations-list';
import * as P from './shared/type-pokemon'
import { user } from 'firebase-functions/lib/providers/auth';
import { tradeEvolution } from './gts.utils';
import { ItemId } from './shared/type-item';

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
  console.log(`Use ${item} on ${target} at ${hours} hours`)

  if (!item) {
    throw new functions.https.HttpsError('invalid-argument', 'Item does not exist');
  }

  const {currentBadge} = await db.runTransaction(async t => {
    const doc = await t.get(db.collection('users').doc(userId))
    if (!doc.exists) {
      throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
    }
    const {items, currentBadges, location} = doc.data() as UserDoc

    if (!currentBadges.includes(target)) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do not have ${target}`)
    }

    if (!items[item] || items[item] <= 0) {
      console.error(`${item} is not available for this user`)
      throw new functions.https.HttpsError('invalid-argument', 
        `Item ${item} cannot be found`);
    }

    const userLocation = Globe[location || 'US-MTV']

    const itemUsageParams: ItemUsageParams = {
      target,
      item,
      items: items as Record<ItemId, number>,
      currentBadges: currentBadges as P.BadgeId[],
      location: userLocation,
      hours,
    }

    try {
      const res = useItem(itemUsageParams)
      if (res.consumedItem) {
        items[item]-- // Remove item from your bag
      }
  
      currentBadges[res.index] = res.output
      if (res.others?.length) {
        currentBadges.push(...res.others)
      }
      t.update(doc.ref, {
        items,
        currentBadges
      })
      return { currentBadge: res.output }
    } catch (e) {
      throw new functions.https.HttpsError('failed-precondition', e)
    }
  })

  if (!currentBadge) {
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
  const name2 = Pkmn.get(currentBadge).species
  return {
    target,
    transform: currentBadge,
    name1,
    name2,
    html: `Congratulations! Your ${name1} has evolved into ${name2}!` +
      `<br><img src="${Sprite.pkmn(currentBadge)}" />`,
  }
});
