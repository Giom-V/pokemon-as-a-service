import { SHINY_CHARM } from '../../shared/src/quests';
import { ItemId } from '../../shared/src/type-item';

export const GROUP_BADGE_ID = 181

export const MAIL_BADGES = {
  'potw-176': 'Togetic',
  'potw-177': 'Natu',
  'potw-178': 'Xatu',
  'potw-179': 'Mareep',
  'potw-180': 'Flaafy',
  'potw-181': 'Ampharos',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Secret Power',
  tr: 'tr-Wide Guard',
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
