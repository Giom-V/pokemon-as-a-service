import { Badge } from "../../shared/src/badge3"
import { DbRaid, Users } from './db-types'
import { Pokemon } from "../../shared/src/battle/types"
import { TargetSelection, MoveSelection } from "../../shared/src/battle/natures"
import { randomItem } from "./utils"
import { Movepool } from "../../shared/src/battle/movepool"
import { isQuestComplete } from "../../shared/src/quests"
import { ItemId, ITEMS } from "../../shared/src/items-list"
import { calculateNetWorth, hasItem, hasPokemonFuzzy } from "./users.utils"
import { standardBosses } from "../../shared/src/raid-bosses"
import { getLocation } from "./location"
import { toRequirements } from "./users"
import { PokemonId, Type } from "../../shared/src/pokemon/types"
import { EXPIRY_TIME, raidBattleSettings as sharedSettings, SharedRaidSetting } from "../../shared/src/raid-settings"
import { get } from "../../shared/src/pokemon"
import { MoveId } from "../../shared/src/type-move-meta"

// STATES
export const CREATED = 0
export const COMPLETED = 1
export const IN_PROGRESS = 2
export const EXPIRED = 3
/**
 * Battle finished, but before submitting full results
 */
export const NEARLY_COMPLETED = 4

export interface RaidBattleSetting extends SharedRaidSetting {
  buff: (opponent: Pokemon) => void
  moves: (self: Pokemon) => number
  targetingLogic: TargetSelection
  moveLogic: MoveSelection
  /**
   * Custom messages to give when the boss drops below a certain percentage at the end of a turn
   */
  pctLogs: Array<Array<number | string>>
  /**
   * If true, players must manually claim prizes after raid.
   */
  mandateClaim: boolean
}

/**
 * Some raid bosses can select a custom raid move based on their
 * types. This is like them having Z-Moves.
 */
const typedRaidMoves: Record<Type, MoveId> = {
  Bug: 'Raid Swarm',
  Normal: 'Raid Normalize',
  Fighting: 'Raid Sprint',
  Flying: 'Raid Headwinds',
  Fire: 'Raid Boil',
  Poison: 'Raid Haze',
  Fairy: 'Raid Sparkle',
  Ghost: 'Raid Shadow',
  Psychic: 'Raid Mind Read',
  Dark: 'Raid Thief',
  Dragon: 'Raid Rebirth',
  Steel: 'Raid Smelt',
  Water: 'Raid Rogue Wave',
  Grass: 'Raid Shroom Burst',
  Ice: 'Raid Supercool',
  Electric: 'Raid Voltage Drop',
  Ground: 'Raid High Ground',
  Rock: 'Raid Vetrification',
  Status: 'Raid Heal',
}

export const raidBattleSettings: RaidBattleSetting[] = [
  // 0-Star. Not used.
  {
    ...sharedSettings[0],
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    buff: () => {},
    moves: () => 1,
    moveLogic: () => undefined,
    targetingLogic: (_, __, targets) => randomItem(targets),
    pctLogs: [],
    mandateClaim: false,
  },
  // 1-Star
  {
    ...sharedSettings[1],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 7
      opponent.currentHp *= 7
      opponent.attack *= 3.25
      opponent.spAttack *= 3.25
      opponent.defense *= 3
      opponent.spDefense *= 3
      opponent.speed *= 2
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.5) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (_, __, ___, turn, inTurn) => {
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
      [0.5, 'The opponent is growing frustrated!'],
    ],
    mandateClaim: false,
  },
  // 2-Star
  {
    ...sharedSettings[2],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 14
      opponent.currentHp *= 14
      opponent.attack *= 3.75
      opponent.spAttack *= 3.75
      opponent.defense *= 4.5
      opponent.spDefense *= 4.5
      opponent.speed *= 2.25
    },
    moves: (self: Pokemon) => {
      if (self.currentHp < 100) {
        // Be more aggressive
        return 4
      }
      if (self.currentHp / self.totalHp < 0.25) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (_, __, ___,  turn, inTurn) => {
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
    mandateClaim: false,
  },
  // 3-Star
  {
    ...sharedSettings[3],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 20
      opponent.currentHp *= 20
      opponent.attack *= 3.75
      opponent.spAttack *= 3.75
      opponent.defense *= 6
      opponent.spDefense *= 6
      opponent.speed *= 2.5
    },
    moves: (self: Pokemon) => {
      if (self.currentHp < 100) {
        // Be more aggressive
        return 4
      }
      if (self.currentHp / self.totalHp < 0.5) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (self: Pokemon, __, ___, turn, inTurn) => {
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
    mandateClaim: false,
  },
  // 4-Star
  {
    ...sharedSettings[4],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 21.75
      opponent.currentHp *= 21.75
      opponent.attack *= 4
      opponent.spAttack *= 4
      opponent.defense *= 5.25
      opponent.spDefense *= 5.25
      opponent.speed *= 2.75
    },
    moves: (self: Pokemon) => {
      if (self.currentHp < 100) {
        return 4
      }
      if (self.currentHp / self.totalHp < 0.5) {
        // Be more aggressive
        return 4
      }
      return 3
    },
    moveLogic: (self: Pokemon, __, ___, turn, inTurn) => {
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
    mandateClaim: false,
  },
  // 5-Star
  {
    ...sharedSettings[5],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 24.75
      opponent.currentHp *= 24.75
      opponent.attack *= 4
      opponent.spAttack *= 4
      opponent.defense *= 5.5
      opponent.spDefense *= 5.5
      opponent.speed *= 3
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.33) {
        // Be more aggressive
        return 4
      }
      return 4
    },
    moveLogic: (self: Pokemon, __, ___, turn, inTurn) => {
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
          } else if (prob < 0.4) {
            return {...Movepool[typedRaidMoves[self.type1]]}
          } else if (prob < 0.45) {
            return {...Movepool[typedRaidMoves[self.type2 ?? self.type1]]}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          } else if (prob < 0.325) {
            return {...Movepool[typedRaidMoves[self.type1]]}
          } else if (prob < 0.35) {
            return {...Movepool[typedRaidMoves[self.type2 ?? self.type1]]}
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
      [0.33, 'The opponent is looking exhausted. It is acting more aggressively!'],
    ],
    mandateClaim: true,
  },
  // 6-Star
  {
    ...sharedSettings[6],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 22
      opponent.currentHp *= 22
      opponent.attack *= 4
      opponent.spAttack *= 4
      opponent.defense *= 6.75
      opponent.spDefense *= 6.75
      opponent.speed *= 3
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.15) {
        // Be more aggressive
        return 5
      }
      return 4
    },
    moveLogic: (self: Pokemon, __, ___, turn, inTurn) => {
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
          } else if (prob < 0.4) {
            return {...Movepool[typedRaidMoves[self.type1]]}
          } else if (prob < 0.45) {
            return {...Movepool[typedRaidMoves[self.type2 ?? self.type1]]}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          } else if (prob < 0.325) {
            return {...Movepool[typedRaidMoves[self.type1]]}
          } else if (prob < 0.35) {
            return {...Movepool[typedRaidMoves[self.type2 ?? self.type1]]}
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
    mandateClaim: true,
  },
  // 7-Star (Tiny Raids)
  {
    ...sharedSettings[7],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 5.75
      opponent.currentHp *= 5.75
      opponent.attack *= 2
      opponent.spAttack *= 2
      opponent.defense *= 3.25
      opponent.spDefense *= 3.25
      opponent.speed *= 3
    },
    moves: (self) => {
      if (self.currentHp / self.totalHp < 0.5) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (self: Pokemon, __, ___, turn, inTurn) => {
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
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more defensively!'],
    ],
    mandateClaim: true,
  },
  // 8-Star (Expert Raids)
  {
    ...sharedSettings[8],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 8
      opponent.currentHp *= 8
      opponent.attack *= 3
      opponent.spAttack *= 3
      opponent.defense *= 4.25
      opponent.spDefense *= 4.25
      opponent.speed *= 3
    },
    moves: (self: Pokemon) => {
      if (self.currentHp < 100) {
        return 4
      }
      if (self.currentHp / self.totalHp < 0.5) {
        // Be more aggressive
        return 4
      }
      return 3
    },
    moveLogic: (self: Pokemon, __, ___, turn, inTurn) => {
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
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more aggressively!'],
    ],
    mandateClaim: true,
  },
  // 9-Star (Grand Underground Raids)
  {
    ...sharedSettings[9],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 6.5
      opponent.currentHp *= 6.5
      opponent.attack *= 3
      opponent.spAttack *= 3
      opponent.defense *= 4
      opponent.spDefense *= 4
      opponent.speed *= 2
    },
    moves: (self: Pokemon) => {
      const pct = self.currentHp / self.totalHp
      if (pct < 0.1) {
        return 4
      } else if (pct < 0.67) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (self: Pokemon, __, ___, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.33) {
          // Different behavior when weakened
          if (prob < 0.2) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.25) {
            return {...Movepool['Raid Heal']}
          }
        } else if (pct < 0.67) {
          if (prob < 0.2) {
            return {...Movepool['Raid Sword']} 
          } else if (prob < 0.25) {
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
    pctLogs: [
      [0.67, 'The opponent is looking endangered. It is acting more aggressively!'],
      [0.1, 'The opponent is looking extinct. It is acting more assertive!'],
    ],
    mandateClaim: true,
  },
  // 10-Star (Legendary Raids)
  {
    ...sharedSettings[10],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 6
      opponent.currentHp *= 6
      opponent.attack *= 3
      opponent.spAttack *= 3
      opponent.defense *= 2.25
      opponent.spDefense *= 2.25
      opponent.speed *= 2
    },
    moves: (self: Pokemon) => {
      const pct = self.currentHp / self.totalHp
      if (pct < 0.33) {
        return 3
      } else if (pct < 0.5) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (self: Pokemon, __, ___, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.33) {
          // Different behavior when weakened
          if (prob < 0.2) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else if (pct < 0.67) {
          if (prob < 0.2) {
            return {...Movepool['Raid Sword']} 
          } else if (prob < 0.25) {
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
    pctLogs: [
      [0.5, 'The opponent is growing tired but not finished. It is acting more aggressively!'],
      [0.33, 'The opponent has become enraged. It is acting more assertive!'],
    ],
    mandateClaim: true,
  },
  // 11-Star (Voyage Raids)
  {
    ...sharedSettings[11],
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 4.5
      opponent.currentHp *= 4.5
      opponent.attack *= 2.75
      opponent.spAttack *= 2.75
      opponent.defense *= 2
      opponent.spDefense *= 2
      opponent.speed *= 1.5
    },
    moves: (self: Pokemon) => {
      const pct = self.currentHp / self.totalHp
      if (pct < 0.33) {
        return 3
      } else if (pct < 0.5) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (self: Pokemon, __, ___, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.33) {
          // Different behavior when weakened
          if (prob < 0.2) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else if (pct < 0.67) {
          if (prob < 0.2) {
            return {...Movepool['Raid Sword']} 
          } else if (prob < 0.25) {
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
    pctLogs: [
      [0.5, 'The opponent is growing tired but not finished. It is acting more aggressively!'],
      [0.33, 'The opponent has become enraged. It is acting more assertive!'],
    ],
    mandateClaim: true,
  },
]

export const violatesSpeciesClause = (raid: DbRaid, userId: string, pkmn: PokemonId) => {
  const suggested = new Badge(pkmn);
  const { id } = suggested
  let seen = false;
  for (const [uid, player] of Object.entries(raid.players??{})) {
    if (userId === uid) continue;
    const badge = player.species.startsWith('potw-') 
                ? Badge.fromLegacy(player.species)
                : new Badge(player.species)
    if (badge.id !== id) continue;
    if (seen || badge.personality.shiny === suggested.personality.shiny) {
      return true;
    }
    seen = true;
  }
  return false;
}

/**
 * Set the room size as a function of rating.
 */
export const violatesRoomSize = (raid: DbRaid, userId: string) => {
  const raidPlus2 = (raid.timestamp as FirebaseFirestore.Timestamp).toMillis() + 1000 * 60 * 60 * 24 * 2
  if (raid.host === userId) return false
  if (raid.players === undefined) return false
  if (raid.players[userId] !== undefined) return false
  const roomSize = (() => {
    if (raid.playerList.includes(raid.host)) {
      // Enable last slot
      return raidBattleSettings[raid.rating].maxMembers
    } else if (Date.now() > raidPlus2) {
      // Host has relinquished their slot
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
  return Math.min(threshold, 30) // No more than 30 wishing pieces
}

/**
 * Asserts all properties of a raid within a DB transaction or throws
 * @param raid The raid the user is trying to join
 * @param user The user who is trying to join the raid
 */
export async function raidSelectPreconditionCheck(raid: DbRaid, user: Users.Doc, userId: string, species: PokemonId | 'null' | 'first', item?: ItemId) {
  const raidPrice = raidBattleSettings[raid.rating].cost

  const conditionalBosses = {}
  if (standardBosses[raid.rating]) {
    for (const boss of standardBosses[raid.rating]) {
      if (boss.condition) {
        conditionalBosses[boss.species] = boss.condition
      }
    }
  }

  if (raid.state != CREATED) {
    throw new Error('Cannot join this raid')
  }

  const timestamp = raid.timestamp as FirebaseFirestore.Timestamp
  if (timestamp.toMillis !== undefined) {
    if (timestamp.toMillis() < Date.now() - raidBattleSettings[raid.rating].expires) {
      // await doc.ref.update({ state: EXPIRED })
      throw new Error('This raid has expired')
    }
  } // Else this object is actually not a Firestore Timestamp

  if (species !== 'null' && conditionalBosses[raid.boss]) {
    // Check eligibility
    const location = await getLocation(raid.location)
    const questArgs = toRequirements(user, location)
    const conditionalErr = isQuestComplete(conditionalBosses[raid.boss], questArgs)
    if (conditionalErr !== true && raid.rating !== 10) {
      // For Legendary Raids, allow eligible players to join
      throw new Error(`Not eligible to join this raid: ${conditionalErr}`)
    }
  }

  if (species === 'null' /* && userId !== raid.host */) {
    if (raid.players![userId] === undefined || !raid.playerList.includes(userId)) {
      throw new Error('You are not in this raid. Sorry.')
    }
  }

  if (species === 'null') {
    return {state: 'LEAVE', raidPrice}
  }

  if (violatesRoomSize(raid, userId)) {
    throw new Error(`Precheck: The raid cannot handle any more players`)
  }

  if (userId !== raid.host && !(userId in raid.players!)) {
    const {items} = user
    if ('raidpass' in items && items.raidpass! < raidPrice) {
      throw new Error(`Precheck - You do not have the necessary ${raidPrice} number of raid passes`)
    }
  }

  const speciesToJoin: PokemonId = (() => {
    if (species === 'first') {
      // Select a canonically-valid pkmn
      let filterBadges = Object.keys(user.pokemon)
        .filter(b => {
          const badge = new Badge(b)
          return badge.toString() === b && !violatesSpeciesClause(raid, userId, b)
        }) as PokemonId[]

      if (raid.rating === 7) {
        filterBadges = filterBadges.filter(
          b => get(new Badge(b).toLegacyString())?.tiers?.includes('Tiny Cup')
        )
      }
      if (!filterBadges.length) {
        throw new Error('You have no smol Pokémon.')
      }

      // Join raid quickly
      const buddy = (() => {
        for (const b of filterBadges) {
          const badge = new Badge(b)
          if (badge.defaultTags?.includes('BUDDY')) {
            return b
          }
        }
        return undefined
      })()

      if (buddy && filterBadges.includes(buddy)) return buddy
      return new Badge(filterBadges[0]).toString() // Convert to canonical string
    } else {
      // User selected a real Pokémon, do checks
      if (!hasPokemonFuzzy(user, species)) {
        throw new Error(`You do not have that Pokémon ${species}`)
      }

      if (raid.rating === 7 &&
          !get(new Badge(species).toLegacyString())?.tiers?.includes('Tiny Cup')) {
        throw new Error(`You cannot use ${species}. It is not smol.`)
      }

      if (violatesSpeciesClause(raid, userId, species)) {
        throw new Error(`You cannot select species ${species} for this raid (Species Clause)`)
      }
      return species
    }
  })()

  // Check items
  if (item) {
    if (!hasItem(user, item)) {
      throw new Error(`You don't have the item ${item}`)
    }
    if (ITEMS[item].category === 'megastone' && !hasItem(user, 'megabracelet')) {
      throw new Error(`You don't have the Mega Bracelet.`)
    }
  }

  console.log('4', species)
  return {state: 'JOIN', raidPrice, speciesToJoin}
}
