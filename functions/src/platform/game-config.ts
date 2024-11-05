import { SHINY_CHARM } from '../../../shared/src/quests';
import { ItemId } from '../../../shared/src/items-list';
import { weeklyId } from '../../../shared/src/platform/weekly';

export const GROUP_BADGE_ID = weeklyId

export const MAIL_BADGES = {
  'potw-316': 'Gulpin',
  'potw-317': 'Swalot',
  'potw-318': 'Carvanha',
  'potw-319': 'Sharpedo',
  'potw-320': 'Wailmer',
  'potw-321': 'Wailord',
  'potw-322': 'Numel',
  'potw-323': 'Camerupt',
  'potw-324': 'Torkoal',
  'potw-325': 'Spoink',
  'potw-326': 'Grumpig',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Hyper Drill',
  tr: 'tr-Work Up',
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
