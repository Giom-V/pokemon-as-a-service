import * as admin from 'firebase-admin'
import * as P from './shared/type-pokemon'
import { ItemId } from './shared/type-item';

const db = admin.firestore();

export const GROUP_BADGE_ID = 160

export const MAIL_BADGES = {
  'potw-152': 'Chikorita',
  'potw-153': 'Bayleef',
  'potw-154': 'Meganium',
  'potw-155': 'Cyndaquil',
  'potw-156': 'Quilava',
  'potw-157': 'Typhlosion',
  'potw-158': 'Totodile',
  'potw-159': 'Croconaw',
  'potw-160': 'Feraligatr',
  'potw-161': 'Sentret',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Dual Chop',
  tr: 'tr-Endure',
}

let _sudowoodoArray: string[] = []
export const sudowoodoArray = () => {
  return _sudowoodoArray
}

let _kecleonArray: string[] = []
export const kecleonArray = () => {
  return _kecleonArray
}

let _haircutBrosArray: string[] = []
export const haircutBrosArray = () => {
  return _haircutBrosArray
}

let _radioQuizHiddenIds: string[] = []
export const radioQuizHiddenIds = () => {
  return _radioQuizHiddenIds
}

let _magnetTrainIds = {}
export const magnetTrainIds = () => {
  return _magnetTrainIds as {[key: string]: {itemGift: string}}
}

// Initialize constants when functions first load
export const gameConfigLoad = async () => {
  if (!_sudowoodoArray.length) {
    const sudowoodoArraySnapshot = await db.collection('hiddenItems')
      .where('encounter', '==', 'potw-185')
      .where('active', '==', true)
      .get()
    _sudowoodoArray = sudowoodoArraySnapshot.docs.map(doc => doc.id)
  }

  if (!_kecleonArray.length) {
    const kecleonArraySnapshot = await db.collection('hiddenItems')
      .where('encounter', '==', P.Kecleon)
      .where('active', '==', true)
      .get()
    _kecleonArray = kecleonArraySnapshot.docs.map(doc => doc.id)
  }

  if (!_haircutBrosArray.length) {
    const haircutBrosArraySnapshot = await db.collection('hiddenItems')
      .where('badge', '==', 'potw-npc-haircutbros')
      .where('active', '==', true)
      .get()
    _haircutBrosArray = haircutBrosArraySnapshot.docs.map(doc => doc.id)
  }

  if (!_radioQuizHiddenIds.length) {
    const radioQuizHiddenIdsSnapshot = await db.collection('hiddenItems')
      .where('badge', '==', 'potw-npc-radio')
      .where('active', '==', true)
      .get()
    _radioQuizHiddenIds = radioQuizHiddenIdsSnapshot.docs.map(doc => doc.id)
  }

  if (!Object.keys(_magnetTrainIds).length) {
    const magnetTrainIdsSnapshot = await db.collection('hiddenItems')
      .where('magnet', '==', true)
      .where('active', '==', true)
      .get()
    _magnetTrainIds = {}
    magnetTrainIdsSnapshot.docs.forEach(doc => {
      try {
        _magnetTrainIds[doc.id] = {
          itemGift: doc.data().itemGift
        }
      } catch (e) {
        console.error(e)
        console.error(doc.id)
      }
    })
  }

  console.log('Database keys loaded into function configuration')
}

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}
