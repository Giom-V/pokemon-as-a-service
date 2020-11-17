// Set of functions relating to the creation and handling of private trade rooms

import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { GtsEntry } from './gts'
import { DbTradeRoom, UserDoc } from './db-types';
import * as Pkmn from './pokemon'
import { ITEMS } from './items-list';
import { hasItem } from './users.utils';
import { swap } from './gts.utils';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;

// Note: The lack of transactions being used can cause data loss issues

export const trade_room_create = functions.https.onCall(async (_, context) => {
  const userId = context.auth.uid

  const userDoc = await db.collection('users').doc(userId).get()
  const user = userDoc.data() as UserDoc

  const tradeRoom: DbTradeRoom = {
    host: {
      id: userId,
      ldap: user.ldap,
      hiddenItems: user.hiddenItemsFound,
      offerConfirmed: false,
    },
    active: true,
    timestamp: FieldValue.serverTimestamp(),
  }

  const roomDoc = await db.collection('trades').add(tradeRoom)
  return {
    roomId: roomDoc.id,
  }
})

export const trade_room_join = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {roomId} = data

  const roomDoc = await db.collection('trades').doc(roomId).get()
  const room = roomDoc.data() as DbTradeRoom
  if (!room.active) {
    throw new functions.https.HttpsError('out-of-range',
      'This room is not available')
  }
  if (room.player !== undefined && room.player.id !== userId) {
    throw new functions.https.HttpsError('failed-precondition',
      'You are unable to join this room')
  }
  if (room.player.id === room.host.id) {
    throw new functions.https.HttpsError('failed-precondition',
      'You are yourself')
  }

  const userDoc = await db.collection('users').doc(userId).get()
  const user = userDoc.data() as UserDoc

  room.player = {
    id: userId,
    ldap: user.ldap,
    hiddenItems: user.hiddenItemsFound,
    offerConfirmed: false,
  }

  await roomDoc.ref.update(room)
  return {
    roomId,
    joined: true,
  }
})

export const trade_offer = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {roomId, species, item} = data

  const roomDoc = await db.collection('trades').doc(roomId).get()
  const room = roomDoc.data() as DbTradeRoom
  if (!room.active) {
    throw new functions.https.HttpsError('out-of-range',
      'This room is not available')
  }
  if (room.player.id === room.host.id) {
    throw new functions.https.HttpsError('failed-precondition',
      'You are yourself')
  }

  const offerPkmn = Pkmn.get(species)
  if (!species || !offerPkmn) {
    throw new functions.https.HttpsError('failed-precondition',
      `No species ${offerPkmn}`)
  }

  const userDoc = await db.collection('users').doc(userId).get()
  const user = userDoc.data() as UserDoc
  if (!user.currentBadges.includes(species)) {
    throw new functions.https.HttpsError('failed-precondition',
      `You do not have species ${offerPkmn}`)
  }

  if (item) {
    if (!ITEMS[item].label) {
      throw new functions.https.HttpsError('failed-precondition',
        `No item ${item}`)
    }
    if (hasItem(user, item)) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do not have item ${item}`)
    }
  }

  if (room.host.id === userId) {
    room.host.offerSpecies = species
    room.host.offerItem = item
    room.host.offerConfirmed = false
  } else if (room.player.id === userId) {
    room.player.offerSpecies = species
    room.player.offerItem = item
    room.player.offerConfirmed = false
  } else {
    throw new functions.https.HttpsError('failed-precondition', 'Who are you?')
  }

  await roomDoc.ref.update(room)
})

export const trade_confirm = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {roomId, confirmed} = data

  const roomDoc = await db.collection('trades').doc(roomId).get()
  const room = roomDoc.data() as DbTradeRoom
  if (!room.active) {
    throw new functions.https.HttpsError('out-of-range',
      'This room is not available')
  }
  if (room.player.id === room.host.id) {
    throw new functions.https.HttpsError('failed-precondition',
      'You are yourself')
  }

  const performSwap = (async (room) => {
    return await db.runTransaction(async t => {
      const traderADoc = await t.get(db.collection('users').doc(room.host.id))
      const traderA = traderADoc.data() as UserDoc
      const traderBDoc = await t.get(db.collection('users').doc(room.player.id))
      const traderB = traderBDoc.data() as UserDoc

      const dataP = swap(traderA, traderB, room.player.id, room.host.offerPkmn, room.host.offerItem)
      const dataH = swap(traderB, traderA, room.host.id, room.player.offerPkmn, room.player.offerItem)
    
      t.update(traderADoc.ref, traderA)
      t.update(traderBDoc.ref, traderB)

      return {
        roomId,
        dataP,
        dataH,
        trade: 'SUCCESS'
      }
    })
  })

  if (room.host.id === userId) {
    room.host.offerConfirmed = confirmed
    await roomDoc.ref.update(room)
    if (room.player.id === userId) {
      try {
        const swap = await performSwap(room)
        room.host.offerSpecies = undefined
        room.host.offerItem = undefined
        room.host.offerConfirmed = false
        room.player.offerSpecies = undefined
        room.player.offerItem = undefined
        room.player.offerConfirmed = false
        await roomDoc.ref.update(room)
        return swap
      } catch (e) {
        throw new functions.https.HttpsError('cancelled',
          `Error swapping ${e} 1`)
      }
    }
  } else if (room.player.id === userId) {
    room.player.offerConfirmed = confirmed
    await roomDoc.ref.update(room)
    if (room.host.id === userId) {
      try {
        const swap = await performSwap(room)
        room.host.offerSpecies = undefined
        room.host.offerItem = undefined
        room.host.offerConfirmed = false
        room.player.offerSpecies = undefined
        room.player.offerItem = undefined
        room.player.offerConfirmed = false
        await roomDoc.ref.update(room)
        return swap
      } catch (e) {
        throw new functions.https.HttpsError('cancelled',
          `Error swapping ${e} 2`)
      }
    }
  } else {
    throw new functions.https.HttpsError('failed-precondition', 'Who are you?')
  }

  return {
    roomId,
    trade: 'FAIL',
    // More debug info
  }
})

export const trade_close = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {roomId} = data

  const roomDoc = await db.collection('trades').doc(roomId).get()
  const room = roomDoc.data() as DbTradeRoom
  if (!room.active) {
    throw new functions.https.HttpsError('out-of-range',
      'This room is not available')
  }
  if (room.host.id !== userId) {
    throw new functions.https.HttpsError('failed-precondition',
      'Only the host can close the room')
  }

  room.active = false
  await roomDoc.ref.update(room)
})
