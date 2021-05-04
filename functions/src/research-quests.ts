import { Users } from "./db-types";
import { BadgeId } from "./shared/type-pokemon";
import {ResearchParams, ACTIVE_RESEARCH} from './shared/research'
import * as R from './shared/research'

import * as admin from 'firebase-admin'
import * as functions from 'firebase-functions'
import { randomItem } from "./utils";
import { ItemId } from "./shared/type-item";
// Shim until Node v12: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries
const fromEntries = require('object.fromentries');

const db = admin.firestore()
const MAX_QUESTS = 5

export const accomodateResearch = (
  user: Users.Doc,
  capturedPokemon: BadgeId,
  item: ItemId,
) => {
  const {researchCurrent} = user
  if (researchCurrent) {
    Object.keys(researchCurrent).forEach(research => {
      const task = ACTIVE_RESEARCH[research]
      if (!task) return
      const params: ResearchParams = {
        capturedPokemon,
        item,
      }
      if (task.completedStep(params)) {
        user.researchCurrent[research]++
      }
    })
  } else {
    // Copied code
    const researchCurrent = {}
    for (let i = 0; i < MAX_QUESTS; i++) {
      const newResearchId = getNewResearch(user, researchCurrent)
      if (newResearchId) {
        researchCurrent[newResearchId] = 0 // Init
      } else {
        throw new functions.https.HttpsError('deadline-exceeded',
          'Cannot get any more tasks for you at this time.')
      }
    }
    user.researchCurrent = researchCurrent
  }
  // Pass-through modifier
  // Put in a transaction
  return user
}

const DAY = 1000 * 60 * 60 * 24

export const research_claim = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {researchId} = data
  const research = ACTIVE_RESEARCH[researchId]
  await db.runTransaction(async transaction => {
    const userDoc = await transaction.get(db.collection('users').doc(userId))
    const user = userDoc.data() as Users.Doc
    const {items, researchLastClaim, researchCurrent} = user
    let {researchCompleted} = user
    console.log(researchId, researchCurrent[researchId])
    if (researchCurrent[researchId] === undefined) {
      throw new functions.https.HttpsError('not-found',
        'You cannot complete a task you do not have')
    }
    if (researchCurrent[researchId] < research.steps) {
      throw new functions.https.HttpsError('invalid-argument',
        'You cannot complete a research task that is not completed')
    }
    if (researchLastClaim && Math.floor(researchLastClaim / DAY) >= Math.floor(Date.now() / DAY)) {
      throw new functions.https.HttpsError('out-of-range',
        'Professor Birch is surprised by your enthusiasm. This task can be completed tomorrow.')
    }
    // Complete!
    if (researchCompleted) {
      researchCompleted++
    } else {
      researchCompleted = 1
    }

    const prize = randomItem(research.prize)
    if (items[prize]) {
      items[prize]++
    } else {
      items[prize] = 1
    }

    delete researchCurrent[researchId]
    while (Object.keys(researchCurrent).length < MAX_QUESTS) {
      const newResearchId = getNewResearch(user, researchCurrent)
      if (newResearchId) {
        researchCurrent[newResearchId] = 0 // Init
      } else {
        break; // Exit loop
      }
    }

    await transaction.update(userDoc.ref, {
      items,
      researchCurrent,
      researchCompleted,
      researchLastClaim: Date.now()
    })
  })

  const adventureLog = await db.collection('users').doc(userId)
      .collection('adventureLog').doc('research').get()
  if (!adventureLog.exists) {
    await adventureLog.ref.set({
      [researchId]: [Date.now()]
    })
  } else {
    const adventureData = adventureLog.data()
    const researchData = adventureData[researchId] as number[]
    if (researchData) {
      researchData.push(Date.now())
    } else {
      adventureData[researchId] = [Date.now()]
    }
    await adventureLog.ref.update(adventureData)
  }
})

const getNewResearch = (user: Users.Doc, activeResearch: {[researchId: string]: number}) => {
  if (activeResearch && Object.keys(activeResearch).length >= MAX_QUESTS) {
    return undefined // Max of 5 tasks at once
  }
  const availableResearch = fromEntries(Object.entries(ACTIVE_RESEARCH).filter(([_, val]) => {
    const rc = user.researchCompleted || 0
    return rc >= val.level
  }))
  const researchId = (() => {
    while (true) {
      const randomId = randomItem(Object.keys(availableResearch))
      if (!activeResearch[randomId]) {
        return randomId // Novel research
      }
    }
  })()
  return researchId as string
}

export const research_get = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  await db.runTransaction(async transaction => {
    const userDoc = await transaction.get(db.collection('users').doc(userId))
    const user = userDoc.data() as Users.Doc
    let {researchCurrent} = user
    if (researchCurrent) {
      // Keep giving quests to fill out their list right away
      while (Object.keys(researchCurrent).length < MAX_QUESTS) {
        const newResearchId = getNewResearch(user, researchCurrent)
        if (newResearchId) {
          researchCurrent[newResearchId] = 0 // Init
        } else {
          throw new functions.https.HttpsError('deadline-exceeded',
            'Cannot get any more tasks for you at this time.')
        }
      }
    } else {
      researchCurrent = {}
      for (let i = 0; i < MAX_QUESTS; i++) {
        const newResearchId = getNewResearch(user, researchCurrent)
        if (newResearchId) {
          researchCurrent[newResearchId] = 0 // Init
        } else {
          throw new functions.https.HttpsError('deadline-exceeded',
            'Cannot get any more tasks for you at this time.')
        }
      }
    }

    await transaction.update(userDoc.ref, {
      researchCurrent,
    })
  })
})
