import { Badge } from "./badge"
import { MoveTypeMap, SupportMoves } from "./type-move-meta"
import { PokemonData } from "./pokemon/types"
import { kanto } from "./pokemon/kanto"
import { johto } from "./pokemon/johto"
import { hoenn } from "./pokemon/hoenn"
import { sinnoh } from "./pokemon/sinnoh"
import { unova } from "./pokemon/unova"
import { BadgeId } from "./type-pokemon"

export const datastore: PokemonData = {
  ...kanto,
  ...johto,
  ...hoenn,
  ...sinnoh,
  ...unova,
}

export const get = (id: string) => {
  const badge = Badge.toBadge(id.trim())
  id = id.replace(/-var\d/, '') // Remove variant in ID
  const simpleId = Badge.toSimpleString(id.trim())
  const lookupId = `${simpleId}-${badge.form}`
  const baseDoc = (() => {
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
        baseDoc.moveAll = [...baseDoc.moveAll, ...variant]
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
            if (oldMoves[i].type === moveDetails?.type) {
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
  return baseDoc
}
