import { Status, logDamage } from "../battle-frontier-2"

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
