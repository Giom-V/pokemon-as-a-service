import { Log, logDamage,
  Move, Pokemon, Field, statBuff, Prefix, MoveInput, logHeal
} from './battle/types'
import {PokemonDoc, PokemonId, Type} from '../../shared/src/pokemon/types'
import { typeMatchup } from './battle/matchup'
import { Movepool, getCondition, APPLY_TEMP_STATUS, removeCondition, APPLY_STATUS } from './battle/movepool'
import { Inventory } from './battle/inventory'
import { BATTLE_TIERS, canBeginnersCup } from '../../shared/src/battle-tiers'
import { BattleStadium, Users } from './db-types'
import { Weathers } from './battle/weather'
import { BadgeId } from '../../shared/src/pokemon/types';
import { STADIUM_REWARDS } from './game-config'
import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { randomItem } from './utils'
import { TeamsBadge } from './../../shared/src/badge2';
import * as Pkmn from './../../shared/src/pokemon'
import { Location } from '../../shared/src/locations-list'
import { getLocation } from './location'
import { calculateNetWorth, hasItem, hasPokemonFuzzy } from './users.utils'
import { SupportMoves, MoveId } from '../../shared/src/type-move-meta'
import { salamander } from '@fleker/salamander'
import { RuntimeOptions } from 'firebase-functions'
import { forEveryUser } from './admin'
import { ConditionMap, StatusMap } from './battle/status'
import { Rules } from '../../shared/src/battle-tiers'
import { ITEMS, ItemId } from '../../shared/src/items-list'
import { Badge } from '../../shared/src/badge3'
import { F } from '../../shared/src/server-types'
import { raidBattleSettings } from './battle-raid.utils'
import { TargetSelection, MoveSelection as MoveSelectionFn, targetSelection, statAdjustment } from './battle/natures'
import { sendNotification } from './notifications'
import { item } from '../../shared/src/sprites'

class CriticalHit extends Log {
  crit: boolean
  chance: number
}
// https://bulbapedia.bulbagarden.net/wiki/Critical_hit
export const criticalHit = (caster: Pokemon, move: Move): CriticalHit => {
  const probabilityByStage = [0, 0.0417, 0.125, 0.50, 1, 1]
  const critStage = move.criticalHit + caster.statBuffs.criticalHit
  const clamp = Math.min(Math.max(critStage, 0), 5)
  const chance = probabilityByStage[clamp]
  const log = new CriticalHit()
  log.crit = Math.random() < chance
  log.chance = chance
  return log
}

class TypeMultiplier extends Log {
  mult: number
}
export const typeMultiplier = (target: Pokemon, type: Type): TypeMultiplier => {
  const log = new TypeMultiplier()
  log.mult = 1
  if (!target) return log
  let mult = typeMatchup[type][target.type1]
  if (target.type2) {
    mult *= typeMatchup[type][target.type2]
  }

  log.mult = mult
  if (mult > 1) {
    return log.add(`It's super effective!`)
  } else if (mult === 0) {
    return log.add(`It had no effect on ${target.species}...`)
  } else if (mult < 1) {
    return log.add(`It's not very effective...`)
  }
  return log
}

function invPrefix(prefix: Prefix) {
  return prefix === 'Your' ? 'Opposing' : 'Your'
}

function applyReflect(field: Field, prefix: Prefix) {
  if (!field) return false // This should never happen
  return field.sides[invPrefix(prefix)].reflect
}

function applyLightScreen(field: Field, prefix: Prefix) {
  if (!field) return false // This should never happen
  return field.sides[invPrefix(prefix)].lightscreen
}

function switchOutPokemon(field: Field, prefix: Prefix, pkmn: Pokemon, party: Pokemon[]): Log {
  const log = new Log()
  const eligiblePartners = party.filter(p => !p.fainted && !getCondition(p, 'OnField'))
  if (eligiblePartners.length === 0) {
    // what if it's one of the last pkmn on the field?
    return log // No Pokemon in party to swap with.
  }
  removeCondition(pkmn, 'OnField')
  pkmn.statBuffs = {
    accuracy: 0,
    attack: 0,
    criticalHit: 0,
    defense: 0,
    evasiveness: 0,
    spAttack: 0,
    spDefense: 0,
    speed: 0,
  }
  if (pkmn.fainted) {
    log.add(`You did well, ${pkmn.species}. You deserve a long rest.`)
  } else {
    log.add(`Thanks, ${pkmn.species}.`)
  }
  const next = eligiblePartners[0]
  APPLY_TEMP_STATUS(next, {...ConditionMap['OnField']})
  const p = Math.random()
  if (p < 0.33) {
    log.add(`Let's go, ${next.species}!`)
  } else if (p < 0.67) {
    log.add(`I choose you, ${next.species}!`)
  } else {
    log.add(`I'm counting on you ${next.species}!`)
  }
  log.push(applyEntryHazards(field, prefix, next, party))
  return log
}

function applyEntryHazards(field: Field, prefix: Prefix, pkmn: Pokemon, party: Pokemon[]): Log {
  const log = new Log()
  if (pkmn.heldItemKey === 'heavydutyboots' && !pkmn.heldItemConsumed) {
    return log // Skip all entry hazards 
  }
  const side = field.sides[prefix]
  // Note: Raid bosses appear on the field before entry hazards, so they do not
  // get affected and thus we do not need to calculate separate damage ratios.
  if (side.spikes && pkmn.type1 !== 'Flying' && pkmn.type2 !== 'Flying') {
    const spikesRatio = [0, 0.125, 0.167, 0.25]
    log.add(`A trap of sharp spikes dug into the ${pkmn.species}'s feet.`)
    log.push(logDamage(pkmn, pkmn.totalHp * spikesRatio[side.spikes], true))
  }
  if (side.stickyWeb && pkmn.type1 !== 'Flying' && pkmn.type2 !== 'Flying') {
    log.add('The sticky web slowed down the Pokémon')
    pkmn.statBuffs.speed--
  }
  if (side.toxicSpikes) {
    if (pkmn.type1 === 'Poison' && pkmn.type2 === 'Poison') {
      field.sides[prefix].toxicSpikes = 0
      log.add(`The toxic spikes were safely brushed aside.`)
    } else if (pkmn.type1 !== 'Flying' && pkmn.type2 !== 'Flying') {
      if (side.toxicSpikes === 1) {
        log.push(APPLY_STATUS(pkmn, 'Poison', `${pkmn.species} was poisoned`))
      } else {
        log.push(APPLY_STATUS(pkmn, 'Poison', `${pkmn.species} was badly poisoned`))
        log.push(APPLY_TEMP_STATUS(pkmn, {...ConditionMap['PoisonBad']}))
      }
    }
  }
  if (side.stealthRock) {
    let srRatio = 8 * typeMatchup.Rock[pkmn.type1]
    if (pkmn.type2) {
      srRatio *= typeMatchup.Rock[pkmn.type2]
    }
    log.add("Pointed rocks dug into the Pokémon.")
    log.push(logDamage(pkmn, pkmn.totalHp / srRatio, true))
  }
  if (side.sharpSteel) {
    let srRatio = 8 * typeMatchup.Steel[pkmn.type1]
    if (pkmn.type2) {
      srRatio *= typeMatchup.Steel[pkmn.type2]
    }
    log.add("Bits of metal dug into the Pokémon.")
    log.push(logDamage(pkmn, pkmn.totalHp / srRatio, true))
  }
  if (pkmn.currentHp <= 0) {
    // It might require us to mark a Pokemon as fainted in a loop.
    pkmn.fainted = true
    log.push(switchOutPokemon(field, prefix, pkmn, party))
  }
  return log
}

interface AttackParams {
  caster: Pokemon,
  target: Pokemon,
  move: Move
  field: Field
  prefix: Prefix
  casters: Pokemon[]
  casterParty: Pokemon[]
  targets: Pokemon[]
}

export function attack(params: AttackParams): Log {
  const {caster, move, field, prefix, casters, targets} = params
  const targetPrefix = invPrefix(prefix)
  // For moves like Rage Powder, alter target after move selection or go with default
  const target = (() => {
    const selected = params.field.sides[targetPrefix].target
    // If selection is fainted, or undefined, revert to default
    if (selected && !selected.fainted && selected.currentHp > 0) {
      return selected
    }
    return params.target
  })()
  const log = new Log()
  if (caster.currentHp <= 0) return log.debug('Caster fainted') // Pokémon fainted. Exit now.
  if (move === undefined) return log.debug('Move is undefined') // No move is used. Exit now.
  if (!target) {
    console.warn('Target undefined', caster, move, prefix)
    return log.debug('Target does not exist')
  }
  move.failed = false
  // Apply effects before attack occurs
  // Items
  const casterItem = caster.heldItem

  const casterAbility = caster.ability
  const targetAbility = target.ability

  if (casterAbility) {
    log.push(casterAbility.onMoveUsed?.(caster, move))
  }

  const moveInput: MoveInput = {
    caster, target, move, field, prefix, targetPrefix, casters, targets
  }

  let targetList: (Pokemon | undefined)[] = [target]
  if (move.aoe === 'Random Opponent') {
    targetList[0] = randomItem(params.targets.filter(t => !t.fainted && getCondition(t, 'OnField')))
  } else if (move.aoe === 'All Opponents') {
    targetList = params.targets.filter(t => !t.fainted && getCondition(t, 'OnField'))
  } else if (move.aoe === 'Nearby Opponents') {
    const indexOfOpponent = params.targets.indexOf(target)
    if (indexOfOpponent <= -1) {
      // Just in case
      // If there are less than 3, pass undefineds and handle them below
      targetList = [target, params.targets[0], params.targets[1]]
    } else {
      targetList = [
        params.targets[indexOfOpponent - 1],
        target,
        params.targets[indexOfOpponent + 1],
      ]
    }
  } else if (move.aoe === 'Everyone') {
    const indexOfPlayer = params.casters.indexOf(caster)
    // Get everyone sans player
    targetList = [
      ...params.targets,
      ...params.casters.slice(0, indexOfPlayer),
      ...params.casters.slice(indexOfPlayer + 1)
    ]
  }

  if (move.onGetType) {
    move.type = move.onGetType(caster, field, move)
  }

  // Apply Fire & Water Pledge
  // We cannot directly control secondary effects in our model
  // But we can boost crit ratio
  if (field.sides[prefix].rainbow) {
    move.criticalHit *= 2
  }

  if (casterItem && !caster.heldItemConsumed && !field.magicRoom) {
    log.push(casterItem.onCasterMove?.(moveInput, caster.heldItemConsumed))
  }
  if (field.weather) {
    log.push(field.weather.onCasterMove?.(caster, target, move))
  }
  if (field.terrain) {
    log.push(field.terrain.onCasterMove?.(caster, target, move))
  }
  if (caster.status) {
    log.push(caster.status.onTurnStart?.(caster.status, caster, move))
  }
  if (caster.conditions) {
    caster.conditions.forEach(condition => {
      log.push(condition.onTurnStart?.(condition, caster, move))
    })
  }

  // Confusion perhaps?
  if (target.currentHp <= 0) {
    target.fainted = true
    log.add(`${target.species} fainted!`)
  }

  // Will this fail once and not for others? I don't think so?
  log.push(move.onBeforeMove?.(moveInput))
  if (move.failed) {
    APPLY_TEMP_STATUS(caster, {...StatusMap['PreviousMoveFailed']})
    return log.debug('Move marked as failed') // No-op. Exit now.
  }
  removeCondition(caster, 'PreviousMoveFailed')

  // Create move
  log.add(`${prefix} ${caster.species} used ${move.name}`)

  const statusLog = new Log()
  const tempStatusLog = new Log();
  const effectArray: any[] = []
  const originalAccuracy = move.accuracy
  // This might be verbose
  targetList.forEach(target => {
    if (!target) return
    
    // Reset
    move.failed = false
    move.accuracy = originalAccuracy
    moveInput.target = target

    if (target.heldItem && !target.heldItemConsumed && !field.magicRoom) {
      log.push(target.heldItem.onTargetMove?.(caster, target, move, target.heldItemConsumed))
    }

    if (target.status) {
      statusLog.push(target.status.onTargetMove?.(moveInput))
    }
    if (target.conditions) {
      target.conditions.forEach(condition => {
        tempStatusLog.push(condition?.onTargetMove?.(moveInput))
      })
    }
    if (caster.conditions) {
      caster.conditions.forEach(condition => {
        tempStatusLog.push(condition?.onTargetMove?.(moveInput))
      })
    }
  
    if (move.failed) {
      if (statusLog) {
        log.push(statusLog)
      }
    
      if (tempStatusLog) {
        log.push(tempStatusLog)
      }
      // Splice out this target from the targetList
      targetList.splice(targetList.indexOf(target), 1)
    }
    // We need to store these fields for each target.
    effectArray.push({
      accuracy: move.accuracy,
      failed: move.failed,
    })
  })


  let adjustedDmg = 0
  if (move.aoe === 'Self') {
    // Target and caster are the same
    moveInput.target = moveInput.caster
    moveInput.targetPrefix = moveInput.prefix
    // No need for damage calculation
    if (move.failed) {
      log.add('It failed...')
    } else {
      log.push(move.onAfterMove?.(moveInput))
    }
  } else if (move.aoe === 'Single Ally') {
    // No accuracy check
    // Get an ally at random
    const ally = (() => {
      if (params.casters.length === 1) return caster
      // eslint-disable-next-line no-constant-condition
      while (true) {
        const ally = randomItem(params.casters)
        if (ally !== caster) return ally
      }
    })()
    moveInput.target = ally
    log.push(move.onAfterMove?.(moveInput))
  } else if (move.aoe === 'All Allies') {
    params.casters.forEach(caster => {
      moveInput.target = caster
      log.push(move.onAfterMove?.(moveInput))
    })
  } else {
    // Damage-dealing move
    // Adjust move power based on the number of targets
    const many = targetList.filter(t => t).length > 1
    if (many) {
      move.power /= targetList.length
      move.power *= (targetList.length > 1 ? 1.2 : 1)
    }
    let onAfterMoveOnce = true
    targetList.forEach((target) => {
      if (!target) return // This target is undefined
      // Setup the target
      moveInput.target = target

      const effect = effectArray.splice(0, 1)[0]
      // Reset fields, recalculated for every target.
      move.accuracy = effect.accuracy
      move.failed = effect.failed
      // Check accuracy
      const netAccuracy = move.accuracy * statBuff(caster.statBuffs.accuracy) / statBuff(target.statBuffs.evasiveness)
      // log.add(`[D] ${move.name} on ${target.species}: ${netAccuracy}`)
      if (isNaN(netAccuracy)) {
        throw new functions.https.HttpsError('failed-precondition',
          'Move accuracy is NaN. This should never happen.')
      }
      const hitRoll = Math.random()
      // log.add(`[D] ${netAccuracy} < ${hitRoll}`)
      if (netAccuracy < hitRoll) {
        if (many) {
          log.add(`The attack missed on ${target.species}!`)
          if (move.onMiss) {
            log.push(move.onMiss(moveInput))
          }
          if (caster.heldItem?.onMiss) {
            log.push(caster.heldItem.onMiss(moveInput))
          }
        } else {
          log.add('The attack missed!')
          if (move.onMiss) {
            log.push(move.onMiss(moveInput))
          }
          if (caster.heldItem?.onMiss) {
            log.push(caster.heldItem.onMiss(moveInput))
          }
        }
        return
      } // Miss. Exit now.
      const multLog = typeMultiplier(target, move.type) as TypeMultiplier
      if (many) {
        log.add(`The attack struck ${target.species}`)
      }
      log.push(multLog)
      const {mult} = multLog
      if (!mult) return // No effect. Exit now.

      const defenseKey = (() => {
        if (field.wonderRoom) {
          if (move.defenseKey === 'defense') return 'spDefense'
          return 'defense'
        }
        return move.defenseKey
      })()

      // Apply damage
      // Critical Hit calculator
      let targetMovePower = move.power
      const {crit} = log.push(criticalHit(caster, move)) as CriticalHit
      if (move.power > 0 && crit) {
        // Count total number of critical hits conducted throughout the match
        if (!getCondition(caster, 'CriticalHits')) {
          const status = {...ConditionMap['CriticalHits']}
          status.p = { criticalHits: 1 }
          APPLY_TEMP_STATUS(caster, status)
        } else {
          const status = getCondition(caster, 'CriticalHits')!
          if (status.p === undefined) {
            status.p = { criticalHits: 1 }
          } else {
            status.p.criticalHits!++
          }
        }
        if (many) {
          log.add(`A critical hit on ${target.species}!`)
        } else {
          log.add('A critical hit!')
        }
        // Ignore positive defense stat boosts
        targetMovePower *= 1.5 * Math.max(statBuff(target.statBuffs[defenseKey]), 1)
      }
      const stab = (caster.type1 === move.type || caster.type2 === move.type) ? 1.5 : 1
      const dmgRange = Math.random() * 0.1 + 0.95 // Random float 0.95x - 1.05x
      const atkStat = (caster[move.attackKey] || 50) * statBuff(caster.statBuffs[move.attackKey])
      const defStat = (target[defenseKey] || 50) * statBuff(target.statBuffs[defenseKey])
  
      if (field.mudSport && move.type === 'Electric') {
        targetMovePower /= 2 // Halve the base power of Electric-type moves
      }

      if (field.waterSport && move.type === 'Fire') {
        targetMovePower /= 2 // Halve the base power of Fire-type moves
      }
  
      if (applyReflect(field, prefix) && move.attackKey === 'attack') {
        targetMovePower /= 2 // Halve the base power of physical attacks
      }
  
      if (applyLightScreen(field, prefix) && move.attackKey === 'spAttack') {
        targetMovePower /= 2 // Halve the base power of special attacks
      }
  
      const dmg = atkStat * mult * stab * targetMovePower * dmgRange / defStat * 50
      adjustedDmg = Math.min(dmg, target.currentHp)
      if (move.power > 0) {
        log.push(logDamage(target, adjustedDmg))
        target.moves.lastMove = move.name as MoveId
      }
      moveInput.damage = adjustedDmg
  
      // Will this be a problem for certain ally moves?
      if (onAfterMoveOnce) {
        log.push(move.onAfterMoveOnce?.(moveInput))
        onAfterMoveOnce = false
      }
      log.push(move.onAfterMove?.(moveInput))
      // Will this be a problem for certain ally moves?
      if (casterItem && !caster.heldItemConsumed && casterItem.onAfterCasterMove && !field.magicRoom) {
        log.push(casterItem.onAfterCasterMove(moveInput, caster.heldItemConsumed, adjustedDmg))
      }
      if (field.terrain) {
        log.push(field.terrain.onAfterCasterMove?.(caster, target, move))
      }
      if (target.heldItem && !target.heldItemConsumed && target.heldItem.onAfterTargetMove && !field.magicRoom) {
        const tiInput: MoveInput = {
          caster: moveInput.target,
          casters: moveInput.targets,
          field: moveInput.field,
          move: moveInput.move,
          prefix: moveInput.targetPrefix,
          target: moveInput.caster,
          targets: moveInput.casters,
          targetPrefix: moveInput.prefix,
          damage: moveInput.damage,
        }
        log.push(target.heldItem.onAfterTargetMove(tiInput, target.heldItemConsumed, adjustedDmg))
      }
      if (target.conditions) {
        target.conditions.forEach(condition => {
          log.push(condition.onAfterTargetMove?.(moveInput))
        })
      }
      // Mark as hit for moves like Avalanche
      if (!getCondition(target, 'Already Hit')) {
        APPLY_TEMP_STATUS(target, {...ConditionMap['Already Hit']})
      }
      if (!getCondition(target, 'TimesHit')) {
        const status = {...ConditionMap['TimesHit']}
        status.p = { rageFist: 1 }
        APPLY_TEMP_STATUS(target, status)
      } else {
        const status = getCondition(target, 'TimesHit')!
        if (status.p === undefined) {
          status.p = { rageFist: 1 }
        } else {
          status.p.rageFist!++
        }
      }
      if (target.currentHp <= 0) {
        target.fainted = true
        log.add(`${target.species} fainted!`)
      }
      if (getCondition(caster, 'SwitchOut')) {
        // If 'SwitchOut' condition then replace player
        log.push(switchOutPokemon(field, moveInput.prefix, moveInput.caster, params.casterParty))
      }
      if (getCondition(target, 'SwitchOut')) {
        // If 'SwitchOut' condition then replace player
        log.push(switchOutPokemon(field, moveInput.targetPrefix, moveInput.target, params.casterParty))
      }
      // TODO: Will this be a problem for certain ally moves?
      if (targetAbility) {
        log.push(targetAbility.onMoveHit?.(caster, target, move))
      }
    })
    log.push(statusLog)
    log.push(tempStatusLog)
  }

  return log
}

const QUICK_CLAW_ACTIVATION_RATE = 0.2

interface SortablePokemon extends Pokemon {
  field?: Field
  prefix?: Prefix
}

export function bySpeed(pkmn1: SortablePokemon, pkmn2: SortablePokemon) {
  // Quick Claw logic
  const pkmn1QuickClawActivated =
    (pkmn1.heldItem !== undefined &&
    pkmn1.heldItemKey === 'quickclaw' &&
    !pkmn1.heldItemConsumed && Math.random() < QUICK_CLAW_ACTIVATION_RATE)
  const pkmn2QuickClawActivated =
    (pkmn2.heldItem !== undefined &&
    pkmn2.heldItemKey === 'quickclaw' &&
    !pkmn2.heldItemConsumed && Math.random() < QUICK_CLAW_ACTIVATION_RATE)
  if (pkmn1QuickClawActivated && !pkmn2QuickClawActivated) {
    return -1
  }
  if (!pkmn1QuickClawActivated && pkmn2QuickClawActivated) {
    return 1
  }

  const speed = (pkmn: SortablePokemon) => {
    if (pkmn.field) {
      return pkmn.speed *
        statBuff(pkmn.statBuffs.speed) *
        // Double speed in a Tailwind
        (pkmn.field.sides[pkmn.prefix!].tailwind ? 2 : 1) *
        // 75% speed reduction w/ Grass & Water Pledge
        (pkmn.field.sides[pkmn.prefix!].marsh ? 0.25 : 1)
    }
    return pkmn.speed * statBuff(pkmn.statBuffs.speed)
  }

  // Nominal behavior
  const pkmn1Speed = speed(pkmn1)
  const pkmn2Speed = speed(pkmn2)
  if (pkmn2Speed === pkmn1Speed) return Math.random() < 0.5 ? 1 : -1
  if (!pkmn1.field?.trickRoom) {
    // Normal
    return (pkmn2Speed || 50) - (pkmn1Speed || 50)
  } else {
    return (pkmn1Speed || 50) - (pkmn2Speed || 50)
  }
}

// Sort at a higher level than just Pokémon speed. Factor the 'priority' of a move
// in as well.
export function byPriority(action1: SpeedAlignedAction, action2: SpeedAlignedAction) {
  const p1 = action1.move?.priority ?? 0
  const p2 = action2.move?.priority ?? 0
  if (p1 > p2) {
    return -1
  } else if (p1 < p2) {
    return 1
  } else {
    return bySpeed(action1.caster, action2.caster)
  }
}

class MoveSelection extends Log {
  move: Move
  target: Pokemon
}
type BattlePosition = 'PRIMARY' | 'SECONDARY'
export function moveSelection(caster: Pokemon, casters: Pokemon[], targets: Pokemon[], pos: BattlePosition, prefix: Prefix, turnCount: number, inTurnCount: number, field: Field, options?: BattleOptions):
    MoveSelection {
  const log = new MoveSelection()
  log.move = Movepool.Noop
  log.target = targets[0]
  if (caster.currentHp <= 0) {
    // Fainted Pokémon cannot attack!
    return log
  }
  if (!getCondition(caster, 'OnField')) {
    // Pokémon can only use attacks if in battle!
    return log
  }
  const validTargets = targets.filter(target => target.currentHp > 0)
  if (validTargets.length === 0) {
    console.log('No valid targets')
    return log
  }

  const target = (() => {
    if (options && options.targetingLogic) {
      const dynamicTarget = options.targetingLogic(caster, turnCount, validTargets)
      if (dynamicTarget === undefined) {
        // This should not happen.
        console.warn(`Dynamic target for boss ${caster.species} undefined`)
        return validTargets[0]
      }
      return dynamicTarget
    }
    if (caster.targetingLogic) {
      const dynamicTarget = caster.targetingLogic(caster, turnCount, validTargets)
      if (dynamicTarget === undefined) {
        // This should not happen.
        console.warn(`Dynamic target for caster ${caster.species} undefined`)
        return validTargets[0]
      }
      return dynamicTarget
    }
    return validTargets[0]
  })()

  const move: Move = (() => {
    // Custom move logic for opponents
    if (options?.moveLogic && prefix === 'Opposing') {
      const logicalMove = options.moveLogic(caster, target, field, turnCount, inTurnCount)
      if (logicalMove) {
        // Otherwise use the default move logic
        return logicalMove
      }
    }
    if (caster.moveLogic) {
      const logicalMove = caster.moveLogic(caster, target, field, turnCount, inTurnCount)
      if (logicalMove) {
        // Otherwise use the default move logic
        return logicalMove
      }
    }

    const secondaryMoves = caster.movepool
      .filter(m => SupportMoves.includes(m.name as MoveId))

    // Secondary move logic
    if (!getCondition(caster, 'Raid') && secondaryMoves.length! > 0 && turnCount === 0 && inTurnCount === 0) {
      const supportMove = {...randomItem(secondaryMoves)} as Move
      if (!supportMove.recovery) { // Don't use recovery move on first turn.
        if (supportMove.name === 'Rain Dance' && field.weather.name !== 'Rain') {
          return supportMove
        }
        if (supportMove.name === 'Hail' && field.weather.name !== 'Hail') {
          return supportMove
        }
        if (supportMove.name === 'Sandstorm' && field.weather.name !== 'Sandstorm') {
          return supportMove
        }
        if (supportMove.name === 'Sunny Day' && field.weather.name !== 'Heat Wave') {
          return supportMove
        }
        if (supportMove.name !== 'Rain Dance' &&
            supportMove.name !== 'Hail' &&
            supportMove.name !== 'Sandstorm' &&
            supportMove.name !== 'Sunny Day') {
              return supportMove
        }
      }
    }

    // For Pokemon with recovery moves
    if (!getCondition(caster, 'Raid') && secondaryMoves.length! > 0 && turnCount === 2 && inTurnCount === 0) {
      // Do it only on Turn #3
      // We should probably improve this determination in the future
      const healingMoves = secondaryMoves.filter(x => x.recovery)
      if (healingMoves.length) {
        return randomItem(healingMoves)
      }
    }

    // Raid move logic
    if (getCondition(caster, 'Raid') && secondaryMoves.length > 0 && !(turnCount % 3) && inTurnCount === 1) {
      console.debug(`${secondaryMoves[0].name} - ${caster.species} - OK`)
      // Use once every 3 turns in a second slot
      const supportMove = {...randomItem(secondaryMoves)} as Move
      if (!supportMove.recovery && turnCount === 0) { // Don't use recovery move on first turn.
        if (supportMove.name === 'Rain Dance' && field.weather.name !== 'Rain') {
          return supportMove
        }
        if (supportMove.name === 'Hail' && field.weather.name !== 'Hail') {
          return supportMove
        }
        if (supportMove.name === 'Sandstorm' && field.weather.name !== 'Sandstorm') {
          return supportMove
        }
        if (supportMove.name === 'Sunny Day' && field.weather.name !== 'Heat Wave') {
          return supportMove
        }
        if (supportMove.name !== 'Rain Dance' &&
            supportMove.name !== 'Hail' &&
            supportMove.name !== 'Sandstorm' &&
            supportMove.name !== 'Sunny Day') {
              return supportMove
        }
      }
      if (turnCount > 0) { // Can use recovery move on non-first turn.
        if (supportMove.name === 'Rain Dance' && field.weather.name !== 'Rain') {
          return supportMove
        }
        if (supportMove.name === 'Hail' && field.weather.name !== 'Hail') {
          return supportMove
        }
        if (supportMove.name === 'Sandstorm' && field.weather.name !== 'Sandstorm') {
          return supportMove
        }
        if (supportMove.name === 'Sunny Day' && field.weather.name !== 'Heat Wave') {
          return supportMove
        }
        if (supportMove.name !== 'Rain Dance' &&
            supportMove.name !== 'Hail' &&
            supportMove.name !== 'Sandstorm' &&
            supportMove.name !== 'Sunny Day') {
              return supportMove
        }
      }
    }

    // Locked-in moves
    if (getCondition(caster, 'Biding')) {
      return {...Movepool.Bide}
    }
    if (getCondition(caster, 'Focused')) {
      return {...Movepool['Focus Punch']}
    }
    if (getCondition(caster, 'InAir')) {
      return {...Movepool.Fly}
    }
    if (getCondition(caster, 'AShadow')) {
      return {...Movepool['Shadow Force']}
    }
    if (getCondition(caster, 'WindingRazors')) {
      return {...Movepool['Razor Wind']}
    }
    if (getCondition(caster, 'SkullDrawn')) {
      return {...Movepool['Skull Bash']}
    }
    if (getCondition(caster, 'SkyPrepared')) {
      return {...Movepool['Sky Attack']}
    }
    if (getCondition(caster, 'Geomancying')) {
      return {...Movepool['Geomancy']}
    }
    if (getCondition(caster, 'Outraged')) {
      return {...Movepool.Outrage}
    }
    if (getCondition(caster, 'Petal Dancing')) {
      return {...Movepool["Petal Dance"]}
    }
    if (getCondition(caster, 'Thrashing')) {
      return {...Movepool.Thrash}
    }
    if (getCondition(caster, 'Fury Raging')) {
      return {...Movepool['Raging Fury']}
    }
    if (getCondition(caster, 'Underground')) {
      return {...Movepool.Dig}
    }
    if (getCondition(caster, 'Underwater')) {
      return {...Movepool.Dive}
    }
    if (getCondition(caster, 'SkyDropping')) {
      return {...Movepool['Sky Drop']}
    }

    // Default move logic
    let bestMove = caster.movepool[0]
    let bestMult = 0
    caster.movepool.forEach(move => {
      const moveType = (() => {
        if (move.onGetType) return move.onGetType(caster, field, move)
        return move.type
      })()
      let {mult} = typeMultiplier(target, moveType)
      // Override the initial multiplier
      if (getCondition(target, 'Grounded') && moveType === 'Ground' && mult === 0) {
        // Can be hit by ground moves.
        mult = 1
      }
      if (getCondition(target, 'Float') && moveType === 'Ground') {
        mult = 0
      }
      if (getCondition(target, 'FloatUnintentional') && moveType === 'Ground') {
        mult = 0
      }
      let stabMult = 1
      if (moveType === caster.type1 || moveType === caster.type2) {
        stabMult = 1.5
      }
      const accuracy = Math.min(move.accuracy, 1.01)
      const power = Math.min(move.power, 5)
      const multUnderTest = mult * power * accuracy * stabMult *
        ((move.type === 'Fire' && field.weather.name === 'Heat Wave') ? 1.5 : 1) *
        ((move.type === 'Water' && field.weather.name === 'Heat Wave') ? 0.5 : 1) *
        ((move.type === 'Fire' && field.weather.name === 'Rain') ? 0.5 : 1) *
        ((move.type === 'Water' && field.weather.name === 'Rain') ? 1.5 : 1) *
        ((move.type === 'Electric' && field.mudSport) ? 0.5 : 1) *
        ((move.type === 'Grass' && field.terrain?.name === 'Grassy') ? 1.3 : 1) *
        ((move.type === 'Electric' && field.terrain?.name === 'Electric') ? 1.3 : 1) *
        ((move.type === 'Psychic' && field.terrain?.name === 'Psychic') ? 1.3 : 1) *
        ((move.type === 'Dragon' && field.terrain?.name === 'Misty') ? 0.5 : 1) *
        ((move.sound && getCondition(caster, 'Speechless')) ? 0 : 1) *
        ((move.type === 'Fighting' && caster.heldItemKey === 'blackbelt') ? 1.2 : 1) *
        ((move.type === 'Dark' && caster.heldItemKey === 'blackglasses') ? 1.2 : 1) *
        ((move.type === 'Fire' && caster.heldItemKey === 'charcoal') ? 1.2 : 1) *
        ((move.type === 'Dragon' && caster.heldItemKey === 'dragonfang') ? 1.2 : 1) *
        ((move.type === 'Rock' && caster.heldItemKey === 'hardstone') ? 1.2 : 1) *
        ((move.type === 'Electric' && caster.heldItemKey === 'magnet') ? 1.2 : 1) *
        ((move.type === 'Steel' && caster.heldItemKey === 'metalcoat') ? 1.2 : 1) *
        ((move.type === 'Grass' && caster.heldItemKey === 'miracleseed') ? 1.2 : 1) *
        ((move.type === 'Water' && caster.heldItemKey === 'mysticwater') ? 1.2 : 1) *
        ((move.type === 'Ice' && caster.heldItemKey === 'nevermeltice') ? 1.2 : 1) *
        ((move.type === 'Poison' && caster.heldItemKey === 'poisonbarb') ? 1.2 : 1) *
        ((move.type === 'Flying' && caster.heldItemKey === 'sharpbeak') ? 1.2 : 1) *
        ((move.type === 'Normal' && caster.heldItemKey === 'silkscarf') ? 1.2 : 1) *
        ((move.type === 'Bug' && caster.heldItemKey === 'silverpowder') ? 1.2 : 1) *
        ((move.type === 'Ground' && caster.heldItemKey === 'softsand') ? 1.2 : 1) *
        ((move.type === 'Ghost' && caster.heldItemKey === 'spelltag') ? 1.2 : 1) *
        ((move.type === 'Psychic' && caster.heldItemKey === 'twistedspoon') ? 1.2 : 1) *
        1
      if (multUnderTest > bestMult) {
        bestMove = move
        bestMult = multUnderTest
      }
    })
    console.log('Best move', bestMult, bestMove)
    if (bestMult === 0) {
      // If all of a Pokémon's moves are not
      // available, provide some sort of default.
      return {...Movepool.Struggle}
    }
    return {...bestMove}
  })()

  log.move = move
  log.target = target
  return log
}

// Targets here are the Pokémon being attacked, checking that they fainted
function endOfGame(targets: Pokemon[]) {
  return targets.filter(target => target.currentHp > 0).length === 0
}

class TurnLog extends Log {
  /**
   * Who won?
   */
  matchEnd?: 'opponent' | 'player'
}

export interface SpeedAlignedAction {
  caster: SortablePokemon
  target: SortablePokemon
  targets: Pokemon[]
  move: Move
  label: 'Your' | 'Opposing'
}

interface TurnParameters {
  players: Pokemon[]
  opponents: Pokemon[]
  field: Field
  turnCount: number
  options?: BattleOptions
  rules?: Rules
}

// The first element in each array will be the primary battler
export function turn(p: TurnParameters): TurnLog {
  const {players, opponents, field, turnCount, options} = p
  // Turn starts
  const log = new TurnLog()

  // Only include those in battle
  const battlers = [...players, ...opponents]
  battlers.sort(bySpeed)
  const speedAlignedActions: SpeedAlignedAction[] = []

  // Perform move selection first
  battlers.forEach(caster => {
    if (!getCondition(caster, 'OnField')) return // Not in-battle!
    // Increment turns active
    if (caster.status) {
      caster.status.turnsActive++
    }
    if (caster.conditions) {
      caster.conditions.forEach(condition => {
        condition.turnsActive++
      })
    }

    // Perform move selection
    caster['field'] = field
    if (players.includes(caster)) {
      const {move, target} = log.push(moveSelection(caster, players, opponents, 'PRIMARY', 'Your', turnCount, 0, field, options)) as MoveSelection
      caster['prefix'] = 'Your'
      target['field'] = field
      target['prefix'] = 'Opposing'
      speedAlignedActions.push({
        label: 'Your',
        targets: opponents,
        caster: (caster as SortablePokemon),
        target: (target as SortablePokemon),
        move,
      })
    } else if (opponents.indexOf(caster) === 0) {
      if (options && options.opponentMoves) {
        for (let i = 0; i < options.opponentMoves(caster); i++) {
          const {move, target} = log.push(moveSelection(caster, opponents, players, 'PRIMARY', 'Opposing', turnCount, i, field, options)) as MoveSelection
          caster['prefix'] = 'Opposing'
          target['field'] = field
          target['prefix'] = 'Your'
          speedAlignedActions.push({
            label: 'Opposing',
            targets: players,
            caster: (caster as SortablePokemon),
            target: (target as SortablePokemon),
            move,
          })
        }
      } else {
        const {move, target} = log.push(moveSelection(caster, opponents, players, 'PRIMARY', 'Opposing', turnCount, 0, field, options)) as MoveSelection
        caster['prefix'] = 'Opposing'
        target['field'] = field
        target['prefix'] = 'Your'
        speedAlignedActions.push({
          label: 'Opposing',
          targets: players,
          caster: (caster as SortablePokemon),
          target: (target as SortablePokemon),
          move,
        })
      }
    } else {
      const {move, target} = log.push(moveSelection(caster, opponents, players, 'SECONDARY', 'Opposing', turnCount, 0, field, options)) as MoveSelection
      caster['prefix'] = 'Opposing'
      target['field'] = field
      target['prefix'] = 'Your'
      speedAlignedActions.push({
        label: 'Opposing',
        targets: players,
        caster: (caster as SortablePokemon),
        target: (target as SortablePokemon),
        move,
      })
    }
  })

  speedAlignedActions.sort(byPriority)
  speedAlignedActions.forEach(action => {
    let target = action.target
    if (action.target.currentHp === 0 || action.target.fainted) {
      target = randomItem(
        action.targets.filter(t => t.currentHp > 0)
      )
    }

    if (players.includes(action.caster)) {
      const attackParams: AttackParams = {
        caster: action.caster,
        target,
        move: action.move,
        field,
        prefix: action.label,
        casterParty: players,
        casters: players.filter(c => getCondition(c, 'OnField')),
        targets: opponents.filter(c => getCondition(c, 'OnField')),
      }
      log.debug(`${action.move.name} -> ${action.target.species}`)
      log.push(attack(attackParams))
      if (endOfGame(opponents)) {
        log.matchEnd = 'player'
      }
    } else {
      const attackParams: AttackParams = {
        caster: action.caster,
        target,
        move: action.move,
        field,
        prefix: action.label,
        casterParty: opponents,
        casters: opponents.filter(c => getCondition(c, 'OnField')),
        targets: players.filter(c => getCondition(c, 'OnField')),
      }
      log.debug(`${action.move.name} -> ${action.target.species}`)
      log.push(attack(attackParams))
      if (endOfGame(players)) {
        log.matchEnd = 'opponent'
      }
    }
    log.add!('---')
  })

  // Turn ends
  if (field.weather) {
    log.push(field.weather.onTurnEnd?.(battlers))
  }
  if (field.terrain) {
    log.push(field.terrain.onTurnEnd?.(battlers))
  }

  // Apply Grass & Fire Pledge
  if (field.sides.Your.firefield) {
    players.forEach(player => {
      if (player.type1 !== 'Fire' && player.type2 !== 'Fire' && !getCondition(player, 'Raid')) {
        log.push(logDamage(player, player.totalHp / 8))
      }
    })
  }

  if (field.sides.Opposing.firefield) {
    opponents.forEach(player => {
      if (player.type1 !== 'Fire' && player.type2 !== 'Fire' && !getCondition(player, 'Raid')) {
        log.push(logDamage(player, player.totalHp / 8))
      }
    })
  }

  // Reset moves like Rage Powder
  field.sides.Your.target = undefined
  field.sides.Opposing.target = undefined

  battlers.forEach(caster => {
    if (caster.heldItem && !caster.heldItemConsumed && !field.magicRoom) {
      log.push(caster.heldItem.onTurnEnd?.(caster, caster.heldItemConsumed, field))
    }
    if (caster.status && caster.currentHp > 0) {
      // log.add(`[D] ${caster.species} has ${caster.status?.name}`)
      log.push(caster.status.onTurnEnd?.(caster, caster.status, field))
    }
    console.log(caster.species, caster.conditions)
    if (caster.conditions && caster.currentHp > 0) {
      caster.conditions.forEach(condition => {
        log.push(condition.onTurnEnd?.(caster, condition, field))
      })
    }
    // if (caster.ability) {
    //   log.push(caster.ability.onTurnEnd(caster))
    // }
    if (caster.currentHp < 0 && !caster.fainted) {
      // Caster fainted! But whose side are they on?
      caster.fainted = true
      if (players.includes(caster) && endOfGame(players)) {
        log.matchEnd = 'opponent'
      }
      if (opponents.includes(caster) && endOfGame(opponents)) {
        log.matchEnd = 'player'
      }
    }
  })

  if (field.mudSport) {
    field.mudSport--
  }
  if (field.waterSport) {
    field.waterSport--
  }
  if (field.trickRoom) {
    field.trickRoom--
  }
  if (field.wonderRoom) {
    field.wonderRoom--
  }
  if (field.magicRoom) {
    field.magicRoom--
  }
  field.ions = false;
  ['Your', 'Opposing'].forEach(side => {
    // Decrement number params
    const numberParams = ['reflect', 'lightscreen', 'mist', 'tailwind', 'marsh', 'firefield', 'rainbow']
    const boolParams = ['fusionfire', 'fusionelectric', 'pledgegrass', 'pledgefire', 'pledgewater']
    numberParams.forEach(param => {
      if (field.sides[side][param]) {
        field.sides[side][param]--
      }
    })
    // Reset bool params
    boolParams.forEach(param => {
      if (field.sides[side][param]) {
        field.sides[side][param] = false
      }
    })
  })

  if (options?.pctLogs && options.pctLogs.length) {
    const pctCondition = options.pctLogs[0][0]
    const pctOppo = opponents[0].currentHp / opponents[0].totalHp
    if (opponents[0].currentHp > 0 && pctOppo < pctCondition) {
      log.add(options.pctLogs[0][1] as string)
      options.pctLogs.splice(0, 1) // Pop this message from queue
    }
  }
  return log
}

const RESULT_PLAYER_VICTORY = 1
const RESULT_OPPONENT_VICTORY = 2
const RESULT_MATCH_STALEMATE = 3
type MatchResult = 1 | 2 | 3

export class ExecuteLog extends Log {
  playerHps: number[]
  playerHeldItemsConsumed: string[]
  opponentHps: number[]
  result: MatchResult
  field: Field
}

export interface BattleOptions {
  opponentMoves?: (self: Pokemon) => number
  startMsg?: string
  lossMsg?: string
  victoryMsg?: string
  targetingLogic?: TargetSelection
  moveLogic?: MoveSelectionFn
  pctLogs: Array<Array<number | string>>
}

const MATCH_MAX_LENGTH = 30
export function execute(
  players: Pokemon[], opponents: Pokemon[],
  options: BattleOptions, location: Location,
  rules: Rules,
): ExecuteLog {
  const log = new ExecuteLog()
  if (options?.startMsg) {
    log.add!(options.startMsg)
  }
  log.playerHeldItemsConsumed = []

  let continueMatch = true
  let turnCount = 0
  const weather = (() => {
    if (Weathers[location.forecast!]) {
      return Weathers[location.forecast!]
    }
    return Weathers.Cloudy // Generic
  })()
  const field: Field = {
    naturePower: 'Grass',
    weather,
    trickRoom: 0,
    mudSport: 0,
    waterSport: 0,
    magicRoom: 0,
    wonderRoom: 0,
    ions: false,
    sides: {
      Your: {
        reflect: 0,
        lightscreen: 0,
        mist: 0,
        tailwind: 0,
        marsh: 0,
        firefield: 0,
        rainbow: 0,
        fusionElectric: false,
        fusionFire: false,
        pledgeFire: false,
        pledgeGrass: false,
        pledgeWater: false,
        goldCoins: false,
        sharpSteel: false,
        stickyWeb: false,
        stealthRock: false,
        spikes: 0,
        toxicSpikes: 0,
      },
      Opposing: {
        reflect: 0,
        lightscreen: 0,
        mist: 0,
        tailwind: 0,
        marsh: 0,
        firefield: 0,
        rainbow: 0,
        fusionElectric: false,
        fusionFire: false,
        pledgeFire: false,
        pledgeGrass: false,
        pledgeWater: false,
        goldCoins: false,
        sharpSteel: false,
        stickyWeb: false,
        stealthRock: false,
        spikes: 0,
        toxicSpikes: 0,
      },
    },
    locationTerrain: location.terrain
  }

  log.push!(weather.onActivation?.([...players, ...opponents], field))

  for (const pkmn of players) {
    if (pkmn.ability) {
      for (const oppo of opponents) {
        log.push!(pkmn.ability.onBattleStart?.(pkmn, oppo))
      }
    }
    if (pkmn.heldItem) {
      // NOTE: Will hardcoding to index 0 backfire at some point?
      log.push!(pkmn.heldItem.onBattleStart?.(pkmn, opponents[0], false))
    }
  }
  for (const pkmn of opponents) {
    if (pkmn.ability) {
      for (const oppo of players) {
        log.push!(pkmn.ability.onBattleStart?.(pkmn, oppo))
      }
    }
    if (pkmn.heldItem) {
      log.push!(pkmn.heldItem.onBattleStart?.(pkmn, players[0], false))
    }
  }

  log.add!('==========')

  while (continueMatch && turnCount < MATCH_MAX_LENGTH) {
    const turnLog = turn({ players, opponents, field, turnCount, options, rules })
    log.push!(turnLog)
    log.add!('==========')
    console.log('Turn results', players, 'v', opponents)
    let playerFaint = 0
    let opponentFaint = 0

    if (turnLog.matchEnd) {
      // Copy behavior for end of game
      if (turnLog.matchEnd === 'player') {
        continueMatch = false
        log.add!(options?.victoryMsg || 'The opposing trainer has no Pokémon left!')
        log.playerHps = players.map(player => player.currentHp / player.totalHp)
        log.opponentHps = opponents.map(oppo => oppo.currentHp / oppo.totalHp)
        log.result = RESULT_PLAYER_VICTORY
      } else {
        continueMatch = false
        log.add!(options?.lossMsg || 'All your Pokémon fainted!')
        log.playerHps = players.map(player => player.currentHp / player.totalHp)
        log.opponentHps = opponents.map(oppo => oppo.currentHp / oppo.totalHp)
        log.result = RESULT_OPPONENT_VICTORY
      }
    } else {
      // Default, lets scan all players
      opponents.forEach(pokemon => {
        if (pokemon.currentHp <= 0 && !pokemon.fainted) {
          pokemon.fainted = true
        }
        if (pokemon.fainted) {
          // Switch out opponent Pkmn for next one
          log.push(switchOutPokemon(field, 'Opposing', pokemon, opponents))
          opponentFaint++
        }
      })
      if (opponentFaint >= opponents.length) {
        continueMatch = false
        log.add!(`The opposing trainer has no Pokémon left!`)
        log.playerHps = players.map(player => player.currentHp / player.totalHp)
        log.opponentHps = opponents.map(oppo => oppo.currentHp / oppo.totalHp)
        log.result = RESULT_PLAYER_VICTORY // May be overriden if player also lost
      }
  
      players.forEach(pokemon => {
        if (pokemon.currentHp <= 0 && !pokemon.fainted) {
          pokemon.fainted = true
        }
        if (pokemon.fainted) {
          // Switch out player Pkmn for next one
          log.push(switchOutPokemon(field, 'Your', pokemon, players))
          playerFaint++
        }
      })
      if (playerFaint >= players.length) {
        continueMatch = false
        log.add!(`All your Pokémon fainted!`)
        log.playerHps = players.map(player => player.currentHp / player.totalHp)
        log.opponentHps = opponents.map(oppo => oppo.currentHp / oppo.totalHp)
        log.result = RESULT_OPPONENT_VICTORY
      }
    }


    turnCount++
  }

  if (turnCount >= MATCH_MAX_LENGTH) {
    log.playerHps = players.map(player => player.currentHp / player.totalHp)
    log.opponentHps = opponents.map(oppo => oppo.currentHp / oppo.totalHp)
    log.result = RESULT_MATCH_STALEMATE
  }

  players.forEach(player => {
    if (player.heldItemTotallyConsumed && !getCondition(player, 'Switcherooed')) {
      log.playerHeldItemsConsumed.push(player.heldItemKey!)
    } else {
      log.playerHeldItemsConsumed.push(undefined!) // Hmm
    }
  })
  log.field = field
  return log
}

// const db = salamander(admin.firestore())
const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue

/**
 * Determines if a particular item is considered legal in this tier.
 * If true, this item is disabled for the match.
 *
 * @param rules Rules for this battle format
 * @param item The item ID being held
 * @returns Return true if item should not be used
 */
export function renderItemInert(rules: Rules, item?: ItemId) {
  if (!item) return false
  const {category} = ITEMS[item]
  if (category === 'megastone' && !rules.mega) {
    return true
  }
  if (category === 'zcrystal' && !rules.zmoves) {
    return true
  }
  if (['maxmushroom', 'maxhoney', 'dynamaxcandy'].includes(item) && !rules.dynamax) {
    return true
  }
  // We can use this for Z-Crystals in the future.
  return false
}

async function matchup(
  players: Badge[], heldItems: ItemId[],
  opponents: Badge[], oppoHeld: ItemId[],
  location: Location, rules: Rules,
): Promise<ExecuteLog> {

  const playerPokemon = players.map((badge, index) => {
    const data = {...Pkmn.get(badge.toLegacyString())} as PokemonDoc
    const pkmn: Pokemon = {...data,
      badge: badge,
      fainted: false,
      totalHp: (data.hp || 50) * 4,
      currentHp: (data.hp || 50) * 4,
      movepool: data.move.map(move => Movepool[move] || Movepool.Tackle),
      heldItem: Inventory[heldItems[index]],
      heldItemKey: heldItems[index] as ItemId,
      heldItemConsumed: renderItemInert(rules, heldItems[index] as ItemId),
      heldItemTotallyConsumed: false,
      moves: {lastMove: undefined},
      statBuffs: {
        attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
        accuracy: 0, evasiveness: 0, criticalHit: 0,
      },
      targetingLogic: targetSelection[badge.personality.nature ?? 'Hardy'],
      moveLogic: moveSelection[badge.personality.nature ?? 'Hardy'],
    }
    const {buff, nerf} = statAdjustment[badge.personality.nature ?? 'Hardy']
    if (buff) {
      pkmn[buff] *= 1.1
    }
    if (nerf) {
      pkmn[nerf] /= 1.1
    }
    const size = badge.size
    pkmn.weight *= {xxs: 0.8, xxl: 1.2, n: 1}[size ?? 'n']
    if (index < rules.fieldSize) {
      pkmn.conditions = [{...ConditionMap.OnField}]
    }
    return pkmn
  })

  const opponentPokemon = opponents.map((badge, index) => {
    const data = {...Pkmn.get(badge.toLegacyString())} as PokemonDoc
    const pkmn: Pokemon = {...data,
      badge: badge,
      fainted: false,
      totalHp: (data.hp || 50) * 4,
      currentHp: (data.hp || 50) * 4,
      movepool: data.move.map(move => Movepool[move] || Movepool.Tackle),
      heldItem: Inventory[oppoHeld[index]],
      heldItemKey: oppoHeld[index] as ItemId,
      heldItemConsumed: false,
      heldItemTotallyConsumed: false,
      moves: {lastMove: undefined},
      statBuffs: {
        attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
        accuracy: 0, evasiveness: 0, criticalHit: 0,
      },
      targetingLogic: targetSelection[badge.personality.nature ?? 'Hardy'],
      moveLogic: moveSelection[badge.personality.nature ?? 'Hardy'],
    }
    const {buff, nerf} = statAdjustment[badge.personality.nature ?? 'Hardy']
    if (buff) {
      pkmn[buff] *= 1.1
    }
    if (nerf) {
      pkmn[nerf] /= 1.1
    }
    const size = badge.size
    pkmn.weight *= {xxs: 0.8, xxl: 1.2, n: 1}[size ?? 'n']
    if (index < rules.fieldSize) {
      pkmn.conditions = [{...ConditionMap.OnField}]
    }
    return pkmn
  })
  return execute(playerPokemon, opponentPokemon, undefined!, location, rules)
}

interface BattleStadiumDoc {
  species: (BadgeId | PokemonId)[]
  opponent: (BadgeId | PokemonId)[]
  result: 1 | 2 | 3 | number
  timestamp: FirebaseFirestore.FieldValue | number
  userId: string
  docId?: string
  heldItems: ItemId[]
  tier: string
}

const battleStadiumOptions = {
  timeoutSeconds: 60,
  memory: '256MB'
} as RuntimeOptions
export const battle_stadium = functions.runWith(battleStadiumOptions)
    .https.onCall(async (data: F.BattleStadium.Req, context): Promise<F.BattleStadium.Res> => {
  const userId = context.auth!.uid;
  const {heldItems, tier, practice} = data
  if (!data.species || !Array.isArray(data.species) || !data.species[0]) {
    throw new functions.https.HttpsError('failed-precondition', 'No species found')
  } 
  const species: Badge[] = data.species.map(x =>
    x.startsWith('potw-') ? Badge.fromLegacy(x) : new Badge(x)
  )

  if (!BATTLE_TIERS[tier]) {
    throw new functions.https.HttpsError('failed-precondition',
        `Tier ${tier} does not seem to exist`)
  }

  const SLICE = BATTLE_TIERS[tier].rules.partySize

  if (species.length < SLICE) {
    throw new functions.https.HttpsError('not-found',
      `Battles require ${SLICE} Pokemon to be selected in the ${tier}.`)
  }

  const userRef = db.collection('users').doc(userId)
  const user = await db.runTransaction(async transaction => {
    // const userDoc = await transaction.get<Users.Doc>(userRef._raw)
    // const userData = userDoc.data()

    const userDoc = await transaction.get(userRef)
    const userData = userDoc.data() as Users.Doc

    const {lastBattleStadiumDate} = userData

    // Check the last time for the player
    const cooldown = 60 * 60 * 1000 // 1 Hour
    if (!practice) {
      if (lastBattleStadiumDate) {
        const timeDiff = Date.now() - lastBattleStadiumDate
        const minutes = Math.ceil((cooldown - timeDiff) / 60 / 1000) // Milliseconds -> minutes
        if (timeDiff < cooldown) {
          throw new functions.https.HttpsError('failed-precondition', 
            `You've been playing too much. Try again later: ${minutes} minutes difference.`)
        }
      }

      // Check you have valid Pokémon
      for (const pkmn of species) {
        const dblookup = Pkmn.get(pkmn.toLegacyString())!
        if (tier === 'Beginners Cup') {
          if (dblookup.tiers && canBeginnersCup(dblookup)) {
            throw new functions.https.HttpsError('failed-precondition',
              `${pkmn} is not allowed to compete (Tier ${tier})`)
          }
        } else {
          if (dblookup.tiers && !dblookup.tiers.includes(tier)) {
            throw new functions.https.HttpsError('failed-precondition',
              `${pkmn} is not allowed to compete (Tier ${tier})`)
          }
        }
      }
      if (!hasPokemonFuzzy(userData, species.map(s => s.toString()))) {
        throw new functions.https.HttpsError('not-found', `Not found for user ${species.map(x => x.toString())}`)
      }
      // Check items
      heldItems.forEach((item) => {
        if (!hasItem(userData, item)) {
          throw new functions.https.HttpsError('failed-precondition',
            `You don't have the item ${item}`)
        }
        if (ITEMS[item].category === 'megastone' && !hasItem(userData, 'megabracelet')) {
          throw new functions.https.HttpsError('failed-precondition',
            `You don't have the Mega Bracelet.`)
        }
        if (ITEMS[item].category === 'zcrystal' && !hasItem(userData, 'zpowerring')) {
          throw new functions.https.HttpsError('failed-precondition',
            `You don't have the Z-Power Ring.`)
        }
        if (['maxmushroom', 'maxhoney', 'dynamaxcandy'].includes(item) && !hasItem(userData, 'dynamaxband')) {
          throw new functions.https.HttpsError('failed-precondition',
            `You don't have the Dynamax Band.`)
        }
      })
      const maxWins = BATTLE_TIERS[tier].rules.maxWins
      const userWins = userData.battleStadiumRecord[1]
      if (maxWins) {
        if (userWins > maxWins) {
          throw new functions.https.HttpsError('failed-precondition',
            `You have ${userWins}, more than the allowed ${maxWins}`)
        }
      }
      // Update transaction
      await transaction.update(userDoc.ref, {lastBattleStadiumDate: Date.now()})
    }
    return userData
  })
  const {location} = user
  let {battleStadiumRecord} = user

  // Grab the last player's Pokémon to use as your opponent
  const {opponent, oppoHeldItems} = await (async () => {
    if (practice) {
      // FIXME at some point improve the slicing
      if (species.length < SLICE * 2) {
        throw new functions.https.HttpsError('not-found',
          'Practice battles now require you to select both your Pokémon and ' +
          'your opponent from your collection.')
      }
      const opponent = [...species.slice(SLICE).map(x => x.toLegacyString())]
      // const opponent = [...species.slice(SLICE).map(x => x.toString())]
      const oppoHeldItems = [...heldItems.slice(SLICE)]
      return {opponent, oppoHeldItems}
    } else {
        const querySnapshot = await db.collection('battleStadium')
        .where('tier', '==', tier)
        .orderBy('timestamp', 'desc')
        .limit(1)
        // .get<BattleStadiumDoc>()
        .get()
      const lastMatch = (() => {
        if (!querySnapshot.empty && querySnapshot.docs[0]) {
          return querySnapshot.docs[0].data()
        }
        // Bootstrap new tier
        return {
          species: ['potw-003'],
          // species: ['3#Yf_4'],
          opponent: ['potw-006'],
          // opponent: ['6#Yf_4'],
          result: 1,
          timestamp: 0,
          userId: 'npc-joey',
          heldItems: [],
          tier
        }
      })()
      const opponent = lastMatch.species as BadgeId[]
      const oppoHeldItems = lastMatch.heldItems as ItemId[]
      return {opponent, oppoHeldItems}
    }
  })()

  console.log('Matchup', species, 'v', opponent)
  const locationDoc = await (async () => {
    if (!location) {
      return await getLocation('US-MTV')
    }
    const forecast = await getLocation(location)
    return forecast
  })()

  // Slice species
  const inBattleSpecies: Badge[] = species.slice(0, SLICE)
  const opponentSpecies: Badge[] = opponent.slice(0, SLICE).map(x => x.startsWith('potw-') ? Badge.fromLegacy(x) : new Badge(x))
  console.error(`await matchup(`, inBattleSpecies, species, opponentSpecies)
  const match = await matchup(
    inBattleSpecies, heldItems,
    opponentSpecies, oppoHeldItems,
    locationDoc, BATTLE_TIERS[tier].rules,
  )
  console.log('Match result', match.msg)
  if (practice) {
    return {
      match,
      species: inBattleSpecies.map(x => x.toLegacyString()),
      heldItems,
      opponent,
      opponentHeldItems: oppoHeldItems,
      location: {
        forecast: locationDoc.forecast,
        terrain: locationDoc.terrain,
      },
      // No prize, no record
    }
  }

  if (!battleStadiumRecord) {
    // Need to generate this value first
    battleStadiumRecord = [0, 0, 0, 0]
    const userBattleBoxRecord = await db.collection('battleStadium')
      .where('userId', '==', userId)
      // .get<BattleStadium.Doc>()
      .get()
    for (const battle of userBattleBoxRecord.docs) {
      const data = battle.data()
      battleStadiumRecord[data.result]++
    }
  }
  battleStadiumRecord[match.result]++
  // Create a new match DB entry
  const battleEntry: BattleStadiumDoc = {
    userId,
    timestamp: FieldValue.serverTimestamp(),
    species: inBattleSpecies.map(x => x.toLegacyString()),
    // species: inBattleSpecies.map(x => x.toString()),
    opponent,
    tier,
    heldItems,
    result: match.result
  }
  const battleRef = await db.collection('battleStadium').add(battleEntry)

  if (match.playerHeldItemsConsumed.length) {
    // Remove these items from the player's bag
    await db.runTransaction(async (transaction) => {
      const user = await transaction.get(userRef)
      // const user = await transaction.get<Users.Doc>(userRef._raw)
      const {items} = user.data()!
      match.playerHeldItemsConsumed.forEach(item => {
        if (item === undefined) return;
        items[item]--
      })
      await transaction.update(user.ref, { items })
    })
  }

  const prize: ItemId | undefined = (() => {
    if (match.result === RESULT_PLAYER_VICTORY) {
      if (BATTLE_TIERS[tier].keyItemPrizes) {
        const filteredGifts = BATTLE_TIERS[tier].keyItemPrizes!.filter(gift =>
          !hasItem(user, gift))
        if (filteredGifts.length > 0) {
          return filteredGifts[0]
        }
      }
      // Award a prize to the user based on their total win count
      // Check if prize count should double.
      let userWins = battleStadiumRecord[RESULT_PLAYER_VICTORY]
      if (match.field.sides.Your.goldCoins || heldItems.includes('amuletcoin')) {
        userWins *= 2
      }
  
      let awardedPrize: ItemId = 'pokeball'
      const prizeTierList = BATTLE_TIERS[tier].prizes
      for (const prizeTier of prizeTierList) {
        if (userWins >= prizeTier.wins) {
          const userPrize = randomItem(prizeTier.items)
          console.log(`${battleRef.id} ${userId} ${userWins} => ${userPrize} for ${prizeTier.wins}`)
          awardedPrize = userPrize
        }
      }
      return awardedPrize
    }

    return undefined
  })()

  await db.runTransaction(async (transaction) => {
    // const userTransRef = await transaction.get<Users.Doc>(userRef._raw)
    const userTransRef = await transaction.get(userRef)
    const user = userTransRef.data() as Users.Doc
    if (typeof prize === 'string') {
      const netWorth = calculateNetWorth(user)
      // Improve prize output for newer users
      const prizeMultiplier = (() => {
        if (netWorth < 100) return 3
        if (netWorth < 1000) return 2
        return 1
      })()
      // Double the reward with an Amulet Coin
      if (match.field.sides.Your.goldCoins || heldItems.includes('amuletcoin')) {
        if (prize) {
          await transaction.update(userTransRef.ref, {
            [`items.${prize}`]: FieldValue.increment(2 * prizeMultiplier)
          })
        }
      } else {
        if (prize) {
          await transaction.update(userTransRef.ref, {
            [`items.${prize}`]: FieldValue.increment(prizeMultiplier)
          })
        }
      }
      await transaction.update(userTransRef.ref, { battleStadiumRecord })
    } else {
      // Prize is undefined, so just updated record
      await transaction.update(userTransRef.ref, { battleStadiumRecord })
    }
  })
  try {
    battleEntry['docId'] = battleRef.id
    // FieldValue.serverTimestamp() cannot be used inside of an array.
    battleEntry['timestamp'] = new Date().getTime()
    console.log('Add to adventure log for', userId, battleEntry)
    await db.collection('users').doc(userId).collection('adventureLog').doc('battleStadium').update({
      upToDate: true,
      docs: FieldValue.arrayUnion(battleEntry)
    })
  } catch (e) {
    console.warn('Battle Stadium - User does not have an adventure log', e)
  }
  // Present value & log to user
  const record = `Your record: ${battleStadiumRecord[1]}-${battleStadiumRecord[2]}-${battleStadiumRecord[3]}`
  const returnedPrize: ItemId | undefined = (() => {
    if (typeof prize === 'string') {
      return prize
    }
    return undefined
  })()
  return {
    match,
    species: species.map(x => x.toLegacyString()),
    heldItems,
    opponent,
    opponentHeldItems: oppoHeldItems,
    // {label: 'redorb'} => 'redorb' OR 'pokeball'
    prize: returnedPrize,
    record,
    location: {
      forecast: locationDoc.forecast,
      terrain: locationDoc.terrain,
    },
  }
})

const dbx = salamander(db)
const WEEK = 1000 * 60 * 60 * 24 * 7

export const battle_stadium_history = functions.https.onCall(async (_, context) => {
  const userId = context.auth!.uid;
  const ref = dbx.collection('users').doc(userId)
  const userSnapshot = await ref.get<Users.Doc>()
  const data = userSnapshot.data() as Users.Doc
  const timeDiff = data.lastHistoryRequest ? Date.now() - data.lastHistoryRequest : Infinity
  if (timeDiff < WEEK) {
    throw new functions.https.HttpsError('cancelled', 'You requested data too recently')
  }

  await dbx.runTransaction(async t => {
    t.update(ref, {
      lastHistoryRequest: Date.now(),
    })
  })

  const historyBattleStadium = (async () => {
    const stadiumSnapshot = await db.collection('battleStadium')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'asc')
      .get()
    return stadiumSnapshot.docs.map(doc => doc.data())
  })()

  return {
    historyBattleStadium,
  }
})

export const battle_leaderboards = functions.https.onCall(async (_, context) => {
  if (!context!.auth!.uid) {
    throw new functions.https.HttpsError('internal', '')
  }
  const leaderboards = await db.collection('battleStadium').doc('record').get()
  const raids = await db.collection('raids').doc('record').get()
  return {
    data: leaderboards.data(),
    raids: raids.data(),
  }
})

function matrixToArray(matrix: number[][]) {
  const flatArray: string[] = []
  for (const row of matrix) {
    flatArray.push(row.join(',')) // We will need to decode this on the client-side
  }
  return flatArray
}

async function raidStats() {
  const wins: number[][] = Array(raidBattleSettings.length).fill([])
  const losses: number[][] = Array(raidBattleSettings.length).fill([])

  // One week ago -> now
  const AFTER = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7);

  const weekRaids = await db.collection('raids')
    .where('timestamp', '>', AFTER)
    .where('state', '==', 1)
    .get()
  
  weekRaids.docs.forEach(doc => {
    const {rating, players, result} = doc.data()
    const p = Object.keys(players).length
    // console.log(rating, p, result)
    if (result === 1) {
      if (!wins[rating].length) {
        wins[rating] = []
      }
      if (wins[rating][p]) {
        wins[rating][p]++
      } else {
        wins[rating][p] = 1
      }
    }
    if (result === 2) {
      if (!losses[rating].length) {
        losses[rating] = []
      }
      if (losses[rating][p]) {
        losses[rating][p]++
      } else {
        losses[rating][p] = 1
      }
    }
  })

  console.log('Get ratio now.')
  const ratio: number[][] =  Array(raidBattleSettings.length).fill([])
  for (let i = 1; i < raidBattleSettings.length; i++) {
    console.log(`Rating for ${i} star`)
    const max = raidBattleSettings[i].maxMembers
    ratio[i] = Array(max).fill(1) // Load '1' by default even if not correct
    for (let j = 1; j <= max; j++) {
      // console.log(`    When there are ${j} players`)
      if (wins[i][j] && !losses[i][j]) {
        ratio[i][j] = 1
      } else if (losses[i][j] && !wins[i][j]) {
        ratio[i][j] = 0
      } else if (losses[i][j] && wins[i][j]) {
        ratio[i][j] = wins[i][j] / (wins[i][j] + losses[i][j])
      }
    }
  }

  console.log('# Wins')
  console.table(wins)
  console.log('# Losses')
  console.table(losses)
  console.log('W/L Ratio')
  console.table(ratio)

  // Cannot return arrays of arrays
  // https://stackoverflow.com/questions/54785637/cloud-functions-error-cannot-convert-an-array-value-in-an-array-value
  // Convert to a comma-separated list that is basically this (but different)

  return {
    wins: matrixToArray(wins),
    losses: matrixToArray(losses),
    ratio: matrixToArray(ratio),
  }
}

// Run at midnight every Wednesday
const battleStadiumLeaderboardCron = {
  timeoutSeconds: 360,
  memory: '2GB'
} as RuntimeOptions
const allSettled = require('promise.allsettled');
export const battle_stadium_leaderboard_cron = functions.runWith(battleStadiumLeaderboardCron).pubsub.schedule('0 0 * * 3').onRun(async () => {
  const today = new Date()
  const min = today.getTime() - (1000 * 60 * 60 * 24 * 7) // Calculated weekly
  const leaderboard: BattleStadium.Leaderboard = {}

  for (const tier of Object.keys(BATTLE_TIERS)) {
    console.log(`Obtaining all the battles taking place after ` + 
    `${new Date(min).toISOString()}`)

    const battleSnapshot = await db.collection('battleStadium')
      .where('timestamp', '>', new Date(min))
      .where('tier', '==', tier)
      .get()
    console.log(`Found ${battleSnapshot.docs.length} entries for ${tier}`)

    const usage = new Map()
    const winsWeekly = new Map()

    battleSnapshot.forEach((doc) => {
      const {species, result, userId} = doc.data() as BattleStadiumDoc
      species.forEach(specie => {
        const respecieBadge = new TeamsBadge(specie)
        respecieBadge.shiny = false // Ignore shiny
        respecieBadge.gender = '' // Ignore gender
        const respecie = respecieBadge.toString()
        if (usage.has(specie)) {
          usage.set(specie, usage.get(respecie) + 1)
        } else {
          usage.set(respecie, 1)
        }
      })
      if (result === RESULT_PLAYER_VICTORY) {
        if (winsWeekly.has(userId)) {
          winsWeekly.set(userId, winsWeekly.get(userId) + 1)
        } else {
          winsWeekly.set(userId, 1)
        }
      }
    })

    usage[Symbol.iterator] = function* () {
      yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
    }

    const topPokemon = [...usage]
      .slice(0, 5)
      .map(entry => entry[0])

    console.log('Top Pkmn', topPokemon)

    for (let i = 0; i < topPokemon.length; i++) {
      const species = new TeamsBadge(topPokemon[i]).toLabel()
      topPokemon[i] = species
    }

    winsWeekly[Symbol.iterator] = function* () {
      yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
    }

    const topWinsWeekly = [...winsWeekly]
      .slice(0, 5)
      .map(entry => { return {uid: entry[0], wins: entry[1] }})

    for (let i = 0; i < topWinsWeekly.length; i++) {
      const doc = await dbx.collection('users').doc(topWinsWeekly[i].uid).get<Users.Doc>()
      topWinsWeekly[i]['ldap'] = doc.data().ldap
    }

    // For each top weekly player, reward them with TM and TR
    const tmPromises: any[] = []
    const icon = item(STADIUM_REWARDS.tm)

    topWinsWeekly.forEach(winner => {
      const {uid} = winner
      tmPromises.push(dbx.runTransaction(async transaction => {
        const ref = dbx.collection('users').doc(uid)
        const userDoc = await transaction.get<Users.Doc>(ref)
        const user = userDoc.data()
        const labels = [
          ITEMS[STADIUM_REWARDS.tm].label,
          ITEMS[STADIUM_REWARDS.tr].label,
        ]
        sendNotification(user, {
          category: 'BATTLE_LEADERBOARD',
          title: `You're in this week's battle leaderboard!`,
          body: `Thanks for participating. You win ${labels[0]} and ${labels[1]}.`,
          link: '',
          icon,
        })
        transaction.update<Users.Doc>(ref, {
          [`items.${STADIUM_REWARDS.tm}`]: FieldValue.increment(1),
          [`items.${STADIUM_REWARDS.tr}`]: FieldValue.increment(1),
          notifications: user.notifications,
        })
      }))
    })
    // If one transaction fails, don't takedown the whole leaderboard
    await allSettled(tmPromises)

    // Save
    leaderboard[tier] = {
      topPokemon,
      topWinsWeekly,
    }
  }

  // Next step is to get all-time records
  const recordWins = new Map()
  const recordRatio = new Map()

  // Sort map by value
  recordWins[Symbol.iterator] = function* () {
    yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
  }
  recordRatio[Symbol.iterator] = function* () {
    yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
  }

  await forEveryUser(['lastBattleStadiumDate', '>', 0], (user) => {
    const {battleStadiumRecord, ldap} = user
    if (!battleStadiumRecord) return
    recordWins.set(ldap, battleStadiumRecord[1])
    const sum = battleStadiumRecord[1] + battleStadiumRecord[2] + battleStadiumRecord[3]
    if (sum > 100) {
      // Only for 100+ battles
      recordRatio.set(ldap, battleStadiumRecord[1] / sum)
    }
  })

  console.log('Handled users')

  const topWins = [...recordWins]
    .slice(0, 5)
    .map(entry => { return {ldap: entry[0], wins: entry[1]} })
  const topRatio = [...recordRatio]
    .slice(0, 5)
    .map(entry => { return {ldap: entry[0], percent: entry[1]} })

  for (const tier of Object.keys(BATTLE_TIERS)) {
    leaderboard[tier].topWins = topWins
    leaderboard[tier].topRatio = topRatio
  }

  // Save
  await dbx.collection('battleStadium').doc('record').set<BattleStadium.Leaderboard>(leaderboard)

  // Add raid stat pulls
  const {ratio} = await raidStats()
  await dbx.collection('raids').doc('record').set({
    ratio,
  })

  return {
    tiersProcessed: Object.keys(BATTLE_TIERS),
  }
})
