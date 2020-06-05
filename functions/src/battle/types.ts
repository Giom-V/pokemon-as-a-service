import { Type } from "../pokemon"

export interface PokemonDoc {
  species: string
  abilityName?: string
  type1: Type
  type2?: Type
  hp: number
  attack: number
  defense: number
  spAttack: number
  spDefense: number
  speed: number
  move: string | string[]
  moveSupport?: string
  moveTMs?: string[]
}

export interface Pokemon extends PokemonDoc {
  badge: string
  ability?: Ability
  heldItem?: Item
  heldItemKey?: string
  heldItemConsumed: boolean
  heldItemTotallyConsumed: boolean
  currentHp: number
  totalHp: number
  status?: Status
  tempStatus?: Status // Things like Flinch aren't permanent in the same way
  movePrimary: Move | Move[]
  moveSecondary: Move
  fainted: boolean
  moves: {
    lastMove: string
  }
  statBuffs: {
    attack: number
    defense: number
    spAttack: number
    spDefense: number
    speed: number
  }
}

export const statBuff = (counter: number) => {
  return {
    [-6]: .25,
    [-5]: .28,
    [-4]: .33,
    [-3]: .4,
    [-2]: .5,
    [-1]: .66,
    0: 1,
    1: 1.5,
    2: 2,
    3: 2.5,
    4: 3,
    5: 3.5,
    6: 4,
  }[counter]
}

export type Stat = 'attack' | 'defense' | 'spAttack' | 'spDefense' | 'speed'

export interface Move {
  name: string
  type: Type
  power: number // Percentage where 1 is the norm
  accuracy: number // Percentage where 1 is the norm
  criticalHit: number // Percentage where 1 is the norm
  attackKey: 'attack' | 'spAttack'
  defenseKey: 'defense' | 'spDefense'
  failed?: boolean // Set `failed` to true if move will fail somehow
  onBeforeMove: (caster: Pokemon, target: Pokemon, move: Move) => Log
  onAfterMove: (caster: Pokemon, target: Pokemon, move: Move, damage: number) => Log
}

export interface Item {
  name: string
  onBattleStart: (caster: Pokemon, target: Pokemon, consumed: boolean) => Log
  onCasterMove:  (caster: Pokemon, target: Pokemon, move: Move, consumed: boolean) => Log
  onTargetMove:  (caster: Pokemon, target: Pokemon, move: Move, consumed: boolean) => Log
  onAfterTargetMove?:  (caster: Pokemon, target: Pokemon, move: Move, consumed: boolean) => Log
  onTurnEnd:     (caster: Pokemon, consumed: boolean) => Log
}

interface WeatherEvent {
  name: string
  turnsActive: number
  onActivation:   (caster: Pokemon, target: Pokemon) => Log
  onDeactivation: (caster: Pokemon, target: Pokemon) => Log
  onCasterMove:   (caster: Pokemon, target: Pokemon) => Log
  onTurnEnd:      (battlers: Pokemon[]) => Log
}

export interface Status {
  name: string
  turnsActive: number
  onActivation: (battler: Pokemon) => Log
  onDeactivation?: (battler: Pokemon) => Log
  onTurnStart:  (status: Status, battler: Pokemon, move: Move) => Log
  onTargetMove: (caster: Pokemon, target: Pokemon, move: Move) => Log
  onTurnEnd:    (battler: Pokemon) => Log
}

export interface Ability {
  name: string
  turn: number
  onBattleStart: (caster: Pokemon, target: Pokemon) => Log
  onMoveUsed:    (caster: Pokemon, move: Move) => Log
  onMoveHit:     (caster: Pokemon, target: Pokemon, move: Move) => Log
  onTurnEnd:     (caster: Pokemon) => Log
  onItemUsed:    (caster: Pokemon, item: Item) => Log
}

export interface Field {
  trickRoom: boolean
  weather?: WeatherEvent
  terrain?: never
  naturePower: Type
}

export interface Log {
  msg: string[]
  add?: (msg: string) => Log
  push?: (log: Log) => Log
}

export const newLog = () => { 
  return {
    msg: [],
    add: function (msg: string) {
      this.msg.push(msg)
      return this
    },
    push: function (log: Log) {
      this.msg.push(...log.msg)
      return log
    }
  }
}

export const logDamage = (target: Pokemon, damage: number) => {
  const log = newLog()
  if (target.fainted) return log // Don't beat a dead horse
  const hpCurrent = Math.floor(target.currentHp)
  target.currentHp = Math.min(Math.max(Math.floor(target.currentHp - damage), 0), target.totalHp)
  log.add(`${target.species}: ${hpCurrent} -> ${target.currentHp}`)
  return log
}
