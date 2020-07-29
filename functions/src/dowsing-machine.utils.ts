import { LocationDoc } from "./db-types"
import { BadgeId } from "./type-pokemon"
import * as P from './type-pokemon'
import { ItemId } from "./type-item"
import { Badge } from "./badge"

export const oneWeekAgo = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).getTime()

export interface OptCapt {
  html: string
}

export interface PokemonQuestArgs {
  userJoinedDate: number // Timestamp
  location: LocationDoc
  currentBadges: BadgeId[]
  items: {[item in ItemId]?: number}
  hiddenItemsFound: string[]
  battleStadiumRecord: number[]
  id: string
  researchCompleted: number
  raidRecord: number[]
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
