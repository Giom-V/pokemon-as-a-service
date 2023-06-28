import { getCondition, removeCondition } from "./conditions"
import { typeMatchup } from "./matchup"
import { APPLY_TEMP_STATUS, APPLY_STATUS } from "./movepool"
import { ConditionMap } from "./status"
import { Field, Log, Move, Pokemon, Prefix, logDamage } from "./types"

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
