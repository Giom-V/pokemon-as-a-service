import { Status, logDamage, logHeal, newLog, Pokemon, TStatus } from "./types"
import { APPLY_STATUS, APPLY_TEMP_STATUS, BUFF_STAT, getCondition, Movepool, removeCondition } from "./movepool"
import { randomItem } from "../utils"
import { SupportMoves } from "../shared/type-move-meta"

const nop = () => { return { msg: [] }}

type IStatusMap = {
  [key in TStatus]: Status
}
export const StatusMap: IStatusMap = {
  'Aqua Rung': {
    name: 'Aqua Rung',
    turnsActive: 0,
    onTurnEnd: (target) => { 
      const log = logHeal(target, target.totalHp / 16)
      log.add(`${target.species} healed some health from its aqua ring`)
      return log
    },
  },
  Asleep: {
    name: 'Asleep',
    turnsActive: 0,
    onTurnStart: (status, target, move) => {
      if (status.turnsActive > 5 || Math.random() < 0.2) {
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
  },
  Biding: {
    name: 'Biding',
    turnsActive: 0,
  },
  Bound: {
    name: 'Bound',
    turnsActive: 0,
    onTurnEnd: (target, status) => { 
      const log = newLog()
      const turnsActive = status['longer'] ? 7 : 4
      if (status.turnsActive === turnsActive && Math.random() < 0.5 || status.turnsActive > turnsActive) {
        removeCondition(target, 'Bound')
        log.add(`${target.species} became unbound`)
        return log
      }
      if (getCondition(target, 'Raid')) {
        log.push(logDamage(target, target.totalHp / 48))
      } else {
        log.push(logDamage(target, target.totalHp / 16))
      }
      log.add(`${target.species} took some damage from the trap`)

      return log
    },
  },
  Burn: {
    name: 'Burn',
    turnsActive: 0,
    onActivation: (target) => {
      target.attack /= 1.5
      return { msg: [] }
    },
    onTurnEnd: (target) => {
      const log = newLog()
      if (getCondition(target, 'Raid')) {
        log.push(logDamage(target, target.totalHp / 32))
      } else {
        log.push(logDamage(target, target.totalHp / 16))
      }
      log.add(`${target.species} was damaged by the burn`)
      return log
    },
    onDeactivation: (target) => {
      target.attack *= 1.5
      return { msg: [] }
    }
  },
  /**
   * For the move Charge.
   */
  Charged: {
    name: 'Charged', turnsActive: 0,
    onTargetMove: ({caster, move}) => {
      if (move.type === 'Electric') {
        move.power *= 2
        removeCondition(caster, 'Charged')
      }
      return newLog()
    },
  },
  /**
   * Charging for 2-turn moves
   */
  Charging: {
    name: 'Charging',
    turnsActive: 0,
  },
  Confusion: {
    name: 'Confusion',
    turnsActive: 0,
    onTurnStart: (status, target, move) => {
       if (status.turnsActive >= 5 || Math.random() < 0.25) {
        const index = target.conditions?.findIndex(condition => condition.name === 'Confusion')
        if (index) {
          target.conditions?.splice(index, 1)
          return {
            msg: [`${target.species} snapped out of confusion`]
          }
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
  },
  Drowsy: {
    name: 'Drowsy', turnsActive: 0,
    onTurnEnd: (battler, status) => {
      if (status.turnsActive >= 2) {
        removeCondition(battler, 'Drowsy')
        return APPLY_STATUS(battler, StatusMap['Asleep'],
          `${battler.species} fell asleep`)
      }
      return newLog()
    }
  },
  Encore: {
    name: 'Encore',
    turnsActive: 0,
    onTurnEnd: (target) => {
      console.log('Encore')
      const breakages = [
        'The record snapped in half!',
        'The technical record broke!',
        'The record is no longer usable!',
        'The technical record is broken!'
      ]

      if (target.heldItemTotallyConsumed) return { msg: [] }
      // Reset moves
      target.heldItemConsumed = true
      target.heldItemTotallyConsumed = true
      target.movePrimary = (() => {
        if (Array.isArray(target.move)) {
          return target.move.filter(move => !SupportMoves.includes(move))
            .map(move => Movepool[move] || Movepool.Tackle)
        } else {
          return Movepool[target.move] || Movepool.Tackle
        }
      })()
      target.moveSecondary = (() => {
        if (Array.isArray(target.move)) {
          return target.move.filter(move => SupportMoves.includes(move))
            .map(move => Movepool[move])
        }
        return undefined
      })()
      const msg = [randomItem(breakages)]
      return { msg }
    },
    
  },
  Enduring: {
    name: 'Enduring', turnsActive: 0,
    onTurnEnd: (battler) => {
      removeCondition(battler, 'Enduring')
      return newLog()
    },
    onAfterTargetMove: (inp) => {
      if (inp.target.currentHp <= 0) {
        inp.target.currentHp = 1
        return newLog().add(`${inp.target.species} held on!`)
      }
      return newLog()
    }
  },
  Energized: {
    name: 'Energized', turnsActive: 0,
    onTurnStart: (status, target, move) => {
      move.criticalHit *= 2
      return newLog()
    },
  },
  'Fire Trap': {
    name: 'Fire Trap',
    turnsActive: 0,
    onTurnEnd: (target, status) => {
      const log = newLog()
      if (getCondition(target, 'Raid')) {
        log.push(logDamage(target, target.totalHp / 32))
      } else {
        log.push(logDamage(target, target.totalHp / 16))
      }
      log.add(`${target.species} was damaged by the magma`)
      if (status.turnsActive === 4 && Math.random() < 0.5) {
        removeCondition(target, 'Fire Trap')
      } else if (status.turnsActive >= 5) {
        removeCondition(target, 'Fire Trap')
      }
      return log
    },
  },
  Flinch: {
    name: 'Flinch',
    turnsActive: 0,
    onTurnStart: (status, target, move) => {
      removeCondition(target, 'Flinch')
      move.failed = true
      return {
        msg: [`${target.species} flinched!`]
      }
    },
    onTurnEnd: (target) => {
      removeCondition(target, 'Flinch')
      return { msg: [] }
    },
  },
  Float: {
    name: 'Float',
    turnsActive: 0,
    onTargetMove: ({target, move}) => {
      const log = newLog()
      if (move.type === 'Ground' && !getCondition(target, 'Ingrained')) {
        move.failed = true
        log.add('The target is floating in the air!')
      }
      return log
    },
  },
  FloatUnintentional: {
    name: 'FloatUnintentional',
    turnsActive: 0,
    onTargetMove: ({target, move}) => {
      const log = newLog()
      if (move.type === 'Ground' && !getCondition(target, 'Ingrained')) {
        move.failed = true
        log.add('The target is floating in the air!')
      }
      if (move.power === Infinity) {
        return log // Doesn't change OHKO moves
      }
      move.accuracy = Infinity // Guaranteed hit
      return log
    },
    onTurnEnd: (target, status) => {
      const log = newLog()
      if (status.turnsActive === 3) {
        removeCondition(target, 'FloatUnintentional')
      }
      return log
    },
  },
  Focused: {
    name: 'Focused',
    turnsActive: 0,
    onActivation: (caster) => {
      const log = newLog()
      log.add(`${caster.species} began tightening its focus`)
      return log
    },
    onTargetMove: ({caster, move}) => {
      const log = newLog()
      if (move.power >= 0) {
        // Break focus
        log.add(`${caster.species} lost its focus`)
        removeCondition(caster, 'Focused')
      }
      return log
    },
  },
  Frozen: {
    name: 'Frozen',
    turnsActive: 0,
    onActivation: () => { return { msg: [] }},
    onTurnStart: (status, target, move) => {
      if (status.turnsActive > 5 || Math.random() < 0.2) {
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
  },
  Grounded: {
    name: 'Grounded',
    turnsActive: 0,
    onTargetMove: ({target, move}) => {
      const log = newLog()
      if (move.type === 'Ground' && (target.type1 === 'Flying' || target.type2 === 'Flying')) {
        move.type = 'Status'
      }
      // Otherwise it's fine.
      return log
    },
    onTurnEnd: (target, status) => {
      const log = newLog()
      // How long is this supposed to last??
      if (status.turnsActive === 1) {
        removeCondition(target, 'Grounded')
      }
      return log
    },
  },
  Immobile: {
    name: 'Immobile',
    turnsActive: 0,
    // Mirror conditions for Fly/InAir
    onTargetMove: ({move}) => {
      if (move.name === 'Thunder' ||
          move.name === 'Sky Uppercut' ||
          move.name === 'Hurricane') {
        move.power *= 1
        return { msg: [] }
      }
      if (move.name === 'Gust') {
        move.power *= 2
        return { msg: [] }
      }
      if (move.name === 'Sky Drop') {
        move.accuracy = Infinity
        return { msg: [] }
      }
      move.accuracy = 0
      return { msg: [] }
    },
    onTurnStart: (status, target, move) => {
      move.failed = true
      return {
        msg: [`${target.species} can't move!`]
      }
    },
    onTurnEnd: (target) => {
      return { msg: [] }
    },
  },
  Infatuated: {
    name: 'Infatuated',
    turnsActive: 0,
    onTurnStart: (status, target, move) => {
      if (status.turnsActive >= 4 || Math.random() < 0.25) {
        const index = target.conditions?.findIndex(condition => condition.name === 'Infatuated')
        if (index) {
          target.conditions?.splice(index, 1)
          return {
            msg: [`${target.species} fell out of love`]
          }
        }
      }
      if (Math.random() < 0.5) {
        move.failed = true
        return newLog()
          .add(`${target.species} is immobilized by love`)
      }
      return { msg: [] }
    },
  },
  Ingrained: {
    name: 'Ingrained',
    turnsActive: 0,
    onTurnEnd: (target) => { 
      const log = logHeal(target, target.totalHp / 16)
      log.add(`${target.species} healed some health from its roots`)
      return log
    },
  },
  Seeded: {
    name: 'Seeded',
    turnsActive: 0,
    onTurnEnd: (target, status) => { 
      const pctCng = (() => {
        if (getCondition(target, 'Raid')) return 64
        return 16
      })()
      const caster = status['caster'] as Pokemon
      const log = logDamage(target, target.totalHp / pctCng)
      log.push(logHeal(caster, caster.totalHp / pctCng))
      log.add(`${target.species}'s health was sapped by ${caster.species}`)
      return log
    },
  },
  Levitating: {
    name: 'Levitating',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      const log = newLog()
      if (move.type === 'Ground') {
        log.add('It had no effect')
        move.accuracy = 0
      }
      return log
    },
  },
  Lucky: {
    name: 'Lucky',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      const log = newLog()
      move.criticalHit = 0 // Make it impossible
      return log
    },
    onTurnEnd: (target, status) => {
      const log = newLog()
      if (status.turnsActive === 5) {
        removeCondition(target, 'Lucky')
      }
      return log
    },
  },
  Outraged: {
    name: 'Outraged',
    turnsActive: 0,
    onTurnEnd: (caster, status) => {
      if (status.turnsActive === 2 && Math.random() < 0.5 || status.turnsActive > 2) {
        removeCondition(caster, 'Outraged')
        return APPLY_TEMP_STATUS(caster, StatusMap.Confusion,
          `${caster.species} grew confused from exhaustion`)
      }
      return nop()
    },
  },
  Thrashing: {
    name: 'Thrashing',
    turnsActive: 0,
    onTurnEnd: (caster, status) => {
      if (status.turnsActive === 2 && Math.random() < 0.5 || status.turnsActive > 2) {
        removeCondition(caster, 'Thrashing')
        return APPLY_TEMP_STATUS(caster, StatusMap.Confusion,
          `${caster.species} grew confused from exhaustion`)
      }
      return nop()
    },
  },
  'Petal Dancing': {
    name: 'Petal Dancing',
    turnsActive: 0,
    onTurnEnd: (caster, status) => {
      if (status.turnsActive === 2 && Math.random() < 0.5 || status.turnsActive > 2) {
        removeCondition(caster, 'Petal Dancing')
        return APPLY_TEMP_STATUS(caster, StatusMap.Confusion,
          `${caster.species} grew confused from exhaustion`)
      }
      return nop()
    },
  },
  Paralyzed: {
    name: 'Paralyzed',
    turnsActive: 0,
    onActivation: (target) => { 
      target.speed /= 1.5
      return { msg: [] }
    },
    onTurnStart: (status, target, move) => {
      if (Math.random() < 0.33) {
        move.failed = true
        return {
          msg: [`${target.species} is fully paralyzed!`]
        }
      }
      return { msg: [] }
    },
    onDeactivation: (target) => {
      target.speed *= 1.5
      return { msg: [] }
    }
  },
  Poison: {
    name: 'Poison',
    turnsActive: 0,
    onTurnEnd: (target) => { 
      const log = newLog()
      if (getCondition(target, 'Raid')) {
        log.push(logDamage(target, target.totalHp / 32))
      } else {
        log.push(logDamage(target, target.totalHp / 16))
      }
      log.add(`${target.species} took some damage from poison`)
      return log
    },
  },
  PoisonBad: {
    name: 'PoisonBad',
    turnsActive: 0,
    onTurnEnd: (target, status) => {
      const log = newLog()
      if (getCondition(target, 'Raid')) {
        // Cannot do more than 300 points of damage in this way.
        const damage = Math.min(target.totalHp / 48 * status.turnsActive, 300)
        log.push(logDamage(target, damage))
      } else {
        log.push(logDamage(target, target.totalHp / 16 * status.turnsActive))
      }
      log.add(`${target.species} took more damage from the severe poison`)
      return log
    },
  },
  Protect: {
    name: 'Protect',
    turnsActive: 0,
    onTurnEnd: (caster) => {
      removeCondition(caster, 'Protect')
      return nop()
    },
    onTargetMove: ({target, move}) => {
      move.failed = true // Move fails
      return {
        msg: [`${target.species} protected itself!`]
      }
    },
  },
  Quick: {
    name: 'Quick',
    turnsActive: 0,
    onActivation: (caster: Pokemon) => {
      caster.speed *= 100
      return { msg: [] }
    },
    onTurnEnd: (caster: Pokemon, status: Status) => {
      // Lasts two turns
      if (status.turnsActive >= 1) {
        const index = caster.conditions?.findIndex(condition => condition.name === 'Quick')
        if (index) {
          caster.conditions!.splice(index, 1) // Treat condition
          caster.speed /= 100 // Reverse effect
        }
      }
      return { msg: [] }
    },
  },
  ProtectQuick: {
    name: 'ProtectQuick',
    turnsActive: 0,
    onTurnEnd: (caster) => {
      removeCondition(caster, 'ProtectQuick')
      return nop()
    },
    onTargetMove: ({target, move}) => {
      if ((move.priority || 0) > 0) {
        move.failed = true // Move fails
        return {
          msg: [`${target.species} protected itself!`]
        }
      }
      return newLog() // No protection
    },
  },
  ProtectWide: {
    name: 'ProtectWide',
    turnsActive: 0,
    onTurnEnd: (caster) => {
      removeCondition(caster, 'ProtectWide')
      return nop()
    },
    onTargetMove: ({target, move}) => {
      if (move.aoe === 'All Opponents' || move.aoe === 'Everyone'
          || move.aoe === 'Nearby Opponents') {
        move.failed = true // Move fails
        return {
          msg: [`${target.species} protected itself!`]
        }
      }
      return newLog() // No protection
    },
  },
  Raid: {
    name: 'Raid',
    turnsActive: 0,
  },
  'Raid Protect': {
    name: 'Raid Protect',
    turnsActive: 0,
    onActivation: (caster) => {
      /*
       *   | Pkmn       | Defense | Boosted Defense | Turns |
       *    ------------------------------------------------
       *   | Shuckle 3* |     230 |             920 |     9 |
       *   | Aggron  4* |     180 |             765 |     7 |
       *   | Suicune 5* |     115 |             575 |     5 |
       */
      const betterStat = Math.max(caster.defense, caster.spDefense)
      const raidProtectTurns = Math.max(Math.floor(betterStat / 100), 3)
      caster['raidProtectTurns'] = raidProtectTurns
      const log = newLog()
      log.add(`The shield appears to have ${raidProtectTurns} layers`)
      return log
    },
    onTargetMove: (input) => {
      const log = newLog()
      const {target, move} = input

      if (move.power) {
        target['raidProtectTurns']--
        if (move.power <= 1) {
          move.power = 0.01
        } else {
          move.power -= 0.99
        }
        log.add(`${target.species} partially protected itself!`)
        log.add(`The protective shielding lost a layer, ${target['raidProtectTurns']} remain`)
        if (target['raidProtectTurns'] <= 0) {
          const index = target.conditions?.findIndex(condition => condition.name === 'Raid Protect')
          if (index) {
            target.conditions!.splice(index, 1)
            BUFF_STAT(target, input, 'defense', -1)
            BUFF_STAT(target, input, 'spDefense', -1)
            log.add(`${target.species} lost its shield. Its defenses dropped.`)
          }
        }
      }
      return log
    },
  },
  Recharge: {
    name: 'Recharge',
    turnsActive: 0,
    onTurnStart: (status, target, move) => {
      const index = target.conditions?.findIndex(condition => condition.name === 'Recharge')
      if (index) {
        target.conditions!.splice(index, 1) // Treat recharge
        move.failed = true
        return {
          msg: [`${target.species} must recharge!`]
        }
      }
      return newLog()
    },
  },
  Safeguard: {
    name: 'Safeguard',
    turnsActive: 0,
    onTurnEnd: (caster: Pokemon, status: Status) => {
      // Lasts five turns
      if (status.turnsActive >= 5) {
        const index = caster.conditions?.findIndex(condition => condition.name === 'Safeguard')
        if (index) {
          caster.conditions!.splice(index, 1) // Treat condition
        }
      }
      return { msg: [] }
    },
    onAfterTargetMove: ({target}) => {
      const log = newLog()
      if (target.status) {
        log.push(target.status.onDeactivation?.(target))
        target.status = undefined
        log.add(`${target.species} shrugged off the status effect`)
      }
      return log
    },
  },
  Speechless: {
    name: 'Speechless',
    turnsActive: 0,
    onTurnStart: (status, _, move) => {
      const log = newLog()
      if (move.sound) {
        move.failed = true
      }
      return log
    },
    onTurnEnd: (caster: Pokemon, status: Status) => {
      // Lasts two turns
      if (status.turnsActive >= 2) {
        const index = caster.conditions?.findIndex(condition => condition.name === 'Speechless')
        if (index) {
          caster.conditions!.splice(index, 1) // Treat condition
        }
      }
      return { msg: [] }
    },
  },
  Substituting: {
    name: 'Substituting',
    turnsActive: 0,
    onActivation: (caster) => {
      caster['substituteHp'] = caster.totalHp / 4
      return newLog()
    },
    onAfterTargetMove: (inp) => {
      if (inp.move.sound) return newLog() // Ignore
      inp.caster['substituteHp'] -= inp.damage || 0
      if (inp.caster['substituteHp'] <= 0) {
        removeCondition(inp.caster, 'Substituting')
        return newLog().add('The substitute broke')
      }
      return newLog()
    },
    onTargetMove: (inp) => {
      if (!inp.move.sound) {
        inp.move.failed = true
        return newLog()
          .add('The substitute took the damage')
      }
      // Sound-based moves break through sub
      return newLog()
    },
  },
  Switcherooed: {
    name: 'Switcherooed',
    turnsActive: 0,
  },
  Underground: {
    name: 'Underground',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      if (move.name === 'Earthquake' || move.name === 'Magnitude') {
        move.power *= 2
        return { msg: [] }
      }
      move.accuracy = 0
      return { msg: [] }
    },
  },
  Underwater: {
    name: 'Underwater',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      if (move.name === 'Surf') {
        move.power *= 2
        return { msg: [] }
      }
      move.accuracy = 0
      return { msg: [] }
    },
  },
  InAir: {
    name: 'InAir',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      if (move.name === 'Thunder' ||
          move.name === 'Sky Uppercut' ||
          move.name === 'Hurricane') {
        move.power *= 1
        return { msg: [] }
      }
      if (move.name === 'Gust') {
        move.power *= 2
        return { msg: [] }
      }
      move.accuracy = 0
      return { msg: [] }
    },
  },
  Bouncing: {
    name: 'Bouncing',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      if (move.name === 'Thunder' ||
          move.name === 'Sky Uppercut' ||
          move.name === 'Hurricane') {
        move.power *= 1
        return { msg: [] }
      }
      if (move.name === 'Gust') {
        move.power *= 2
        return { msg: [] }
      }
      move.accuracy = 0
      return { msg: [] }
    },
  },
  SkyDropping: {
    name: 'SkyDropping',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      if (move.name === 'Thunder' ||
          move.name === 'Sky Uppercut' ||
          move.name === 'Hurricane') {
        move.power *= 1
        return { msg: [] }
      }
      if (move.name === 'Gust') {
        move.power *= 2
        return { msg: [] }
      }
      move.accuracy = 0
      return { msg: [] }
    },
  },
  AShadow: {
    name: 'AShadow',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      move.accuracy = 0
      return { msg: [] }
    },
  },
  Wishful: {
    name: 'Wishful',
    turnsActive: 0,
    onTurnEnd: (target, status) => {
      const log = newLog()
      if (status.turnsActive === 2) {
        const heal = (() => {
          if (getCondition(target, 'Raid')) {
            return target.totalHp / 16
          }
          return target.totalHp / 2
        })()
        log.push(logHeal(target, heal))
        log.add(`${target.species}'s wish came true`)
        removeCondition(target, 'Wishful')
      }
      return log
    },
  },
  WindingRazors: {
    name: 'WindingRazors',
    turnsActive: 0,
  },
  SkullDrawn: {
    name: 'SkullDrawn',
    turnsActive: 0,
  },
  SkyPrepared: {
    name: 'SkyPrepared',
    turnsActive: 0,
  }
}
