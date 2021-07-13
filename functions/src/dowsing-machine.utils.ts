import * as P from './shared/type-pokemon'
import { Location } from './shared/locations-list'
import { ItemId } from './shared/type-item'

export const oneWeekAgo = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).getTime()

/**
 * @deprecated Move to the new Requirements type
 */
export interface PokemonQuestArgs {
  userJoinedDate: number // Timestamp
  location: Location
  currentBadges: P.BadgeId[]
  items: {[item in ItemId]?: number}
  hiddenItemsFound: string[]
  battleStadiumRecord: number[]
  id: string
  researchCompleted: number
  raidRecord: number[]
  berryGrown: number
}

export interface OptCapt {
  html: string
}
