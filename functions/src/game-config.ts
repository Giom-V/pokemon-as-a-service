import * as admin from 'firebase-admin'
import * as P from './type-pokemon'

const db = admin.firestore();

export const GROUP_BADGE_ID = 97 // Hypno

export const MAIL_BADGES = {
  'potw-096': 'Drowzee',
  'potw-097': 'Hypno',
}

export const BREEDING_CLUB = [
  P.Dratini, P.Charmander
]

let _sudowoodoArray = []
export const sudowoodoArray = () => {
  if (!_sudowoodoArray.length) {
    throw new Error('Functions have not fully loaded keys')
  }
  return _sudowoodoArray
}

let _kecleonArray = []
export const kecleonArray = () => {
  if (!_kecleonArray.length) {
    throw new Error('Functions have not fully loaded keys')
  }
  return _kecleonArray
}

let _haircutBrosArray = []
export const haircutBrosArray = () => {
  if (!_haircutBrosArray.length) {
    throw new Error('Functions have not fully loaded keys')
  }
  return _haircutBrosArray
}

let _radioQuizHiddenIds = []
export const radioQuizHiddenIds = () => {
  if (!_radioQuizHiddenIds.length) {
    throw new Error('Functions have not fully loaded keys')
  }
  return _radioQuizHiddenIds
}

let _radioQuizQuestionIds = []
export const radioQuizQuestions = async () => {
  if (!_radioQuizQuestionIds.length) {
    const radioQuizQuestionIdsSnapshot = await db.collection('radioQuiz').get()
    _radioQuizQuestionIds = radioQuizQuestionIdsSnapshot.docs.map(doc => doc.id)
  }
  return _radioQuizQuestionIds
}

let _magnetTrainIds = {}
export const magnetTrainIds = () => {
  if (!Object.keys(_magnetTrainIds).length) {
    throw new Error('Functions have not fully loaded keys')
  }
  return _magnetTrainIds as {[key: string]: {itemGift: string}}
}

// Initialize constants when functions first load
export const gameConfigLoad = (async () => {
  const sudowoodoArraySnapshot = await db.collection('hiddenItems')
    .where('encounter', '==', 'potw-185')
    .where('active', '==', true)
    .get()
  _sudowoodoArray = sudowoodoArraySnapshot.docs.map(doc => doc.id)

  const kecleonArraySnapshot = await db.collection('hiddenItems')
    .where('encounter', '==', P.Kecleon)
    .where('active', '==', true)
    .get()
  _kecleonArray = kecleonArraySnapshot.docs.map(doc => doc.id)

  const haircutBrosArraySnapshot = await db.collection('hiddenItems')
    .where('badge', '==', 'potw-npc-haircutbros')
    .where('active', '==', true)
    .get()
  _haircutBrosArray = haircutBrosArraySnapshot.docs.map(doc => doc.id)

  const radioQuizHiddenIdsSnapshot = await db.collection('hiddenItems')
    .where('badge', '==', 'potw-npc-radio')
    .where('active', '==', true)
    .get()
  _radioQuizHiddenIds = radioQuizHiddenIdsSnapshot.docs.map(doc => doc.id)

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

  console.log('Database keys loaded into function configuration')
})()

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}
