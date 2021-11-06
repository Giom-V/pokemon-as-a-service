import { ItemId } from '../../shared/src/type-item';

export const GROUP_BADGE_ID = 168

export const MAIL_BADGES = {
  'potw-167': 'Spinarak',
  'potw-168': 'Ariados',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Sky Drop',
  tr: 'tr-Power Swap',
}

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}
