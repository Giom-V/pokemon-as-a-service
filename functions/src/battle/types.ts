import { Type, PokemonDoc } from "../shared/pokemon/types"
import { WeatherEvent } from "./weather"
import { TerrainType } from "../shared/locations-list"
import { getCondition } from "./movepool"
import { MoveId } from "../shared/type-move"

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
  conditions?: Status[] // Things like Flinch aren't permanent in the same way
  movePrimary: Move<MoveId> | Move<MoveId>[]
  moveSecondary?: Move<MoveId>[]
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

export interface MoveInput {
  caster: Pokemon
  target: Pokemon
  move: Move<MoveId>
  field: Field
  prefix: Prefix
  targetPrefix: Prefix
  damage?: number
}

export interface Move<K> {
  name: K
  type: Type
  power: number // Percentage where 1 is the norm
  accuracy: number // Percentage where 1 is the norm
  criticalHit: number // Percentage where 1 is the norm
  attackKey: 'attack' | 'spAttack'
  defenseKey: 'defense' | 'spDefense'
  failed?: boolean // Set `failed` to true if move will fail somehow
  sound?: boolean // Use with 'Throat Chop' or sound spray
  priority?: number // Can move faster
  contact?: boolean
  onBeforeMove: (input: MoveInput) => Log
  onAfterMove: (input: MoveInput) => Log
}

export interface Item {
  name: string
  onBattleStart: (caster: Pokemon, target: Pokemon, consumed: boolean) => Log
  onCasterMove:  (caster: Pokemon, target: Pokemon, move: Move<MoveId>, consumed: boolean) => Log
  onTargetMove:  (caster: Pokemon, target: Pokemon, move: Move<MoveId>, consumed: boolean) => Log
  onAfterCasterMove?:  (caster: Pokemon, target: Pokemon, move: Move<MoveId>, consumed: boolean, damage: number) => Log
  onAfterTargetMove?:  (caster: Pokemon, target: Pokemon, move: Move<MoveId>, consumed: boolean, damage: number) => Log
  onTurnEnd:     (caster: Pokemon, consumed: boolean) => Log
}

export type TStatus =
  'Aqua Rung' |
  'AShadow' |
  'Asleep' |
  'Biding' |
  'Bound' |
  'Burn' |
  'Charging' |
  'Confusion' |
  'Drowsy' |
  'Encore' |
  'Energized' |
  'Fire Trap' |
  'Flinch' |
  'Float' |
  'Focused' |
  'Frozen' |
  'Grounded' |
  'Ingrained' |
  'Levitating' |
  'Outraged' |
  'Paralyzed' |
  'Petal Dancing' |
  'Poison' |
  'PoisonBad' |
  'Protect' |
  'ProtectQuick' |
  'Quick' |
  'Raid' |
  'Raid Protect' |
  'Recharge' |
  'Safeguard' |
  'Seeded' |
  'SkyDropping' |
  'Speechless' |
  'Switcherooed' |
  'Thrashing' |
  'Underground' |
  'Underwater' |
  'InAir' |
  'Bouncing' |
  'Wishful' |
  'WindingRazors' |
  'SkullDrawn' |
  'SkyPrepared' |
  'Immobile'

export interface Status {
  name: TStatus
  turnsActive: number
  onActivation: (battler: Pokemon) => Log
  onDeactivation: (battler: Pokemon) => Log
  onTurnStart:  (status: Status, battler: Pokemon, move: Move<MoveId>) => Log
  onTargetMove: (input: MoveInput) => Log
  onAfterTargetMove: (input: MoveInput) => Log
  onTurnEnd:    (battler: Pokemon, status: Status) => Log
}

export interface Ability {
  name: string
  turn: number
  onBattleStart: (caster: Pokemon, target: Pokemon) => Log
  onMoveUsed:    (caster: Pokemon, move: Move<MoveId>) => Log
  onMoveHit:     (caster: Pokemon, target: Pokemon, move: Move<MoveId>) => Log
  onTurnEnd:     (caster: Pokemon) => Log
  onItemUsed:    (caster: Pokemon, item: Item) => Log
}

export type Prefix = 'Your' | 'Opposing'

export interface SideField {
  reflect: number
  lightscreen: number
  mist: number
  tailwind: number
  pledgeGrass: boolean
  pledgeFire: boolean
  pledgeWater: boolean
  marsh: number
  firefield: number
  rainbow: number
  fusionFire: boolean
  fusionElectric: boolean
}

export interface Field {
  weather: WeatherEvent
  locationTerrain: TerrainType
  terrain?: never
  naturePower: Type
  mudSport: number
  trickRoom: number
  wonderRoom: number
  magicRoom: number
  sides: {
    [key in Prefix]: SideField
  }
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
  if (getCondition(target, 'Protect')) return log // Can't deal damage while protected
  const hpCurrent = Math.floor(target.currentHp)
  target.currentHp = Math.min(Math.max(Math.floor(target.currentHp - damage), 0), target.totalHp)
  log.add(`${target.species}: ${hpCurrent} -> ${target.currentHp}`)
  return log
}

export const logHeal = (target: Pokemon, damage: number) => {
  const heal = -damage
  const log = newLog()
  if (target.fainted) return log // Don't beat a dead horse
  const hpCurrent = Math.floor(target.currentHp)
  target.currentHp = Math.min(Math.max(Math.floor(target.currentHp - heal), 0), target.totalHp)
  log.add(`${target.species}: ${hpCurrent} -> ${target.currentHp}`)
  return log
}
