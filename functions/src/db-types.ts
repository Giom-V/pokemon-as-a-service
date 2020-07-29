import { Type } from "./pokemon"
import { ItemId } from "./type-item"

export type UserItems = {[key in ItemId]?: number}

export interface UserDoc {
  battleBoxRecord?: number[] // Deprecated
  battleStadiumRecord?: number[]
  currentBadges: string[]
  items: UserItems,
  eggs: EggDoc[]
  hiddenItemsFound: string[]
  lastPokeball: Date | number
  lastRaidDate?: number
  raidRecord?: number[]
  lastBattleStadiumDate?: number
  lastDayCareDate?: number
  location?: string // For locations
  ldap: string
  pokedex?: {
    kanto: number
    johto: number
  }
  releasedBadges?: string[] // Deprecated
  releasedTimes?: number[] // Deprecated
  settings?: {
    pokeindex: boolean
    union: boolean
    disableRealtime: boolean
    disableSyncTeams: boolean
  }
  // For research
  researchCurrent?: {[research: string]: number}
  researchCompleted?: number
  researchLastClaim?: number // Timestamp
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
  keyItem: boolean
  noShare: boolean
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

export interface PokemonDoc {
  species: string
  abilityName?: string
  type1: Type
  type2?: Type
  hp: number
  attack: number
  defense: number
  spAttack: number
  spDefense: number
  speed: number
  move: string | string[]
  moveSupport?: string
  moveTMs?: string[]
}

export type TerrainType = 'Bay' | 'Beach' | 'Mountain' | 'Tropical' | 'Rural' |
  'Desert' | 'Grasslands' | 'Gardens' | 'Forest' | 'Urban' | 'Rainforest' |
  'Oceanic'

export type RegionType = 'North America' | 'South America' | 'North Europe' |
  'Mediterranean' | 'Africa / Middle East' | 'Asia' | 'Pacific Islands' |
  'Australia / New Zealand'

export type WeatherType = 'Rain' | 'Thunderstorm' | 'Cloudy' | 'Sunny' | 'Heat Wave' |
  'Snow' | 'Diamond Dust' | 'Sandstorm' | 'Fog'

export interface LocationDoc {
  label: string
  terrain: TerrainType
  region: RegionType
  weatherSpring: Map<WeatherType, number>
  weatherSummer: Map<WeatherType, number>
  weatherAutumn: Map<WeatherType, number>
  weatherWinter: Map<WeatherType, number>
  forecast: WeatherType // Changes daily
  feebas: boolean // Changes daily
  regice: boolean // Changes daily
  regirock: boolean // Changes daily
  registeel: boolean // Changes daily
}
