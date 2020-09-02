import { UserDoc } from "./db-types";
import { Badge } from "./badge";
import { BadgeId } from "./type-pokemon";
import {ResearchQuest, ResearchParams, ACTIVE_RESEARCH} from './research'
import * as R from './research'

import * as admin from 'firebase-admin'
import * as functions from 'firebase-functions'
import { randomItem } from "./utils";
import { ItemId } from "./type-item";

const db = admin.firestore()
const MAX_QUESTS = 5

export const accomodateResearch = (
  user: UserDoc,
  capturedPokemon: BadgeId,
  item: ItemId,
) => {
  const {researchCurrent} = user
  if (researchCurrent) {
    Object.keys(researchCurrent).forEach(research => {
      const task: ResearchQuest = R[research]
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
      const newResearchId = getNewResearch(researchCurrent)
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
  const research: ResearchQuest = R[researchId]
  await db.runTransaction(async transaction => {
    const user = await transaction.get(db.collection('users').doc(userId))
    const {items, researchLastClaim, researchCurrent} = user.data() as UserDoc
    let {researchCompleted} = user.data()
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
      const newResearchId = getNewResearch(researchCurrent)
      if (newResearchId) {
        researchCurrent[newResearchId] = 0 // Init
      } else {
        break; // Exit loop
      }
    }

    await transaction.update(user.ref, {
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

const getNewResearch = (activeResearch: {[researchId: string]: number}) => {
  if (activeResearch && Object.keys(activeResearch).length >= MAX_QUESTS) {
    return undefined // Max of 5 tasks at once
  }
  const researchId = (() => {
    while (true) {
      const randomId = randomItem(ACTIVE_RESEARCH)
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
    const user = await transaction.get(db.collection('users').doc(userId))
    let {researchCurrent} = user.data() as UserDoc
    if (researchCurrent) {
      // Keep giving quests to fill out their list right away
      while (Object.keys(researchCurrent).length < MAX_QUESTS) {
        const newResearchId = getNewResearch(researchCurrent)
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
        const newResearchId = getNewResearch(researchCurrent)
        if (newResearchId) {
          researchCurrent[newResearchId] = 0 // Init
        } else {
          throw new functions.https.HttpsError('deadline-exceeded',
            'Cannot get any more tasks for you at this time.')
        }
      }
    }

    await transaction.update(user.ref, {
      researchCurrent,
    })
  })
})
