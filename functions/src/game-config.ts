import { ItemId } from './shared/type-item';

export const GROUP_BADGE_ID = 166

export const MAIL_BADGES = {
  'potw-165': 'Ledyba',
  'potw-166': 'Ledian',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Bulldoze',
  tr: 'tr-Power Trick',
}

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}
