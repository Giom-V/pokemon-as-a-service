import * as P from './shared/type-pokemon'
import { Badge } from "./shared/badge"
import { Location } from './shared/locations-list'
import { ItemId } from './shared/type-item'

export const oneWeekAgo = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).getTime()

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

export function captureMewtwo(quest: PokemonQuestArgs): OptCapt | void {
  const {userJoinedDate, currentBadges} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Onix)) {
    return {
      html: 'Have you battled the Gym Leader Brock? He has a powerful <b>Onix</b>.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Starmie)) {
    return {
      html: 'Have you battled the Gym Leader Misty? She has a strong <b>Starmie</b>.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Raichu)) {
    return {
      html: 'Have you battled the Gym Leader Lt. Surge? He has a capable <b>Raichu</b>.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Vileplume)) {
    return {
      html: 'Have you battled the Gym Leader Erika? She has an intimidating <b>Vileplume</b>.'
    }
  }
}
