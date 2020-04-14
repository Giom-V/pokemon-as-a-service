import { Status, logDamage } from "../battle-frontier-2"

const nop = () => { return { msg: [] }}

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
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  Biding: {
    name: 'Biding',
    turnsActive: 0,
    onActivation: nop,
    onTurnStart: nop,
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  Burn: {
    name: 'Burn',
    turnsActive: 0,
    onActivation: (target) => {
      target.attack /= 1.5
      return { msg: [] }
    },
    onTurnStart: nop,
    onTargetMove: nop,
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
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  Flinch: {
    name: 'Flinch',
    turnsActive: 0,
    onActivation: nop,
    onTargetMove: nop,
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
    onTurnEnd: nop,
    onTargetMove: nop,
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
          msg: [`${target.species} is fully paralyzed!`]
        }
      }
      return { msg: [] }
    },
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  Poison: {
    name: 'Poison',
    turnsActive: 0,
    onActivation: nop,
    onTurnStart: nop,
    onTurnEnd: (target) => { 
      const log = logDamage(target, target.totalHp / 16)
      log.add(`${target.species} took some damage from poison`)
      return log
    },
    onTargetMove: nop,
  },
  Protect: {
    name: 'Protect',
    turnsActive: 0,
    onActivation: nop,
    onTurnStart: nop,
    onTurnEnd: nop,
    onTargetMove: (caster, _, move) => {
      caster.tempStatus = undefined // End protection
      move.failed = true // Move fails
      return {
        msg: [`${caster.species} protected itself!`]
      }
    }
  },
  Recharge: {
    name: 'Recharge',
    turnsActive: 0,
    onActivation: nop,
    onTurnStart: (target, move) => {
      target.tempStatus = undefined // Treat recharge
      move.failed = true
      return {
        msg: [`${target.species} must recharge!`]
      }
    },
    onTurnEnd: nop,
    onTargetMove: nop,
  },
}
