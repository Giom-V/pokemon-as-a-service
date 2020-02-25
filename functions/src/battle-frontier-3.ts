import { Move, Item, Ability, Pokemon, Status, criticalHit, logDamage } from "./battle-frontier-2";

interface Movepool {
  [name: string]: Move
}

interface Inventory {
  [name: string]: Item
}

interface AbilityDex {
  [name: string]: Ability
}

const nop = () => { return { msg: [] }}
const BURN_25 = (_, target: Pokemon) => {
  if (target.type1 !== 'Fire' || target.type2 !== 'Fire') {
    if (Math.random() < 0.25) {
      return APPLY_STATUS(target, StatusMap.Burn,
        `${target.species} was burned!`)
    }
  }
  return { msg: [] }
}
const CONFUSE_25 = (_, target) => {
  if (Math.random() < 0.25) {
    return APPLY_TEMP_STATUS(target, StatusMap.Confusion,
      `${target.species} became confused!`)
  }
  return { msg: [] }
}
const FLINCH_25 = (_, target) => {
  if (Math.random() < 0.25) {
    return APPLY_TEMP_STATUS(target, StatusMap.Flinch)
  }
  return { msg: [] }
}
const FREEZE_25 = (_, target: Pokemon) => {
  if (target.type1 !== 'Ice' && target.type2 !== 'Ice') {
    if (Math.random() < 0.25) {
      return APPLY_STATUS(target, StatusMap.Frozen,
        `${target.species} became frozen!`)
    }
  }
  return { msg: [] }
}
const PARALYZE_25 = (_, target) => {
  if (target.type1 !== 'Electric' && target.type2 !== 'Electric') {
    if (Math.random() < 0.25) {
      return APPLY_STATUS(target, StatusMap.Paralyzed,
        `${target.species} became paralyzed! It may be unable to move.`)
    }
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
const POISON_50 = (_, target) => {
  if (target.type1 !== 'Poison' && target.type2 !== 'Poison') {
    if (Math.random() < 0.5) {
      return APPLY_STATUS(target, StatusMap.Poison,
        `${target.species} was poisoned!`)
    }
  }
  return { msg: [] }
}
const SELFCONFUSE_33 = (caster) => {
  // As we don't have turn counting, we do a random roll
  if (Math.random() < 0.33) {
    return APPLY_TEMP_STATUS(caster, StatusMap.Confusion,
      `${caster.species} became confused!`)
  }
  return { msg: [] }
}
const RECHARGE = (caster) => {
  caster.tempStatus = StatusMap.Recharge
  return { msg: [] }
}
const BUFF_ALL = (caster) => {
  if (Math.random() < 0.17) {
    caster.attack *= 1.5
    caster.defense *= 1.5
    caster.spAttack *= 1.5
    caster.spDefense *= 1.5
    caster.speed *= 1.5
    return {
      msg: [`All of ${caster.species}'s stats rose!`]
    }
  }
  return { msg: [] }
}
const ATK_BUFF = (caster) => {
  caster.attack *= 1.5
  return {
    msg: [`${caster.species}'s attack rose`]
  }
}
const ATK_NERF_25 = (_, target) => {
  if (Math.random() < 0.25) {
    target.attack /= 1.5
    return {
      msg: [`${target.species}'s attack fell`]
    }
  }
  return { msg: [] }
}
const DEF_BUFF_25 = (caster) => {
  if (Math.random() < 0.25) {
    caster.defense *= 1.5
    return {
      msg: [`${caster.species}'s defense rose`]
    }
  }
  return { msg: [] }
}
const DEF_NERF_25 = (_, target) => {
  if (Math.random() < 0.25) {
    target.defense /= 1.5
    return {
      msg: [`${target.species}'s defense fell`]
    }
  }
  return { msg: [] }
}
const SPD_NERF_25 = (_, target) => {
  if (Math.random() < 0.25) {
    target.speed /= 1.5
    return {
      msg: [`${target.species}'s speed fell`]
    }
  }
  return { msg: [] }
}
const SPD_NERF = (_, target) => {
  target.speed /= 1.5
  return {
    msg: [`${target.species}'s speed fell`]
  }
}
const SPATK_NERF = (_, target) => {
  target.spAttack /= 1.5
  return {
    msg: [`${target.species}'s special attack fell`]
  }
}
const SPDEF_NERF_25 = (_, target) => {
  if (Math.random() < 0.25) {
    target.spDefense /= 1.5
    return {
      msg: [`${target.species}'s special defense fell`]
    }
  }
  return { msg: [] }
}
const RECOIL = (caster, rate) => {
  const log = logDamage(caster, caster.totalHp / rate)
  log.add(`${caster.species} took damage in recoil`)
  return log
}
const DOUBLE_IF_ITEM = (_, target, move) => {
  if (!target.heldItem || target.heldItem.consumed) {
    move.power *= 2
  }
  return { msg: [] }
}
const DOUBLE_IF_PINCH = (caster, _, move) => {
  if (caster.currentHp * 2 <= caster.totalHp) {
    move.power *= 2
  }
  return { msg: [] }
}
const FORCE_CONSUME = (caster, target, move) => {
  if (target.heldItem && !target.heldItem.consumed) {
    target.heldItem.onCasterMove(caster, target, move)
    target.heldItem.onTargetMove(caster, target, move)
    target.heldItem.consumed = true
    return {
      msg: [`${caster.species} ate the ${target.species}'s ${target.heldItem.name}!`]
    }
  }
  return { msg: [] }
}
const APPLY_STATUS = (target: Pokemon, status: Status, msg?: string) => {
  if (!target.status) {
    target.status = {...status}
    status.onActivation(target)
    if (msg) return { msg: [msg] }
  }
  return { msg: [] }
}
const APPLY_TEMP_STATUS = (target: Pokemon, status: Status, msg?: string) => {
  if (!target.tempStatus) {
    target.tempStatus = {...status}
    status.onActivation(target)
    if (msg) return { msg: [msg] }
  }
  return { msg: [] }
}

// 99 moves
export const Movepool: Movepool = {
  'Acrobatics': {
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
  Aeroblast: {
    name: 'Aeroblast',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 2,
    power: 1.25,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: nop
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
  'Ancient Power': {
    name: 'Ancient Power',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Rock',
    onBeforeMove: nop,
    onAfterMove: BUFF_ALL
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
  'Blizzard': {
    name: 'Blizzard',
    accuracy: 0.75,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.5,
    type: 'Ice',
    onBeforeMove: nop,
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
    onAfterMove: (caster) => {
      return RECOIL(caster, 8)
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
    onBeforeMove: nop,
    onAfterMove: nop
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
    onAfterMove: FORCE_CONSUME
  },
  'Bug Buzz': {
    name: 'Bug Buzz',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Bug',
    onBeforeMove: nop,
    onAfterMove: SPDEF_NERF_25
  },
  Bulldoze: {
    name: 'Bulldoze',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.70,
    type: 'Ground',
    onBeforeMove: nop,
    onAfterMove: SPD_NERF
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
  'Double-Edge': {
    name: 'Double-Edge',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      return RECOIL(caster, 8)
    }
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
  'Energy Ball': {
    name: 'Energy Ball',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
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
    onBeforeMove: DOUBLE_IF_PINCH,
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
    onAfterMove: ATK_BUFF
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
    onAfterMove: (caster, target) => {
      const log = {
        msg: []
      }
      if (Math.random() < 0.25) {
        log.msg.push(...APPLY_STATUS(target, StatusMap.Burn,
          `${target.species} was burned!`).msg)
      }
      log.msg.push(...RECOIL(caster, 8).msg)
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
  'Foul Play': {
    name: 'Foul Play',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Dark',
    onBeforeMove: function(_, target, move) {
      move.power *= target.attack / 100
      return { msg: [] }
    },
    onAfterMove: nop,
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
    onAfterMove: ATK_BUFF
  },
  'Giga Drain': {
    name: 'Giga Drain',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Grass',
    onBeforeMove: nop,
    onAfterMove: (caster, target) => {
      const log = logDamage(caster, -target.totalHp / 16)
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
      move.power *= target.speed / caster.speed / 1.5
      return { msg: [] }
    },
    onAfterMove: nop,
  },
  'Head Smash': {
    name: 'Head Smash',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.75,
    type: 'Rock',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      return RECOIL(caster, 8)
    }
  },
  'Hidden Power': {
    name: 'Hidden Power',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Psychic',
    onBeforeMove: function (_, __, move) {
      // Since we cannot modify attack type by this point, make the power modifiable
      move.power = Math.random() * 2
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
        const log = logDamage(caster, caster.totalHp / 6)
        log.add(`${caster.species} kept going and crashed!`)
        return log
      }
      return { msg: [] }
    },
    onAfterMove: nop
  },
  Hurricane: {
    name: 'Hurricane',
    accuracy: 0.75,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.5,
    type: 'Flying',
    onBeforeMove: nop,
    onAfterMove: CONFUSE_25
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
  'Iron Head': {
    name: 'Iron Head',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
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
  'Lava Plume': {
    name: 'Lava Plume',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Fire',
    onBeforeMove: nop,
    onAfterMove: BURN_25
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
  'Play Rough': {
    name: 'Play Rough',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Fairy',
    onBeforeMove: nop,
    onAfterMove: nop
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
    onAfterMove: FORCE_CONSUME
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
      if (Math.random() < 0.33) {
        // Much effective
        move.power *= 2.5
      } else if (Math.random() < 0.33) {
        // Meh
        move.power *= 0.67
      } else {
        // Whoops
        move.failed = true
        const log = logDamage(target, -target.totalHp / 8)
        log.add(`${target.species} was healed from the present`)
        return log
      }
      return { msg: [] }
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
  Snarl: {
    name: 'Snarl',
    accuracy: 0.95,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Dark',
    onBeforeMove: nop,
    onAfterMove: SPATK_NERF
  },
  Spark: {
    name: 'Spark',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 1.15,
    type: 'Electric',
    onBeforeMove: nop,
    onAfterMove: nop
  },
  Splash: {
    name: 'Splash',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 0,
    power: 0,
    type: 'Water',
    onBeforeMove: (_, __, move) => {
      move.failed = true
      return { msg: ['Nothing happened'] } 
    },
    onAfterMove: nop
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
    criticalHit: 1,
    power: 1.5,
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
    onAfterMove: (_, target) => {
      target.speed /= 2
      return {
        msg: [`Target's speed fell`]
      }
    }
  },
  'Struggle': {
    name: 'Struggle',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.5,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      return RECOIL(caster, 24)
    }
  },
  Superpower: {
    name: 'Superpower',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Fighting',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      caster.attack /= 1.5
      caster.defense /= 1.5
      return {
        msg: [
          `${caster.species}'s attack fell`,
          `${caster.species}'s defense fell`
        ]
      }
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
    onAfterMove: (caster) => {
      return RECOIL(caster, 8)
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
  Thunder: {
    name: 'Thunder',
    accuracy: 0.7,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.3,
    type: 'Electric',
    onBeforeMove: nop,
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
  'Tri Attack': {
    name: 'Tri Attack',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (_, target) => {
      if (Math.random() < 0.2) {
        return APPLY_STATUS(target, StatusMap.Frozen,
          `${target.species} became frozen solid!`)
      } else if (Math.random() < 0.2) {
        return APPLY_STATUS(target, StatusMap.Burn,
          `${target.species} was burned!`)
      } else if (Math.random() < 0.2) {
        return APPLY_STATUS(target, StatusMap.Paralyzed,
          `${target.species} was paralyzed, it may be unable to move!`)
      }
      return { msg: [] }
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
    power: 0.4,
    type: 'Normal',
    onBeforeMove: nop,
    onAfterMove: (caster) => {
      caster.spAttack *= 1.5
      return {
        msg: [`${caster.species}'s special attack rose`]
      }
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

// Sprites:
//   https://bulbapedia.bulbagarden.net/wiki/File:Bag_TM_Normal_Sprite.png
const itemTechnicalMachine = (move) => {
  return {
    name: `TM ${move}`,
    onBattleStart: (caster) => {
      // TODO Check for TM compatibility
      if (Array.isArray(caster.movePrimary)) {
        caster.movePrimary.push(move)
      } else {
        caster.movePrimary = [caster.movePrimary, Movepool[move]]
      }
      return { msg: [] }
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  }
}

export const Inventory: Inventory = {
  /* TYPE-BOOSTING ITEMS */
  blackbelt: {
    name: 'Black Belt',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Fighting') move.power *= 1.2
      return { msg: [] }
    }
  },
  blackglasses: {
    name: 'Black Glasses',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Dark') move.power *= 1.2
      return { msg: [] }
    }
  },
  charcoal: {
    name: 'Charcoal',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Fire') move.power *= 1.2
      return { msg: [] }
    }
  },
  dragonfang: {
    name: 'Dragon Fang',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Dragon') move.power *= 1.2
      return { msg: [] }
    }
  },
  hardstone: {
    name: 'Hard Stone',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Rock') move.power *= 1.2
      return { msg: [] }
    }
  },
  magnet: {
    name: 'Magnet',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Electric') move.power *= 1.2
      return { msg: [] }
    }
  },
  metalcoat: {
    name: 'Metal Coat',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Steel') move.power *= 1.2
      return { msg: [] }
    }
  },
  miracleseed: {
    name: 'Miracle Seed',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Grass') move.power *= 1.2
      return { msg: [] }
    }
  },
  mysticwater: {
    name: 'Mystic Water',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Water') move.power *= 1.2
      return { msg: [] }
    }
  },
  nevermeltice: {
    name: 'Never-Melt Ice',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Ice') move.power *= 1.2
      return { msg: [] }
    }
  },
  poisonbarb: {
    name: 'Poison Barb',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Poison') move.power *= 1.2
      return { msg: [] }
    }
  },
  sharpbeak: {
    name: 'Sharp Beak',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Flying') move.power *= 1.2
      return { msg: [] }
    }
  },
  silkscarf: {
    name: 'Silk Scarf',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Normal') move.power *= 1.2
      return { msg: [] }
    }
  },
  silverpowder: {
    name: 'Silver Powder',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Bug') move.power *= 1.2
      return { msg: [] }
    }
  },
  softsand: {
    name: 'Soft Sand',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Ground') move.power *= 1.2
      return { msg: [] }
    }
  },
  spelltag: {
    name: 'Spell Tag',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Ghost') move.power *= 1.2
      return { msg: [] }
    }
  },
  twistedspoon: {
    name: 'Twisted Spoon',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Psychic') move.power *= 1.2
      return { msg: [] }
    }
  },
  /* BERRIES */
  pomeg: {
    name: 'Pomeg Berry',
    onBattleStart: nop,
    onTargetMove:nop,
    onCasterMove: nop,
    onTurnEnd: nop
  },
  kelpsy: {
    name: 'Kelpsy Berry',
    onBattleStart: nop,
    onTargetMove:nop,
    onCasterMove: nop,
    onTurnEnd: nop
  },
  chilan: {
    name: 'Chilan Berry',
    onBattleStart: nop,
    onTargetMove: function (caster, __, move) {
      if (move.type === 'Normal' && !this.consumed) {
        move.power /= 2
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        return {
          msg: [`The move's power was weakened with the Chilan Berry`]
        }
      }
      return { msg: [] }
    },
    onCasterMove: nop,
    onTurnEnd: nop
  },
  oran: {
    name: 'Oran Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.currentHp / caster.totalHp > 0.5) return { msg: [] }
      const log = logDamage(caster, -10)
      log.add(`${caster.species} ate an Oran Berry. It recovered some health.`)
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return log
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  aspear: {
    name: 'Aspear Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status.name === 'Frozen') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        return {
          msg: [`${caster.species} ate an Aspear Berry. It thawed out.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  rawst: {
    name: 'Rawst Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status.name === 'Burn') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        return {
          msg: [`${caster.species} ate a Rawst Berry. Its burn went away.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  chesto: {
    name: 'Chesto Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status.name === 'Asleep') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        return {
          msg: [`${caster.species} ate a Chesto Berry. It woke up.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  lum: {
    name: 'Lum Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status.name) { // Any status condition
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        return {
          msg: [`${caster.species} ate a Lum Berry. It recovered.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  cheri: {
    name: 'Cheri Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status.name === 'Paralyzed') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        return {
          msg: [`${caster.species} ate a Cheri Berry. The paralysis faded away.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  pecha: {
    name: 'Pecha Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status.name === 'Poison') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        return {
          msg: [`${caster.species} ate a Pecha Berry. The poison dissolved.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  sitrus: {
    name: 'Sitrus Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.currentHp / caster.totalHp > 0.5) return { msg: [] }
      const log = logDamage(caster, -caster.totalHp / 4)
      log.add(`${caster.species} ate a Sitrus Berry. It recovered some health.`)
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return log
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  /* OTHER HELD ITEMS */
  brightpowder: {
    name: 'Bright Powder',
    onTargetMove: (_, __, move) => {
      move.accuracy -= 0.1 // Remove 10% from accuracy
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  focusband: {
    name: 'Focus Band',
    onTurnEnd: (caster, _) => {
      // If the wielder of the item is about to faint, there is
      // a 10% chance the focus band activates and the Pokemon
      // survives with 1 hp
      if (caster.currentHp <= 0 && Math.random() < 0.1) {
        caster.currentHp = 1
        return {
          msg: [`${caster.species} held on with the Focus Band!`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  kingsrock: {
    name: 'King\'s Rock',
    onCasterMove: (_, target) => {
      if (Math.random() < 0.1) {
        // Activate flinch
        target.tempStatus = StatusMap.Flinch
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  leek: {
    name: 'Leek',
    onCasterMove: (caster, _, move) => {
      // Boosts critical-hit ratio for these birds
      if (caster.species === `Farfetch'd` ||
          caster.species === `Sirfetch'd`) {
            move.criticalHit *= 3
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop
  },
  leftovers: {
    name: 'Leftovers',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      const log = logDamage(caster, -caster.totalHp / 16)
      log.add(`${caster.species} restored some health with leftovers`)
      return log
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
  },
  lifeorb: {
    name: 'Life Orb',
    onCasterMove: (caster, _, move) => {
      move.power *= 1.25
      caster.currentHp -= caster.totalHp / 10
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  lightball: {
    name: 'Light Ball',
    onBattleStart: (caster) => {
      // Boost Pikachu's attacks
      if (caster.species === 'Pikachu') {
        caster.attack *= 2
        caster.spAttack *= 2
      }
      return { msg: [] }
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop
  },
  luckypunch: {
    name: 'Lucky Punch',
    onCasterMove: (caster, _, move) => {
      if (caster.species === 'Chansey') {
        // Doubles Chansey's critical-hit ratio
        move.criticalHit *= 3
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  metalpowder: {
    name: 'Metal Powder',
    onBattleStart: (caster) => {
      // Boost Ditto's defenses
      if (caster.species === 'Ditto') {
        caster.defense *= 1.5
        caster.spDefense *= 1.5
      }
      return { msg: [] }
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop
  },
  scopelens: {
    name: 'Scope Lens',
    onBattleStart: nop,
    onCasterMove: (_, __, move) => {
      move.criticalHit *= 2
      return { msg: [] }
    },
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  thickclub: {
    name: 'Thick Club',
    onBattleStart: (caster) => {
      // Doubles attack stat of Cubone and Marowak
      if (caster.species === 'Cubone' ||
          caster.species === 'Marowak') {
            caster.attack *= 2
      }
      return { msg: [] }
    },
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  /** TMs */
  'tm-Hyper Beam': itemTechnicalMachine('Hyper Beam'),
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

interface StatusMap {
  [key: string]: Status
}
export const StatusMap: StatusMap = {
  Asleep: {
    name: 'Asleep',
    turnsActive: 0,
    onActivation: () => { return { msg: [] }},
    onTurnStart: (target, move) => {
      if (this.turnsActive > 5 || Math.random() < 0.2) {
        target.status = undefined
        return {
          msg: [`${target.species} woke up`]
        }
      }
      move.failed = true
      return {
        msg: [`${target.species} is fast asleep`]
      }
    },
    onTurnEnd: () => { return { msg: [] }}
  },
  Burn: {
    name: 'Burn',
    turnsActive: 0,
    onActivation: (target) => {
      target.attack /= 1.5
      return { msg: [] }
    },
    onTurnStart: () => { return { msg: [] }},
    onTurnEnd: (target) => {
      const log = logDamage(target, target.totalHp / 16)
      log.add(`${target.species} was damaged by the burn`)
      return log
    }
  },
  Confusion: {
    name: 'Confusion',
    turnsActive: 0,
    onActivation: () => { return { msg: [] }},
    onTurnStart: (target, move) => {
      if (this.turnsActive > 5 || Math.random() < 0.2) {
        target.tempStatus = undefined
        return {
          msg: [`${target.species} snapped out of confusion`]
        }
      }
      if (Math.random() < 0.33) {
        const log = logDamage(target, target.totalHp / 16)
        move.failed = true
        log.add(`${target.species} hurt itself in its confusion`)
        return log
      }
      return { msg: [] }
    },
    onTurnEnd: () => { return { msg: [] }}
  },
  Flinch: {
    name: 'Flinch',
    turnsActive: 0,
    onActivation: () => { return { msg: [] }},
    onTurnStart: (target, move) => {
      target.tempStatus = undefined // Treat flinch
      move.failed = true
      return {
        msg: [`${target.species} flinched!`]
      }
    },
    onTurnEnd: (target) => {
      target.tempStatus = undefined // Treat flinch
      return { msg: [] }
    }
  },
  Frozen: {
    name: 'Frozen',
    turnsActive: 0,
    onActivation: () => { return { msg: [] }},
    onTurnStart: (target, move) => {
      if (this.turnsActive > 5 || Math.random() < 0.2) {
        target.status = undefined
        return {
          msg: [`${target.species} thawed out`]
        }
      }
      move.failed = true
      return {
        msg: [`${target.species} is frozen solid`]
      }
    },
    onTurnEnd: () => { return { msg: [] }}
  },
  Paralyzed: {
    name: 'Paralyzed',
    turnsActive: 0,
    onActivation: (target) => { 
      target.speed /= 1.5
      return { msg: [] }
    },
    onTurnStart: (target, move) => {
      if (Math.random() < 0.33) {
        move.failed = true
        return {
          msg: [`${target.species} is fully paralzed!`]
        }
      }
      return { msg: [] }
    },
    onTurnEnd: () => { return { msg: [] }}
  },
  Poison: {
    name: 'Poison',
    turnsActive: 0,
    onActivation: () => { return { msg: [] }},
    onTurnStart: () => { return { msg: [] }},
    onTurnEnd: (target) => { 
      const log = logDamage(target, target.totalHp / 16)
      log.add(`${target.species} took some damage from poison`)
      return log
    },
  },
  Recharge: {
    name: 'Recharge',
    turnsActive: 0,
    onActivation: () => { return { msg: [] } },
    onTurnStart: (target, move) => {
      target.tempStatus = undefined // Treat recharge
      move.failed = true
      return {
        msg: [`${target.species} must recharge!`]
      }
    },
    onTurnEnd: () => { return { msg: [] }}
  },
}
