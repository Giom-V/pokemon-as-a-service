import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { Badge } from '../../shared/src/badge3';
import * as Sprite from '../../shared/src/sprites';
import {getVariantForMove, ItemUsageParams, useItem} from '../../shared/src/items-availablity'
import { BadgeId, PokemonId } from '../../shared/src/pokemon/types';
import * as Pkmn from '../../shared/src/pokemon'
import { Users } from './db-types';
import { Globe } from '../../shared/src/locations-list';
import { ItemId } from '../../shared/src/type-item';
import { salamander } from './salamander';
import { addPokemon, hasItem, hasPokemon, removePokemon } from './users.utils';
import { ITEMS } from '../../shared/src/items-list';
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
  target: BadgeId | PokemonId,
  hours: number
  gyroZ: number
}

export const use_item = functions.https.onCall(async (data: UseItemRequest, context) => {
  const userId = context.auth!.uid
  const {item, target, hours} = data
  if (data.target.startsWith('potw')) {
    throw new functions.https.HttpsError('failed-precondition',
      `You cannot send legacy badge ID ${data.target}.`)
  }
  const targetBadge = target.startsWith('potw-') ? Badge.fromLegacy(target) : new Badge(target);
  console.log(`Use ${item} on ${target} at ${hours} hours`)

  if (!item) {
    throw new functions.https.HttpsError('invalid-argument', 'Item does not exist');
  }

  const {currentBadge, changeType} = await db.runTransaction(async t => {
    const doc = await t.get<Users.Doc>(db.collection('users').doc(userId)._raw)
    if (!doc.exists) {
      throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
    }
    const user = doc.data() as Users.Doc
    const {items, location} = user

    if (!hasPokemon(user, targetBadge.toString())) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do not have ${targetBadge.toString()} via ${data.target}`)
    }

    if (!hasItem(user, item)) {
      console.error(`${item} is not available for this user`)
      throw new functions.https.HttpsError('invalid-argument', 
        `Item ${item} cannot be found`);
    }

    const userLocation = Globe[location || 'US-MTV']

    const itemUsageParams: ItemUsageParams = {
      target: targetBadge.toLegacyString(),
      item,
      items: items as Record<ItemId, number>,
      pokemon: user.pokemon || {},
      location: userLocation,
      hours,
      gyroZ: data.gyroZ,
    }

    try {
      console.log(itemUsageParams)
      const res = useItem(itemUsageParams)
      console.log(res)
      if (res.consumedItem) {
        items[item]!-- // Remove item from your bag
      }
      removePokemon(user, targetBadge)
      addPokemon(user, Badge.fromLegacy(res.output))
      if (res.others?.length) {
        res.others.forEach(other => {
          addPokemon(user, Badge.fromLegacy(other))
        })
      }
      t.update(doc.ref, {
        items,
        currentBadges: user.currentBadges,
        pokemon: user.pokemon,
      })
      return { currentBadge: res.output, changeType: res.changeType }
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

  const name1 = targetBadge.toLabel()
  const name2 = Pkmn.get(currentBadge)?.species ?? 'Missingno'
  return {
    target,
    transform: currentBadge,
    species: Badge.fromLegacy(currentBadge).toString(),
    name1,
    name2,
    changeType,
    html: `Congratulations! Your ${name1} has evolved into ${name2}!` +
      `<br><img src="${Sprite.pkmn(currentBadge)}" />`,
  }
});

interface MoveTutorRequest {
  tutorId: 3
  species: BadgeId | PokemonId
}

export const move_tutor = functions.https.onCall(async (data: MoveTutorRequest, context) => {
  const {uid} = context.auth!
  const {tutorId} = data
  if (data.species === undefined) {
    throw new functions.https.HttpsError('failed-precondition', `data.species is undefined`)
  }
  const species = data.species.startsWith('potw-') ?
    Badge.fromLegacy(data.species) : new Badge(data.species)

  const {badge, heartscale, novelMoves} = await db.runTransaction(async (t) => {
    const userDoc = await t.get<Users.Doc>(db.collection('users').doc(uid)._raw)
    const user = userDoc.data()
    if (!hasPokemon(user, species.toString())) {
      throw new functions.https.HttpsError('failed-precondition',
        `User does not have Pokemon ${species.toString()}.`)
    }

    if (species.personality.variant !== undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot teach additional moves to Pokemon ${species.toString()}.`)
    }

    if (Pkmn.get(species.toLegacyString())?.novelMoves === undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot teach any moves to ${species.toString()}.`)
    }

    if (Pkmn.get(species.toLegacyString())!.novelMoves!.length <= tutorId) {
      throw new functions.https.HttpsError('failed-precondition',
        `This move tutor is not available for ${species.toString()}.`)
    }

    if (tutorId !== 3) {
      throw new functions.https.HttpsError('failed-precondition',
        `Not a valid Move Tutor ${tutorId}.`)
    }

    // Requires 1 Heart Scales
    if (!hasItem(user, 'heartscale', 1)) {
      throw new functions.https.HttpsError('failed-precondition',
        'User does not have enough Heart Scales.')
    }

    user.items.heartscale! -= 1 // Deduct
    removePokemon(user, species)
    species.personality.variant = tutorId
    addPokemon(user, species)

    t.update<Users.Doc>(userDoc.ref, {
      pokemon: user.pokemon,
      currentBadges: user.currentBadges,
      items: user.items,
      moveTutors: admin.firestore.FieldValue.increment(1),
    })

    return {
      badge: species,
      heartscale: user.items.heartscale!,
      novelMoves: Pkmn.get(species.toLegacyString())!.novelMoves![tutorId],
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
  const species = data.species.startsWith('potw-') ?
    Badge.fromLegacy(data.species) : new Badge(data.species)

  const {badge} = await db.runTransaction(async (t) => {
    const userDoc = await t.get<Users.Doc>(db.collection('users').doc(uid)._raw)
    const user = userDoc.data()
    if (!hasPokemon(user, species.toString())) {
      throw new functions.https.HttpsError('failed-precondition',
        `User does not have Pokemon ${species}.`)
    }

    if (species.personality.variant === undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot remove moves from Pokemon ${species.toString()}.`)
    }

    removePokemon(user, species)
    species.personality.variant = undefined // Null-ify var
    addPokemon(user, species)

    t.update<Users.Doc>(userDoc.ref, {
      currentBadges: user.currentBadges,
      pokemon: user.pokemon,
    })

    return {
      badge: species,
    }
  })

  return {
    species: badge,
  }
})

interface UseTmTrRequest {
  species: BadgeId | PokemonId
  item: ItemId
}

export const use_tmtr = functions.https.onCall(async (data: UseTmTrRequest, context) => {
  const {uid} = context.auth!
  const {item} = data
  const species = data.species.startsWith('potw-') ?
    Badge.fromLegacy(data.species) : new Badge(data.species);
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
    if (!hasPokemon(user, species.toString())) {
      throw new functions.https.HttpsError('failed-precondition',
        `User does not have Pokemon ${species.toString()}.`)
    }

    if (species.personality.variant !== undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot teach additional moves to Pokemon ${species.toString()}.`)
    }

    const dbPkmn = Pkmn.get(species.toLegacyString())
    if (dbPkmn?.novelMoves === undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot teach any moves to ${species.toString()}.`)
    }

    if (!hasItem(user, item)) {
      throw new functions.https.HttpsError('failed-precondition',
        `User does not have ${item}.`)
    }

    user.items[item]!-- // Deduct
    removePokemon(user, species)

    const move: MoveId = item.substring(3) as MoveId
    species.personality.variant = getVariantForMove(species.toString(), move)
    if (species.personality.variant === undefined || species.personality.variant < 1) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot teach this move to ${species.toString()}.`)
    }
    addPokemon(user, species)

    t.update<Users.Doc>(userDoc.ref, {
      pokemon: user.pokemon,
      currentBadges: user.currentBadges,
      items: user.items,
    })

    return {
      badge: species,
      move,
    }
  })

  return {
    species: badge,
    move,
    item,
  }
})
