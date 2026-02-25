import { Quest } from "./db-types";
import { BadgeId } from '../../shared/src/pokemon/types'
import { ItemId } from '../../shared/src/items-list';
import { KEY_ITEM_QUESTS, ONEP_ACHIEVEMENTS, CATCH_TYPE_ACHIEVEMENTS, COMMUNITY_ACHIEVEMENTS } from '../../shared/src/quests';
import * as admin from 'firebase-admin'
import { salamander } from "@fleker/salamander";

const db = salamander(admin.firestore())
const FieldValue = admin.firestore.FieldValue
export const getAchievementProgress = async (userId: string): Promise<Quest> => {
  const res = await db.collection('quests').doc(userId).get()
  if (res.exists === false) {
    return {
      achievements: {},
      quests: {}
    }
  }
  const quests = res.data() as Quest
  return quests
}

/** Update the object of player events in DB. Do a similar pattern as research-quests.ts */
export const iteratePlayerAchievements = async (userQuests: Quest, capturedPokemon?: BadgeId, item?: ItemId) => {
  if (capturedPokemon) {
    CATCH_TYPE_ACHIEVEMENTS.forEach(achievement => {
      const key = achievement.badge
      if (userQuests.achievements[key] === undefined) {
        userQuests.achievements[key] = 0
      }
      if (achievement.shouldIncrementCount?.(capturedPokemon!)) {
        userQuests.achievements[key] = FieldValue.increment(1)
      }
    })
  }
}

export const postPlayerAchievements = async (userId: string, quests: Quest): Promise<void> => {
  await db.collection('quests').doc(userId).set(quests)
}

/** Do all database events in a single function */
export const updatePlayerAchievements = async (userId: string, capturedPokemon?: BadgeId, item?: ItemId): Promise<void> => {
  const userQuests = await getAchievementProgress(userId)
  iteratePlayerAchievements(userQuests, capturedPokemon, item)
  await postPlayerAchievements(userId, userQuests)
}
