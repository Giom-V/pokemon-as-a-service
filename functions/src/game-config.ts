import * as admin from 'firebase-admin'
import * as P from './type-pokemon'

const db = admin.firestore();

export const CLEAR_BELL = 'yTIJvMaSvvpsjdLQ0nsE'
export const SQUIRTBOTTLE = 's233iymSHWm4HxT3Q2M4'
export const POKEDOLL = '36NAlRfdNYXVi0Nh2Xvz'
export const MAGNETTRAIN_PASS = 'C4Nkyuy7Dsdpoutsv3K9'
export const MEW = 'RDYwoV8ZGOpBSdrp7vUc' // Truck
export const MEWTWO = 'mKB5KRO0zXgdYRX5IT9u' // Air Mail
export const FAB_MAIL = 'Xv6mAuwg9cnNykghYYEl'
export const DREAM_MAIL = 'geEzpCyuSiPxeaVUuCen'
export const BEAD_MAIL = 'hDcDXWmJgszg2w01NsYT'
export const LUGIA = 'nYMmUHukrSWQA6dKVhT9'
export const HO_OH = 'acEfMaNcEAbk3ZHOUJUn'
export const GS_BALL = 'uKy8bueq7RfB2Ia6akfq'
export const SHINY_CHARM = '93Nj1QmwJlx8eGW9Vq18'
export const CATCH_CHARM_RBY = 'yuQPa32crRiPBJvi9HU9'
export const CATCH_CHARM_GSC = 'LcyYjBeK4KAq1BkYgzlx'

// [key]: Species
export const DITTOS = {
  'eumLWmbJz5bTJtP3g9d1': 'Bulbasaur',
  'fkRVdArfT9Ar6LSBf9UO': 'Charmander',
  'jPtqR5h7bhZCQCWS0qdk': 'Squirtle',
  'ZgfdGOEsnr5Xa7DIjFBB': 'Caterpie',
  'i6JxFNB0vflDn6EVCzCK': 'Weedle',
  '9pMpzklpko0uWo9LxXG6': 'Chikorita',
  'tv035IHt8ZXhiHbrcL9p': 'Cyndaquil',
  'E37CUdJXNmD0EjHmv5BS': 'Totodile',
  'Wp3NrkugXF5oDtAA2x4R': 'Treecko',
  'O6RiCJARLgrlcKFiIF9I': 'Torchic',
  'NKWk2SSzfDR1GBuw5Gte': 'Mudkip',
}

export const GROUP_BADGE_ID = 96 // Drowzee

export const MAIL_BADGES = {
  'potw-096': 'Drowzee',
}

export const BREEDING_CLUB = [
  P.Tyrogue, P.Elekid
]

let _sudowoodoArray = []
export const sudowoodoArray = () => {
  if (!_sudowoodoArray.length) {
    throw new Error('Functions have not fully loaded keys')
  }
  return _sudowoodoArray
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
  return _magnetTrainIds
}

// Initialize constants when functions first load
export const gameConfigLoad = (async () => {
  const sudowoodoArraySnapshot = await db.collection('hiddenItems')
    .where('encounter', '==', 'potw-185')
    .get()
  _sudowoodoArray = sudowoodoArraySnapshot.docs.map(doc => doc.id)

  const haircutBrosArraySnapshot = await db.collection('hiddenItems')
    .where('badge', '==', 'potw-npc-haircutbros')
    .get()
  _haircutBrosArray = haircutBrosArraySnapshot.docs.map(doc => doc.id)

  const radioQuizHiddenIdsSnapshot = await db.collection('hiddenItems')
    .where('badge', '==', 'potw-npc-radio')
    .get()
  _radioQuizHiddenIds = radioQuizHiddenIdsSnapshot.docs.map(doc => doc.id)

  const magnetTrainIdsSnapshot = await db.collection('hiddenItems')
    .where('magnet', '==', true)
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
