import { Pokemon, Move, logDamage, Status, newLog, Stat, Log, Field, statBuff, logHeal, TStatus } from "./types"
import { StatusMap } from "./status"
import * as Pkmn from '../pokemon'
import { randomItem } from "../utils"
import { MoveId } from "../type-move"
import { Weathers } from "./weather"
import { TerrainType } from "../locations-list"

type Movepool = {
  [name in MoveId]: Move
}

const nop = () => { return { msg: [] }}
const BURN_25 = (_, target: Pokemon) => {
  if (target.type1 !== 'Fire' && target.type2 !== 'Fire') {
    if (Math.random() < 0.25) {
      return APPLY_STATUS(target, StatusMap.Burn,
        `${target.species} was burned!`)
    }
  }
  return { msg: [] }
}

const BURN_100 = (_, target: Pokemon) => {
  if (target.type1 !== 'Fire' && target.type2 !== 'Fire') {
    return APPLY_STATUS(target, StatusMap.Burn,
      `${target.species} was burned!`)
  }
  return { msg: ['It had no effect.'] }
}

const CONFUSE_25 = (_, target: Pokemon) => {
  if (Math.random() < 0.25) {
    return APPLY_TEMP_STATUS(target, StatusMap.Confusion,
      `${target.species} became confused!`)
  }
  return { msg: [] }
}
const CONFUSE_100 = (_, target: Pokemon) => {
  return APPLY_TEMP_STATUS(target, StatusMap.Confusion,
    `${target.species} became confused!`)
}

const FLINCH_25 = (_, target: Pokemon) => {
  if (Math.random() < 0.25) {
    return APPLY_TEMP_STATUS(target, StatusMap.Flinch)
  }
  return { msg: [] }
}

const FLINCH_100 = (_, target: Pokemon) => {
  return APPLY_TEMP_STATUS(target, StatusMap.Flinch)
}

const FREEZE_25 = (_, target: Pokemon, __, ___, field: Field) => {
  if (field.weather.name === 'Heat Wave') {
    return {msg: []} // Cannot freeze in harsh sunlight
  }
  if (target.type1 !== 'Ice' && target.type2 !== 'Ice') {
    if (Math.random() < 0.25) {
      return APPLY_STATUS(target, StatusMap.Frozen,
        `${target.species} became frozen!`)
    }
  }
  return { msg: [] }
}
const SLEEP_25 = (_, target: Pokemon) => {
  if (Math.random() < 0.25) {
    return APPLY_STATUS(target, StatusMap.Asleep,
      `${target.species} fell asleep!`)
  }
  return { msg: [] }
}
const PARALYZE_25 = (_, target: Pokemon) => {
  if (target.type1 !== 'Electric' && target.type2 !== 'Electric') {
    if (Math.random() < 0.25) {
      return APPLY_STATUS(target, StatusMap.Paralyzed,
        `${target.species} became paralyzed! It may be unable to move.`)
    }
  }
  return { msg: [] }
}
const PARALYZE_50 = (_, target: Pokemon) => {
  if (target.type1 !== 'Electric' && target.type2 !== 'Electric') {
    if (Math.random() < 0.50) {
      return APPLY_STATUS(target, StatusMap.Paralyzed,
        `${target.species} became paralyzed! It may be unable to move.`)
    }
  }
  return { msg: [] }
}
const PARALYZE_100 = (_, target: Pokemon) => {
  if (target.type1 !== 'Electric' && target.type2 !== 'Electric') {
    return APPLY_STATUS(target, StatusMap.Paralyzed,
      `${target.species} became paralyzed! It may be unable to move.`)
  }
  return { msg: [] }
}
const POISON_25 = (_, target: Pokemon) => {
  if (target.type1 !== 'Poison' && target.type2 !== 'Poison') {
    if (Math.random() < 0.25) {
      return APPLY_STATUS(target, StatusMap.Poison,
        `${target.species} was poisoned!`)
    }
  }
  return { msg: [] }
}
const POISON_50 = (_, target: Pokemon) => {
  if (target.type1 !== 'Poison' && target.type2 !== 'Poison') {
    if (Math.random() < 0.5) {
      return APPLY_STATUS(target, StatusMap.Poison,
        `${target.species} was poisoned!`)
    }
  }
  return { msg: [] }
}

const POISON_100 = (_, target: Pokemon) => {
  if (target.type1 !== 'Poison' && target.type2 !== 'Poison') {
    return APPLY_STATUS(target, StatusMap.Poison,
      `${target.species} was poisoned!`)
  }
  return { msg: ['It had no effect'] }
}

const SELFCONFUSE_33 = (caster: Pokemon): Log => {
  // As we don't have turn counting, we do a random roll
  if (Math.random() < 0.33) {
    return APPLY_TEMP_STATUS(caster, StatusMap.Confusion,
      `${caster.species} became confused!`)
  }
  return { msg: [] }
}
const RECHARGE = (caster: Pokemon): Log => {
  return APPLY_TEMP_STATUS(caster, StatusMap.Recharge, '')
  return { msg: [] }
}
const HIT_MANY = (move: Move, mult: number, min: number, max: number): Log => {
  const times = Math.floor(Math.random() * (max - min)) + min
  move.power = mult * times
  return {
    msg: [`Hit ${times} times!`]
  }
}

export const BUFF_STAT = (caster: Pokemon, stat: Stat, stages = 1, field?: Field): Log => {
  const log = newLog()
  if (field?.mist && stages < 0) {
    return log // Exit early
  }
  if (caster.statBuffs[stat] >= 6 && stages > 0) {
    log.add(`${caster.species}'s ${stat} won't go any higher!`)
    return log
  }
  if (caster.statBuffs[stat] <= -6 && stages < 0) {
    log.add(`${caster.species}'s ${stat} won't go any lower!`)
    return log
  }
  caster.statBuffs[stat] += stages
  // Clamp -6 <= stat <= 6
  caster.statBuffs[stat] = Math.max(-6, Math.min(6, caster.statBuffs[stat]))
  const statMgs = {
    [-3]: 'dropped severely',
    [-2]: 'dropped sharply',
    [-1]: 'fell',
    0: '',
    1: 'rose',
    2: 'rose sharply',
    3: 'rose dramatically',
  }
  log.add(`${caster.species}'s ${stat} ${statMgs[stages]}`)
  return log
}

const BUFF_ALL = (caster: Pokemon): Log => {
  if (Math.random() < 0.17) {
    // Do not create a message for every stat
    BUFF_STAT(caster, 'attack')
    BUFF_STAT(caster, 'defense')
    BUFF_STAT(caster, 'spAttack')
    BUFF_STAT(caster, 'spDefense')
    BUFF_STAT(caster, 'speed')
    return {
      msg: [`All of ${caster.species}'s stats rose!`]
    }
  }
  return { msg: [] }
}

const ATK_BUFF_25 = (caster: Pokemon): Log => {
  if (Math.random() < 0.25) {
    return BUFF_STAT(caster, 'attack')
  }
  return { msg: [] }
}

const ATK_NERF_25 = (_, target: Pokemon, __, ___, field): Log => {
  if (Math.random() < 0.25) {
    return BUFF_STAT(target, 'attack', -1, field)
  }
  return { msg: [] }
}

const DEF_BUFF_25 = (caster: Pokemon): Log => {
  if (Math.random() < 0.25) {
    return BUFF_STAT(caster, 'defense')
  }
  return { msg: [] }
}

const DEF_NERF_25 = (_, target: Pokemon, __, ___, field): Log => {
  if (Math.random() < 0.25) {
    return BUFF_STAT(target, 'defense', -1, field)
  }
  return { msg: [] }
}

const SPD_NERF_25 = (_, target: Pokemon, __, ___, field): Log => {
  if (Math.random() < 0.25) {
    return BUFF_STAT(target, 'speed', -1, field)
  }
  return { msg: [] }
}

const SPATK_BUFF_25 = (caster: Pokemon): Log => {
  if (Math.random() < 0.25) {
    return BUFF_STAT(caster, 'spAttack', 1)
  }
  return { msg: [] }
}

const SPATK_NERF_25 = (_, target: Pokemon, __, ___, field): Log => {
  if (Math.random() < 0.25) {
    return BUFF_STAT(target, 'spAttack', -1, field)
  }
  return { msg: [] }
}

const SPDEF_NERF_25 = (_, target: Pokemon, __, ___, field: Field): Log => {
  if (Math.random() < 0.25) {
    return BUFF_STAT(target, 'spDefense', -1, field)
  }
  return { msg: [] }
}

const RECOIL = (caster: Pokemon, damage: number, rate: number): Log => {
  const log = logDamage(caster, damage / rate)
  log.add(`${caster.species} took damage in recoil`)
  return log
}

const DOUBLE_IF_ITEM = (_, target: Pokemon, move: Move) => {
  if (!target.heldItem || target.heldItemConsumed) {
    move.power *= 2
  }
  return { msg: [] }
}

const DOUBLE_IF_PINCH = (_, target: Pokemon, move: Move) => {
  if (target.currentHp * 2 <= target.totalHp) {
    move.power *= 2
  }
  return { msg: [] }
}

const POWER_BY_HP = (caster: Pokemon, _, move: Move) => {
  const ratio = caster.currentHp / caster.totalHp
  move.power = 1.75 * ratio
  return { msg: [] }
}

const FORCE_CONSUME = (caster: Pokemon, target: Pokemon, move: Move, msg: string) => {
  if (target.heldItem && !target.heldItemConsumed) {
    // Nom nom
    target.heldItem.onCasterMove(caster, target, move, false)
    target.heldItem.onTargetMove(caster, target, move, false)
    target.heldItemConsumed = true
    return {
      msg: [`${caster.species} ${msg} ${target.species}'s ${target.heldItem.name}!`]
    }
  }
  return { msg: [] }
}

const APPLY_STATUS = (target: Pokemon, status: Status, msg?: string) => {
  if (!target.status) {
    target.status = {...status}
    const log = newLog()
    const activationLog = status.onActivation(target)
    if (activationLog) {
      log.push(activationLog)
    }
    log.add(msg)
    return log
  }
  return { msg: [] }
}

export const APPLY_TEMP_STATUS = (target: Pokemon, status: Status, msg?: string) => {
  if (!target.conditions) {
    // New array
    target.conditions = []
  }
  // Check if we have this condition
  const index = target.conditions
      .findIndex(condition => condition.name === status.name)
  if (index !== -1) {
    return { msg: [] }
  }
  status.turnsActive = 0
  target.conditions.push({...status})
  const log = newLog()
  const activationLog = status.onActivation(target)
  if (activationLog) {
    log.push(activationLog)
  }
  log.add(msg)
  return log
}

export const getCondition = (target: Pokemon, status: TStatus) => {
  if (!target.conditions) {
    return undefined
  }
  const index = target.conditions
      .findIndex(condition => condition.name === status)
  if (index !== -1) {
    return target.conditions[index]
  }
  return undefined
}

export const removeCondition = (target: Pokemon, status: TStatus) => {
  if (!target.conditions) {
    return
  }
  const index = target.conditions
      .findIndex(condition => condition.name === status)
  if (index !== -1) {
    target.conditions.splice(index, 1)
  }
  return
}

const applyStaticDamage = (caster: Pokemon, target: Pokemon, damage) => {
  if (getCondition(target, 'Raid Protect')) {
    const log = logDamage(target, 2) /* Hard-coded 2pt dmg */
    // Placeholder move to break a shield layer
    log.push(getCondition(target, 'Raid Protect').onTargetMove(target, caster, {...Movepool.Acid}))
    return log
  } else {
    return logDamage(target, damage)
  }
}

// 99+ moves
export const Movepool: Movepool = {
  Acid: {
    name: 'Acid',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: POISON_25,
  },
  Acrobatics: {
    name: 'Acrobatics',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.85,
    type: 'Flying',
    onBeforeMove: DOUBLE_IF_ITEM,
    onAfterMove: nop
  },
  Acupressure: {
    name: 'Acupressure',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const randomStat = randomItem([
        'attack', 'defense', 'spAttack', 'spDefense', 'speed'
      ])
      return BUFF_STAT(caster, randomStat, 2)
    }
  },
  'Aerial Ace': {
    name: 'Aerial Ace',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Aeroblast: {
    name: 'Aeroblast',
    accuracy: 0.95,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 2,
    power: 1.15,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Agility: {
    name: 'Agility',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      return BUFF_STAT(caster, 'speed', 2)
    }
  },
  'Air Cutter': {
    name: 'Air Cutter',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 2,
    power: 0.75,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Air Slash': {
    name: 'Air Slash',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  Amnesia: {
    name: 'Amnesia',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      return BUFF_STAT(caster, 'spDefense', 2)
    }
  },
  'Ancient Power': {
    name: 'Ancient Power',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.8,
    type: 'Rock',
    onBeforeMove: nop,
    onAfterMove: BUFF_ALL
  },
  'Aqua Ring': {
    name: 'Aqua Ring',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = newLog()
      log.add(`${caster.species} covered itself in a watery veil`)
      APPLY_TEMP_STATUS(caster, StatusMap['Aqua Rung'])
      return log
    }
  },
  'Aqua Tail': {
    name: 'Aqua Tail',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.2,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  Astonish: {
    name: 'Astonish',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.5,
    type: 'Ghost',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25,
  },
  'Aurora Beam': {
    name: 'Aurora Beam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Ice',
    onBeforeMove: nop,
    onAfterMove: ATK_NERF_25
  },
  'Barrier': {
    name: 'Barrier',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: (caster) => BUFF_STAT(caster, 'defense', 2)
  },
  'Belly Drum': {
    name: 'Belly Drum',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: (caster, _, move) => {
      if (caster.currentHp <= caster.totalHp / 2) {
        move.failed = true
      }
      return newLog()
    },
    onAfterMove: (caster) => {
      caster.statBuffs.attack = 6
      const log = logDamage(caster, caster.totalHp / 2)
      log.add(`${caster.species} cut its HP and maximized its attack`)
      return log
    }
  },
  Bide: {
    name: 'Bide',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0,
    type: 'Normal',
    onBeforeMove: (caster, _, move) => {
      const condition = getCondition(caster, 'Biding')
      if (condition && condition.turnsActive === 2) {
        // Make power proportional to current/total HP
        const damage = caster['bideLastHp'] - caster.currentHp
        const proportion = damage / caster.totalHp
        // At 0%  - 0
        // At 50% - 1.5
        // At 99% - 2.97
        move.power = 3 * proportion
        caster['bideLastHp'] = caster.currentHp
        removeCondition(caster, 'Biding') // Reset
        return {
          msg: [`${caster.species} unleashed its power!`]
        }
      } else if (condition && condition.turnsActive < 2) {
        move.failed = true
        return {
          msg: [`${caster.species} is biding its time...`]
        }
      } else {
        move.failed = true
        caster['bideLastHp'] = caster.currentHp
        return APPLY_TEMP_STATUS(caster, StatusMap.Biding,
          `${caster.species} has started concentrating...`)
      }
    },
    onAfterMove: nop,
  },
  Bite: {
    name: 'Bite',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.7,
    type: 'Dark',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Blast Burn': {
    name: 'Blast Burn',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 2.3,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: RECHARGE
  },
  'Blaze Kick': {
    name: 'Blaze Kick',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.95,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_25,
  },
  'Blizzard': {
    name: 'Blizzard',
    accuracy: 0.75,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.5,
    type: 'Ice',
    onBeforeMove: (_, __, move, field) => {
      if (field.weather.name === 'Hail') {
        move.accuracy = Infinity
      }
      return {msg: []}
    },
    onAfterMove: FREEZE_25
  },
  'Body Slam': {
    name: 'Body Slam',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: PARALYZE_25
  },
  'Bone Club': {
    name: 'Bone Club',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1.5,
    power: 1.25,
    type: 'Ground',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Brave Bird': {
    name: 'Brave Bird',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, damage) => {
      return RECOIL(caster, damage, 4)
    }
  },
  'Brick Break': {
    name: 'Brick Break',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Fighting',
    onBeforeMove: (_, __, move, field) => {
      if (field.reflect) {
        // If reflect is up, this move will break it
        // But first we need to wait after damage is done
        // So let's just double the move power to simulate
        // the reflect breaking
        move.power *= 2
      }
      return newLog()
    },
    onAfterMove: (_, __, ___, ____, field) => {
      // Break screens
      const log = newLog()
      if (field.reflect) {
        log.add('The reflected barrier shattered')
        field.reflect = 0
      }
      if (field.lightScreen) {
        log.add('The light screen shattered')
        field.lightScreen = 0
      }
      return log
    }
  },
  'Brine': {
    name: 'Brine',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Water',
    onBeforeMove: DOUBLE_IF_PINCH,
    onAfterMove: nop,
  },
  Bubble: {
    name: 'Bubble',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.7,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Bubble Beam': {
    name: 'Bubble Beam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: SPD_NERF_25
  },
  'Bug Bite': {
    name: 'Bug Bite',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.75,
    type: 'Bug',
    onBeforeMove: nop,
    onAfterMove: (caster, target, move) => {
      return FORCE_CONSUME(caster, target, move, 'ate the')
    }
  },
  'Bug Buzz': {
    name: 'Bug Buzz',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.95,
    type: 'Bug',
    sound: true,
    onBeforeMove: nop,
    onAfterMove: SPDEF_NERF_25
  },
  'Bulk Up': {
    name: 'Bulk Up',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      BUFF_STAT(caster, 'attack')
      BUFF_STAT(caster, 'defense')
      return { msg: [`${caster.species} bulked up`] }
    }
  },
  Bulldoze: {
    name: 'Bulldoze',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.8,
    type: 'Ground',
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => BUFF_STAT(target, 'speed', -1, field)
  },
  'Bullet Seed': {
    name: 'Bullet Seed',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Grass',
    onBeforeMove: (_, __, move) => {
      return HIT_MANY(move, 0.3, 2, 5)
    },
    onAfterMove: nop,
  },
  'Calm Mind': {
    name: 'Calm Mind',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      BUFF_STAT(caster, 'spAttack')
      BUFF_STAT(caster, 'spDefense')
      return { msg: [`${caster.species}'s mind calmed down`] }
    }
  },
  'Charge Beam': {
    name: 'Charge Beam',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.05,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: SPATK_BUFF_25
  },
  'Charm': {
    name: 'Charm',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Fairy',
    onBeforeMove: nop,
    onAfterMove: (_, target: Pokemon, __, ___, field) => {
      return BUFF_STAT(target, 'attack', -2, field)
    }
  },
  'Close Combat': {
    name: 'Close Combat',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.3,
    type: 'Fighting',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, ___, field) => {
      const log = newLog()
      log.push(BUFF_STAT(caster, 'defense', -1, field))
      log.push(BUFF_STAT(caster, 'spDefense', -1, field))
      return log
    }
  },
  Confide: {
    name: 'Confide',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => BUFF_STAT(target, 'spAttack', -1, field)
  },
  'Confuse Ray': {
    name: 'Confuse Ray',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Ghost',
    onBeforeMove: nop,
    onAfterMove: CONFUSE_100,
  },
  Confusion: {
    name: 'Confusion',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.7,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: CONFUSE_25,
  },
  'Cosmic Power': {
    name: 'Cosmic Power',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = newLog()
      log.push(BUFF_STAT(caster, 'defense', 1))
      log.push(BUFF_STAT(caster, 'spDefense', 1))
      return log
    }
  },
  'Cotton Spore': {
    name: 'Cotton Spore',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => BUFF_STAT(target, 'speed', -2, field)
  },
  Counter: {
    name: 'Counter',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Fighting',
    priority: -5,
    onAfterMove: (caster, target, move) => {
      if (!caster.moves.lastMove) {
        return { msg: [] }
      }
      const lastMove = Movepool[caster.moves.lastMove]
      if (lastMove.attackKey === 'spAttack') {
        move.failed = true
        return { msg: ['Nothing happened'] }
      }
      const hp = caster['counterLastHp'] || caster.totalHp
      const delta = hp - caster.currentHp
      if (delta < 0) {
        // Healed
        move.failed = true
        return { msg: ['Nothing happened'] }
      }
      caster['counterLastHp'] = caster.currentHp
      return applyStaticDamage(caster, target, delta * 2)
    },
    onBeforeMove: (_, __, move) => {
      move.power = 0
      return nop()
    },
  },
  Crabhammer: {
    name: 'Crabhammer',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 1.25,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Cross Poison': {
    name: 'Cross Poison',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.9,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Crunch: {
    name: 'Crunch',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.95,
    type: 'Dark',
    onBeforeMove: nop,
    onAfterMove: DEF_NERF_25,
  },
  'Crush Claw': {
    name: 'Crush Claw',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.95,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: DEF_NERF_25,
  },
  'Dazzling Gleam': {
    name: 'Dazzling Gleam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Fairy',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Dark Pulse': {
    name: 'Dark Pulse',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.95,
    type: 'Dark',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Defense Curl': {
    name: 'Defense Curl',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => BUFF_STAT(caster, 'defense')
  },
  Defog: {
    name: 'Defog',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: (_, target, ___, ____, field) => {
      const log = newLog()
      log.add('The field was cleared')
      field.lightScreen = 0
      field.reflect = 0
      if (getCondition(target, 'Safeguard')) {
        // Doesn't hit all targets
        removeCondition(target, 'Safeguard')
        log.add(`${target.species} safeguard was removed`)
      }
      return log
    }
  },
  'Dig': {
    name: 'Dig',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.1,
    type: 'Ground',
    onBeforeMove: (caster, _, move) => {
      const underground = getCondition(caster, 'Underground')
      if (!underground) {
        move.failed = true
        return APPLY_TEMP_STATUS(caster, StatusMap.Underground,
          `${caster.species} burrowed a hole`)
      }
      removeCondition(caster, 'Underground')
      return {
        msg: [`${caster.species} came up from the ground!`]
      }
    },
    onAfterMove: nop,
  },
  'Disarming Voice': {
    name: 'Disarming Voice',
    accuracy: Infinity,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Fairy',
    sound: true,
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  Discharge: {
    name: 'Discharge',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.8,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: PARALYZE_50
  },
  'Dive': {
    name: 'Dive',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.1,
    type: 'Water',
    onBeforeMove: (caster, _, move) => {
      const dive = getCondition(caster, 'Underwater')
      if (!dive) {
        move.failed = true
        return APPLY_TEMP_STATUS(caster, StatusMap.Underwater,
          `${caster.species} dove into the water`)
      }
      removeCondition(caster, 'Underwater') // Reset
      return {
        msg: [`${caster.species} came up from the water!`]
      }
    },
    onAfterMove: nop,
  },
  'Dizzy Punch': {
    name: 'Dizzy Punch',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: CONFUSE_25,
  },
  'Double-Edge': {
    name: 'Double-Edge',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, damage) => {
      return RECOIL(caster, damage, 4)
    }
  },
  'Double Hit': {
    name: 'Double Hit',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.15,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: () => {
      const log = newLog()
      log.add('Hit twice')
      return log
    }
  },
  'Double Kick': {
    name: 'Double Kick',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.8,
    type: 'Fighting',
    onBeforeMove: nop,
    onAfterMove: () => {
      const log = newLog()
      log.add('Hit two times')
      return log
    }
  },
  'Double Slap': {
    name: 'Double Slap',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.8,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: () => {
      const log = newLog()
      log.add('Hit two times')
      return log
    }
  },
  'Draco Meteor': {
    name: 'Draco Meteor',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.85,
    type: 'Dragon',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, ___, field) => BUFF_STAT(caster, 'spAttack', -2, field)
  },
  'Dragon Breath': {
    name: 'Dragon Breath',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Dragon',
    onBeforeMove: nop,
    onAfterMove: PARALYZE_25
  },
  'Dragon Dance': {
    name: 'Dragon Dance',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      BUFF_STAT(caster, 'attack')
      BUFF_STAT(caster, 'speed')
      return { msg: [`${caster.species} danced draconically`] }
    }
  },
  'Dragon Pulse': {
    name: 'Dragon Pulse',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Dragon',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Dragon Rage': {
    name: 'Dragon Rage',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Dragon',
    onBeforeMove: (_, __, move) => {
      move.power = 0
      return nop()
    },
    onAfterMove: (caster, target) => {
      return applyStaticDamage(caster, target, 40)
    }
  },
  'Draining Kiss': {
    name: 'Draining Kiss',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.825,
    type: 'Fairy',
    onBeforeMove: nop,
    onAfterMove: (caster, target) => {
      const log = logHeal(caster, target.totalHp / 16)
      log.add(`${target.species} had its energy drained`)
      return log
    }
  },
  'Dream Eater': {
    name: 'Dream Eater',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.35,
    type: 'Psychic',
    onBeforeMove: (caster, target, move) => {
      if (!target.status || target.status.name !== 'Asleep') {
        move.failed = true
        return { msg: [] }
      }
      const log = logHeal(caster, target.totalHp / 12)
      log.add(`${target.species} had its dreams consumed`)
      return log
    },
    onAfterMove: nop,
  },
  'Drill Peck': {
    name: 'Drill Peck',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Drill Run': {
    name: 'Drill Run',
    accuracy: 0.95,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 1,
    type: 'Ground',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Dynamic Punch': {
    name: 'Dynamic Punch',
    accuracy: 0.5,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.75,
    type: 'Fighting',
    onBeforeMove: nop,
    onAfterMove: CONFUSE_100
  },
  'Earthquake': {
    name: 'Earthquake',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Ground',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Earth Power': {
    name: 'Earth Power',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.95,
    type: 'Ground',
    onBeforeMove: nop,
    onAfterMove: SPDEF_NERF_25
  },
  'Echoed Voice': {
    name: 'Echoed Voice',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.4,
    type: 'Normal',
    sound: true,
    onBeforeMove: nop,
    onAfterMove: (caster) => BUFF_STAT(caster, 'spAttack')
  },
  'Egg Bomb': {
    name: 'Egg Bomb',
    accuracy: 0.75,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  Electroweb: {
    name: 'Electroweb',
    accuracy: 0.95,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => BUFF_STAT(target, 'speed', -1, field)
  },
  Embargo: {
    name: 'Embargo',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Dark',
    onBeforeMove: nop,
    onAfterMove: (_, target) => {
      // Block item for the whole battle.
      // The canon says 5 turns.
      target.heldItemConsumed = true
      const log = newLog()
      log.add(`${target.species} can no longer use their item`)
      return log
    }
  },
  Ember: {
    name: 'Ember',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_25,
  },
  Endeavor: {
    name: 'Endeavor',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Normal',
    onBeforeMove: (caster, target, move) => {
      // Reset power
      move.power = 0
      if (target['raid']) {
        move.failed = true
      }
      if (caster.currentHp >= target.currentHp) {
        move.failed = true
      }
      return newLog()
    },
    onAfterMove: (caster, target) => {
      const damage = target.currentHp - caster.currentHp
      return logDamage(target, damage)
    }
  },
  'Energy Ball': {
    name: 'Energy Ball',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.95,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: SPDEF_NERF_25
  },
  Eruption: {
    name: 'Eruption',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Fire',
    onBeforeMove: POWER_BY_HP,
    onAfterMove: nop
  },
  Extrasensory: {
    name: 'Extrasensory',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Extreme Speed': {
    name: 'Extreme Speed',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Normal',
    priority: 2,
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  Facade: {
    name: 'Facade',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.8,
    type: 'Normal',
    onBeforeMove: (caster, _, move) => {
      const statuses = ['Burn', 'Paralyzed', 'Poison']
      if (caster.status) {
        if (statuses.includes(caster.status.name)) {
          move.power *= 2 // Double power
        }
      }
      return { msg: [] }
    },
    onAfterMove: nop,
  },
  'Fairy Wind': {
    name: 'Fairy Wind',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.8,
    type: 'Fairy',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Fake Out': {
    name: 'Fake Out',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.5,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: FLINCH_100,
  },
  'Fake Tears': {
    name: 'Fake Tears',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Dark',
    onBeforeMove: nop,
    onAfterMove: (_, target: Pokemon, __, ___, field) =>
      BUFF_STAT(target, 'spDefense', -2, field)
  },
  'Feather Dance': {
    name: 'Feather Dance',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: (_, target: Pokemon, __, ___, field) =>
      BUFF_STAT(target, 'attack', -2, field)
  },
  'Feint Attack': {
    name: 'Feint Attack',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Dark',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Fell Stinger': {
    name: 'Fell Stinger',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.75,
    type: 'Bug',
    onBeforeMove: nop,
    onAfterMove: (caster) => BUFF_STAT(caster, 'attack')
  },
  'Fire Blast': {
    name: 'Fire Blast',
    accuracy: 0.85,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.25,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_25
  },
  'Fire Fang': {
    name: 'Fire Fang',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_25
  },
  'Fire Punch': {
    name: 'Fire Punch',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_25
  },
  'Flamethrower': {
    name: 'Flamethrower',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_25
  },
  'Flare Blitz': {
    name: 'Flare Blitz',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: (caster, target, _, damage) => {
      const log = {
        msg: []
      }
      if (Math.random() < 0.25) {
        log.msg.push(...APPLY_STATUS(target, StatusMap.Burn,
          `${target.species} was burned!`).msg)
      }
      log.msg.push(...RECOIL(caster, damage, 4).msg)
      return log
    }
  },
  'Flash Cannon': {
    name: 'Flash Cannon',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Steel',
    onBeforeMove: nop,
    onAfterMove: SPDEF_NERF_25
  },
  Flatter: {
    name: 'Flatter',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Flying', // Pass type multiplier
    onBeforeMove: nop,
    onAfterMove: (_, target, __) => {
      BUFF_STAT(target, 'spAttack', 2)
      return APPLY_TEMP_STATUS(target, StatusMap.Confusion,
        `${target.species} grew confused!`)
    }
  },
  'Fly': {
    name: 'Fly',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.1,
    type: 'Flying',
    onBeforeMove: (caster, _, move) => {
      const inAir = getCondition(caster, 'InAir')
      if (!inAir) {
        move.failed = true
        return APPLY_TEMP_STATUS(caster, StatusMap.InAir,
          `${caster.species} flew to the skies`)
      }
      removeCondition(caster, 'InAir') // Reset
      return {
        msg: [`${caster.species} came down from the sky!`]
      }
    },
    onAfterMove: nop,
  },
  'Focus Blast': {
    name: 'Focus Blast',
    accuracy: 0.7,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.3,
    type: 'Fighting',
    onBeforeMove: nop,
    onAfterMove: SPDEF_NERF_25,
  },
  'Focus Punch': {
    name: 'Focus Punch',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 2.5,
    type: 'Fighting',
    onBeforeMove: (caster, _, move) => {
      console.log('Focus', caster.conditions)
      const focusing = getCondition(caster, 'Focused')
      const log = newLog()
      if (!focusing) {
        move.failed = true
        return APPLY_TEMP_STATUS(caster, StatusMap.Focused)
      }
      log.add(`${caster.species} released its focus`)
      removeCondition(caster, 'Focused')
      return log
    },
    onAfterMove: nop,
  },
  'Foul Play': {
    name: 'Foul Play',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Dark',
    onBeforeMove: function(_, target, move) {
      // Cannot exceed 3x
      const multiplier = Math.min(target.attack / 100, 3)
      move.power *= multiplier
      return { msg: [] }
    },
    onAfterMove: nop,
  },
  'Frenzy Plant': {
    name: 'Frenzy Plant',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 2.3,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: RECHARGE
  },
  'Fury Cutter': {
    name: 'Fury Cutter',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.4,
    type: 'Bug',
    onBeforeMove: nop,
    onAfterMove: (caster) => BUFF_STAT(caster, 'attack')
  },
  'Giga Drain': {
    name: 'Giga Drain',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.95,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: (caster, target) => {
      const log = logHeal(caster, target.totalHp / 16)
      log.add(`${target.species} had its energy drained`)
      return log
    }
  },
  'Giga Impact': {
    name: 'Giga Impact',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 2.25,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: RECHARGE
  },
  'Grass Whistle': {
    name: 'Grass Whistle',
    accuracy: 0.55,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Grass',
    sound: true,
    onBeforeMove: nop,
    onAfterMove: (_, target, __) => {
      return APPLY_STATUS(target, StatusMap.Asleep,
        `${target.species} fell into a deep sleep`)
    }
  },
  'Growth': {
    name: 'Growth',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = newLog()
      log.push(BUFF_STAT(caster, 'attack', 1))
      log.push(BUFF_STAT(caster, 'spAttack', 1))
      return log
    }
  },
  'Guard Swap': {
    name: 'Guard Swap',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Psychic',
    onBeforeMove: (_, target, move) => {
      if (target['raid']) {
        move.failed = true
      }
      return newLog()
    },
    onAfterMove: (caster, target) => {
      const casterDef = caster.defense
      const casterSpd = caster.spDefense
      caster.defense = target.defense
      caster.spDefense = target.spDefense
      target.defense = casterDef
      target.spDefense = casterSpd
      const log = newLog()
      log.add(`${caster.species} and ${target.species} swapped their Defense and Special Defense stats`)
      return log
    }
  },
  'Gunk Shot': {
    name: 'Gunk Shot',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.25,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: POISON_25
  },
  'Gyro Ball': {
    name: 'Gyro Ball',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Steel',
    onBeforeMove: function(caster, target, move) {
      // Cannot exceed 3x
      const multiplier = Math.min(target.speed / caster.speed / 1.5, 3)
      move.power *= multiplier
      return { msg: [] }
    },
    onAfterMove: nop,
  },
  Hail: {
    name: 'Hail',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (_, __, ___, ____, field: Field) => {
      const log = newLog()
      field.weather = {...Weathers.Snow}
      log.add('Hail began falling.')
      return log
    }
  },
  'Hammer Arm': {
    name: 'Hammer Arm',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.3,
    type: 'Fighting',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, ___, field) => {
      return BUFF_STAT(caster, 'speed', -1, field)
    }
  },
  // Due to targeting restrictions, this only hits one Pokemon
  'Haze': {
    name: 'Haze',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Ice',
    onBeforeMove: nop,
    onAfterMove: (caster, target) => {
      caster.statBuffs.attack = 0
      caster.statBuffs.defense = 0
      caster.statBuffs.spAttack = 0
      caster.statBuffs.spDefense = 0
      caster.statBuffs.speed = 0

      target.statBuffs.attack = 0
      target.statBuffs.defense = 0
      target.statBuffs.spAttack = 0
      target.statBuffs.spDefense = 0
      target.statBuffs.speed = 0

      const log = newLog()
      log.add(`The stat changes of ${caster.species} and ${target.species} were reset`)
      return log
    }
  },
  'Head Smash': {
    name: 'Head Smash',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.6,
    type: 'Rock',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, damage) => {
      return RECOIL(caster, damage, 4)
    }
  },
  'Heat Wave': {
    name: 'Heat Wave',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.15,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_25
  },
  'Hidden Power': {
    name: 'Hidden Power',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.2,
    type: 'Psychic',
    onBeforeMove: function (caster, __, move) {
      // Randomly assign a type to the move
      if (!caster['hiddenPowerType']) {
        caster['hiddenPowerType'] = randomItem([
          'Bug', 'Normal', 'Fighting', 'Flying', 'Fire', 'Poison', 'Fairy', 'Ghost',
          'Psychic', 'Dark', 'Dragon', 'Steel', 'Water', 'Grass', 'Ice', 'Electric',
          'Ground', 'Rock'
        ])
      }
      move.type = caster['hiddenPowerType']
      return { msg: [] }
    },
    onAfterMove: nop
  },
  'High Jump Kick': {
    name: 'High Jump Kick',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Fighting',
    onBeforeMove: (caster, _, move) => {
      if (Math.random() < 0.1) {
        // 90% accuracy
        move.failed = true
        const log = newLog()
        log.add(`${caster.species} used High Jump Kick`)
        log.add(`The attack missed!`)
        log.add(`${caster.species} kept going and crashed!`)
        log.push(logDamage(caster, caster.totalHp / 6))
        return log
      }
      return { msg: [] }
    },
    onAfterMove: nop
  },
  Howl: {
    name: 'Howl',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => BUFF_STAT(caster, 'attack', 1)
  },
  Hurricane: {
    name: 'Hurricane',
    accuracy: 0.75,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.5,
    type: 'Flying',
    onBeforeMove: (_, __, move, field) => {
      if (field.weather.name === 'Rain') {
        move.accuracy = Infinity
      } else if (field.weather.name === 'Heat Wave') {
        move.accuracy *= 0.5/0.75
      }
      return {msg: []}
    },
    onAfterMove: CONFUSE_25
  },
  'Hydro Cannon': {
    name: 'Hydro Cannon',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 2.3,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: RECHARGE
  },
  'Hydro Pump': {
    name: 'Hydro Pump',
    accuracy: 0.85,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.25,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Hyper Beam': {
    name: 'Hyper Beam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 2.25,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: RECHARGE
  },
  'Hyper Fang': {
    name: 'Hyper Fang',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Hyper Voice': {
    name: 'Hyper Voice',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.15,
    type: 'Normal',
    sound: true,
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  Hypnosis: {
    name: 'Hypnosis',
    accuracy: 0.6,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: (_, target, __) => {
      return APPLY_STATUS(target, StatusMap.Asleep,
        `${target.species} fell into a deep sleep`)
    }
  },
  'Ice Beam': {
    name: 'Ice Beam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Ice',
    onBeforeMove: nop,
    onAfterMove: FREEZE_25
  },
  'Ice Fang': {
    name: 'Ice Fang',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Ice',
    onBeforeMove: nop,
    onAfterMove: FREEZE_25
  },
  'Ice Punch': {
    name: 'Ice Punch',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Ice',
    onBeforeMove: nop,
    onAfterMove: FREEZE_25
  },
  'Ice Shard': {
    name: 'Ice Shard',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.6,
    type: 'Ice',
    priority: 1,
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Icicle Crash': {
    name: 'Icicle Crash',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.85,
    type: 'Ice',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Icy Wind': {
    name: 'Icy Wind',
    accuracy: 0.95,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Ice',
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => BUFF_STAT(target, 'speed', -1, field),
  },
  'Ingrain': {
    name: 'Ingrain',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = newLog()
      log.add(`${caster.species} dug roots into the earth`)
      APPLY_TEMP_STATUS(caster, StatusMap.Ingrained)
      return log
    }
  },
  'Iron Defense': {
    name: 'Iron Defense',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Steel',
    onBeforeMove: nop,
    onAfterMove: (caster) => BUFF_STAT(caster, 'defense', 2)
  },
  'Iron Head': {
    name: 'Iron Head',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.925,
    type: 'Steel',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Iron Tail': {
    name: 'Iron Tail',
    accuracy: 0.75,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Steel',
    onBeforeMove: nop,
    onAfterMove: DEF_NERF_25
  },
  'Knock Off': {
    name: 'Knock Off',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.75,
    type: 'Dark',
    onBeforeMove: (caster, target, move) => {
      const log = newLog()
      if (target.heldItem && !target.heldItemConsumed) {
        move.power *= 2
      }
      return log
    },
    onAfterMove: (caster, target, move) => {
      if (target.heldItem && !target.heldItemConsumed) {
        return FORCE_CONSUME(caster, target, move, 'knocked off')
      }
      return nop()
    }
  },
  'Lava Plume': {
    name: 'Lava Plume',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.95,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_25
  },
  'Leaf Blade': {
    name: 'Leaf Blade',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 1.05,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Leaf Storm': {
    name: 'Leaf Storm',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.75,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: (caster, __, ___, ____, field) =>
      BUFF_STAT(caster, 'spAttack', -2, field)
  },
  'Leech Life': {
    name: 'Leech Life',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.95,
    type: 'Bug',
    onBeforeMove: nop,
    onAfterMove: (caster, target) => {
      const log = logHeal(caster, target.totalHp / 16)
      log.add(`${target.species} had its energy drained`)
      return log
    }
  },
  Lick: {
    name: 'Lick',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.7,
    type: 'Ghost',
    onBeforeMove: nop,
    onAfterMove: PARALYZE_25,
  },
  'Light Screen': {
    name: 'Light Screen',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (_, __, ___, ____, field) => {
      field.lightScreen = 5
      const log = newLog()
      log.add('A screen of light surrounded the Pokemon and its allies')
      return log
    }
  },
  'Luster Purge': {
    name: 'Luster Purge',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: SPDEF_NERF_25,
  },
  'Mach Punch': {
    name: 'Mach Punch',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.6,
    type: 'Fighting',
    priority: 1,
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Magical Leaf': {
    name: 'Magical Leaf',
    accuracy: Infinity,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Magnitude: {
    name: 'Magnitude',
    accuracy: 0.95,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Ground',
    onBeforeMove: (_, __, move) => {
      // Power b/w 0.2 - 2
      const mag = Math.ceil(Math.random() * 10) / 5
      move.power = mag
      return {
        msg: [`Magnitude ${mag}!`]
      }
    },
    onAfterMove: nop,
  },
  Megahorn: {
    name: 'Megahorn',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.3,
    type: 'Bug',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Mega Drain': {
    name: 'Mega Drain',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.8,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: (caster, target) => {
      const log = logHeal(caster, target.totalHp / 24)
      log.add(`${target.species} had its energy drained`)
      return log
    }
  },
  'Metal Claw': {
    name: 'Metal Claw',
    accuracy: 0.95,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Steel',
    onBeforeMove: nop,
    onAfterMove: ATK_BUFF_25,
  },
  'Metal Sound': {
    name: 'Metal Sound',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Steel',
    onBeforeMove: nop,
    onAfterMove: (_, target) => {
      return BUFF_STAT(target, 'spDefense', -2)
    }
  },
  'Meteor Mash': {
    name: 'Meteor Mash',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Steel',
    onBeforeMove: nop,
    onAfterMove: ATK_BUFF_25,
  },
  'Metronome': {
    name: 'Metronome',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Normal',
    onBeforeMove: (caster, target, move, field) => {
      const newmove = randomItem(Object.values(Movepool)) as Move
      move.name = newmove.name
      move.accuracy = newmove.accuracy
      move.attackKey = newmove.attackKey
      move.defenseKey = newmove.defenseKey
      move.criticalHit = newmove.criticalHit
      move.power = newmove.power
      move.type = newmove.type
      move.onAfterMove = newmove.onAfterMove
      return {
        msg: [
          `${caster.species} wagged its fingers`,
          ...newmove.onBeforeMove(caster, target, move, field).msg
        ]
      }
    },
    onAfterMove: nop,
  },
  Mimic: {
    name: 'Mimic',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (caster, target) => {
      // Caster replaces moveset with target
      caster.movePrimary = target.movePrimary
      return {
        msg: [`${caster.species} started mimicking ${target.species}`]
      }
    }
  },
  Mist: {
    name: 'Mist',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Ice',
    onBeforeMove: nop,
    onAfterMove: (_, __, ___, ____, field) => {
      const log = newLog()
      field.mist = 5
      log.add('The field was covered in an icy mist')
      return log
    }
  },
  'Mist Ball': {
    name: 'Mist Ball',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: SPATK_NERF_25,
  },
  'Mirror Coat': {
    name: 'Mirror Coat',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Psychic',
    priority: -5,
    onAfterMove: (caster, target, move) => {
      if (!caster.moves.lastMove) {
        return { msg: [] }
      }
      const lastMove = Movepool[caster.moves.lastMove]
      if (lastMove.attackKey === 'attack') {
        move.failed = true
        return { msg: ['Nothing happened'] }
      }
      const hp = caster['mirrorCoatLastHp'] || caster.totalHp
      const delta = hp - caster.currentHp
      if (delta < 0) {
        // Healed
        move.failed = true
        return { msg: ['Nothing happened'] }
      }
      caster['mirrorCoatLastHp'] = caster.currentHp
      return applyStaticDamage(caster, target, delta * 2)
    },
    onBeforeMove: (_, __, move) => {
      move.power = 0
      return nop()
    },
  },
  'Moonblast': {
    // Same as Bug Buzz
    name: 'Moonblast',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Fairy',
    onBeforeMove: nop,
    onAfterMove: SPDEF_NERF_25
  },
  'Mud-Slap': {
    name: 'Mud-Slap',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Ground',
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => BUFF_STAT(target, 'speed', -1, field)
  },
  'Mud Bomb': {
    name: 'Mud Bomb',
    accuracy: 0.85,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.1,
    type: 'Ground',
    onBeforeMove: nop,
    onAfterMove: SPD_NERF_25,
  },
  'Mud Sport': {
    name: 'Mud Sport',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (_, __, ___, ____, field: Field) => {
      const log = newLog()
      field.mudSport = 5
      log.add('A layer of mud covered the field.')
      return log
    }
  },
  'Nasty Plot': {
    name: 'Nasty Plot',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster: Pokemon) => {
      return BUFF_STAT(caster, 'spAttack', 2)
    }
  },
  'Nature Power': {
    name: 'Nature Power',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Status',
    onBeforeMove: (caster, target, move, field) => {
      const log = newLog()
      const terrainToMove: {[terrain in TerrainType]: MoveId} = {
        Bay: 'Hydro Pump',
        Beach: 'Hydro Pump',
        Mountain: 'Power Gem',
        Tropical: 'Energy Ball',
        Rural: 'Energy Ball',
        Desert: 'Mud Bomb',
        Grasslands: 'Energy Ball',
        Gardens: 'Energy Ball',
        Forest: 'Energy Ball',
        Urban: 'Tri Attack',
        Rainforest: 'Energy Ball',
        Oceanic: 'Hydro Pump',
      }
      const updatedMove = {...Movepool[terrainToMove[field.locationTerrain]]}
      move.name = updatedMove.name
      log.add(`Nature Power became ${move.name}!`)
      move.accuracy = updatedMove.accuracy
      move.attackKey = updatedMove.attackKey
      move.defenseKey = updatedMove.defenseKey
      move.criticalHit = updatedMove.criticalHit
      move.power = updatedMove.power
      move.type = updatedMove.type
      move.onAfterMove = updatedMove.onAfterMove
      log.push(updatedMove.onBeforeMove(caster, target, move, field))
      return log
    },
    onAfterMove: nop,
  },
  'Needle Arm': {
    name: 'Needle Arm',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.1,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Night Slash': {
    name: 'Night Slash',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.9,
    type: 'Dark',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Noop: {
    name: 'Noop',
    accuracy: 0,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 1,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Octazooka: {
    name: 'Octazooka',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.1,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Ominous Wind': {
    name: 'Ominous Wind',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.8,
    type: 'Ghost',
    onBeforeMove: nop,
    onAfterMove: BUFF_ALL
  },
  Outrage: {
    name: 'Outrage',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.25,
    type: 'Dragon',
    onBeforeMove: nop,
    onAfterMove: SELFCONFUSE_33
  },
  Overheat: {
    name: 'Overheat',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.75,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, ___, field) => BUFF_STAT(caster, 'spAttack', -2, field)
  },
  Peck: {
    name: 'Peck',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.5,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Petal Blizzard': {
    name: 'Petal Blizzard',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Petal Dance': {
    name: 'Petal Dance',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.25,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: SELFCONFUSE_33
  },
  'Pin Missile': {
    name: 'Pin Missile',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Bug',
    onBeforeMove: (_, __, move) => {
      return HIT_MANY(move, 0.3, 2, 5)
    },
    onAfterMove: nop,
  },
  'Play Rough': {
    name: 'Play Rough',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Fairy',
    onBeforeMove: nop,
    onAfterMove: ATK_NERF_25
  },
  'Pluck': {
    // Same as Bug Bite
    name: 'Pluck',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.75,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: (caster, target, move) => {
      return FORCE_CONSUME(caster, target, move, 'plucked the')
    }
  },
  'Poison Fang': {
    name: 'Poison Fang',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.75,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: POISON_50
  },
  'Poison Jab': {
    name: 'Poison Jab',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: POISON_25
  },
  'Poison Powder': {
    name: 'Poison Powder',
    accuracy: 0.8,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: POISON_100
  },
  'Poison Sting': {
    name: 'Poison Sting',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.8,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: POISON_25
  },
  'Poison Tail': {
    name: 'Poison Tail',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.8,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: POISON_25
  },
  Pound: {
    name: 'Pound',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.6,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Powder Snow': {
    name: 'Powder Snow',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.7,
    type: 'Ice',
    onBeforeMove: nop,
    onAfterMove: FREEZE_25
  },
  'Power Gem': {
    name: 'Power Gem',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Rock',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Power Swap': {
    name: 'Power Swap',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Psychic',
    onBeforeMove: (_, target, move) => {
      if (target['raid']) {
        move.failed = true
      }
      return newLog()
    },
    onAfterMove: (caster, target) => {
      const casterAtk = caster.attack
      const casterSpa = caster.spAttack
      caster.attack = target.attack
      caster.spAttack = target.spAttack
      target.attack = casterAtk
      target.spAttack = casterSpa
      const log = newLog()
      log.add(`${caster.species} and ${target.species} swapped their Attack and Special Attack stats`)
      return log
    }
  },
  'Power Trick': {
    name: 'Power Trick',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const oldDef = caster.defense
      caster.defense = caster.attack
      caster.attack = oldDef
      const log = newLog()
      log.add(`The attack and defense of ${caster.species} swapped`)
      return log
    }
  },
  'Power Whip': {
    name: 'Power Whip',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.3,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  Present: {
    name: 'Present',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Normal',
    onAfterMove: nop,
    onBeforeMove: function(_, target, move) {
      const p = Math.random()
      if (p < 0.4) {
        // Bad
        move.power *= 0.5;
      } else if (p < 0.7) {
        // Mediocre
        move.power *= 1;
      } else if (p < 0.8) {
        // Good
        move.power *= 1.5;
      } else {
        // Whoops
        move.failed = true;
        const log = logHeal(target, target.totalHp / 4);
        log.add(`${target.species} was healed from the present`);
        return log;
      }
      return {msg: []};
    }
  },
  Protect: {
    name: 'Protect',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    priority: 4,
    onBeforeMove: nop,
    onAfterMove: (caster, _, __) => {
      return APPLY_TEMP_STATUS(caster, StatusMap.Protect,
        `${caster.species} shielded itself!`)
    }
  },
  Psychic: {
    name: 'Psychic',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: SPDEF_NERF_25
  },
  'Psycho Boost': {
    name: 'Psycho Boost',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.75,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, ___, field) =>
      BUFF_STAT(caster, 'spAttack', -2, field)
  },
  'Psycho Cut': {
    name: 'Psycho Cut',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.95,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  Psywave: {
    name: 'Psywave',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Psychic',
    onBeforeMove: function (_, __, move) {
      // Make the power modifiable
      move.power = Math.random() * 2
      return { msg: [] }
    },
    onAfterMove: nop
  },
  'Quick Attack': {
    name: 'Quick Attack',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.6,
    type: 'Normal',
    priority: 1,
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Quiver Dance': {
    name: 'Quiver Dance',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = newLog()
      log.push(BUFF_STAT(caster, 'spAttack', 1))
      log.push(BUFF_STAT(caster, 'spDefense', 1))
      log.push(BUFF_STAT(caster, 'speed', 1))
      return log
    }
  },
  'Raid Heal': {
    name: 'Raid Heal',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = logHeal(caster, caster.totalHp / 20)
      if (caster.status) {
        if (caster.status.onDeactivation) {
          caster.status.onDeactivation(caster)
        }
        caster.status = undefined
      }
      log.add(`${caster.species} healed itself`)
      return log
    }
  },
  'Raid Protect': {
    name: 'Raid Protect',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      return APPLY_TEMP_STATUS(caster, StatusMap['Raid Protect'],
        `${caster.species} grew a large shield around itself!`)
    }
  },
  'Raid Sword': {
    name: 'Raid Sword',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = newLog()
      log.push(BUFF_STAT(caster, 'attack', 1))
      log.push(BUFF_STAT(caster, 'spAttack', 1))
      return log
    }
  },
  'Raid Shield': {
    name: 'Raid Shield',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = newLog()
      log.push(BUFF_STAT(caster, 'defense', 1))
      log.push(BUFF_STAT(caster, 'spDefense', 1))
      return log
    }
  },
  'Rain Dance': {
    name: 'Rain Dance',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (_, __, ___, ____, field: Field) => {
      const log = newLog()
      field.weather = {...Weathers.Rain}
      log.add('It started to rain.')
      return log
    }
  },
  'Razor Leaf': {
    name: 'Razor Leaf',
    accuracy: 0.95,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.9,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Reflect: {
    name: 'Reflect',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (_, __, ___, ____, field) => {
      field.reflect = 5
      const log = newLog()
      log.add('A reflective screen protects the Pokemon and its allies')
      return log
    }
  },
  Return: {
    name: 'Return',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Normal',
    onBeforeMove: (caster, _, move) => {
      console.log('Caster is to use Return')
      if (caster.heldItem && !caster.heldItemConsumed) {
        if (caster.heldItem.name === 'Pomeg Berry' ||
            caster.heldItem.name === 'Kelpsy Berry') {
          move.power *= 2
        }
      }
      return { msg: [] }
    },
    onAfterMove: nop
  },
  Reversal: {
    name: 'Reversal',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Fighting',
    onBeforeMove: (caster, _, move) => {
      const hpPercent = caster.currentHp / caster.totalHp
      // Calculate power based on user HP
      // Modify powers a bit to fit into game balance
      // See https://bulbapedia.bulbagarden.net/wiki/Reversal_(move)
      if (hpPercent > 0.6875) {
        move.power = 0.25
      } else if (hpPercent > 0.3542) {
        move.power = 0.5
      } else if (hpPercent > 0.2083) {
        move.power = 0.9
      } else if (hpPercent > 0.1042) {
        move.power = 1.05
      } else if (hpPercent > 0.0417) {
        move.power = 1.3
      } else {
        move.power = 1.75
      }
      return newLog()
    },
    onAfterMove: nop,
  },
  'Rock Blast': {
    name: 'Rock Blast',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Rock',
    onBeforeMove: (_, __, move) => {
      return HIT_MANY(move, 0.3, 2, 5)
    },
    onAfterMove: nop,
  },
  'Rock Polish': {
    name: 'Rock Polish',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => BUFF_STAT(caster, 'speed', 2)
  },
  'Rock Slide': {
    name: 'Rock Slide',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.1,
    type: 'Rock',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Rock Tomb': {
    name: 'Rock Tomb',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Rock',
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => {
      return BUFF_STAT(target, 'speed', -1, field)
    },
  },
  Rollout: {
    name: 'Rollout',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.6,
    type: 'Rock',
    onBeforeMove: nop,
    onAfterMove: (caster) => BUFF_STAT(caster, 'attack', 1)
  },
  'Sacred Fire': {
    name: 'Sacred Fire',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.25,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_25
  },
  Safeguard: {
    name: 'Safeguard',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = newLog()
      APPLY_TEMP_STATUS(caster, StatusMap.Safeguard)
      log.add(`${caster.species} covered itself in a mystical veil`)
      return log
    }
  },
  Sandstorm: {
    name: 'Sandstorm',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (_, __, ___, ____, field: Field) => {
      const log = newLog()
      field.weather = {...Weathers.Sandstorm}
      log.add('Strong sands began blowing.')
      return log
    }
  },
  Scald: {
    name: 'Scald',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: BURN_25
  },
  'Scary Face': {
    name: 'Scary Face',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (_, target) => {
      return BUFF_STAT(target, 'speed', -2)
    }
  },
  Screech: {
    name: 'Screech',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Normal',
    sound: true,
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => BUFF_STAT(target, 'defense', -2, field)
  },
  'Secret Power': {
    name: 'Secret Power',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.1,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (caster, target, move, _, field) => {
      const terrainToEffect: {[terrain in TerrainType]: any} = {
        Bay: ATK_NERF_25,
        Beach: ATK_NERF_25,
        Mountain: FLINCH_25,
        Tropical: SLEEP_25,
        Rural: SLEEP_25,
        Desert: SPD_NERF_25, // No accuracy
        Grasslands: SLEEP_25,
        Gardens: SLEEP_25,
        Forest: SLEEP_25,
        Urban: PARALYZE_25,
        Rainforest: SLEEP_25,
        Oceanic: ATK_NERF_25,
      }
      const effect = terrainToEffect[field.locationTerrain]
      return effect(caster, target, move, field)
    },
  },
  'Self-Destruct': {
    name: 'Self-Destruct',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 2.25,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      caster.currentHp = 0
      caster.fainted = true
      return {
        msg: [`${caster.species} exploded!!`]
      }
    }
  },
  'Shadow Ball': {
    name: 'Shadow Ball',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Ghost',
    onBeforeMove: nop,
    onAfterMove: SPDEF_NERF_25
  },
  'Shadow Claw': {
    name: 'Shadow Claw',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.85,
    type: 'Ghost',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Shadow Punch': {
    name: 'Shadow Punch',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Ghost',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Shell Smash': {
    name: 'Shell Smash',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = newLog()
      log.push(BUFF_STAT(caster, 'defense', -1))
      log.push(BUFF_STAT(caster, 'spDefense', -1))
      log.push(BUFF_STAT(caster, 'attack', 2))
      log.push(BUFF_STAT(caster, 'spAttack', 2))
      log.push(BUFF_STAT(caster, 'speed', 2))
      return log
    }
  },
  'Shock Wave': {
    name: 'Shock Wave',
    accuracy: Infinity,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Signal Beam': {
    name: 'Signal Beam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Bug',
    onBeforeMove: nop,
    onAfterMove: CONFUSE_25
  },
  'Silver Wind': {
    name: 'Silver Wind',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Bug',
    onBeforeMove: nop,
    onAfterMove: BUFF_ALL
  },
  Sing: {
    name: 'Sing',
    accuracy: 0.55,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Normal',
    sound: true,
    onBeforeMove: nop,
    onAfterMove: (_, target, __) => {
      return APPLY_STATUS(target, StatusMap.Asleep,
        `${target.species} fell into a deep sleep`)
    }
  },
  'Sky Uppercut': {
    name: 'Sky Uppercut',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.25,
    type: 'Fighting',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  Slam: {
    name: 'Slam',
    accuracy: 0.75,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1.5,
    power: 1.5,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Slash': {
    name: 'Slash',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.85,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Sludge: {
    name: 'Sludge',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.8,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: POISON_50
  },
  'Sludge Bomb': {
    name: 'Sludge Bomb',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: POISON_25
  },
  'Smart Strike': {
    name: 'Smart Strike',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Steel',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Smelling Salts': {
    name: 'Smelling Salts',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.85,
    type: 'Normal',
    onBeforeMove: (caster, target, move) => {
      if (target.status && target.status.name === 'Paralyzed') {
        move.power *= 2
      }
      return { msg: [] }
    },
    onAfterMove: (caster, target) => {
      if (target.status && target.status.name === 'Paralyzed') {
        target.status = undefined
        return {
          msg: [`${target.species} is no longer paralyzed!`]
        }
      }
      return { msg: [] }
    }
  },
  Smog: {
    name: 'Smog',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Poison',
    onBeforeMove: nop,
    onAfterMove: POISON_25,
  },
  Snarl: {
    name: 'Snarl',
    accuracy: 0.95,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Dark',
    sound: true,
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => BUFF_STAT(target, 'spAttack', -1, field)
  },
  Snore: {
    name: 'Snore',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.25,
    type: 'Normal',
    sound: true,
    onBeforeMove: (caster, _, move) => {
      if (!caster.status || caster.status.name !== 'Asleep') {
        move.failed = true
      }
      return { msg: [] }
    },
    onAfterMove: nop,
  },
  'Solar Beam': {
    name: 'Solar Beam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 2.1,
    type: 'Grass',
    onBeforeMove: (caster, _, move, field) => {
      if (field.weather.name !== 'Heat Wave') {
        const charging = getCondition(caster, 'Charging')
        if (!charging) {
          move.failed = true
          return APPLY_TEMP_STATUS(caster, StatusMap.Charging,
            `${caster.species} began absorbing light`)
        }
      }
      removeCondition(caster, 'Charging') // Reset
      if (field.weather.name === 'Sandstorm' ||
          field.weather.name === 'Hail' ||
          field.weather.name === 'Fog' ||
          field.weather.name === 'Rain') {
        move.power /= 2
      }
      return {
        msg: ['The solar light burst forward!']
      }
    },
    onAfterMove: nop,
  },
  Spark: {
    name: 'Spark',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Splash: {
    name: 'Splash',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: () => {
      return { msg: ['Nothing happened'] } 
    }
  },
  Spore: {
    name: 'Spore',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: (_, target, __) => {
      return APPLY_STATUS(target, StatusMap.Asleep,
        `${target.species} fell into a deep sleep`)
    }
  },
  'Steel Wing': {
    name: 'Steel Wing',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.1,
    type: 'Steel',
    onBeforeMove: nop,
    onAfterMove: DEF_BUFF_25
  },
  Stomp: {
    name: 'Stomp',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Stone Edge': {
    name: 'Stone Edge',
    accuracy: 0.75,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 1.3,
    type: 'Rock',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'String Shot': {
    name: 'String Shot',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Bug',
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) =>
      BUFF_STAT(target, 'speed', -1, field)
  },
  'Struggle': {
    name: 'Struggle',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.5,
    type: 'Status',
    onBeforeMove: (caster: Pokemon) => {
      const log = newLog()
      log.add(`${caster.species} has no usable moves.`)
      return log
    },
    onAfterMove: (caster, _, __, damage) => {
      return RECOIL(caster, damage, 8)
    }
  },
  Submission: {
    name: 'Submission',
    accuracy: 0.8,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.6,
    type: 'Fighting',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, damage) => {
      return RECOIL(caster, damage, 4)
    }
  },
  'Sunny Day': {
    name: 'Sunny Day',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (_, __, ___, ____, field: Field) => {
      const log = newLog()
      field.weather = {...Weathers['Heat Wave']}
      log.add('The sky grew bright and warm.')
      return log
    }
  },
  Superpower: {
    name: 'Superpower',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.6,
    type: 'Fighting',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, ___, field) => {
      const log = newLog()
      log.push(BUFF_STAT(caster, 'attack', -1, field))
      log.push(BUFF_STAT(caster, 'defense', -1, field))
      return log
    }
  },
  Surf: {
    name: 'Surf',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Swagger: {
    name: 'Swagger',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Flying', // Pass type multiplier
    onBeforeMove: nop,
    onAfterMove: (_, target, __) => {
      BUFF_STAT(target, 'attack', 2)
      return APPLY_TEMP_STATUS(target, StatusMap.Confusion,
        `${target.species} grew confused!`)
    }
  },
  Swift: {
    name: 'Swift',
    accuracy: Infinity,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Switcheroo: {
    name: 'Switcheroo',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Dark',
    onBeforeMove: nop,
    onAfterMove: (caster, target) => {
      const casterHeldItem = caster.heldItem
      const casterHeldItemConsumed = caster.heldItemConsumed
      caster.heldItem = target.heldItem
      caster.heldItemConsumed = target.heldItemConsumed
      target.heldItem = casterHeldItem
      target.heldItemConsumed = casterHeldItemConsumed
      const log = newLog()
      log.add(`${caster.species} swapped items with ${target.species}`)
      return log
    }
  },
  'Swords Dance': {
    name: 'Swords Dance',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Flying', // Pass type multiplier
    onBeforeMove: nop,
    onAfterMove: (caster) => BUFF_STAT(caster, 'attack', 2)
  },
  Tackle: {
    name: 'Tackle',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.6,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Take Down': {
    name: 'Take Down',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, damage) => {
      return RECOIL(caster, damage, 4)
    }
  },
  Thrash: {
    // Clone of Petal Dance
    name: 'Thrash',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.25,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: SELFCONFUSE_33
  },
  'Throat Chop': {
    name: 'Throat Chop',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.95,
    type: 'Dark',
    onBeforeMove: nop,
    onAfterMove: (_, target) => {
      return APPLY_TEMP_STATUS(target, StatusMap.Speechless)
    },
  },
  Thunder: {
    name: 'Thunder',
    accuracy: 0.7,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.3,
    type: 'Electric',
    onBeforeMove: (_, __, move, field) => {
      if (field.weather.name === 'Rain') {
        move.accuracy = Infinity
      } else if (field.weather.name === 'Heat Wave') {
        move.accuracy /= 0.7/0.5
      }
      return {msg: []}
    },
    onAfterMove: PARALYZE_25
  },
  Thunderbolt: {
    name: 'Thunderbolt',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.95,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: PARALYZE_25
  },
  'Thunder Fang': {
    name: 'Thunder Fang',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: PARALYZE_25
  },
  'Thunder Punch': {
    name: 'Thunder Punch',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: PARALYZE_25
  },
  'Thunder Wave': {
    name: 'Thunder Wave',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: PARALYZE_100
  },
  Tickle: {
    name: 'Tickle',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (_, target: Pokemon, __, ___, field) => {
      const log = newLog()
      log.push(BUFF_STAT(target, 'attack', -1, field))
      log.push(BUFF_STAT(target, 'defense', -1, field))
      return log
    }
  },
  'Toxic Thread': {
    name: 'Toxic Thread',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => {
      const log = BUFF_STAT(target, 'speed', -1, field)
      if (target.type1 !== 'Poison' && target.type2 !== 'Poison') {
        if (target.type1 !== 'Steel' && target.type2 !== 'Steel') {
          log.push(APPLY_STATUS(target, StatusMap.Poison, `${target.species} was poisoned`))
        }
      }
      return log
    }
  },
  Transform: {
    name: 'Transform',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (caster, target) => {
      const species = Pkmn.get(target.badge)
      caster.type1 = species.type1
      caster.type2 = species.type2
      // Mirror opponent stats, but don't let Ditto get too OP
      caster.attack = Math.min(target.attack, species.attack * 2)
      caster.defense = Math.min(target.defense, species.defense * 2)
      caster.spAttack = Math.min(target.spAttack, species.spAttack * 2)
      caster.spDefense = Math.min(target.spDefense, species.spDefense * 2)
      caster.speed = Math.min(target.speed, species.speed * 2)
      caster.statBuffs = {...target.statBuffs}
      caster.movePrimary = target.movePrimary
      // If Ditto transforms into Ditto, handle this
      if (!Array.isArray(caster.movePrimary) && caster.movePrimary.name === 'Transform') {
        caster.movePrimary = Movepool.Struggle // Use Struggle instead
      }
      caster.moveTMs = target.moveTMs
      return {
        msg: [`${caster.species} has transformed ` +
          `into a copy of ${target.species}!`]
      }
    }
  },
  'Tri Attack': {
    name: 'Tri Attack',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (_, target, __, ___, field) => {
      if (Math.random() >= 0.8) return {msg: []};
    
      const p = Math.random();
      if (p < 1/3 && field.weather.name !== 'Heat Wave') {
        return APPLY_STATUS(target, StatusMap.Frozen,
            `${target.species} became frozen solid!`);
      } else if (p < 2/3) {
        return APPLY_STATUS(target, StatusMap.Burn,
            `${target.species} was burned!`);
      } else {
        return APPLY_STATUS(target, StatusMap.Paralyzed,
            `${target.species} was paralyzed, it may be unable to move!`);
      }
    }
  },
  'Triple Kick': {
    name: 'Triple Kick',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.11,
    type: 'Fighting',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Uproar: {
    name: 'Uproar',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.5,
    type: 'Normal',
    sound: true,
    onBeforeMove: nop,
    onAfterMove: (caster, target) => {
      const msg = BUFF_STAT(caster, 'spAttack', 1)
      if (target.status && target.status.name === 'Asleep') {
        target.status = undefined
        msg.add(`${target.species} woke up`)
      }
      return msg
    }
  },
  'Volt Tackle': {
    name: 'Volt Tackle',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.35,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: (caster, _, __, damage) => {
      return RECOIL(caster, damage, 4)
    }
  },
  'X-Scissor': {
    name: 'X-Scissor',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Bug',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Wake-Up Slap': {
    name: 'Wake-Up Slap',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.85,
    type: 'Fighting',
    onBeforeMove: (caster, target, move) => {
      if (target.status && target.status.name === 'Asleep') {
        move.power *= 2
      }
      return { msg: [] }
    },
    onAfterMove: (caster, target) => {
      if (target.status && target.status.name === 'Asleep') {
        target.status = undefined
        return {
          msg: [`${target.species} woke up!`]
        }
      }
      return { msg: [] }
    }
  },
  Waterfall: {
    name: 'Waterfall',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  },
  'Water Gun': {
    name: 'Water Gun',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.7,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  'Water Pulse': {
    name: 'Water Pulse',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Water',
    onBeforeMove: nop,
    onAfterMove: CONFUSE_25
  },
  'Water Spout': {
    name: 'Water Spout',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Water',
    onBeforeMove: POWER_BY_HP,
    onAfterMove: nop
  },
  'Weather Ball': {
    name: 'Weather Ball',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.6,
    type: 'Normal',
    onBeforeMove: (_, __, move, field) => {
      const newType = field.weather.weatherBall
      if (newType !== 'Normal') {
        move.power *= 2
        move.type = newType
      }
      if (field.weather.name === 'Fog') {
        move.power *= 2 // Double even though type same
      }
      return {msg: []}
    },
    onAfterMove: nop
  },
  'Will-O-Wisp': {
    name: 'Will-O-Wisp',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_100
  },
  'Wing Attack': {
    name: 'Wing Attack',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: nop,
  },
  'Wish': {
    name: 'Wish',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Status',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      const log = newLog()
      log.add(`${caster.species} spotted a wishing star`)
      APPLY_TEMP_STATUS(caster, StatusMap.Wishful)
      return log
    }
  },
  // Same logic as Crush Grip
  'Wring Out': {
    name: 'Wring Out',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Normal',
    onBeforeMove: (_, target, move) => {
      // Move power between 0 -> 1.5
      move.power = 1.5 * (target.currentHp / target.totalHp)
      return newLog()
    },
    onAfterMove: nop,
  },
  'Zap Cannon': {
    name: 'Zap Cannon',
    accuracy: 0.5,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.85,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: PARALYZE_100,
  },
  'Zen Headbutt': {
    name: 'Zen Headbutt',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Psychic',
    onBeforeMove: nop,
    onAfterMove: FLINCH_25
  }
}
