import { Badge } from "./shared/badge"
import { DbRaid, Users } from './db-types'
import { Move, Pokemon } from "./battle/types"
import { randomItem } from "./utils"
import { Movepool } from "./battle/movepool"
import { PokemonQuestArgs } from "./dowsing-machine.utils"
import { SHINY_CHARM } from "./shared/quests"
import { ItemId } from "./shared/type-item"
import { potentialPrizes } from "./raid/prizes"
import { calculateNetWorth } from "./users.utils"
import { MoveId } from "./shared/type-move"

export interface RaidBattleSetting {
  buff: (opponent: Pokemon) => void
  moves: (self: Pokemon) => number
  targetingLogic: (self: Pokemon, turnCount: number, targets: Pokemon[]) => Pokemon
  moveLogic: (self: Pokemon, turnCount: number, inTurnCount: number) => Move<MoveId> | undefined
  pctLogs: Array<Array<number | string>>
  maxMembers: number
  /**
   * Number of wishing pieces needed.
   */
  wishes: number
  /**
   * Cost in number of raid passes.
   */
  cost: number
  /**
   * Specifies eligibility to create one of these raids,
   * but does not apply to joining one.
   */
  eligible?: (quest: PokemonQuestArgs) => boolean
  /**
   * List of potential prizes that you may get from winning.
   */
  prizes: ItemId[]
  /**
   * If true, players must manually claim prizes after raid.
   */
  mandateClaim: boolean
}

export const raidBattleSettings: RaidBattleSetting[] = [
  // 0-Star
  {
    buff: () => {},
    moves: () => 1,
    moveLogic: () => undefined,
    targetingLogic: (_, __, targets) => randomItem(targets),
    pctLogs: [],
    maxMembers: 1,
    wishes: 0,
    cost: 0,
    prizes: potentialPrizes[0],
    mandateClaim: false,
  },
  // 1-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 8
      opponent.currentHp *= 8
      opponent.attack *= 3.25
      opponent.spAttack *= 3.25
      opponent.defense *= 4
      opponent.spDefense *= 4
      opponent.speed *= 2
    },
    moves: () => 2,
    moveLogic: (_, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        const prob = Math.random()
        if (prob < 0.5) {
          return {...Movepool['Raid Protect']}
        }
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        if (prob < 0.083) { // 1/12 chance, up to 1/4 a turn
          return {...Movepool['Raid Sword']}
        } else if (prob < 0.167) { // 1/12 chance, up to 1/4 a turn
          return {...Movepool['Raid Shield']}
        } else if (prob < 0.2) { // 1/30 chance, up to 1/10 a turn
          return {...Movepool['Raid Heal']}
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.5, 'The opponent is growing weary.'],
    ],
    maxMembers: 4,
    wishes: 1,
    cost: 1,
    prizes: potentialPrizes[1],
    mandateClaim: false,
  },
  // 2-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 12.5
      opponent.currentHp *= 12.5
      opponent.attack *= 3.75
      opponent.spAttack *= 3.75
      opponent.defense *= 4.75
      opponent.spDefense *= 4.75
      opponent.speed *= 2.25
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.25) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (_, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        const prob = Math.random()
        if (prob < 0.8) {
          return {...Movepool['Raid Protect']}
        }
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        if (prob < 0.083) { // 1/12 chance, up to 1/4 a turn
          return {...Movepool['Raid Sword']}
        } else if (prob < 0.167) { // 1/12 chance, up to 1/4 a turn
          return {...Movepool['Raid Shield']}
        } else if (prob < 0.2) { // 1/30 chance, up to 1/10 a turn
          return {...Movepool['Raid Heal']}
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.25, 'The opponent is looking tired. It is acting more aggressively!']
    ],
    maxMembers: 8,
    wishes: 2,
    cost: 1,
    prizes: potentialPrizes[2],
    mandateClaim: false,
  },
  // 3-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 16
      opponent.currentHp *= 16
      opponent.attack *= 3.75
      opponent.spAttack *= 3.75
      opponent.defense *= 5
      opponent.spDefense *= 5
      opponent.speed *= 2.5
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.5) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (self: Pokemon, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.5) {
          // Different behavior when weakened
          if (prob < 0.15) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          }
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more aggressively!']
    ],
    maxMembers: 12,
    wishes: 3,
    cost: 2,
    prizes: potentialPrizes[3],
    mandateClaim: false,
  },
  // 4-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 20
      opponent.currentHp *= 20
      opponent.attack *= 4
      opponent.spAttack *= 4
      opponent.defense *= 5.25
      opponent.spDefense *= 5.25
      opponent.speed *= 2.75
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.5) {
        // Be more aggressive
        return 4
      }
      return 3
    },
    moveLogic: (self: Pokemon, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.5) {
          // Different behavior when weakened
          if (prob < 0.15) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          }
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more aggressively!']
    ],
    maxMembers: 16,
    wishes: 4,
    cost: 2,
    prizes: potentialPrizes[4],
    mandateClaim: false,
  },
  // 5-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 24
      opponent.currentHp *= 24
      opponent.attack *= 4
      opponent.spAttack *= 4
      opponent.defense *= 6
      opponent.spDefense *= 6
      opponent.speed *= 3
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.25) {
        // Be more aggressive
        return 5
      }
      return 4
    },
    moveLogic: (self: Pokemon, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.5) {
          // Different behavior when weakened
          if (prob < 0.15) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          }
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more defensively!'],
      [0.25, 'The opponent is looking exhausted. It is acting more aggressively!'],
    ],
    maxMembers: 20,
    wishes: 5,
    cost: 3,
    prizes: potentialPrizes[5],
    mandateClaim: false,
  },
  // 6-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 26
      opponent.currentHp *= 26
      opponent.attack *= 4
      opponent.spAttack *= 4
      opponent.defense *= 6.5
      opponent.spDefense *= 6.5
      opponent.speed *= 3
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.15) {
        // Be more aggressive
        return 6
      }
      return 5
    },
    moveLogic: (self: Pokemon, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.5) {
          // Different behavior when weakened
          if (prob < 0.15) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          }
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more defensively!'],
      [0.15, 'The opponent is looking exhausted. It is acting more aggressively!'],
    ],
    maxMembers: 24,
    wishes: 5,
    cost: 3,
    prizes: potentialPrizes[6],
    mandateClaim: false,
  },
  // 7-Star (Tiny Raids)
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 6
      opponent.currentHp *= 6
      opponent.attack *= 2
      opponent.spAttack *= 2
      opponent.defense *= 3
      opponent.spDefense *= 3
      opponent.speed *= 3
    },
    moves: (self: Pokemon) => {
      return 2
    },
    moveLogic: (self: Pokemon, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0 && Math.random() < 0.5) {
        // 50% odds
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.5) {
          // Different behavior when weakened
          if (prob < 0.15) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.25) {
            return {...Movepool['Raid Heal']}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.125) {
            return {...Movepool['Raid Heal']}
          }
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    /**
     * Requires more than 50 raid victories
     */
    eligible: (quest: PokemonQuestArgs) => quest.raidRecord && quest.raidRecord[1] > 50,
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more defensively!'],
    ],
    maxMembers: 4,
    wishes: 2,
    cost: 2,
    prizes: potentialPrizes[7],
    mandateClaim: true,
  },
  // 8-Star (Expert Raids)
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 10
      opponent.currentHp *= 10
      opponent.attack *= 3
      opponent.spAttack *= 3
      opponent.defense *= 5
      opponent.spDefense *= 5
      opponent.speed *= 3
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.5) {
        // Be more aggressive
        return 4
      }
      return 3
    },
    moveLogic: (self: Pokemon, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.5) {
          // Different behavior when weakened
          if (prob < 0.15) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          }
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, __, targets) => {
      // Go after the Pokemon with the least current HP.
      // This is a direct number, not pct.
      // Blissey may be at 10% but still not be picked.
      const weakerTargets = targets.sort((a, b) => {
        return a.currentHp - b.currentHp
      })
      return weakerTargets[0]
    },
    /**
     * Requires the shiny charm to be able to create these raids.
     */
    eligible: (quest: PokemonQuestArgs) => quest.hiddenItemsFound.includes(SHINY_CHARM),
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more aggressively!'],
    ],
    maxMembers: 4,
    wishes: 2,
    cost: 2,
    prizes: potentialPrizes[8],
    mandateClaim: true,
  },
]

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
 * Set the room size as a function of rating.
 */
export const violatesRoomSize = (raid: DbRaid, userId: string) => {
  if (raid.host === userId) return false
  if (raid.players === undefined) return false
  if (raid.players[userId] !== undefined) return false
  const roomSize = (() => {
    if (raid.playerList.includes(raid.host)) {
      // Enable last slot
      return raidBattleSettings[raid.rating].maxMembers
    } else {
      // Prevent taking of last slot
      return raidBattleSettings[raid.rating].maxMembers - 1
    }
  })()
  if (raid.playerList.length >= roomSize) return true
  return false
}

export const getPityCount = (user: Users.Doc) => {
  const bossLength = 10 // Hardcode for now
  const wealth = calculateNetWorth(user)
  const threshold = Math.floor(bossLength * (1 + Math.max(0, Math.log10(1 + wealth) - 3)))
  return threshold
}
