import { ItemId } from '../../shared/src/type-item';

export const GROUP_BADGE_ID = 174

export const MAIL_BADGES = {
  'potw-172': 'Pichu',
  'potw-173': 'Cleffa',
  'potw-174': 'Igglybuff',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Giga Impact',
  tr: 'tr-Endeavor',
}

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}
