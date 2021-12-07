import { ItemId } from '../../shared/src/type-item';

export const GROUP_BADGE_ID = 173

export const MAIL_BADGES = {
  'potw-171': 'Lanturn',
  'potw-172': 'Pichu',
  'potw-173': 'Cleffa',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Spark',
  tr: 'tr-Wish',
}

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}
