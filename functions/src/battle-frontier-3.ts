import { Move, Item, Ability, Pokemon } from "./battle-frontier-2";

interface Movepool {
  [name: string]: Move
}

interface Inventory {
  [name: string]: Item
}

interface AbilityDex {
  [name: string]: Ability
}

export const Movepool: Movepool = {
  Noop: {
    name: 'Noop',
    accuracy: 0,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 1,
    type: 'Normal',
    applyEffect: () => { return { msg: [] }}
  },
  RazorLeaf: {
    name: 'Razor Leaf',
    accuracy: 0.95,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.9,
    type: 'Grass',
    applyEffect: () => { return { msg: [] }}
  },
  Spark: {
    name: 'Spark',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 1,
    type: 'Electric',
    applyEffect: () => { return { msg: [] }}
  },
  Splash: {
    name: 'Splash',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Water',
    applyEffect: () => { return { msg: ['Nothing happened'] } }
  },
  StringShot: {
    name: 'String Shot',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Bug',
    applyEffect: (_, target) => {
      target.speed /= 2
      return {
        msg: [`Target's speed fell`]
      }
    }
  },
  Tackle: {
    name: 'Tackle',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.5,
    type: 'Normal',
    applyEffect: () => { return { msg: [] }}
  }
}

export const Inventory: Inventory = {
  chilan: {
    name: 'Chilan Berry',
    consumed: false,
    onBattleStart: undefined,
    onTargetMove: function (_, __, move) {
      if (move.type === 'Normal' && !this.consumed) {
        move.power /= 2
        this.consumed = true
        return {
          msg: [`The move's power was weakened with the Chilan Berry`]
        }
      }
      return { msg: [] }
    },
    onCasterMove: undefined,
    onTurnEnd: undefined
  },
  lifeorb: {
    name: 'Life Orb',
    consumed: false,
    onCasterMove: (caster, _, move) => {
      move.power *= 1.25
      caster.currentHp -= caster.totalHp / 10
      return { msg: [] }
    },
    onBattleStart: undefined,
    onTargetMove: undefined,
    onTurnEnd: undefined,
  },
  scopelens: {
    name: 'Scope Lens',
    consumed: false,
    onBattleStart: undefined,
    onCasterMove: (_, __, move) => {
      move.criticalHit *= 2
      return { msg: [] }
    },
    onTargetMove: undefined,
    onTurnEnd: undefined,
  }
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
