import { Log, newLog, logDamage,
  Move, Pokemon, Field, statBuff,
} from './battle/types'
import {PokemonDoc} from './pokemon'
import {ItemId} from './type-item'

interface CriticalHit extends Log {
  crit: boolean
  chance: number
}
// https://bulbapedia.bulbagarden.net/wiki/Critical_hit
export const criticalHit = (move: Move): CriticalHit => {
  let chance = 0.1 * move.criticalHit
  return {
    msg: [],
    crit: Math.random() < chance,
    chance,
  }
}

interface TypeMultiplier extends Log {
  mult: number
}
export const typeMultiplier = (target: Pokemon, type: Pkmn.Type): TypeMultiplier => {
  if (!target) return {msg:[], mult: 1}
  let mult = typeMatchup[type][target.type1]
  if (target.type2) {
    mult *= typeMatchup[type][target.type2]
  }

  if (mult > 1) {
    return {
      msg: [`It's super effective!`],
      mult
    }
  } else if (mult === 0) {
    return {
      msg: ['It had no effect...'],
      mult
    }
  } else if (mult < 1) {
    return {
      msg: [`It's not very effective...`],
      mult
    }
  }
  return {
    msg: [],
    mult
  }
}

export function attack(
  caster: Pokemon, target: Pokemon, move: Move,
  field: Field, prefix: 'Your' | 'Opposing'
): Log {
  const log = newLog()
  if (caster.currentHp <= 0) return log // Pokemon fainted. Exit now.
  if (move === undefined) return log // No move is used. Exit now.
  if (!target) {
    console.warn('Target undefined', caster, move, prefix)
    return log
  }
  // Apply effects before attack occurs
  // Items
  const casterItem = caster.heldItem
  const targetItem = target.heldItem

  if (casterItem && !caster.heldItemConsumed) {
    log.push(casterItem.onCasterMove(caster, target, move, caster.heldItemConsumed))
  }
  if (targetItem && !target.heldItemConsumed) {
    log.push(targetItem.onTargetMove(caster, target, move, target.heldItemConsumed))
  }
  if (field.weather) {
    log.push(field.weather.onCasterMove(caster, target, move))
  }
  if (caster.status) {
    caster.status.turnsActive++
    log.push(caster.status.onTurnStart(caster.status, caster, move))
  }
  if (caster.conditions) {
    caster.conditions.forEach(condition => {
      condition.turnsActive++
      log.push(condition.onTurnStart(condition, caster, move))
    })
  }
  const casterAbility = caster.ability
  const targetAbility = target.ability

  if (casterAbility) {
    log.push(casterAbility.onMoveUsed(caster, move))
  }

  log.push(move.onBeforeMove(caster, target, move, field))

  if (move.failed) return log // No-op. Exit now.

  // Create move
  log.add(`${prefix} ${caster.species} used ${move.name}`)
  // Check accuracy
  if (move.accuracy < Math.random()) return log.add('The attack missed!') // Miss. Exit now.
  const {mult} = log.push(typeMultiplier(target, move.type)) as TypeMultiplier
  if (!mult) return log // No effect. Exit now.

  let statusLog, tempStatusLog;
  if (move.power > 0 && target.status) {
    statusLog = target.status.onTargetMove(target, caster, move)
  }
  if (move.power > 0 && target.conditions) {
    target.conditions.forEach(condition => {
      tempStatusLog = condition.onTargetMove(target, caster, move)
    })
  }

  if (move.failed) {
    if (statusLog) {
      log.push(statusLog)
    }
  
    if (tempStatusLog) {
      log.push(tempStatusLog)
    }
    return log // Second no-op. Exit now.
  }
  
  // Apply damage
  // Critical Hit calculator
  const {crit} = log.push(criticalHit(move)) as CriticalHit
  if (move.power > 0 && crit) {
    log.add('A critical hit!')
    move.power *= 1.5
  }
  const stab = (caster.type1 === move.type || caster.type2 === move.type) ? 1.5 : 1
  const dmgRange = Math.random() * 0.1 + 0.95 // Random float 0.95x - 1.05x
  const atkStat = (caster[move.attackKey] || 50) * statBuff(caster.statBuffs[move.attackKey])
  const defStat = (target[move.defenseKey] || 50) * statBuff(target.statBuffs[move.defenseKey])

  if (field.mudSport && move.type === 'Electric') {
    move.power /= 2 // Halve the base power of Electric-type moves
  }

  const dmg = atkStat * mult * stab * move.power * dmgRange / defStat * 50
  const adjustedDmg = Math.min(dmg, target.currentHp)
  if (move.power > 0) {
    log.push(logDamage(target, adjustedDmg))
  }

  if (statusLog) {
    log.push(statusLog)
  }

  if (tempStatusLog) {
    log.push(tempStatusLog)
  }

  target.moves.lastMove = move.name
  log.push(move.onAfterMove(caster, target, move, adjustedDmg, field))
  if (casterItem && !caster.heldItemConsumed && casterItem.onAfterCasterMove) {
    log.push(casterItem.onAfterCasterMove(caster, target, move, caster.heldItemConsumed, adjustedDmg))
  }
  if (targetItem && !target.heldItemConsumed && targetItem.onAfterTargetMove) {
    log.push(targetItem.onAfterTargetMove(caster, target, move, target.heldItemConsumed, adjustedDmg))
  }
  if (target.currentHp <= 0) {
    target.fainted = true
    log.add(`${target.species} fainted!`)
  }

  if (targetAbility) {
    log.push(targetAbility.onMoveHit(caster, target, move))
  }

  return log
}

const QUICK_CLAW_ACTIVATION_RATE = 0.2
export function bySpeed(pkmn1: Pokemon, pkmn2: Pokemon) {
  // Quick Claw logic
  const pkmn1QuickClawActivated =
    (pkmn1.heldItem !== undefined &&
    pkmn1.heldItem.name === 'Quick Claw' &&
    !pkmn1.heldItemConsumed && Math.random() < QUICK_CLAW_ACTIVATION_RATE)
  const pkmn2QuickClawActivated =
    (pkmn2.heldItem !== undefined &&
    pkmn2.heldItem.name === 'Quick Claw' &&
    !pkmn2.heldItemConsumed && Math.random() < QUICK_CLAW_ACTIVATION_RATE)
  if (pkmn1QuickClawActivated && !pkmn2QuickClawActivated) {
    return -1
  }
  if (!pkmn1QuickClawActivated && pkmn2QuickClawActivated) {
    return 1
  }

  // Nominal behavior
  const pkmn1Speed = pkmn1.speed * statBuff(pkmn1.statBuffs.speed)
  const pkmn2Speed = pkmn2.speed * statBuff(pkmn2.statBuffs.speed)
  if (pkmn2Speed === pkmn1Speed) return Math.random() < 0.5 ? 1 : -1
  return (pkmn2Speed || 50) - (pkmn1Speed || 50)
}

interface MoveSelection extends Log {
  move: Move
  target: Pokemon
}
type BattlePosition = 'PRIMARY' | 'SECONDARY'
function moveSelection(caster: Pokemon, casters: Pokemon[], targets: Pokemon[], pos: BattlePosition, prefix: 'Your' | 'Opposing', turnCount: number, inTurnCount: number, field: Field, options?: BattleOptions):
    MoveSelection {
  if (caster.currentHp <= 0) {
    // Fainted Pokemon cannot attack!
    console.log('Fainted Pokemon cannot attack')
    return {
      msg: [], move: undefined, target: targets[0]
    }
  }
  const validTargets = targets.filter(target => target.currentHp > 0)
  if (validTargets.length === 0) {
    console.log('No valid targets')
    return {
      msg: [], move: undefined, target: targets[0]
    }
  }

  const target = (() => {
    if (options && options.targetingLogic) {
      return options.targetingLogic(turnCount, validTargets)
    }
    return validTargets[0]
  })()

  const move: Move = (() => {
    // Custom move logic for opponents
    if (options?.moveLogic && prefix === 'Opposing') {
      const logicalMove = options.moveLogic(turnCount, inTurnCount)
      if (logicalMove) {
        // Otherwise use the default move logic
        return logicalMove
      }
    }

    // Secondary move logic
    if (caster.moveSecondary?.length > 0 && turnCount === 0 && inTurnCount === 0) {
      return {...randomItem(caster.moveSecondary)}
    }
    if (caster.moveSecondary?.length > 0 && !(turnCount % 3) && inTurnCount === 1) {
      return {...randomItem(caster.moveSecondary)} // Use once every 3 turns in a second slot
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
    if (getCondition(caster, 'Underground')) {
      return {...Movepool.Dig}
    }
    if (getCondition(caster, 'Underwater')) {
      return {...Movepool.Dive}
    }

    // Default move logic
    if (Array.isArray(caster.movePrimary)) {
      let bestMove = caster.movePrimary[0]
      let bestMult = 0
      caster.movePrimary.forEach(move => {
        const {mult} = typeMultiplier(target, move.type)
        const multUnderTest = mult *
          ((move.type === 'Fire' && field.weather.name === 'Heat Wave') ? 1.5 : 1) *
          ((move.type === 'Water' && field.weather.name === 'Heat Wave') ? 0.5 : 1) *
          ((move.type === 'Fire' && field.weather.name === 'Rain') ? 0.5 : 1) *
          ((move.type === 'Water' && field.weather.name === 'Rain') ? 1.5 : 1) *
          ((move.type === 'Electric' && field.mudSport) ? 0.5 : 1)
        if (multUnderTest > bestMult) {
          bestMove = move
          bestMult = multUnderTest
        }
      })
      console.log('Best move', bestMult, bestMove)
      if (bestMult === 0) {
        // If all of a Pokemon's moves are not
        // available, provide some sort of default.
        return {...Movepool.Struggle}
      }
      return {...bestMove}
    } else {
      const {mult} = typeMultiplier(target, caster.movePrimary.type)
      if (mult === 0) {
        // If all of a Pokemon's moves are not
        // available, provide some sort of default.
        return {...Movepool.Struggle}
      }
      return {...caster.movePrimary}
    }
  })()
  
  return {
    msg: [],
    move,
    target,
  }
}

// Targets here are the Pokemon being attacked, checking that they fainted
function endOfGame(targets: Pokemon[]) {
  return targets.filter(target => target.currentHp > 0).length === 0
}

interface TurnLog extends Log {
  matchEnd?: 'opponent' | 'player' // Who won?
}

// The first element in each array will be the primary battler
export function turn(players: Pokemon[], opponents: Pokemon[], field: Field, turnCount: number, options?: BattleOptions): TurnLog {
  const log = newLog() as TurnLog

  // Turn starts
  const speedAlignedBattlers = [...players, ...opponents]
  speedAlignedBattlers.sort(bySpeed)
  speedAlignedBattlers.forEach(caster => {
    if (players.includes(caster)) {
      const {move, target} = log.push(moveSelection(caster, players, opponents, 'PRIMARY', 'Your', turnCount, 0, field, options)) as MoveSelection
      log.push(attack(caster, target, move, field, 'Your'))
      if (endOfGame(opponents)) {
        log.matchEnd = 'player'
      }
    } else if (players.includes(caster)) {
      const {move, target} = log.push(moveSelection(caster, players, opponents, 'SECONDARY', 'Your', turnCount, 0, field, options)) as MoveSelection
      log.push(attack(caster, target, move, field, 'Your'))
      if (endOfGame(opponents)) {
        log.matchEnd = 'player'
      }
    } else if (opponents.indexOf(caster) === 0) {
      if (options && options.opponentMoves) {
        for (let i = 0; i < options.opponentMoves; i++) {
          const {move, target} = log.push(moveSelection(caster, opponents, players, 'PRIMARY', 'Opposing', turnCount, i, field, options)) as MoveSelection
          log.push(attack(caster, target, move, field, 'Opposing'))
        }
      } else {
        const {move, target} = log.push(moveSelection(caster, opponents, players, 'PRIMARY', 'Opposing', turnCount, 0, field, options)) as MoveSelection
        log.push(attack(caster, target, move, field, 'Opposing'))
      }
      if (endOfGame(players)) {
        log.matchEnd = 'opponent'
      }
    } else {
      const {move, target} = log.push(moveSelection(caster, opponents, players, 'SECONDARY', 'Opposing', turnCount, 0, field, options)) as MoveSelection
      log.push(attack(caster, target, move, field, 'Opposing'))
      if (endOfGame(players)) {
        log.matchEnd = 'opponent'
      }
    }
    log.add('---')
  })

  // Turn ends
  speedAlignedBattlers.forEach(caster => {
    if (caster.heldItem && !caster.heldItemConsumed) {
      log.push(caster.heldItem.onTurnEnd(caster, caster.heldItemConsumed))
    }
    if (caster.status && caster.currentHp > 0) {
      log.push(caster.status.onTurnEnd(caster))
    }
    console.log(caster.species, caster.conditions)
    if (caster.conditions && caster.currentHp > 0) {
      caster.conditions.forEach(condition => {
        log.push(condition.onTurnEnd(caster))
      })
    }
    if (caster.ability) {
      log.push(caster.ability.onTurnEnd(caster))
    }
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

  if (field.weather) {
    log.push(field.weather.onTurnEnd(speedAlignedBattlers))
  }
  if (field.mudSport) {
    field.mudSport--
  }

  console.log('Turn ends')

  return log
}

const RESULT_PLAYER_VICTORY = 1
const RESULT_OPPONENT_VICTORY = 2
const RESULT_MATCH_STALEMATE = 3
type MatchResult = 1 | 2 | 3

export interface ExecuteLog extends Log {
  playerHps: number[]
  playerHeldItemsConsumed: string[]
  opponentHps: number[]
  result: MatchResult
}

export interface BattleOptions {
  opponentMoves?: number
  victoryMsg?: string
  targetingLogic?: (turnCount: number, targets: Pokemon[]) => Pokemon
  moveLogic?: (turnCount: number, inTurnCount: number) => Move | undefined
}

const MATCH_MAX_LENGTH = 30
export function execute(
  players: Pokemon[], opponents: Pokemon[],
  options: BattleOptions, weatherEffect: WeatherType
): ExecuteLog {
  const log = newLog() as ExecuteLog
  log.playerHeldItemsConsumed = []

  let continueMatch = true
  let turnCount = 0
  const weather = (() => {
    if (Weathers[weatherEffect]) {
      return Weathers[weatherEffect]
    }
    return Weathers.Cloudy // Generic
  })()
  const field: Field = {
    naturePower: 'Grass',
    weather,
    trickRoom: false,
    mudSport: 0
  }

  log.push(weather.onActivation([...players, ...opponents]))

  for (const pkmn of players) {
    if (pkmn.ability) {
      for (const oppo of opponents) {
        log.push(pkmn.ability.onBattleStart(pkmn, oppo))
      }
    }
    if (pkmn.heldItem) {
      for (const oppo of opponents) {
        log.push(pkmn.heldItem.onBattleStart(pkmn, oppo, false))
      }
    }
  }
  for (const pkmn of opponents) {
    if (pkmn.ability) {
      for (const oppo of players) {
        log.push(pkmn.ability.onBattleStart(pkmn, oppo))
      }
    }
    if (pkmn.heldItem) {
      for (const oppo of players) {
        log.push(pkmn.heldItem.onBattleStart(pkmn, oppo, false))
      }
    }
  }

  log.add('==========')

  while (continueMatch && turnCount < MATCH_MAX_LENGTH) {
    const turnLog = turn(players, opponents, field, turnCount, options)
    log.push(turnLog)
    log.add('==========')
    console.log('Turn results', players, 'v', opponents)
    let playerFaint = 0
    let opponentFaint = 0

    if (turnLog.matchEnd) {
      // Copy behavior for end of game
      if (turnLog.matchEnd === 'player') {
        continueMatch = false
        log.add(options?.victoryMsg || 'The opposing trainer has no Pokemon left!')
        log.playerHps = players.map(player => player.currentHp / player.totalHp)
        log.opponentHps = opponents.map(oppo => oppo.currentHp / oppo.totalHp)
        log.result = RESULT_PLAYER_VICTORY
      } else {
        continueMatch = false
        log.add(`All your Pokemon fainted!`)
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
        if (pokemon.fainted) opponentFaint++
      })
      if (opponentFaint >= opponents.length) {
        continueMatch = false
        log.add(`The opposing trainer has no Pokemon left!`)
        log.playerHps = players.map(player => player.currentHp / player.totalHp)
        log.opponentHps = opponents.map(oppo => oppo.currentHp / oppo.totalHp)
        log.result = RESULT_PLAYER_VICTORY // May be overriden if player also lost
      }
  
      players.forEach(pokemon => {
        if (pokemon.currentHp <= 0 && !pokemon.fainted) {
          pokemon.fainted = true
        }
        if (pokemon.fainted) playerFaint++
      })
      if (playerFaint >= players.length) {
        continueMatch = false
        log.add(`All your Pokemon fainted!`)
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
    if (player.heldItemTotallyConsumed) {
      log.playerHeldItemsConsumed.push(player.heldItemKey)
    } else {
      log.playerHeldItemsConsumed.push(undefined)
    }
  })

  return log
}

import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { randomItem } from './utils'
import { Badge } from './badge';
import * as Pkmn from './pokemon'
const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue

async function matchup(
  players: string[], heldItems: string[],
  opponents: string[], oppoHeld: string[],
  weatherEffect: WeatherType
): Promise<ExecuteLog> {

  const playerPokemon = players.map((id, index) => {
    const data = {...Pkmn.get(id)} as PokemonDoc
    const pkmn: Pokemon = {...data,
      badge: id,
      fainted: false,
      totalHp: (data.hp || 50) * 4,
      currentHp: (data.hp || 50) * 4,
      movePrimary: (() => {
        if (Array.isArray(data.move)) {
          return data.move.map(move => Movepool[move] || Movepool.Tackle)
        } else {
          return Movepool[data.move] || Movepool.Tackle
        }
      })(),
      moveSecondary: (data.moveSupport ? data.moveSupport.map(m => Movepool[m]) : undefined),
      heldItem: Inventory[heldItems[index]],
      heldItemKey: heldItems[index],
      heldItemConsumed: false,
      heldItemTotallyConsumed: false,
      moves: {lastMove: ''},
      statBuffs: {
        attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
      },
    }
    return pkmn
  })

  const opponentPokemon = opponents.map((id, index) => {
    const data = {...Pkmn.get(id)} as PokemonDoc
    const pkmn: Pokemon = {...data,
      badge: id,
      fainted: false,
      totalHp: (data.hp || 50) * 4,
      currentHp: (data.hp || 50) * 4,
      movePrimary: (() => {
        if (Array.isArray(data.move)) {
          return data.move.map(move => Movepool[move] || Movepool.Tackle )
        } else {
          return Movepool[data.move] || Movepool.Tackle
        }
      })(),
      moveSecondary: (data.moveSupport ? data.moveSupport.map(m => Movepool[m]) : undefined),
      heldItem: Inventory[oppoHeld[index]],
      heldItemConsumed: false,
      heldItemTotallyConsumed: false,
      moves: {lastMove: ''},
      statBuffs: {
        attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
      },
    }
    return pkmn
  })
  return execute(playerPokemon, opponentPokemon, undefined, weatherEffect)
}

// DEPRECATED LIST - but keep numbers
const TIERS = [/*7872, 7272, 6696*/, 6144, 5616, 5112, 4632, 4176, 3744, 3336, 2952,
    2592, 2256, 1944, 1656, 1392, 1152, 936, 744, 576, 432, 312, 216, 144, 96, 48, 24, 6, -1]

const PRIZES_BALLS_A: ItemId[] = [
  'pokeball', 'lureball', 'levelball', 'loveball', 'moonball'
]

const PRIZES_BALLS_B: ItemId[] = [
  'heavyball', 'fastball', 'friendball'
]

export const PRIZES_BALLS_C: ItemId[] = [
  'greatball', 'ultraball'
]

export const PRIZES_TYPE_ITEMS_A: ItemId[] = [
  'blackbelt', 'blackglasses', 'dragonfang', 'hardstone', 'miracleseed',
  'mysticwater', 'nevermeltice', 'softsand', 'silkscarf', 'silverpowder'
]

export const PRIZES_TYPE_ITEMS_B: ItemId[] = [
  'charcoal', 'magnet', 'poisonbarb', 'sharpbeak', 'twistedspoon', 'spelltag',
]

export const PRIZES_TYPE_GSC_HOLD: ItemId[] = [
  'brightpowder', 'focusband', 'kingsrock', 'luckypunch', 'leftovers', 'scopelens',
  'thickclub', 'leek', 'metalpowder', 'lightball'
]

export const PRIZES_TYPE_GSC_BERRY: ItemId[] = [
  'oran', 'pecha', 'aspear', 'rawst', 'pecha', 'cheri', 'chesto'
]

export const PRIZES_TYPE_GSC_BERRY_B: ItemId[] = ['lum', 'sitrus']

export const PRIZES_TYPE_RSE_BERRY: ItemId[] = [
  'oran', 'pecha', 'aspear', 'rawst', 'pecha', 'cheri', 'chesto', 'lum', 'sitrus', 'figy'
]

const PRIZES_TYPE_ITEMS = [...PRIZES_TYPE_ITEMS_A, ...PRIZES_TYPE_ITEMS_B]

export const PRIZES_TMS_RB: ItemId[] = [
  'tm-Hyper Beam', 'tm-Ice Punch', 'tm-Thunder Punch', 'tm-Fire Punch',
  'tm-Dream Eater', 'tm-Snore', 'tm-Tri Attack', 'tm-Double-Edge',
  'tm-Dragon Rage', 'tm-Dig',
  'tm-Bide', 'tm-Bubble Beam', 'tm-Thunderbolt', 'tm-Mega Drain',
  'tm-Sludge', 'tm-Psywave', 'tm-Fire Blast', 'tm-Earthquake',
  'tm-Egg Bomb',
]

export const PRIZES_TMS_GS: ItemId[] = [
  'tm-Mud-Slap', 'tm-Fury Cutter', 'tm-Rollout', 'tm-Shadow Ball',
  'tm-Dynamic Punch', 'tm-Iron Tail', 'tm-Icy Wind', 'tm-Dragon Breath',
  'tm-Zap Cannon', 'tm-Steel Wing', 'tm-Swift',
]

export const PRIZES_TMS_RSE: ItemId[] = [
  'tm-Rock Tomb', 'tm-Focus Punch', 'tm-Shock Wave', 'tm-Overheat',
  'tm-Facade', 'tm-Aerial Ace', 'tm-Extrasensory', 'tm-Water Pulse',
  'tm-Dive',
]

export const PRIZES_TRS_RB: ItemId[] = [
  'tr-String Shot', 'tr-Swords Dance', 'tr-Mimic', 'tr-Self-Destruct',
  'tr-Thunder Wave', 'tr-Metronome', 'tr-Agility', 'tr-Mimic',
  'tr-Poison Powder'
]

export const PRIZES_TRS_GS: ItemId[] = [
  'tr-Protect', 'tr-Swagger', 'tr-Defense Curl', 'tr-Hypnosis',
  'tr-Confuse Ray',
]

export const PRIZES_TRS_RSE: ItemId[] = [
  'tr-Iron Defense', 'tr-Flatter', 'tr-Bulk Up', 'tr-Calm Mind',
  'tr-Dragon Dance', 'tr-Grass Whistle', 'tr-Charm', 'tr-Feather Dance',
  'tr-Knock Off', 'tr-Fake Tears', 'tr-Tickle', 'tr-Mud Sport',
]

export const PRIZES_TRS_DPPt: ItemId[] = [
  'tr-Nasty Plot',
]

export const PRIZES_TREASURE: ItemId[] = [
  'bigmushroom', 'bigpearl', 'nugget', 'redshard', 'greenshard', 'blueshard',
  'yellowshard', 'heartscale', 'shoalsalt', 'shoalshell',
]

export const PRIZES_RAIDS_1: ItemId[] = [
  'expcandyxs', 'expcandys', 'expcandym',
]

export const PRIZES_RAIDS_2: ItemId[] = [
  'wishingpiece', 'expcandym', 'expcandyl', 'expcandyxl',
]

const PRIZES = [{
  wins: -1,
  items: ['pokeball']
}, {
  wins: 6,
  items: ['pokeball', ...PRIZES_TYPE_ITEMS_A]
}, {
  wins: 24,
  items: [...PRIZES_BALLS_A, ...PRIZES_TYPE_ITEMS]
}, {
  wins: 48,
  items: [...PRIZES_BALLS_A, ...PRIZES_BALLS_B, ...PRIZES_TYPE_ITEMS]
}, {
  wins: 96,
  items: [...PRIZES_BALLS_C, ...PRIZES_TYPE_ITEMS]
}, {
  wins: 144,
  items: [...PRIZES_BALLS_C, ...PRIZES_TYPE_ITEMS, ...PRIZES_TYPE_GSC_HOLD]
}, {
  wins: 216,
  items: [...PRIZES_BALLS_C, ...PRIZES_TYPE_ITEMS, ...PRIZES_TYPE_GSC_HOLD,
    ...PRIZES_TYPE_GSC_BERRY]
}, {
  wins: 312,
  items: [...PRIZES_BALLS_C, ...PRIZES_TYPE_ITEMS, ...PRIZES_TYPE_GSC_HOLD,
    ...PRIZES_TYPE_GSC_BERRY, ...PRIZES_TYPE_GSC_BERRY_B]
}, {
  wins: 432,
  items: [...PRIZES_BALLS_C, ...PRIZES_TYPE_ITEMS, ...PRIZES_TYPE_GSC_HOLD,
    ...PRIZES_TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin']
}, {
  wins: 576,
  items: [...PRIZES_BALLS_C, ...PRIZES_TYPE_ITEMS, ...PRIZES_TYPE_GSC_HOLD,
    ...PRIZES_TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...PRIZES_TMS_RB]
}, {
  wins: 744,
  items: [...PRIZES_BALLS_C, ...PRIZES_TYPE_ITEMS, ...PRIZES_TYPE_GSC_HOLD,
    ...PRIZES_TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...PRIZES_TMS_RB, ...PRIZES_TMS_GS]
}, {
  wins: 936,
  items: [...PRIZES_BALLS_C, ...PRIZES_TYPE_ITEMS, ...PRIZES_TYPE_GSC_HOLD,
    ...PRIZES_TYPE_RSE_BERRY,
    'quickclaw', 'amuletcoin', ...PRIZES_TMS_RB, ...PRIZES_TMS_GS,
    ...PRIZES_TMS_RSE]
}]

import {BLUE_ORB, RED_ORB} from './quests'
const BATTLE_RULES = {
  Traditional: {
    PokemonSlots: 1
  },
  'Red Cup': {
    PokemonSlots: 1
  },
  'Emerald Cup': {
    PokemonSlots: 2,
    Gift: [{
      label: 'redorb',
      giftId: RED_ORB
    }, {
      label: 'blueorb',
      giftId: BLUE_ORB
    }]
  },
  'Tiny Cup': {
    PokemonSlots: 1
  },
}

interface Gift {
  label: string
  giftId: string
}

interface BattleStadiumDoc {
  species: string[]
  opponent: string[]
  result: 1 | 2 | 3 | number
  timestamp: FirebaseFirestore.FieldValue | number
  userId: string
  docId?: string
  heldItems: string[]
  tier: string
}

interface BattleStadiumRequest {
  species: string[]
  heldItems: string[]
  tier: string
  practice: boolean
}

exports.battle_stadium = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid;
  const {heldItems, tier, practice}: BattleStadiumRequest = data
  let {species}: BattleStadiumRequest = data

  if (!BATTLE_TIERS[tier]) {
    throw new functions.https.HttpsError('failed-precondition',
        `Tier ${tier} does not seem to exist`)
  }

  const SLICE = BATTLE_RULES[tier].PokemonSlots

  if (species.length < SLICE) {
    throw new functions.https.HttpsError('not-found',
      `Battles require ${SLICE} Pokemon to be selected in the ${tier}.`)
  }

  const userRef = db.collection('users').doc(userId)
  let {
    battleStadiumRecord,
    items,
    currentBadges,
    location,
    hiddenItemsFound,
  } = await db.runTransaction(async transaction => {
    const userDoc = await transaction.get(userRef)
    const userData = userDoc.data() as UserDoc
    const {lastBattleStadiumDate, currentBadges, items} = userData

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

      // Check you have valid Pokemon
      for (const pkmn of species) {
        const simple = Badge.toSimpleString(pkmn)
        if (!BATTLE_TIERS[tier].includes(simple)) {
          throw new functions.https.HttpsError('failed-precondition',
            `${pkmn} is not allowed to compete (Tier ${tier})`)
        }
        if (!currentBadges.includes(pkmn)) {
          throw new functions.https.HttpsError('not-found', `You do not have that Pokemon ${pkmn}`)
        }
      }
      // Check items
      for (const item of heldItems) {
        if (item && (!items[item] || items[item] <= 0)) {
          throw new functions.https.HttpsError('failed-precondition',
            `You don't have the item ${item}`)
        }
      }
      // Update transaction
      await transaction.update(userDoc.ref, {lastBattleStadiumDate: Date.now()})
    }
    return userData
  })

  // Check you have valid Pokemon
  for (const pkmn of species) {
    const simple = Badge.toSimpleString(pkmn)
    if (!BATTLE_TIERS[tier].includes(simple)) {
      throw new functions.https.HttpsError('failed-precondition',
        `${pkmn} is not allowed to compete (Tier ${tier})`)
    }
    if (!currentBadges.includes(pkmn)) {
      throw new functions.https.HttpsError('not-found', `You do not have that Pokemon ${pkmn}`)
    }
  }
  // Check items
  for (const item of heldItems) {
    if (item && (!items[item] || items[item] <= 0)) {
      throw new functions.https.HttpsError('failed-precondition',
        `You don't have the item ${item}`)
    }
  }

  // Grab the last player's Pokemon to use as your opponent
  const {opponent, oppoHeldItems} = await (async () => {
    if (practice) {
      // FIXME at some point improve the slicing
      if (species.length < SLICE * 2) {
        throw new functions.https.HttpsError('not-found',
          'Practice battles now require you to select both your Pokemon and ' +
          'your opponent from your collection.')
      }
      const opponent = [...species.slice(SLICE)]
      const oppoHeldItems = [...heldItems.slice(SLICE)]
      return {opponent, oppoHeldItems}
    } else {
        const querySnapshot = await db.collection('battleStadium')
        .where('tier', '==', tier)
        .orderBy('timestamp', 'desc')
        .limit(1)
        .get()
      const lastMatch: BattleStadiumDoc = (() => {
        if (!querySnapshot.empty) {
          return querySnapshot.docs[0].data() as BattleStadiumDoc
        }
        // Bootstrap new tier
        return {
          species: ['potw-003'],
          opponent: ['potw-006'],
          result: 1,
          timestamp: 0,
          userId: 'npc-joey',
          heldItems: [],
          tier
        }
      })()
      const opponent = lastMatch.species
      const oppoHeldItems = lastMatch.heldItems
      return {opponent, oppoHeldItems}
    }
  })()

  // Slice species
  species = species.slice(0, SLICE)

  console.log('Matchup', species, 'v', opponent)
  const weatherEffect = await (async () => {
    if (!location) {
      return 'Cloudy'
    }
    const locationDoc = await db.collection('locations').doc(location).get()
    const {forecast} = locationDoc.data()
    return forecast
  })()

  const match = await matchup(
    species.slice(0, SLICE), heldItems,
    opponent.slice(0, SLICE), oppoHeldItems,
    weatherEffect,
  )
  console.log('Match result', match.msg)
  if (practice) {
    return {
      match,
      species,
      opponent
      // No prize, no record
    }
  }

  if (!battleStadiumRecord) {
    // Need to generate this value first
    battleStadiumRecord = [0, 0, 0, 0]
    const userBattleBoxRecord = await db.collection('battleStadium')
      .where('userId', '==', userId)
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
    species,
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
      const {items} = user.data()
      match.playerHeldItemsConsumed.forEach(item => {
        if (item === undefined) return;
        items[item]--
      })
      await transaction.update(user.ref, { items })
    })
  }

  const prize: Gift | string | undefined = (() => {
    if (match.result === RESULT_PLAYER_VICTORY) {
      if (BATTLE_RULES[tier].Gift) {
        const filteredGifts = BATTLE_RULES[tier].Gift.filter(gift =>
          !hiddenItemsFound.includes(gift.giftId))
        if (filteredGifts.length > 0) {
          return filteredGifts[0]
        }
      }
      // Award a prize to the user based on their total win count
      let userWins = battleStadiumRecord[RESULT_PLAYER_VICTORY]
      // Check if amulet coin is being used
      if (heldItems.includes('amuletcoin')) {
        userWins *= 2
      }
  
      let awardedPrize: ItemId = 'pokeball'
      for (const prizeTier of PRIZES) {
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
    const user = await transaction.get(userRef)
    if (typeof prize !== 'string' && prize !== undefined) {
      const {hiddenItemsFound} = user.data()
      hiddenItemsFound.push(prize.giftId)
      await transaction.update(user.ref, { battleStadiumRecord, hiddenItemsFound })
    } else if (typeof prize === 'string') {
      const {items} = user.data()
      // Double the reward with an Amulet Coin
      if (heldItems.includes('amuletcoin')) {
        if (prize) {
          if (items[prize] && items[prize] > 0) {
            items[prize] += 2
          } else {
            items[prize] = 2
          }
        }
      } else {
        if (prize) {
          if (items[prize] && items[prize] > 0) {
            items[prize]++
          } else {
            items[prize] = 1
          }
        }
      }
      await transaction.update(user.ref, { battleStadiumRecord, items })
    } else {
      // Prize is undefined, so just updated record
      await transaction.update(user.ref, { battleStadiumRecord })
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
  const returnedPrize: string | undefined = (() => {
    if (typeof prize === 'string') {
      return prize
    } else if (prize !== undefined) {
      return prize.giftId
    }
    return undefined
  })()
  return {
    match,
    species,
    opponent,
    // {label: 'redorb'} => 'redorb' OR 'pokeball'
    prize: returnedPrize,
    record
  }
})

import * as Sprite from './sprites'
exports.battle_stadium_history = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid;
  const userSnapshot = await db.collection('users').doc(userId).get()
  const {battleStadiumRecord} = userSnapshot.data()
  const speciesUsed: number[] = []

  const userCollectionBattles = await db.collection('users')
    .doc(userId)
    .collection('adventureLog')
    .doc('battleStadium')
    .get()

  let boxSnapshotDocs: BattleStadiumDoc[]
  if (userCollectionBattles.exists && userCollectionBattles.data().upToDate) {
    boxSnapshotDocs = userCollectionBattles.data().docs
  } else {
    console.log('Need to regenerate battle stadium history')
    const boxSnapshot = await db.collection('battleStadium')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'asc')
      .get()
    boxSnapshotDocs = boxSnapshot.docs.map(doc => doc.data()) as BattleStadiumDoc[]
    await db.collection('users').doc(userId).collection('adventureLog').doc('battleStadium').set({
      docs: boxSnapshot.docs.map(doc => doc.data()),
      upToDate: true
    })
  }

  let html = ''
  // Move from old->new  =>  new->old
  for (const battle of boxSnapshotDocs.reverse()) {
    let dateString;
    if (battle.timestamp['_seconds']) {
      // Type of Timestamp
      dateString = new Date(battle.timestamp['_seconds'] * 1000).toDateString()
    } else if (battle.timestamp) {
      // Type of Number
      dateString = new Date(battle.timestamp as number).toDateString()
    }
    if (!battle.timestamp) {
      console.warn('Something went weird with the battle timestamp',
        battle,
        userCollectionBattles.data().upToDate,
        userId)
    }
    try {
      html += `- Your`
      for (let i = 0; i < BATTLE_RULES[battle.tier].PokemonSlots; i++) {
        if (battle.species[i]) {
          html += `<img src="${Sprite.pkmn(battle.species[i] as BadgeId)}"/>`
        }
        const speciesId = Badge.toBadge(battle.species[i]).id
        speciesUsed.push(speciesId)
      }
      html += ` versus `
      for (let i = 0; i < BATTLE_RULES[battle.tier].PokemonSlots; i++) {
        if (battle.opponent[i]) {
          html += `<img src="${Sprite.pkmn(battle.opponent[i] as BadgeId)}"/>`
        }
      }
      html += ` on ${dateString}`
      if (battle.result === 1) {
        html += ` (WIN)`
      } else if (battle.result === 2) {
        html += ` (LOSS)`
      } else {
        html += ` (DRAW)`
      }
      html += '<br>'
    } catch (e) {
      html += `Cannot process record (${e}): ${JSON.stringify(battle)}`
    }
  }

  const record = `Your record: ${battleStadiumRecord[1]}-${battleStadiumRecord[2]}-${battleStadiumRecord[3]}<br>`

  return {
    html,
    debug: boxSnapshotDocs.reverse(),
    speciesUsed,
    record
  }
})

import * as Utils from './utils'
import { typeMatchup } from './battle/matchup'
import { Movepool, getCondition } from './battle/movepool'
import { Inventory } from './battle/inventory'
import { BATTLE_TIERS } from './battle-tiers'
import { _objectWithOptions } from 'firebase-functions/lib/providers/storage'
import { UserDoc, WeatherType } from './db-types'
import { User } from 'actions-on-google/dist/service/actionssdk/conversation/user'
import { Weathers } from './battle/weather'
import { GLOBAL_QUESTS } from './quests'
import { ITEMS } from './items-list'
import { BadgeId } from './type-pokemon'
import { MoveId } from './type-move'
import { STADIUM_REWARDS } from './game-config'
exports.battle_stadium_leaderboard = functions.https.onRequest(async (_, response) => {
  Utils.middleware(response)
  const leaderboards = await db.collection('battleStadium').doc('record').get()
  response.status(200).send({
    data: leaderboards.data()
  })
})

// Run at midnight every Wednesday
const allSettled = require('promise.allsettled');
exports.battle_stadium_leaderboard_cron = functions.pubsub.schedule('0 0 * * 3').onRun(async (_) => {
  const today = new Date()
  const min = today.getTime() - (1000 * 60 * 60 * 24 * 7) // Calculated weekly
  let leaderboard = {}

  for (const tier of Object.keys(BATTLE_TIERS)) {
    console.log(`Obtaining all the battles taking place after ` + 
    `${new Date(min).toISOString()}`)

    const battleSnapshot = await db.collection('battleStadium')
      .where('timestamp', '>', new Date(min))
      .where('tier', '==', tier)
      .get()
    console.log(`Found ${battleSnapshot.docs.length} entries`)

    const usage = new Map()
    const winsWeekly = new Map()

    battleSnapshot.forEach((doc) => {
      const {species, result, userId} = doc.data() as BattleStadiumDoc
      species.forEach(specie => {
        if (usage.has(specie)) {
          usage.set(specie, usage.get(specie) + 1)
        } else {
          usage.set(specie, 1)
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
      const {species} = Pkmn.get(topPokemon[i])
      topPokemon[i] = species
    }

    winsWeekly[Symbol.iterator] = function* () {
      yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
    }

    const topWinsWeekly = [...winsWeekly]
      .slice(0, 5)
      .map(entry => { return {uid: entry[0], wins: entry[1] }})

    for (let i = 0; i < topWinsWeekly.length; i++) {
      const doc = await db.collection('users').doc(topWinsWeekly[i].uid).get()
      topWinsWeekly[i]['ldap'] = doc.data().ldap
    }

    // For each top weekly player, reward them with TM and TR
    const tmPromises = []

    topWinsWeekly.forEach(winner => {
      const {uid} = winner
      tmPromises.push(db.runTransaction(async transaction => {
        const user = await transaction.get(db.collection('users').doc(uid))
        const {items} = user.data()
        if (items[STADIUM_REWARDS.tm]) {
          items[STADIUM_REWARDS.tm]++
        } else {
          items[STADIUM_REWARDS.tm] = 1
        }
        if (items[STADIUM_REWARDS.tr]) {
          items[STADIUM_REWARDS.tr]++
        } else {
          items[STADIUM_REWARDS.tr] = 1
        }
        transaction.update(db.collection('users').doc(uid), {items})
      }))
    })
    // If one transaction fails, don't takedown the whole leaderboard
    await allSettled(tmPromises)

    // Next step is to get all-time records
    const recordWins = new Map()
    const recordRatio = new Map()

    recordWins[Symbol.iterator] = function* () {
      yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
    }
    recordRatio[Symbol.iterator] = function* () {
      yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
    }

    const userSnapshot = await db.collection('users')
      .where('lastBattleStadiumDate', '>', 0) // Hide old, non-active users
      .get()
    console.log(`Found ${userSnapshot.docs.length} users in snapshot`)
    userSnapshot.forEach((doc) => {
      const {battleStadiumRecord, ldap} = doc.data()
      if (!battleStadiumRecord) return
      recordWins.set(ldap, battleStadiumRecord[1])
      const sum = battleStadiumRecord[1] + battleStadiumRecord[2] + battleStadiumRecord[3]
      if (sum > 100) {
        // Only for 100+ battles
        recordRatio.set(ldap, battleStadiumRecord[1] / sum)
      }
    })

    const topWins = [...recordWins]
      .slice(0, 5)
      .map(entry => { return {ldap: entry[0], wins: entry[1]} })
    const topRatio = [...recordRatio]
      .slice(0, 5)
      .map(entry => { return {ldap: entry[0], percent: entry[1]} })

    // Save
    leaderboard[tier] = {
      topPokemon,
      topWinsWeekly,
      topWins,
      topRatio
    }
  }

  // Save
  await db.collection('battleStadium').doc('record').set(leaderboard)

  return {
    tiersProcessed: Object.keys(BATTLE_TIERS)
  }
})
