import { Status, logDamage, logHeal, Log, Pokemon } from "./types"
import { APPLY_STATUS, APPLY_TEMP_STATUS, BUFF_STAT, getCondition, Movepool, removeCondition } from "./movepool"
import { randomItem } from "../utils"
import { SupportMoves } from "../shared/type-move-meta"

const nop = () => { return new Log()}

type IStatusMap = {
  [key: string]: Status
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
  'Already Hit': {
    name: 'Already Hit',
    turnsActive: 0,
    onTurnEnd: (target) => {
      removeCondition(target, 'Already Hit')
      return new Log()
    }
  },
  Asleep: {
    name: 'Asleep',
    turnsActive: 0,
    onTurnStart: (status, target, move) => {
      if (status.turnsActive > 5 || Math.random() < 0.2) {
        target.status = undefined
        return new Log().add(`${target.species} woke up`)
      }
      if (status.turnsActive >= 2 && status['Rest']) {
        target.status = undefined
        return new Log().add(`${target.species} woke up`)
      }
      move.failed = true
      return new Log().add(`${target.species} is fast asleep`)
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
      const log = new Log()
      const turnsActive = status['longer'] ? 7 : 4
      if (status.turnsActive === turnsActive && Math.random() < 0.5 || status.turnsActive > turnsActive) {
        removeCondition(target, 'Bound')
        log.add(`${target.species} became unbound`)
        return log
      }
      if (getCondition(target, 'Raid')) {
        log.push(logDamage(target, target.totalHp / 48, true))
      } else {
        log.push(logDamage(target, target.totalHp / 16, true))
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
      return new Log()
    },
    onTurnEnd: (target) => {
      const log = new Log()
      if (getCondition(target, 'Raid')) {
        log.push(logDamage(target, target.totalHp / 32, true))
      } else {
        log.push(logDamage(target, target.totalHp / 16, true))
      }
      log.add(`${target.species} was damaged by the burn`)
      return log
    },
    onDeactivation: (target) => {
      target.attack *= 1.5
      return new Log()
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
      return new Log()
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
       if (status.turnsActive >= 4 || Math.random() < 0.25) {
        const index = target.conditions?.findIndex(condition => condition.name === 'Confusion')
        if (index) {
          target.conditions?.splice(index, 1)
          return new Log().add(`${target.species} snapped out of confusion`)
        }
      }
      if (Math.random() < 0.33) {
        const log = logDamage(target, target.totalHp / 16, true)
        move.failed = true
        log.add(`${target.species} hurt itself in its confusion`)
        return log
      }
      return new Log()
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
      return new Log()
    }
  },
  Electrified: {
    name: 'Electrified', turnsActive: 0,
    onTargetMove: ({move}) => {
      move.type = 'Electric'
      return new Log()
    },
    onTurnEnd: (battler) => {
      removeCondition(battler, 'Electrified')
      return new Log()
    },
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

      if (target.heldItemTotallyConsumed) return new Log()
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
      const msg = randomItem(breakages)
      return new Log().add(msg)
    },
  },
  Enduring: {
    name: 'Enduring', turnsActive: 0,
    onTurnEnd: (battler) => {
      removeCondition(battler, 'Enduring')
      return new Log()
    },
    onAfterTargetMove: (inp) => {
      if (inp.target.currentHp <= 0) {
        inp.target.currentHp = 1
        return new Log().add(`${inp.target.species} held on!`)
      }
      return new Log()
    }
  },
  Energized: {
    name: 'Energized', turnsActive: 0,
    onTurnStart: (status, target, move) => {
      move.criticalHit *= 2
      return new Log()
    },
  },
  'Fire Trap': {
    name: 'Fire Trap',
    turnsActive: 0,
    onTurnEnd: (target, status) => {
      const log = new Log()
      if (getCondition(target, 'Raid')) {
        log.push(logDamage(target, target.totalHp / 32, true))
      } else {
        log.push(logDamage(target, target.totalHp / 16, true))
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
      return new Log().add(`${target.species} flinched!`)
    },
    onTurnEnd: (target) => {
      removeCondition(target, 'Flinch')
      return new Log()
    },
  },
  Float: {
    name: 'Float',
    turnsActive: 0,
    onTargetMove: ({target, move}) => {
      const log = new Log()
      if (getCondition(target, 'Grounded')) return log // not really floating
      if (move.type === 'Ground' && !getCondition(target, 'Ingrained')) {
        move.failed = true
        log.add(`${target.species} is floating in the air!`)
      }
      return log
    },
  },
  FloatUnintentional: {
    name: 'FloatUnintentional',
    turnsActive: 0,
    onTargetMove: ({target, move}) => {
      const log = new Log()
      if (getCondition(target, 'Grounded')) return log // not really floating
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
      const log = new Log()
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
      const log = new Log()
      log.add(`${caster.species} began tightening its focus`)
      return log
    },
    onTargetMove: ({caster, move}) => {
      const log = new Log()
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
    onActivation: () => { return new Log()},
    onTurnStart: (status, target, move) => {
      if (status.turnsActive > 5 || Math.random() < 0.2) {
        target.status = undefined
        return new Log().add(`${target.species} thawed out`)
      }
      move.failed = true
      return new Log().add(`${target.species} is frozen solid`)
    },
  },
  Grounded: {
    name: 'Grounded',
    turnsActive: 0,
    onTargetMove: ({target, move}) => {
      const log = new Log()
      if (move.type === 'Ground' && (target.type1 === 'Flying' || target.type2 === 'Flying')) {
        move.type = 'Status'
      }
      // Otherwise it's fine.
      return log
    },
    onTurnEnd: (target, status) => {
      const log = new Log()
      // Nominaly lasts 5 turns unless you're a rooster
      if (status.turnsActive === 5 || status['Roost']) {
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
        return new Log()
      }
      if (move.name === 'Gust') {
        move.power *= 2
        return new Log()
      }
      if (move.name === 'Sky Drop') {
        move.accuracy = Infinity
        return new Log()
      }
      move.accuracy = 0
      return new Log()
    },
    onTurnStart: (status, target, move) => {
      move.failed = true
      return new Log().add(`${target.species} can't move!`)
    },
    onTurnEnd: (target) => {
      return new Log()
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
          return new Log().add(`${target.species} fell out of love`)
        }
      }
      if (Math.random() < 0.5) {
        move.failed = true
        return new Log()
          .add(`${target.species} is immobilized by love`)
      }
      return new Log()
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
  Minimized: {
    name: 'Minimized', turnsActive: 0,
    onTargetMove: ({move}) => {
      // This move, while increasing your evasion, makes you more vulnerable to
      // certain attacks. These attacks ignore the evasion boost and do double
      // the original damage.
      if (['Body Slam', 'Dragon Rush', 'Flying Press', 'Heavy Slam', 'Phantom Force', 'Shadow Force', 'Steamroller', 'Stomp']
        .includes(move.name)) {
          move.power *= 2
          // FIXME: We need to fix the way this is allocated
          move.accuracy = 1
      }
      return new Log()
    }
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
      const log = logDamage(target, target.totalHp / pctCng, true)
      log.push(logHeal(caster, caster.totalHp / pctCng))
      log.add(`${target.species}'s health was sapped by ${caster.species}`)
      return log
    },
  },
  Levitating: {
    name: 'Levitating',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      const log = new Log()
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
      const log = new Log()
      move.criticalHit = 0 // Make it impossible
      return log
    },
    onTurnEnd: (target, status) => {
      const log = new Log()
      if (status.turnsActive === 5) {
        removeCondition(target, 'Lucky')
      }
      return log
    },
  },
  MatUp: {
    name: 'MatUp',
    turnsActive: 0,
    onTurnEnd: (caster) => {
      removeCondition(caster, 'MatUp')
      return nop()
    },
    onTargetMove: ({target, move}) => {
      if (move.power > 0) {
        move.failed = true // Move fails
        return new Log().add(`${target.species} protected itself!`)
      }
      return new Log() // No protection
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
      return new Log()
    },
    onTurnStart: (status, target, move) => {
      if (Math.random() < 0.33) {
        move.failed = true
        return new Log().add(`${target.species} is fully paralyzed!`)
      }
      return new Log()
    },
    onDeactivation: (target) => {
      target.speed *= 1.5
      return new Log()
    }
  },
  Poison: {
    name: 'Poison',
    turnsActive: 0,
    onTurnEnd: (target) => { 
      const log = new Log()
      if (getCondition(target, 'Raid')) {
        log.push(logDamage(target, target.totalHp / 32, true))
      } else {
        log.push(logDamage(target, target.totalHp / 16, true))
      }
      log.add(`${target.species} took some damage from poison`)
      return log
    },
  },
  PoisonBad: {
    name: 'PoisonBad',
    turnsActive: 0,
    onTurnEnd: (target, status) => {
      const log = new Log()
      if (getCondition(target, 'Raid')) {
        // Cannot do more than 300 points of damage in this way.
        const damage = Math.min(target.totalHp / 48 * status.turnsActive, 300)
        log.push(logDamage(target, damage, true))
      } else {
        log.push(logDamage(target, target.totalHp / 16 * status.turnsActive, true))
      }
      log.add(`${target.species} took more damage from the severe poison`)
      return log
    },
  },
  Powdered: {
    name: 'Powdered', turnsActive: 0,
    onTargetMove: ({caster, move}) => {
      if (move.type !== 'Fire') return new Log()
      const ratio = (() => {
        if (getCondition(caster, 'Raid')) return 32
        return 4
      })()
      const log = new Log()
      log.add(`The powder blew up in ${caster.species}'s face!'`)
      log.push(logDamage(caster, caster.totalHp / ratio, true))
      move.failed = true
      return log
    },
    onTurnEnd: (caster) => {
      removeCondition(caster, 'Powdered')
      return new Log()
    }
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
      return new Log().add(`${target.species} protected itself!`)
    },
  },
  ProtectCrafty: {
    name: 'ProtectCrafty',
    turnsActive: 0,
    onTurnEnd: (caster) => {
      removeCondition(caster, 'ProtectCrafty')
      return nop()
    },
    onTargetMove: ({target, move}) => {
      if (move.power === 0) {
        move.failed = true // Move fails
        return new Log().add(`${target.species} protected itself!`)
      }
      return new Log() // No protection
    },
  },
  ProtectKing: {
    name: 'ProtectKing',
    turnsActive: 0,
    onTurnEnd: (caster) => {
      removeCondition(caster, 'ProtectKing')
      return nop()
    },
    onTargetMove: (inp) => {
      const {caster, target, move} = inp
      move.failed = true // Move fails
      const log = new Log().add(`${target.species} protected itself!`)
      if (move.contact) {
        log.push(BUFF_STAT(caster, inp, 'attack', -2))
      }
      return log
    },
  },
  ProtectSpiky: {
    name: 'ProtectSpiky',
    turnsActive: 0,
    onTurnEnd: (caster) => {
      removeCondition(caster, 'ProtectSpiky')
      return nop()
    },
    onTargetMove: (inp) => {
      const {caster, target, move} = inp
      move.failed = true // Move fails
      const log = new Log().add(`${target.species} protected itself!`)
      if (move.contact) {
        const ratio = getCondition(caster, 'Raid') ? 32 : 8
        log.push(logDamage(caster, caster.totalHp / ratio, true))
      }
      return log
    },
  },
  Quick: {
    name: 'Quick',
    turnsActive: 0,
    onActivation: (caster: Pokemon) => {
      caster.speed *= 100
      return new Log()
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
      return new Log()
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
        return new Log().add(`${target.species} protected itself!`)
      }
      return new Log() // No protection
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
      if (!getCondition(target, 'ProtectWide')) return new Log()
      if (['All Opponents', 'Everyone', 'Nearby Opponents'].includes(move.aoe)) {
        move.failed = true // Move fails
        return new Log().add(`${target.species} protected itself!`)
      }
      return new Log() // No protection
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
      const log = new Log()
      log.add(`The shield appears to have ${raidProtectTurns} layers`)
      return log
    },
    onTargetMove: (input) => {
      const log = new Log()
      const {target, move} = input
      if (!getCondition(target, 'Raid Protect')) return new Log()

      if (move.power) {
        if (move.power <= 1) {
          move.power = 0.01
        } else {
          move.power -= 0.99
        }
      }
      return log
    },
    onAfterTargetMove: (input) => {
      const {damage, target} = input
      const log = new Log()
      if (damage) {
        target['raidProtectTurns']--
        log.add(`${target.species} partially protected itself!`)
        log.add(`The protective shielding lost a layer, ${target['raidProtectTurns']} remain`)
        if (target['raidProtectTurns'] <= 0) {
          if (getCondition(target, 'Raid Protect')) {
            removeCondition(target, 'Raid Protect')
            BUFF_STAT(target, input, 'defense', -1)
            BUFF_STAT(target, input, 'spDefense', -1)
            log.add(`${target.species} lost its shield. Its defenses dropped.`)
          }
        }
      }
      return log
    }
  },
  Recharge: {
    name: 'Recharge',
    turnsActive: 0,
    onTargetMove: ({caster, move}) => {
      if (getCondition(caster, 'Recharge')) {
        removeCondition(caster, 'Recharge')
        move.failed = true
        return new Log().add(`${caster.species} must recharge!`)
      }
      // This should never happen.
      return new Log().add(`${caster.species} does not need to recharge!`)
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
      return new Log()
    },
    onAfterTargetMove: ({target}) => {
      const log = new Log()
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
      const log = new Log()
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
      return new Log()
    },
  },
  Substituting: {
    name: 'Substituting',
    turnsActive: 0,
    onActivation: (caster) => {
      caster['substituteHp'] = caster.totalHp / 4
      return new Log()
    },
    onAfterTargetMove: (inp) => {
      if (inp.move.sound) return new Log() // Ignore
      inp.target['substituteHp'] -= inp.damage || 0
      const log = new Log()
      log.push(logHeal(inp.target, inp.damage || 0))
      if (inp.target['substituteHp'] <= 0) {
        removeCondition(inp.target, 'Substituting')
        return log.add('The substitute broke')
      }
      return log
    },
    onTargetMove: (inp) => {
      if (!inp.move.sound) {
        inp.move.failed = false // Need to repair damage later
        return new Log()
          .add('The substitute took the damage')
      }
      // Sound-based moves break through sub
      return new Log()
    },
  },
  Switcherooed: {
    name: 'Switcherooed',
    turnsActive: 0,
  },
  Taunted: {
    name: 'Taunted', turnsActive: 0,
    // For purposes of this game, to make things simpler,
    // we just won't have any support moves ever.
    onActivation: (target) => {
      target.moveSecondary = []
      return new Log()
    },
    onTargetMove: (inp) => {
      if (inp.move.power === 0) {
        inp.move.failed = true
        return new Log().add(`${inp.move.name} cannot be used.`)
      }
      return new Log()
    }
  },
  Underground: {
    name: 'Underground',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      if (move.name === 'Earthquake' || move.name === 'Magnitude') {
        move.power *= 2
        return new Log()
      }
      move.accuracy = 0
      return new Log()
    },
  },
  Underwater: {
    name: 'Underwater',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      if (move.name === 'Surf') {
        move.power *= 2
        return new Log()
      }
      move.accuracy = 0
      return new Log()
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
        return new Log()
      }
      if (move.name === 'Gust') {
        move.power *= 2
        return new Log()
      }
      move.accuracy = 0
      return new Log()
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
        return new Log()
      }
      if (move.name === 'Gust') {
        move.power *= 2
        return new Log()
      }
      move.accuracy = 0
      return new Log()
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
        return new Log()
      }
      if (move.name === 'Gust') {
        move.power *= 2
        return new Log()
      }
      move.accuracy = 0
      return new Log()
    },
  },
  AShadow: {
    name: 'AShadow',
    turnsActive: 0,
    onTargetMove: ({move}) => {
      move.accuracy = 0
      return new Log()
    },
  },
  Wishful: {
    name: 'Wishful',
    turnsActive: 0,
    onTurnEnd: (target, status) => {
      const log = new Log()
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
  },
  Geomancying: {
    name: 'Geomancying',
    turnsActive: 0,
  },
}

export type TStatus = string // Below suggests string | number??
// export type TStatus = keyof typeof StatusMap
