import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge } from '../../shared/src/badge2';
import * as Sprite from '../../shared/src/sprites';
import {getVariantForMove, ItemUsageParams, useItem} from '../../shared/src/items-availablity'
import { BadgeId } from '../../shared/src/pokemon/types';
import * as Pkmn from '../../shared/src/pokemon'
import { Users } from './db-types';
import { Globe } from '../../shared/src/locations-list';
import * as P from '../../shared/src/type-pokemon'
import { ItemId } from '../../shared/src/type-item';
import { salamander } from './salamander';
import { hasItem, hasPokemon } from './users.utils';
import { Item, ITEMS } from '../../shared/src/items-list';
import { MoveId } from '../../shared/src/type-move';

const db = salamander(admin.firestore())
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
  const badge = new Badge(target)
  badge.variant = undefined
  badge.gender = ''
  badge.shiny = false
  return badge.toString() // Remove everything but ID & form
}

export const use_item = functions.https.onCall(async (data: UseItemRequest, context) => {
  const userId = context.auth!.uid
  const {item, target, hours} = data
  console.log(`Use ${item} on ${target} at ${hours} hours`)

  if (!item) {
    throw new functions.https.HttpsError('invalid-argument', 'Item does not exist');
  }

  const {currentBadge} = await db.runTransaction(async t => {
    const doc = await t.get<Users.Doc>(db.collection('users').doc(userId)._raw)
    if (!doc.exists) {
      throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
    }
    const {items, currentBadges, location} = doc.data()

    if (!currentBadges.includes(target)) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do not have ${target}`)
    }

    if (!hasItem(doc.data(), item)) {
      console.error(`${item} is not available for this user`)
      throw new functions.https.HttpsError('invalid-argument', 
        `Item ${item} cannot be found`);
    }

    const userLocation = Globe[location || 'US-MTV']

    const itemUsageParams: ItemUsageParams = {
      target,
      item,
      items: items as Record<ItemId, number>,
      currentBadges: currentBadges as BadgeId[],
      location: userLocation,
      hours,
    }

    try {
      const res = useItem(itemUsageParams)
      if (res.consumedItem) {
        items[item]!-- // Remove item from your bag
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

  const name1 = Pkmn.get(target)!.species
  const name2 = Pkmn.get(currentBadge)!.species
  return {
    target,
    transform: currentBadge,
    name1,
    name2,
    html: `Congratulations! Your ${name1} has evolved into ${name2}!` +
      `<br><img src="${Sprite.pkmn(currentBadge)}" />`,
  }
});

interface MoveTutorRequest {
  tutorId: 3
  species: BadgeId
}

export const move_tutor = functions.https.onCall(async (data: MoveTutorRequest, context) => {
  const {uid} = context.auth!
  const {tutorId, species} = data

  const {badge, heartscale, novelMoves} = await db.runTransaction(async (t) => {
    const userDoc = await t.get<Users.Doc>(db.collection('users').doc(uid)._raw)
    const user = userDoc.data()
    if (!hasPokemon(user, species)) {
      throw new functions.https.HttpsError('failed-precondition',
        `User does not have Pokemon ${species}.`)
    }

    const badge = new Badge(species)
    if (badge.variant !== undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot teach additional moves to Pokemon ${species}.`)
    }

    if (Pkmn.get(species)?.novelMoves === undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot teach any moves to ${species}.`)
    }

    if (Pkmn.get(species)!.novelMoves!.length <= tutorId) {
      throw new functions.https.HttpsError('failed-precondition',
        `This move tutor is not available for ${species}.`)
    }

    if (tutorId !== 3) {
      throw new functions.https.HttpsError('failed-precondition',
        `Not a valid Move Tutor ${tutorId}.`)
    }

    // Requires 4 Heart Scales
    if (!hasItem(user, 'heartscale', 4)) {
      throw new functions.https.HttpsError('failed-precondition',
        'User does not have enough Heart Scales.')
    }

    user.items.heartscale! -= 4 // Deduct
    const index = user.currentBadges.indexOf(species)
    badge.variant = tutorId
    user.currentBadges[index] = badge.toString()

    t.update<Users.Doc>(userDoc.ref, {
      currentBadges: user.currentBadges,
      items: user.items,
      moveTutors: admin.firestore.FieldValue.increment(1),
    })

    return {
      badge,
      heartscale: user.items.heartscale!,
      novelMoves: Pkmn.get(species)!.novelMoves![tutorId],
    }
  })

  return {
    species: badge,
    heartscale,
    novelMoves,
  }
})

interface MoveDeleterRequest {
  species: BadgeId
}

export const move_deleter = functions.https.onCall(async (data: MoveDeleterRequest, context) => {
  const {uid} = context.auth!
  const {species} = data

  const {badge} = await db.runTransaction(async (t) => {
    const userDoc = await t.get<Users.Doc>(db.collection('users').doc(uid)._raw)
    const user = userDoc.data()
    if (!hasPokemon(user, species)) {
      throw new functions.https.HttpsError('failed-precondition',
        `User does not have Pokemon ${species}.`)
    }

    const badge = new Badge(species)
    if (badge.variant === undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot remove moves from Pokemon ${species}.`)
    }

    const index = user.currentBadges.indexOf(species)
    badge.variant = undefined // Null-ify var
    user.currentBadges[index] = badge.toString()

    t.update<Users.Doc>(userDoc.ref, {
      currentBadges: user.currentBadges,
    })

    return {
      badge,
    }
  })

  return {
    species: badge,
  }
})

interface UseTmTrRequest {
  species: BadgeId
  item: ItemId
}

export const use_tmtr = functions.https.onCall(async (data: UseTmTrRequest, context) => {
  const {uid} = context.auth!
  const {species, item} = data
  const itemDb = ITEMS[item]
  if (itemDb === undefined) {
    throw new functions.https.HttpsError('failed-precondition',
      `${item} is not an item`)
  }
  if (itemDb.category !== 'tms' /*&& itemDb.category !== 'trs'*/) {
    throw new functions.https.HttpsError('failed-precondition',
      `There's a time and place for everything, but ${item} cannot be used now`)
  }

  const {badge, move} = await db.runTransaction(async (t) => {
    const userDoc = await t.get<Users.Doc>(db.collection('users').doc(uid)._raw)
    const user = userDoc.data()
    if (!hasPokemon(user, species)) {
      throw new functions.https.HttpsError('failed-precondition',
        `User does not have Pokemon ${species}.`)
    }

    const badge = new Badge(species)
    if (badge.variant !== undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot teach additional moves to Pokemon ${species}.`)
    }

    const dbPkmn = Pkmn.get(species)
    if (dbPkmn?.novelMoves === undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot teach any moves to ${species}.`)
    }

    if (!hasItem(user, item)) {
      throw new functions.https.HttpsError('failed-precondition',
        `User does not have ${item}.`)
    }

    user.items[item]!-- // Deduct
    const index = user.currentBadges.indexOf(species)

    const move: MoveId = item.substring(3) as MoveId
    badge.variant = getVariantForMove(species, move)
    if (badge.variant === undefined || badge.variant < 1) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot teach this move to ${species}.`)
    }
    user.currentBadges[index] = badge.toString()

    t.update<Users.Doc>(userDoc.ref, {
      currentBadges: user.currentBadges,
      items: user.items,
    })

    return {
      badge,
      move,
    }
  })

  return {
    species: badge,
    move,
    item,
  }
})
