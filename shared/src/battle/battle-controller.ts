import { Rules } from "../battle-tiers"
import { ItemId, ITEMS } from "../items-list"
import { getCondition, removeCondition } from "./conditions"
import { typeMatchup } from "./matchup"
import { APPLY_TEMP_STATUS, APPLY_STATUS, Movepool } from "./movepool"
import { ConditionMap } from "./status"
import { Field, Log, Move, Pokemon, Prefix, logDamage, statBuff } from "./types"
import { moveSelection, TargetSelection, MoveSelection } from "./natures"

export interface BattleOptions {
  opponentMoves?: (self: Pokemon) => number
  startMsg?: string
  lossMsg?: string
  victoryMsg?: string
  targetingLogic?: TargetSelection
  moveLogic?: MoveSelection
  pctLogs: Array<Array<number | string>>
}

export class CasterTurnMove extends Log {
  move: Move
  target: Pokemon
}
export type BattlePosition = 'PRIMARY' | 'SECONDARY'
export function getCasterTurnMove(caster: Pokemon, casters: Pokemon[], targets: Pokemon[], pos: BattlePosition, prefix: Prefix, turnCount: number, inTurnCount: number, field: Field, options?: BattleOptions):
    CasterTurnMove {
  const log = new CasterTurnMove()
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
  const validTargets = targets.filter(target => target.currentHp > 0 && getCondition(target, 'OnField'))
  if (validTargets.length === 0) {
    // console.log('No valid targets')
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
    const defaultMove = moveSelection.Neutral(caster, target, field, turnCount, inTurnCount)
    return defaultMove || Movepool.noop
  })()

  log.move = move
  log.target = target
  return log
}

export interface SpeedAlignedAction {
  caster: SortablePokemon
  target: SortablePokemon
  targets: Pokemon[]
  move: Move
  label: 'Your' | 'Opposing'
}

export class CriticalHit extends Log {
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

export function invPrefix(prefix: Prefix) {
  return prefix === 'Your' ? 'Opposing' : 'Your'
}

export function applyReflect(field: Field, prefix: Prefix) {
  if (!field) return false // This should never happen
  return field.sides[invPrefix(prefix)].reflect
}

export function applyLightScreen(field: Field, prefix: Prefix) {
  if (!field) return false // This should never happen
  return field.sides[invPrefix(prefix)].lightscreen
}

const QUICK_CLAW_ACTIVATION_RATE = 0.2

export interface SortablePokemon extends Pokemon {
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

// Targets here are the Pokémon being attacked, checking that they fainted
export function endOfGame(targets: Pokemon[]) {
  return targets.filter(target => target.currentHp > 0).length === 0
}

export function switchOutPokemon(field: Field, prefix: Prefix, pkmn: Pokemon, party: Pokemon[]): Log {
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
