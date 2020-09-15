import { Location } from "./locations-list";
import { BadgeId } from "./type-pokemon";
import * as P from './type-pokemon'
import { ItemId } from "./type-item";
import { Badge } from "./badge";

const oneWeekAgo = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).getTime()

export interface Requirements {
  userJoinedDate: number // Timestamp
  location: Location
  currentBadges: BadgeId[]
  items: {[item in ItemId]?: number}
  hiddenItemsFound: string[]
  battleStadiumRecord: number[]
  id: string
  researchCompleted: number
  raidRecord: number[]
}

export interface Task {
  completed: (r: Requirements) => boolean
  msg: string
}

export interface LegendaryQuest {
  hints: Task[]
}

const ONE_WEEK_ERR = `You sense a powerful force. It doesn't seem to think you have proven yourself yet.`

export const Mewtwo: LegendaryQuest = {
  hints: [{
    completed: (r) => r.userJoinedDate <= oneWeekAgo,
    msg: ONE_WEEK_ERR
  }, {
    completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Onix),
    msg: 'Have you battled the Gym Leader Brock? He has a powerful <b>Onix</b>.'
  }, {
    completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Starmie),
    msg: 'Have you battled the Gym Leader Misty? She has a strong <b>Starmie</b>.'
  }, {
    completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Raichu),
    msg: 'Have you battled the Gym Leader Lt. Surge? He has a capable <b>Raichu</b>.'
  }, {
    completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Vileplume),
    msg: 'Have you battled the Gym Leader Erika? She has an intimidating <b>Vileplume</b>.'
  }]
}
