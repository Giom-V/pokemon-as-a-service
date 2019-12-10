export interface UserDoc {
  battleBoxRecord?: number[]
  battleStadiumRecord?: number[]
  currentBadges: string[]
  items: {[key: string]: number},
  eggs: EggDoc[]
  hiddenItemsFound: string[]
  lastPokeball: Date | number
  ldap: string
  pokedex?: {
    kanto: number
    johto: number
  }
  releasedBadges?: string[] // Deprecated
  releasedTimes: number[]
  settings?: {
    pokeindex: boolean
    union: boolean
  }
}

export interface EggDoc {
  hatch?: number
  species: string
}

export interface ReleasedDoc {
  count: number
  releasedBadges: string[]
  releasedTime?: number
}

export type HiddenItemDoc = DowseEncounterDoc | DowseItemDoc | DowseEggDoc | MysteryGiftItemDoc
  | UnownDoc

interface DowsingHiddenItem {
  active: boolean
  badge: string
  ldaps: string[]
}

export interface DowseEncounterDoc extends DowsingHiddenItem {
  encounter: string
}

export interface DowseItemDoc extends DowsingHiddenItem {
  item: string
}

export interface DowseEggDoc extends DowsingHiddenItem {
  egg: string
}

export interface MysteryGiftItemDoc {
  encounter: string
  mystery: boolean
}

export interface UnownDoc {
  unown: true
}

export interface RadioQuizDoc {
  answer: string
  correct: number
  options: string[]
  question: string
  wrong: number
}
