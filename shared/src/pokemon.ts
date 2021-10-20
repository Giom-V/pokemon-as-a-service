import { Badge } from "./badge2"
import { MoveTypeMap, SupportMoves } from "./type-move-meta"
import { BadgeId, PokemonDoc, PokemonDocBuilder } from "./pokemon/types"
import { kantoBuilder } from "./pokemon/kanto"
import { johtoBuilder } from "./pokemon/johto"
import { hoennBuilder } from "./pokemon/hoenn"
import { sinnohBuilder } from "./pokemon/sinnoh"
import { unovaBuilder } from "./pokemon/unova"

export const datastoreBuilder = {
  ...kantoBuilder,
  ...johtoBuilder,
  ...hoennBuilder,
  ...sinnohBuilder,
  ...unovaBuilder,
}

function getArray<T>(val: T[] | T | undefined): T[] {
  return val === undefined ? [] :
    Array.isArray(val) ? val :
    [val];
}
function assertIsBadgeId(val: string): asserts val is BadgeId {
  if (datastoreBuilder[val] === undefined) {
    throw new Error(`${val} is not a BadgeId`);
  }
}
function assertIsMaybeBadgeId(val: undefined|string|string[]): asserts val is undefined|BadgeId|BadgeId[] {
  for (const s of getArray(val)) {
    assertIsBadgeId(s);
  }
}
// We can't refer to BadgeId in the PokemonDocBuilder definition because BadgeId is derived from
// its key.  Instead we do a small amount of runtime validation so that we're still exporting the
// more specific type
export function assertPkmnDocs<K extends string>(obj: {[key in K]: PokemonDocBuilder}) {
  for (const entry of Object.values<PokemonDocBuilder>(obj)) {
    assertIsMaybeBadgeId(entry.eggBase);
    assertIsMaybeBadgeId(entry.levelTo);
  }
  return obj as {[key in K]: PokemonDoc};
}

export const hoenn = assertPkmnDocs(hoennBuilder);
export const johto = assertPkmnDocs(johtoBuilder);
export const kanto = assertPkmnDocs(kantoBuilder);
export const sinnoh = assertPkmnDocs(sinnohBuilder);
export const unova = assertPkmnDocs(unovaBuilder);
export const datastore = assertPkmnDocs(datastoreBuilder);


export const get = (id: string) => {
  const badge = new Badge(id.trim() as BadgeId)
  id = id.replace(/-var\d/, '') // Remove variant in ID
  const simpleId = badge.toSimple()
  const lookupId = `${simpleId}-${badge.form}`
  const baseDoc = ((): (PokemonDoc & {key: BadgeId})|undefined => {
    if (!(id in datastore)) {
      if (!(lookupId in datastore)) {
        if (!(simpleId in datastore)) {
          return undefined
        }
        return {...datastore[simpleId], key: simpleId as BadgeId}
      }
      return {...datastore[lookupId], key: lookupId as BadgeId}
    }
    return {...datastore[id], key: id as BadgeId}
  })()
  if (!baseDoc) return undefined
  // Now we are guaranteeing baseDoc.move is an array
  let moveArray = [...(Array.isArray(baseDoc.move) ? [...baseDoc.move] : [baseDoc.move])]

  baseDoc.moveAll = [...moveArray]
  if (baseDoc.novelMoves) {
    baseDoc.novelMoves.forEach(variant => {
      if (variant) {
        baseDoc.moveAll = [...baseDoc.moveAll!, ...variant]
      }
    })
  }

  if (badge.variant !== undefined) {
    if (baseDoc.novelMoves && baseDoc.novelMoves[badge.variant]) {
      baseDoc.novelMoves[badge.variant].forEach(move => {
        if (SupportMoves.includes(move)) {
          // This is a support move, add there instead
          moveArray.push(move)
        } else {
          const moveDetails = MoveTypeMap[move]
          const oldMoves = moveArray.map(m => MoveTypeMap[m])
          let replaceSlot = false
          for (let i = 0; i < oldMoves.length; i++) {
            if (oldMoves[i]!.type === moveDetails?.type) {
              moveArray[i] = move
              replaceSlot = true
            }
          }
          if (!replaceSlot) {
            moveArray = [...moveArray, move]
          }
        }
      })
    }
  }
  baseDoc.move = moveArray
  if (!baseDoc.release) {
    baseDoc.release = 'pokeball'
  }
  return baseDoc
}

/**
 * Creates an array of all valid badge IDs
 * @returns An array of all valid badge IDs for syncing
 */
export function getValidBadges() {
  const validBadges = new Set()
  // FIXME: This is causing circular dependency issues and will need to be fixed later.
  // SHINY_LIST_ALL.map(simple => `${simple}-shiny`).forEach(badge => {
  //   validBadges.add(badge)
  // })

  for (const [key, value] of Object.entries(datastore)) {
    if (value.syncableForms) {
      for (const form of value.syncableForms) {
        validBadges.add(`${key}-${form}`)
        validBadges.add(`${key}-${form}-shiny`)
      }
    }
    if (value.forms) {
      for (const form of value.forms) {
        validBadges.add(`${key}-${form}`)
        validBadges.add(`${key}-${form}-shiny`)
      }
    }
    if (value.gender) {
      for (const form of value.gender) {
        validBadges.add(`${key}-${form}`)
        validBadges.add(`${key}-${form}-shiny`)
      }
    }
  }

  for (let i = 1; i <= 649; i++) {
    validBadges.add(`potw-${i.toString().padStart(3, '0')}`)
  }
  return [...validBadges]
}
