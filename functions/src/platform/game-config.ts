import { SHINY_CHARM } from '../../../shared/src/quests';
import { ItemId, ITEMS_TRS } from '../../../shared/src/items-list';
import { weeklyId } from '../../../shared/src/platform/weekly';

export const GROUP_BADGE_ID = weeklyId

export const MAIL_BADGES = {
  'potw-380': 'Latias',
  'potw-381': 'Latios',
  'potw-382': 'Kyogre',
  'potw-383': 'Groudon',
  'potw-384': 'Rayquaza',
  'potw-385': 'Jirachi',
  'potw-386': 'Deoxys',
  'potw-387': 'Turtwig',
  'potw-388': 'Grotle',
  'potw-389': 'Torterra',
}

const trkeys = Object.keys(ITEMS_TRS)

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: [
    // We're in Gen 9
    'tm-Pounce',
    'tm-Trailblaze',
    'tm-Volt Switch',
    'tm-Chilling Water',
    'tm-Hyper Drill',
    'tm-Rage Fist',
    'tm-Twin Beam',
    'tm-Ice Spinner',
  ][weeklyId % 8] as ItemId,
  tr: trkeys[weeklyId % trkeys.length] as ItemId,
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
