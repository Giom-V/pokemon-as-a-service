import { Ability } from "../battle-frontier-2"

interface AbilityDex {
  [name: string]: Ability
}

export const AbilityDex: AbilityDex = {
  SuperLuck: {
    name: 'Super Luck',
    turn: 0,
    onBattleStart: undefined,
    onItemUsed: undefined,
    onMoveHit: undefined,
    onMoveUsed: (_, move) => {
      move.criticalHit *= 2
      return { msg: [] }
    },
    onTurnEnd: undefined,
  }
}
