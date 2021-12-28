import { SHINY_CHARM } from '../../shared/src/quests';
import { ItemId } from '../../shared/src/type-item';

export const GROUP_BADGE_ID = 176

export const MAIL_BADGES = {
  'potw-174': 'Igglybuff',
  'potw-175': 'Togepi',
  'potw-176': 'Togetic',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Fly',
  tr: 'tr-Attract',
}

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}

export type EncounterType = 'throw' | 'daycare' | 'masuda' | 'dowsing' | 'farm'

export const shinyRate = (type: EncounterType, hiddenItemsFound: string[]) => {
  const rateMap: {[t in EncounterType]: number} = {
    throw: 512,
    daycare: 256,
    masuda: 128, // Public daycare, like Masuda method.
    dowsing: 128,
    farm: 256,
  }
  const numerator = (() => {
    return hiddenItemsFound.includes(SHINY_CHARM) ? 3 : 1
  })()
  return numerator / rateMap[type]
}
