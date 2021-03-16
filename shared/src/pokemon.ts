import { Badge } from "./badge"
import { MoveTypeMap, SupportMoves } from "./type-move-meta"
import { PokemonData } from "./pokemon/types"
import { kanto } from "./pokemon/kanto"
import { johto } from "./pokemon/johto"
import { hoenn } from "./pokemon/hoenn"
import { sinnoh } from "./pokemon/sinnoh"

export const datastore: PokemonData = {
  ...kanto,
  ...johto,
  ...hoenn,
  ...sinnoh,
}

export const get = (id: string) => {
  const badge = Badge.toBadge(id.trim())
  const simpleId = Badge.toSimpleString(id.trim())
  const lookupId = `${simpleId}-${badge.form}`
  const baseDoc = (() => {
    if (!(id in datastore)) {
      if (!(lookupId in datastore)) {
        if (!(simpleId in datastore)) {
          return undefined
        }
        return {...datastore[simpleId]}
      }
      return {...datastore[lookupId]}
    }
    return {...datastore[id]}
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
          const oldMove0 = MoveTypeMap[moveArray[0]]
          const oldMove1 = MoveTypeMap[moveArray[1]]
          if (oldMove0 && oldMove0.type === moveDetails?.type) {
            // Replace slot 0
            moveArray[0] = move
          } else if (oldMove1 && oldMove1.type === moveDetails?.type) {
            // Replace slot 1
            moveArray[1] = move
          } else {
            // Append move
            moveArray = [...moveArray, move]
          }
        }
      })
    }
  }
  baseDoc.move = moveArray
  return baseDoc
}
