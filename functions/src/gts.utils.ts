import { Badge } from "./badge"
import * as P from './type-pokemon'

export type ItemBasedFunction = (item: string) => string

export interface TradeEvolution {
  badge: string | ItemBasedFunction,
  name1: string,
  name2: string | ItemBasedFunction,
  consumesItem: boolean,
  valid: (item: string, time?: number) => boolean
}

export interface TradeEvolutionMap {
  [key: string]: TradeEvolution
}

// Check no-op
export const validNoOps = [
  P.Unown,
  P.Machoke,
  P.Haunter,
  P.Graveler,
  P.Kadabra,
  P.Poliwhirl,
  P.Slowpoke,
  P.Scyther,
  P.Onix,
  P.Seadra,
  P.Porygon,
  P.Clamperl,
]

export const tradeEvolutionsMap: TradeEvolutionMap = {
  [P.Poliwhirl]: {
    badge: P.Politoed,
    name1: 'Poliwhirl',
    name2: 'Politoed',
    consumesItem: true,
    valid: (item) => {return item === 'kingsrock'}
  },
  [P.Kadabra]: {
    badge: P.Alakazam,
    name1: 'Kadabra',
    name2: 'Alakazam',
    valid: (item) => {return item !== 'everstone'},
    consumesItem: false,
  },
  'potw-067': {
    badge: 'potw-068',
    name1: 'Machoke',
    name2: 'Machamp',
    valid: (item) => {return item !== 'everstone'},
    consumesItem: false,
  },
  'potw-075': {
    badge: 'potw-076',
    name1: 'Graveler',
    name2: 'Golem',
    valid: (item) => {return item !== 'everstone'},
    consumesItem: false,
  },
  'potw-079': {
    badge: 'potw-199',
    name1: 'Slowpoke',
    name2: 'Slowking',
    consumesItem: true,
    valid: (item) => {return item === 'kingsrock'}
  },
  'potw-093': {
    badge: 'potw-094',
    name1: 'Haunter',
    name2: 'Gengar',
    valid: (item) => {return item !== 'everstone'},
    consumesItem: false,
  },
  'potw-095': {
    badge: 'potw-208',
    name1: 'Onix',
    name2: 'Steelix',
    consumesItem: true,
    valid: (item) => {return item === 'metalcoat'}
  },
  'potw-117': {
    badge: 'potw-230',
    name1: 'Seadra',
    name2: 'Kingdra',
    consumesItem: true,
    valid: (item) => {return item === 'dragonscale'}
  },
  'potw-123': {
    badge: 'potw-212',
    name1: 'Scyther',
    name2: 'Scizor',
    consumesItem: true,
    valid: (item) => {return item === 'metalcoat'}
  },
  [P.Porygon]: {
    badge: P.Porygon2,
    name1: 'Porygon',
    name2: 'Porygon2',
    consumesItem: true,
    valid: (item) => {return item === 'upgrade'}
  },
  [P.Clamperl]: {
    badge: (item) => {
      if (item === 'deepseatooth') {
        return P.Huntail
      }
      return P.Gorebyss
    },
    name1: 'Clamperl',
    name2: (item) => {
      if (item === 'deepseatooth') {
        return 'Huntail'
      }
      return 'Gorebyss'
    },
    consumesItem: true,
    valid: (item) => {
      return item === 'deepseatooth' || item === 'deepseascale'
    }
  },
}

// Abstract away trade evolution management
export const tradeEvolution = (pkmn, item) => {
  const badge = Badge.toSimpleString(pkmn)
  const details = tradeEvolutionsMap[badge]
  if (details && details.valid(item)) {
    const badge = (() => {
      if (typeof details.badge === 'string') {
        return Badge.toBadge(details.badge)
      }
      return Badge.toBadge(details.badge(item))
    })()
    const name2 = (() => {
      if (typeof details.name2 === 'string') {
        return details.name2
      }
      return details.name2(item)
    })()
    return {
      badgeId: badge.id,
      name1: details.name1,
      name2,
      consumesItem: details.consumesItem
    }
  }
  return undefined
}