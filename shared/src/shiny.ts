import * as P from './type-pokemon'
import {kanto} from './pokemon/kanto'
import {johto} from './pokemon/johto'
import {hoenn} from './pokemon/hoenn'
import {sinnoh} from './pokemon/sinnoh'
import {unova} from './pokemon/unova'
import { BadgeId, PokemonDoc } from './pokemon/types'

/**
 * Specifies whether a Pokemon can be shiny. If so, whether it can be found
 * in the wild or just sync as a badge.
 */
export type CanBeShiny = 'WILD' | 'SYNCABLE' | 'FALSE'

function gen(min: number, max: number) {
  const arr: string[] = []
  for (let i = min; i <= max; i++) {
    arr.push(`potw-${i.toString().padStart(3, '0')}`)
  }
  return arr
}

function fromDatabase(region: {[key in BadgeId]?: PokemonDoc}, category: CanBeShiny) {
  const ids: string[] = []
  const entries = Object.entries(region)
  entries.forEach(value => {
    const [key, pokemon] = value
    if (pokemon!.shiny === category) {
      ids.push(key)
    }
  })
  return ids
}

const shinyMap = {
  kanto: {
    wild: [
      ...gen(1, 143),
      ...gen(147, 149),
      ...fromDatabase(kanto, 'WILD'),
    ],
    syncable: [
      P.Articuno, P.Zapdos, P.Moltres,
      P.Mewtwo, P.Mew,
      ...fromDatabase(kanto, 'SYNCABLE'),
    ],
  },
  johto: {
    wild: [
      ...gen(152, 200),
      ...gen(202, 242),
      ...gen(246, 248),
      ...fromDatabase(johto, 'WILD'),
    ],
    syncable: [
      P.Raikou, P.Entei, P.Suicune,
      P.Lugia, P.Ho_Oh, P.Celebi,
      `${P.Unown}-a`, `${P.Unown}-b`, `${P.Unown}-c`, `${P.Unown}-d`,
      `${P.Unown}-e`, `${P.Unown}-f`, `${P.Unown}-g`, `${P.Unown}-h`,
      `${P.Unown}-i`, `${P.Unown}-j`, `${P.Unown}-k`, `${P.Unown}-l`,
      `${P.Unown}-m`, `${P.Unown}-n`, `${P.Unown}-o`, `${P.Unown}-p`,
      `${P.Unown}-q`, `${P.Unown}-r`, `${P.Unown}-s`, `${P.Unown}-t`,
      `${P.Unown}-u`, `${P.Unown}-v`, `${P.Unown}-w`, `${P.Unown}-x`,
      `${P.Unown}-y`, `${P.Unown}-z`, `${P.Unown}-!`, `${P.Unown}-?`,
      ...fromDatabase(johto, 'SYNCABLE'),
    ],
  },
  hoenn: {
    wild: [
      ...gen(252, 376),
      ...fromDatabase(hoenn, 'WILD'),
    ],
    syncable: [
      `${P.Spinda}-a`,
      `${P.Spinda}-b`,
      `${P.Spinda}-c`,
      `${P.Spinda}-d`,
      `${P.Spinda}-e`,
      `${P.Spinda}-f`,
      `${P.Spinda}-g`,
      `${P.Spinda}-h`,
      `${P.Spinda}-i`,
      ...fromDatabase(hoenn, 'SYNCABLE'),
    ],
  },
  sinnoh: {
    wild: fromDatabase(sinnoh, 'WILD'),
    syncable: fromDatabase(sinnoh, 'SYNCABLE'),
  },
  unova: {
    wild: fromDatabase(unova, 'WILD'),
    syncable: fromDatabase(unova, 'SYNCABLE'),
  },
}

export const SHINY_LIST_KANTO = shinyMap.kanto.wild
export const SHINY_LIST_JOHTO = shinyMap.johto.wild
export const SHINY_LIST_HOENN = shinyMap.hoenn.wild
export const SHINY_LIST_SINNOH = shinyMap.sinnoh.wild
export const SHINY_LIST_UNOVA = shinyMap.unova.wild

// Generally available shiny Pokémon, for encounters and eggs and such
export const SHINY_LIST = [
  ...SHINY_LIST_KANTO,
  ...SHINY_LIST_JOHTO,
  ...SHINY_LIST_HOENN,
  ...SHINY_LIST_SINNOH,
  ...SHINY_LIST_UNOVA,
]

// Additionally available shiny Pokémon in other situations
// Need to be marked to show up in the Pokédex
// Also used for syncing to Teams badges
export const SHINY_KANTO_EXTRA = shinyMap.kanto.syncable
export const SHINY_JOHTO_EXTRA = shinyMap.johto.syncable
export const SHINY_HOENN_EXTRA = shinyMap.hoenn.syncable
export const SHINY_SINNOH_EXTRA = shinyMap.sinnoh.syncable
export const SHINY_UNOVA_EXTRA = shinyMap.unova.syncable

export const SHINY_KANTO = SHINY_LIST_KANTO.length + SHINY_KANTO_EXTRA.length
export const SHINY_JOHTO = SHINY_LIST_JOHTO.length + SHINY_JOHTO_EXTRA.length
export const SHINY_HOENN = SHINY_LIST_HOENN.length + SHINY_HOENN_EXTRA.length
export const SHINY_SINNOH = SHINY_LIST_SINNOH.length + SHINY_SINNOH_EXTRA.length
export const SHINY_UNOVA = SHINY_LIST_UNOVA.length + SHINY_UNOVA_EXTRA.length

export const SHINY_LIST_ALL = [
  ...SHINY_LIST,
  ...SHINY_KANTO_EXTRA,
  ...SHINY_JOHTO_EXTRA,
  ...SHINY_HOENN_EXTRA,
  ...SHINY_SINNOH_EXTRA,
  ...SHINY_UNOVA_EXTRA,
]
