import { Move, Item, Ability, Pokemon, Status, criticalHit } from "./battle-frontier-2";
import { FILE } from "dns";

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
const CONFUSE_25 = (_, target) => {
  if (Math.random() < 0.25) {
    target.status = StatusMap.Confusion
  }
  return { msg: [] }
}
const FLINCH_25 = (_, target) => {
  if (Math.random() < 0.25) {
    target.status = StatusMap.Flinch
  }
  return { msg: [] }
}
const FREEZE_25 = (_, target) => {
  if (Math.random() < 0.25) {
    target.status = StatusMap.Frozen
  }
  return { msg: [] }
}
const PARALYZE_25 = (_, target) => {
  if (Math.random() < 0.25) {
    target.status = StatusMap.Paralyzed
    return {
      msg: [`${target.species} became paralyzed! It may be unable to move.`]
    }
  }
  return { msg: [] }
}
const SELFCONFUSE_33 = (caster) => {
  // As we don't have turn counting, we do a random roll
  if (Math.random() < 0.33) {
    caster.status = StatusMap.Confusion
    return {
      msg: [`${caster.species} became confused!`]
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
    target.spDefense /= 1.5
    return {
      msg: [`${target.species}'s speed fell`]
    }
  }
  return { msg: [] }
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
    applyEffect: function (_, target) {
      if (!target.heldItem || target.heldItem.consumed) {
        this.power *= 2
      }
      return { msg: [] }
    }
  },
  Aeroblast: {
    name: 'Aeroblast',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 2,
    power: 1.25,
    type: 'Flying',
    applyEffect: nop
  },
  'Air Cutter': {
    name: 'Air Cutter',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 2,
    power: 0.75,
    type: 'Flying',
    applyEffect: () => { return { msg: [] }}
  },
  'Air Slash': {
    name: 'Air Slash',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Flying',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Flinch
      }
      return { msg: [] }
    }
  },
  'Ancient Power': {
    name: 'Ancient Power',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Rock',
    applyEffect: (caster) => {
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
  },
  'Aqua Tail': {
    name: 'Aqua Tail',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.2,
    type: 'Water',
    applyEffect: nop
  },
  'Aurora Beam': {
    name: 'Aurora Beam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Ice',
    applyEffect: (_, target) => {
      if (Math.random() < 0.33) {
        target.attack /= 1.5
        return {
          msg: [`${target.species}'s attack fell`]
        }
      }
      return { msg: [] }
    }
  },
  'Blizzard': {
    name: 'Blizzard',
    accuracy: 0.75,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.5,
    type: 'Ice',
    applyEffect: FREEZE_25
  },
  'Body Slam': {
    name: 'Body Slam',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Normal',
    applyEffect: PARALYZE_25
  },
  'Bone Club': {
    name: 'Bone Club',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1.5,
    power: 1.25,
    type: 'Ground',
    applyEffect: FLINCH_25
  },
  'Brave Bird': {
    name: 'Brave Bird',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Flying',
    applyEffect: (caster) => {
      caster.currentHp -= caster.totalHp / 8
      return {
        msg: [`${caster.species} took damage in recoil`]
      }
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
    applyEffect: nop
  },
  'Brine': {
    name: 'Brine',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Water',
    applyEffect: function(caster) {
      if (caster.currentHp * 2 < caster.totalHp) {
        this.power *= 2
      }
      return { msg: [] }
    }
  },
  'Bubble Beam': {
    name: 'Bubble Beam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Water',
    applyEffect: SPD_NERF_25
  },
  'Bug Bite': {
    name: 'Bug Bite',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.75,
    type: 'Bug',
    applyEffect: (caster, target) => {
      if (target.heldItem && !target.heldItem.consumed) {
        target.heldItem.onCasterMove(caster, target, Movepool['Bug Bite'])
        target.heldItem.onTargetMove(caster, target, Movepool['Bug Bite'])
        target.heldItem.consumed = true
        return {
          msg: [`${caster.species} ate the ${target.species}'s ${target.heldItem.name}!`]
        }
      }
      return { msg: [] }
    }
  },
  'Bug Buzz': {
    name: 'Bug Buzz',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Bug',
    applyEffect: SPDEF_NERF_25
  },
  Bulldoze: {
    name: 'Bulldoze',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.85,
    type: 'Ground',
    applyEffect: (_, target) => {
      target.speed /= 1.5
      return {
        msg: [`${target.species}'s speed fell`]
      }
    }
  },
  Crabhammer: {
    name: 'Crabhammer',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 1.25,
    type: 'Water',
    applyEffect: nop
  },
  'Dazzling Gleam': {
    name: 'Dazzling Gleam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Fairy',
    applyEffect: nop
  },
  'Double-Edge': {
    name: 'Double-Edge',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Normal',
    applyEffect: (caster) => {
      caster.currentHp -= caster.totalHp / 8
      return {
        msg: [`${caster.species} took damage in recoil`]
      }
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
    applyEffect: nop
  },
  'Earthquake': {
    name: 'Earthquake',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Ground',
    applyEffect: () => { return { msg: [] }}
  },
  'Energy Ball': {
    // Same as Bug Buzz
    name: 'Energy Ball',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Grass',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.spDefense /= 1.5
        return {
          msg: [`The target's special defense fell`]
        }
      }
      return { msg: [] }
    }
  },
  Eruption: {
    name: 'Eruption',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Fire',
    applyEffect: function(caster) {
      this.power = 2 * caster.currentHp / caster.totalHp
      return { msg: [] }
    }
  },
  Extrasensory: {
    name: 'Extrasensory',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Psychic',
    applyEffect: FLINCH_25
  },
  'Feint Attack': {
    name: 'Feint Attack',
    accuracy: Infinity,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Dark',
    applyEffect: nop
  },
  'Fell Stinger': {
    name: 'Fell Stinger',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.75,
    type: 'Bug',
    applyEffect: (caster) => {
      caster.attack *= 1.5
      return {
        msg: [`${caster.species}'s attack rose`]
      }
    }
  },
  'Fire Blast': {
    name: 'Fire Blast',
    accuracy: 0.85,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.25,
    type: 'Fire',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Burn
        return {
          msg: [`${target.species} was burned`]
        }
      }
      return { msg: [] }
    }
  },
  'Fire Fang': {
    name: 'Fire Fang',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Fire',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Burn
        return {
          msg: [`${target.species} was burned`]
        }
      }
      return { msg: [] }
    }
  },
  'Flamethrower': {
    name: 'Flamethrower',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Fire',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Burn
        return {
          msg: [`${target.species} was burned`]
        }
      }
      return { msg: [] }
    }
  },
  'Flare Blitz': {
    name: 'Flare Blitz',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Fire',
    applyEffect: (caster, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Burn
        return {
          msg: [`${target.species} was burned`]
        }
      }
      caster.currentHp -= caster.totalHp / 8
      return { msg: [`${caster.species} took some damage in recoil`] }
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
    applyEffect: SPDEF_NERF_25
  },
  'Foul Play': {
    name: 'Foul Play',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Dark',
    applyEffect: function(_, target) {
      this.power *= target.attack / 100
      return { msg: [] }
    }
  },
  'Fury Cutter': {
    name: 'Fury Cutter',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.4,
    type: 'Bug',
    applyEffect: (caster) => {
      caster.attack *= 1.5
      return {
        msg: [`${caster.species}'s attack rose`]
      }
    }
  },
  'Giga Drain': {
    name: 'Giga Drain',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.85,
    type: 'Grass',
    applyEffect: (caster, target) => {
      caster.currentHp += target.totalHp / 16
      return {
        msg: [`${target.species} had its energy drained`]
      }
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
    applyEffect: (caster) => {
      caster.status = StatusMap.Recharge
      return { msg: [] }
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
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Poison
        return {
          msg: [`${target.species} was poisoned`]
        }
      }
      return { msg: [] }
    }
  },
  'Gyro Ball': {
    name: 'Gyro Ball',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Steel',
    applyEffect: function(caster, target) {
      this.power *= target.speed / caster.speed / 1.5
      return { msg: [] }
    }
  },
  'Head Smash': {
    name: 'Head Smash',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.75,
    type: 'Rock',
    applyEffect: (caster) => {
      caster.currentHp -= caster.totalHp / 8
      return {
        msg: [`${caster.species} took damage in recoil`]
      }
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
    applyEffect: function () {
      // Since we cannot modify attack type by this point, make the power modifiable
      this.power = Math.random() * 2
      return { msg: [] }
    }
  },
  'High Jump Kick': {
    name: 'High Jump Kick',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Fighting',
    applyEffect: (caster) => {
      if (Math.random() < 0.1) {
        // 90% accuracy
        caster.currentHp -= caster.totalHp / 6
        return {
          msg: [`${caster.species} kept going and crashed!`]
        }
      }
      return { msg: [] }
    }
  },
  Hurricane: {
    name: 'Hurricane',
    accuracy: 0.75,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.5,
    type: 'Flying',
    applyEffect: CONFUSE_25
  },
  'Hydro Pump': {
    name: 'Hydro Pump',
    accuracy: 0.85,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1.25,
    power: 1.25,
    type: 'Water',
    applyEffect: () => { return { msg: [] }}
  },
  'Hyper Beam': {
    name: 'Hyper Beam',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 2.25,
    type: 'Normal',
    applyEffect: (caster) => {
      caster.status = StatusMap.Recharge
      return { msg: [] }
    }
  },
  'Hyper Fang': {
    name: 'Hyper Fang',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Normal',
    applyEffect: FLINCH_25
  },
  'Ice Fang': {
    name: 'Ice Fang',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Ice',
    applyEffect: FREEZE_25
  },
  'Ice Punch': {
    name: 'Ice Punch',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Ice',
    applyEffect: FREEZE_25
  },
  'Icicle Crash': {
    name: 'Icicle Crash',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.85,
    type: 'Ice',
    applyEffect: FLINCH_25
  },
  'Iron Head': {
    name: 'Iron Head',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Steel',
    applyEffect: FLINCH_25
  },
  'Iron Tail': {
    name: 'Iron Tail',
    accuracy: 0.75,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Steel',
    applyEffect: DEF_NERF_25
  },
  'Lava Plume': {
    name: 'Lava Plume',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Fire',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Burn
        return {
          msg: [`${target.species} was burned`]
        }
      }
      return { msg: [] }
    }
  },
  'Magical Leaf': {
    name: 'Magical Leaf',
    accuracy: Infinity,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Grass',
    applyEffect: nop
  },
  Megahorn: {
    name: 'Megahorn',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.3,
    type: 'Bug',
    applyEffect: nop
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
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.spDefense /= 1.5
        return {
          msg: [`The target's special defense fell`]
        }
      }
      return { msg: [] }
    }
  },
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
  Octazooka: {
    name: 'Octazooka',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.15,
    type: 'Water',
    applyEffect: nop
  },
  Outrage: {
    name: 'Outrage',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.25,
    type: 'Dragon',
    applyEffect: SELFCONFUSE_33
  },
  'Petal Blizzard': {
    name: 'Petal Blizzard',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Grass',
    applyEffect: () => { return { msg: [] }}
  },
  'Petal Dance': {
    name: 'Petal Dance',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.25,
    type: 'Grass',
    applyEffect: SELFCONFUSE_33
  },
  'Play Rough': {
    name: 'Play Rough',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Fairy',
    applyEffect: nop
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
    applyEffect: (caster, target) => {
      if (target.heldItem && !target.heldItem.consumed) {
        target.heldItem.onCasterMove(caster, target, Movepool['Pluck'])
        target.heldItem.onTargetMove(caster, target, Movepool['Pluck'])
        target.heldItem.consumed = true
        return {
          msg: [`${caster.species} ate the ${target.species}'s ${target.heldItem.name}!`]
        }
      }
      return { msg: [] }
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
    applyEffect: (_, target) => {
      if (Math.random() < 0.5) {
        target.status = StatusMap.Poison
        return {
          msg: [`${target.species} was poisoned`]
        }
      }
      return { msg: [] }
    }
  },
  'Poison Jab': {
    name: 'Poison Jab',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Poison',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Poison
        return {
          msg: [`${target.species} was poisoned`]
        }
      }
      return { msg: [] }
    }
  },
  'Power Whip': {
    name: 'Power Whip',
    accuracy: 0.85,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Grass',
    applyEffect: nop
  },
  Present: {
    name: 'Present',
    accuracy: 0.9,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Normal',
    applyEffect: function(_, target) {
      if (Math.random() < 0.33) {
        // Much effective
        this.power *= 2.5
      } else if (Math.random() < 0.33) {
        // Meh
        this.power *= 0.75
      } else {
        // Whoops
        target.currentHp *= target.totalHp * 8
        return {
          msg: [`${target.species} was healed from the present`]
        }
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
    applyEffect: SPDEF_NERF_25
  },
  'Razor Leaf': {
    name: 'Razor Leaf',
    accuracy: 0.95,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.9,
    type: 'Grass',
    applyEffect: () => { return { msg: [] }}
  },
  Return: {
    name: 'Return',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Normal',
    applyEffect: () => { return { msg: [] }}
  },
  'Rock Slide': {
    name: 'Rock Slide',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.1,
    type: 'Rock',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Flinch
      }
      return { msg: [] }
    }
  },
  'Sacred Fire': {
    name: 'Sacred Fire',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.25,
    type: 'Fire',
    applyEffect: nop
  },
  Scald: {
    name: 'Scald',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Water',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Burn
        return {
          msg: [`${target.species} was burned`]
        }
      }
      return { msg: [] }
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
    applyEffect: (_, target) => {
      if (Math.random() < 0.33) {
        target.spDefense /= 1.5
        return {
          msg: [`${target.species}'s special defense fell`]
        }
      }
      return { msg: [] }
    }
  },
  'Silver Wind': {
    name: 'Silver Wind',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Bug',
    applyEffect: (caster) => {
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
  },
  'Sky Uppercut': {
    name: 'Sky Uppercut',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.25,
    type: 'Fighting',
    applyEffect: nop
  },
  Slam: {
    name: 'Slam',
    accuracy: 0.75,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1.5,
    power: 1.5,
    type: 'Normal',
    applyEffect: nop
  },
  'Slash': {
    name: 'Slash',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 2,
    power: 0.85,
    type: 'Normal',
    applyEffect: () => { return { msg: [] }}
  },
  'Sludge Bomb': {
    name: 'Sludge Bomb',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Poison',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Poison
        return {
          msg: [`${target.species} was poisoned`]
        }
      }
      return { msg: [] }
    }
  },
  Snarl: {
    name: 'Snarl',
    accuracy: 0.95,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Dark',
    applyEffect: (_, target) => {
      target.spAttack /= 1.5
      return {
        msg: [`${target.species}'s special attack fell`]
      }
    }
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
  'Steel Wing': {
    name: 'Steel Wing',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.1,
    type: 'Steel',
    applyEffect: DEF_BUFF_25
  },
  Stomp: {
    name: 'Stomp',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Normal',
    applyEffect: FLINCH_25
  },
  'Stone Edge': {
    name: 'Stone Edge',
    accuracy: 0.75,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Rock',
    applyEffect: nop
  },
  'String Shot': {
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
  'Struggle': {
    name: 'Struggle',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.5,
    type: 'Normal',
    applyEffect: (caster) => {
      caster.currentHp -= caster.totalHp / 24
      return {
        msg: [`${caster.species} took damage in recoil`]
      }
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
    applyEffect: (caster) => {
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
    applyEffect: nop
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
  },
  'Take Down': {
    name: 'Take Down',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1.5,
    type: 'Normal',
    applyEffect: (caster) => {
      caster.currentHp -= caster.totalHp / 8
      return {
        msg: [`${caster.species} took damage in recoil`]
      }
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
    applyEffect: SELFCONFUSE_33
  },
  Thunder: {
    name: 'Thunder',
    accuracy: 0.7,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1.25,
    type: 'Electric',
    applyEffect: PARALYZE_25
  },
  Thunderbolt: {
    name: 'Thunder',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 1,
    type: 'Electric',
    applyEffect: PARALYZE_25
  },
  'Tri Attack': {
    name: 'Tri Attack',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.75,
    type: 'Normal',
    applyEffect: (_, target) => {
      if (Math.random() < 0.2) {
        target.status = StatusMap.Frozen
        return {
          msg: [`${target.species} became frozen solid!`]
        }
      } else if (Math.random() < 0.2) {
        target.status = StatusMap.Burn
        return {
          msg: [`${target.species} became burned!`]
        }
      } else if (Math.random() < 0.2) {
        target.status = StatusMap.Paralyzed
        return {
          msg: [`${target.species} became paralyzed! It may be unable to move.`]
        }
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
    power: 1.1,
    type: 'Fighting',
    applyEffect: nop
  },
  Uproar: {
    name: 'Uproar',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.4,
    type: 'Normal',
    applyEffect: (caster) => {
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
    applyEffect: nop
  },
  Waterfall: {
    name: 'Waterfall',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 0.9,
    type: 'Water',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Flinch
      }
      return { msg: [] }
    }
  },
  'Water Pulse': {
    name: 'Water Pulse',
    accuracy: 1,
    attackKey: 'spAttack',
    defenseKey: 'spDefense',
    criticalHit: 1,
    power: 0.9,
    type: 'Water',
    applyEffect: (_, target) => {
      if (Math.random() < 0.25) {
        target.status = StatusMap.Confusion
        return { msg: [`${target.species} became confused`] }
      }
      return { msg: [] }
    }
  },
  'Wing Attack': {
    name: 'Wing Attack',
    accuracy: 1,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Flying',
    applyEffect: nop
  },
  'Zen Headbutt': {
    name: 'Zen Headbutt',
    accuracy: 0.9,
    attackKey: 'attack',
    defenseKey: 'defense',
    criticalHit: 1,
    power: 1,
    type: 'Psychic',
    applyEffect: FLINCH_25
  }
}

export const Inventory: Inventory = {
  /* TYPE-BOOSTING ITEMS */
  blackbelt: {
    name: 'Black Belt',
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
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
    consumed: false,
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Psychic') move.power *= 1.2
      return { msg: [] }
    }
  },
  /* BERRIES */
  chilan: {
    name: 'Chilan Berry',
    consumed: false,
    onBattleStart: nop,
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
    onCasterMove: nop,
    onTurnEnd: nop
  },
  /* OTHER HELD ITEMS */
  lifeorb: {
    name: 'Life Orb',
    consumed: false,
    onCasterMove: (caster, _, move) => {
      move.power *= 1.25
      caster.currentHp -= caster.totalHp / 10
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  scopelens: {
    name: 'Scope Lens',
    consumed: false,
    onBattleStart: nop,
    onCasterMove: (_, __, move) => {
      move.criticalHit *= 2
      return { msg: [] }
    },
    onTargetMove: nop,
    onTurnEnd: nop,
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
      move.power = 0
      move.accuracy = 0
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
      target.currentHp -= target.totalHp / 16
      return {
        msg: [`${target.species} took some damage from the burn`]
      }
    }
  },
  Confusion: {
    name: 'Confusion',
    turnsActive: 0,
    onActivation: () => { return { msg: [] }},
    onTurnStart: (target, move) => {
      if (this.turnsActive > 5 || Math.random() < 0.2) {
        target.status = undefined
        return {
          msg: [`${target.species} snapped out of confusion`]
        }
      }
      if (Math.random() < 0.33) {
        target.currentHp -= target.totalHp / 16
        move.power = 0
        return {
          msg: [`${target.species} hurt itself in its confusion`]
        }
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
      target.status = undefined // Treat flinch
      move.power = 0 // No damage
      return {
        msg: [`${target.species} flinched!`]
      }
    },
    onTurnEnd: () => { return { msg: [] }}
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
      move.power = 0
      move.accuracy = 0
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
        move.power = 0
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
      target.currentHp -= target.totalHp / 16
      return {
        msg: [`${target.species} took some damage from poison`]
      }
    },
  },
  Recharge: {
    name: 'Recharge',
    turnsActive: 0,
    onActivation: () => { return { msg: [] }},
    onTurnStart: (target, move) => {
      target.status = undefined // Treat recharge
      move.power = 0 // No damage
      return {
        msg: [`${target.species} must recharge!`]
      }
    },
    onTurnEnd: () => { return { msg: [] }}
  },
}
