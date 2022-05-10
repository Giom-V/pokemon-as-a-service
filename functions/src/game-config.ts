import { SHINY_CHARM } from '../../shared/src/quests';
import { ItemId } from '../../shared/src/type-item';

export const GROUP_BADGE_ID = 195

export const MAIL_BADGES = {
  'potw-179': 'Mareep',
  'potw-180': 'Flaaffy',
  'potw-181': 'Ampharos',
  'potw-182': 'Bellossom',
  'potw-183': 'Marill',
  'potw-184': 'Azumarill',
  'potw-185': 'Sudowoodo',
  'potw-186': 'Politoed',
  'potw-187': 'Hoppip',
  'potw-188': 'Skiploom',
  'potw-189': 'Jumpluff',
  'potw-190': 'Aipom',
  'potw-191': 'Sunkern',
  'potw-192': 'Sunflora',
  'potw-193': 'Yanma',
  'potw-194': 'Wooper',
  'potw-195': 'Quagsire',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Psyshock',
  tr: 'tr-Telekinesis',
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
