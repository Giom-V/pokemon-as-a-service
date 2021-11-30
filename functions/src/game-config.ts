import { ItemId } from '../../shared/src/type-item';

export const GROUP_BADGE_ID = 172

export const MAIL_BADGES = {
  'potw-171': 'Lanturn',
  'potw-172': 'Pichu',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Rock Blast',
  tr: 'tr-Tailwind',
}

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}
