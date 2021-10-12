import { ItemId } from './shared/type-item';

export const GROUP_BADGE_ID = 165

export const MAIL_BADGES = {
  'potw-163': 'Hoothoot',
  'potw-164': 'Noctowl',
  'potw-165': 'Ledyba',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Electroweb',
  tr: 'tr-Venom Drench',
}

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}
