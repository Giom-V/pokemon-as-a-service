import { SHINY_CHARM } from '../../shared/src/quests';
import { ItemId } from '../../shared/src/type-item';

export const GROUP_BADGE_ID = 186

export const MAIL_BADGES = {
  'potw-183': 'Marill',
  'potw-184': 'Azumarill',
  'potw-185': 'Sudowoodo',
  'potw-186': 'Politoed',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Sand Tomb',
  tr: 'tr-Magic Room',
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
    throw: 1024,
    daycare: 512,
    masuda: 256, // Public daycare, like Masuda method.
    dowsing: 256,
    farm: 512,
  }
  const numerator = (() => {
    return hiddenItemsFound.includes(SHINY_CHARM) ? 3 : 1
  })()
  return numerator / rateMap[type]
}
