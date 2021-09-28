import { ItemId } from './shared/type-item';

export const GROUP_BADGE_ID = 163

export const MAIL_BADGES = {
  'potw-152': 'Chikorita',
  'potw-153': 'Bayleef',
  'potw-154': 'Meganium',
  'potw-155': 'Cyndaquil',
  'potw-156': 'Quilava',
  'potw-157': 'Typhlosion',
  'potw-158': 'Totodile',
  'potw-159': 'Croconaw',
  'potw-160': 'Feraligatr',
  'potw-161': 'Sentret',
  'potw-162': 'Furret',
  'potw-163': 'Hoothoot',
}

export const STADIUM_REWARDS: {tm: ItemId, tr: ItemId} = {
  tm: 'tm-Chip Away',
  tr: 'tr-Imprison',
}

export const adminIds = [
  'veXJXuNwZ7RsUXV6tQqWjboQOy03' // fleker@
]

export const isAdmin = (uid: string) => {
  return adminIds.includes(uid)
}
