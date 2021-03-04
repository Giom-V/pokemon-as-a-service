import { Badge } from "./shared/badge"
import { DbRaid } from './db-types'

export const violatesSpeciesClause = (raid: DbRaid, userId: string, pkmn: string) => {
  const sprite = Badge.toSprite(pkmn)
  const players = raid.players
  if (!players) return false
  for (const [uid, player] of Object.entries(players)) {
    const inBattleSprite = Badge.toSprite(player.species)
    if (inBattleSprite === sprite && userId !== uid) {
      return true
    }
  }
  return false
}

/**
 * Set the room size as a function of rating
 *   size = rating * 4
 *  _______________
 * | RATING | MAX |
 * |    1   |   4 |
 * |    2   |   8 |
 * |    3   |  12 |
 * |    4   |  16 |
 * |    5   |  20 |
 * |    6   |  24 |
 * |________|_____|
 */
export const violatesRoomSize = (raid: DbRaid, userId: string) => {
  if (raid.host === userId) return false
  if (raid.players === undefined) return false
  if (raid.players[userId] !== undefined) return false
  const roomSize = (() => {
    if (raid.playerList.includes(raid.host)) {
      return raid.rating * 4 // Enable last slot
    } else {
      return raid.rating * 4 - 1 // Prevent taking of last slot
    }
  })()
  if (raid.playerList.length >= roomSize) return true
  return false
}
