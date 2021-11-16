import { ItemId } from '../../shared/src/type-item';

export const GROUP_BADGE_ID = 170

export const MAIL_BADGES = {
  'potw-169': 'Crobat',
  'potw-170': 'Chinchou',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Dual Chop',
  tr: 'tr-Switcheroo',
}

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}
