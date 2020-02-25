export type Type = 'Bug' | 'Normal' | 'Fighting' | 'Flying' | 'Fire' | 'Poison' | 'Fairy' | 'Ghost' |
    'Psychic' | 'Dark' | 'Dragon' | 'Steel' | 'Water' | 'Grass' | 'Ice' | 'Electric' |
    'Ground' | 'Rock'

interface MatchupChart {
  [attackingType: string]: {
    [defendingType: string]: number
  }
}

// - attacking type
//   - defending type: multiplier
const typeMatchup: MatchupChart = {
  Bug: {
    Bug: 1,
    Normal: 1,
    Fighting: 0.5,
    Flying: 0.5,
    Poison: 0.5,
    Ground: 1,
    Rock: 1,
    Ghost: 0.5,
    Steel: 0.5,
    Fire: 0.5,
    Water: 1,
    Grass: 2,
    Electric: 1,
    Psychic: 2,
    Ice: 1,
    Dragon: 1,
    Dark: 2,
    Fairy: 0.5
  },
  Dark: {
    Normal: 1,
    Fighting: 0.5,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 1,
    Bug: 1,
    Ghost: 2,
    Steel: 1,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 2,
    Ice: 1,
    Dragon: 1,
    Dark: 0.5,
    Fairy: 0.5
  },
  Dragon: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 1,
    Bug: 1,
    Ghost: 1,
    Steel: 0.5,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 2,
    Dark: 1,
    Fairy: 0
  },
  Electric: {
    Normal: 1,
    Fighting: 1,
    Flying: 2,
    Poison: 1,
    Ground: 0,
    Rock: 1,
    Bug: 1,
    Ghost: 1,
    Steel: 1,
    Fire: 1,
    Water: 2,
    Grass: 0.5,
    Electric: 0.5,
    Psychic: 1,
    Ice: 1,
    Dragon: 0.5,
    Dark: 1,
    Fairy: 1
  },
  Fairy: {
    Normal: 1,
    Fighting: 2,
    Flying: 1,
    Poison: 0.5,
    Ground: 1,
    Rock: 1,
    Bug: 1,
    Ghost: 1,
    Steel: 0.5,
    Fire: 0.5,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 2,
    Dark: 2,
    Fairy: 1
  },
  Fighting: {
    Normal: 2,
    Fighting: 1,
    Flying: 0.5,
    Poison: 0.5,
    Ground: 1,
    Rock: 2,
    Bug: 0.5,
    Ghost: 0,
    Steel: 2,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 0.5,
    Ice: 2,
    Dragon: 1,
    Dark: 2,
    Fairy: 0.5
  },
  Fire: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 0.5,
    Bug: 2,
    Ghost: 1,
    Steel: 2,
    Fire: 0.5,
    Water: 0.5,
    Grass: 2,
    Electric: 1,
    Psychic: 1,
    Ice: 2,
    Dragon: 0.5,
    Dark: 1,
    Fairy: 1
  },
  Flying: {
    Normal: 1,
    Fighting: 2,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 0.5,
    Bug: 2,
    Ghost: 1,
    Steel: 0.5,
    Fire: 1,
    Water: 1,
    Grass: 2,
    Electric: 0.5,
    Psychic: 1,
    Ice: 1,
    Dragon: 1,
    Dark: 1,
    Fairy: 1
  },
  Ghost: {
    Normal: 0,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 1,
    Bug: 1,
    Ghost: 2,
    Steel: 1,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 2,
    Ice: 1,
    Dragon: 1,
    Dark: 0.5,
    Fairy: 1
  },
  Grass: {
    Normal: 1,
    Fighting: 1,
    Flying: 0.5,
    Poison: 0.5,
    Ground: 2,
    Rock: 2,
    Bug: 0.5,
    Ghost: 1,
    Steel: 0.5,
    Fire: 0.5,
    Water: 2,
    Grass: 0.5,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 0.5,
    Dark: 1,
    Fairy: 1
  },
  Ground: {
    Normal: 1,
    Fighting: 1,
    Flying: 0,
    Poison: 2,
    Ground: 1,
    Rock: 2,
    Bug: 0.5,
    Ghost: 1,
    Steel: 2,
    Fire: 2,
    Water: 1,
    Grass: 0.5,
    Electric: 2,
    Psychic: 1,
    Ice: 1,
    Dragon: 1,
    Dark: 1,
    Fairy: 1
  },
  Ice: {
    Normal: 1,
    Fighting: 1,
    Flying: 2,
    Poison: 1,
    Ground: 2,
    Rock: 1,
    Bug: 1,
    Ghost: 1,
    Steel: 0.5,
    Fire: 0.5,
    Water: 0.5,
    Grass: 2,
    Electric: 1,
    Psychic: 1,
    Ice: 0.5,
    Dragon: 2,
    Dark: 1,
    Fairy: 1
  },
  Normal: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 0.5,
    Bug: 1,
    Ghost: 0,
    Steel: 0.5,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 1,
    Dark: 1,
    Fairy: 1
  },
  Poison: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 0.5,
    Ground: 0.5,
    Rock: 0.5,
    Bug: 1,
    Ghost: 0.5,
    Steel: 0,
    Fire: 1,
    Water: 1,
    Grass: 2,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 1,
    Dark: 1,
    Fairy: 2
  },
  Psychic: {
    Normal: 1,
    Fighting: 2,
    Flying: 1,
    Poison: 2,
    Ground: 1,
    Rock: 1,
    Bug: 1,
    Ghost: 1,
    Steel: 0.5,
    Fire: 1,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 0.5,
    Ice: 1,
    Dragon: 1,
    Dark: 0,
    Fairy: 1
  },
  Rock: {
    Normal: 1,
    Fighting: 0.5,
    Flying: 2,
    Poison: 1,
    Ground: 0.5,
    Rock: 1,
    Bug: 2,
    Ghost: 1,
    Steel: 0.5,
    Fire: 2,
    Water: 1,
    Grass: 1,
    Electric: 1,
    Psychic: 1,
    Ice: 2,
    Dragon: 1,
    Dark: 1,
    Fairy: 1
  },
  Steel: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 1,
    Rock: 2,
    Bug: 1,
    Ghost: 1,
    Steel: 0.5,
    Fire: 0.5,
    Water: 0.5,
    Grass: 1,
    Electric: 0.5,
    Psychic: 1,
    Ice: 2,
    Dragon: 1,
    Dark: 1,
    Fairy: 2,
  },
  Water: {
    Normal: 1,
    Fighting: 1,
    Flying: 1,
    Poison: 1,
    Ground: 2,
    Rock: 2,
    Bug: 1,
    Ghost: 1,
    Steel: 1,
    Fire: 2,
    Water: 0.5,
    Grass: 0.5,
    Electric: 1,
    Psychic: 1,
    Ice: 1,
    Dragon: 0.5,
    Dark: 1,
    Fairy: 1
  }
}

interface BattleBoxEntry {
  species: string
  opponent: string
  result: 1 | 2 | 3 | number
  timestamp: FirebaseFirestore.FieldValue | number
  userId: string
  docId?: string
}

interface PokemonDoc {
  species: string
  abilityName?: string
  type1: Type
  type2?: Type
  hp: number
  attack: number
  defense: number
  spAttack: number
  spDefense: number
  speed: number
  move: string | string[]
  moveSupport: string
  moveTMs?: string[]
}

export interface Pokemon extends PokemonDoc {
  ability?: Ability
  heldItem?: Item
  heldItemKey?: string
  heldItemConsumed: boolean
  heldItemTotallyConsumed: boolean
  currentHp: number
  totalHp: number
  status?: Status
  tempStatus?: Status // Things like Flinch aren't permanent in the same waty
  movePrimary: Move | Move[]
  moveSecondary: Move
  fainted: boolean
}

interface Log {
  msg: string[]
  add?: (msg: string) => Log
  push?: (log: Log) => Log
}

export interface Move {
  name: string
  type: Type
  power: number // Percentage where 1 is the norm
  accuracy: number // Percentage where 1 is the norm
  criticalHit: number // Percentage where 1 is the norm
  attackKey: 'attack' | 'spAttack'
  defenseKey: 'defense' | 'spDefense'
  failed?: boolean // Set `failed` to true if move will fail somehow
  onBeforeMove: (caster: Pokemon, target: Pokemon, move: Move) => Log
  onAfterMove: (caster: Pokemon, target: Pokemon, move: Move) => Log
}

export interface Item {
  name: string
  onBattleStart: (caster: Pokemon, target: Pokemon, consumed: boolean) => Log
  onCasterMove:  (caster: Pokemon, target: Pokemon, move: Move, consumed: boolean) => Log
  onTargetMove:  (caster: Pokemon, target: Pokemon, move: Move, consumed: boolean) => Log
  onTurnEnd:     (caster: Pokemon, consumed: boolean) => Log
}

interface WeatherEvent {
  name: string
  turnsActive: number
  onActivation:   (caster: Pokemon, target: Pokemon) => Log
  onDeactivation: (caster: Pokemon, target: Pokemon) => Log
  onCasterMove:   (caster: Pokemon, target: Pokemon) => Log
  onTurnEnd:      (battlers: Pokemon[]) => Log
}

export interface Status {
  name: string
  turnsActive: number
  onActivation: (battler: Pokemon) => Log
  onTurnStart:  (battler: Pokemon, move: Move) => Log
  onTurnEnd:    (battler: Pokemon) => Log
}

export interface Ability {
  name: string
  turn: number
  onBattleStart: (caster: Pokemon, target: Pokemon) => Log
  onMoveUsed:    (caster: Pokemon, move: Move) => Log
  onMoveHit:     (caster: Pokemon, target: Pokemon, move: Move) => Log
  onTurnEnd:     (caster: Pokemon) => Log
  onItemUsed:    (caster: Pokemon, item: Item) => Log
}

export interface Field {
  trickRoom: boolean
  weather?: WeatherEvent
  terrain?: never
  naturePower: Type
}

const newLog = () => { 
  return {
    msg: [],
    add: function (msg: string) {
      this.msg.push(msg)
      return this
    },
    push: function (log: Log) {
      this.msg.push(...log.msg)
      return log
    }
  }
}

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
export const typeMultiplier = (target: Pokemon, type: Type): TypeMultiplier => {
  // console.log('Type multiplier', type, target.type1, target.type2)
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

export const logDamage = (target: Pokemon, damage: number) => {
  const log = newLog()
  if (target.fainted) return log // Don't beat a dead horse
  const hpCurrent = Math.floor(target.currentHp)
  target.currentHp = Math.min(Math.max(Math.floor(target.currentHp - damage), 0), target.totalHp)
  log.add(`${target.species}: ${hpCurrent} -> ${target.currentHp}`)
  return log
}

export function attack(caster: Pokemon, target: Pokemon, move: Move, field: Field, prefix: 'Your' | 'Opposing'): Log {
  const log = newLog()
  if (caster.currentHp <= 0) return log // Pokemon fainted. Exit now.

  // Apply effects before attack occurs
  // Items
  const casterItem = caster.heldItem
  const targetItem = target.heldItem
  // TODO Do consumption check
  if (casterItem && !caster.heldItemConsumed) {
    log.push(casterItem.onCasterMove(caster, target, move, caster.heldItemConsumed))
  }
  if (targetItem && !target.heldItemConsumed) {
    log.push(targetItem.onTargetMove(caster, target, move, target.heldItemConsumed))
  }
  if (field.weather) {
    log.push(field.weather.onCasterMove(caster, target))
  }
  if (caster.status) {
    caster.status.turnsActive++
    log.push(caster.status.onTurnStart(caster, move))
  }
  if (caster.tempStatus) {
    caster.tempStatus.turnsActive++
    log.push(caster.tempStatus.onTurnStart(caster, move))
  }
  const casterAbility = caster.ability
  const targetAbility = target.ability

  if (casterAbility) {
    log.push(casterAbility.onMoveUsed(caster, move))
  }

  log.push(move.onBeforeMove(caster, target, move))
  if (move.failed) return log // No-op. Exit now.

  // Craete move
  log.add(`${prefix} ${caster.species} used ${move.name}`)
  // Check accuracy
  if (move.accuracy < Math.random()) return log.add('The attack missed!') // Miss. Exit now.
  const {mult} = log.push(typeMultiplier(target, move.type)) as TypeMultiplier
  if (!mult) return log // No effect. Exit now.
  
  // Apply damage
  // Critical Hit calculator
  const {crit} = log.push(criticalHit(move)) as CriticalHit
  if (crit) {
    log.add('A critical hit!')
    move.power *= 1.5
  }
  const stab = (caster.type1 === move.type || caster.type2 === move.type) ? 1.5 : 1
  const dmgRange = Math.random() * 0.1 + 0.95 // Random float 0.95x - 1.05x
  const atkStat = caster[move.attackKey] || 50
  const defStat = target[move.defenseKey] || 50
  const dmg = atkStat * mult * stab * move.power * dmgRange / defStat * 50
  log.push(logDamage(target, dmg))
  log.push(move.onAfterMove(caster, target, move))
  if (target.currentHp <= 0) {
    log.add(`${target.species} fainted!`)
  }

  if (targetAbility) {
    log.push(targetAbility.onMoveHit(caster, target, move))
  }

  return log
}

export function bySpeed(pkmn1: Pokemon, pkmn2: Pokemon) {
  if (pkmn2.speed === pkmn1.speed) return Math.random() < 0.5 ? 1 : -1
  return (pkmn2.speed || 50) - (pkmn1.speed || 50)
}

interface MoveSelection extends Log {
  move: Move
  target: Pokemon
}
type BattlePosition = 'PRIMARY' | 'SECONDARY'
function moveSelection(caster: Pokemon, casters: Pokemon[], targets: Pokemon[], pos: BattlePosition, prefix: 'Your' | 'Opposing'):
    MoveSelection {
  if (caster.currentHp <= 0) return {
    msg: [], move: undefined, target: targets[0]
  }
  if (pos === 'PRIMARY') {
    console.log(caster.species, caster.movePrimary)
    const move = (() => {
      if (Array.isArray(caster.movePrimary)) {
        let bestMove = caster.movePrimary[0]
        let bestMult = 0
        caster.movePrimary.forEach(move => {
          const {mult} = typeMultiplier(targets[0], move.type)
          if (mult > bestMult) {
            bestMove = move
            bestMult = mult
          }
        })
        return {...bestMove}
      } else {
        return {...caster.movePrimary}
      }
    })()
    
    return {
      // msg: [`${prefix} ${caster.species} used ${move.name}`],
      msg: [],
      move,
      target: targets[0]
    }
  }
  const move = {...caster.moveSecondary}
  return {
    // msg: [`${prefix} ${caster.species} used ${move.name}`],
    msg: [],
    move,
    target: targets[0]
  }
}

// The first element in each array will be the primary battler
function turn(players: Pokemon[], opponents: Pokemon[], field: Field): Log {
  const log = newLog()

  // Turn starts
  const speedAlignedBattlers = [...players, ...opponents]
  speedAlignedBattlers.sort(bySpeed)
  speedAlignedBattlers.forEach(caster => {
    if (players.indexOf(caster) === 0) {
      const {move, target} = log.push(moveSelection(caster, players, opponents, 'PRIMARY', 'Your')) as MoveSelection
      log.push(attack(caster, target, move, field, 'Your'))
    } else if (players.includes(caster)) {
      const {move, target} = log.push(moveSelection(caster, players, opponents, 'SECONDARY', 'Your')) as MoveSelection
      log.push(attack(caster, target, move, field, 'Your'))
    } else if (opponents.indexOf(caster) === 0) {
      const {move, target} = log.push(moveSelection(caster, opponents, players, 'PRIMARY', 'Opposing')) as MoveSelection
      log.push(attack(caster, target, move, field, 'Opposing'))
    } else {
      const {move, target} = log.push(moveSelection(caster, opponents, players, 'SECONDARY', 'Opposing')) as MoveSelection
      log.push(attack(caster, target, move, field, 'Opposing'))
    }
    log.add('---')
  })

  // Turn ends
  speedAlignedBattlers.forEach(caster => {
    if (caster.heldItem && !caster.heldItemConsumed) {
      log.push(caster.heldItem.onTurnEnd(caster, caster.heldItemConsumed))
    }
    if (caster.status) {
      log.push(caster.status.onTurnEnd(caster))
    }
    if (caster.tempStatus) {
      log.push(caster.tempStatus.onTurnEnd(caster))
    }
    if (caster.ability) {
      log.push(caster.ability.onTurnEnd(caster))
    }
  })

  if (field.weather) {
    log.push(field.weather.onTurnEnd(speedAlignedBattlers))
  }

  console.log('Turn ends')

  return log
}

const RESULT_PLAYER_VICTORY = 1
const RESULT_OPPONENT_VICTORY = 2
const RESULT_MATCH_STALEMATE = 3
type MatchResult = 1 | 2 | 3

interface ExecuteLog extends Log {
  playerHps: number[]
  playerHeldItemsConsumed: string[]
  opponentHps: number[]
  result: MatchResult
}
const MATCH_MAX_LENGTH = 20
function execute(players: Pokemon[], opponents: Pokemon[]): ExecuteLog {
  const log = newLog() as ExecuteLog
  log.playerHeldItemsConsumed = []

  let continueMatch = true
  let turnCount = 0
  const field: Field = {
    naturePower: 'Grass',
    trickRoom: false
  }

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

  while (continueMatch && turnCount < MATCH_MAX_LENGTH) {
    log.push(turn(players, opponents, field))
    log.add('==========')
    console.log('Turn results', players, 'v', opponents)
    let playerFaint = 0
    let opponentFaint = 0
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
      log.result = RESULT_PLAYER_VICTORY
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
    }
  })

  return log
}

import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { randomItem } from './utils'
import { Movepool, Inventory } from './battle-frontier-3';
import { Badge } from './badge';
const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue

async function matchup(players: string[], heldItems: string[], opponents: string[], oppoHeld: string[]): Promise<ExecuteLog> {
  const playerDocs: FirebaseFirestore.DocumentSnapshot[] = []
  const oppoDocs: FirebaseFirestore.DocumentSnapshot[] = []

  for (const player of players) {
    const pkmn = await db.collection('badges').doc(player).get()
    playerDocs.push(pkmn)
  }
  for (const oppo of opponents) {
    const pkmn = await db.collection('badges').doc(oppo).get()
    oppoDocs.push(pkmn)
  }

  const playerPokemon = playerDocs.map((doc, index) => {
    const data = {...doc.data()} as PokemonDoc
    // Check for TM compatibility
    // tm-Hyper Beam
    // ^^-^^^^^^^^^^
    if (heldItems[index].substring(0, 2) === 'tm') {
      if (!data.moveTMs.includes(heldItems[index].substring(3))) {
        throw new functions.https.HttpsError('failed-precondition',
          `${data.species} cannot use the move ${heldItems[index].substring(3)}!`)
      }
    }

    const pkmn: Pokemon = {...data,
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
      moveSecondary: Movepool[data.moveSupport] || Movepool.Splash,
      heldItem: Inventory[heldItems[index]],
      heldItemKey: heldItems[index],
      heldItemConsumed: false,
      heldItemTotallyConsumed: false,
    }
    return pkmn
  })

  const opponentPokemon = oppoDocs.map((doc, index) => {
    const data = {...doc.data()} as PokemonDoc
    const pkmn: Pokemon = {...data,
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
      moveSecondary: Movepool[data.moveSupport] || Movepool.Splash,
      heldItem: Inventory[oppoHeld[index]],
      heldItemConsumed: false,
      heldItemTotallyConsumed: false,
    }
    return pkmn
  })
  return execute(playerPokemon, opponentPokemon)
}

// DEPRECATED LIST - but keep numbers
const TIERS = [/*7872, 7272, 6696*/, 6144, 5616, 5112, 4632, 4176, 3744, 3336, 2952,
    2592, 2256, 1944, 1656, 1392, 1152, 936, 744, 576, 432, 312, 216, 144, 96, 48, 24, 6, -1]

const PRIZES_BALLS_A = [
  'pokeball', 'lureball', 'levelball', 'loveball', 'moonball'
]

const PRIZES_BALLS_B = [
  'heavyball', 'fastball', 'friendball'
]

const PRIZES_BALLS_C = [
  'greatball', 'ultraball'
]

const PRIZES_TYPE_ITEMS_A = [
  'blackbelt', 'blackglasses', 'dragonfang', 'hardstone', 'miracleseed',
  'mysticwater', 'nevermeltice', 'softsand', 'silkscarf', 'silverpowder'
]

const PRIZES_TYPE_ITEMS_B = [
  'charcoal', 'magnet', 'poisonbarb', 'sharpbeak', 'twistedspoon', 'spelltag'
]

const PRIZES_TYPE_GSC_HOLD = [
  'brightpowder', 'focusband', 'kingsrock', 'luckypunch', 'leftovers', 'scopelens',
  'thickclub', 'leek', 'metalpowder', 'lightball'
]

const PRIZES_TYPE_GSC_BERRY = [
  'oran', 'pecha', 'aspear', 'rawst', 'pecha', 'cheri', 'chesto'
]

const PRIZES_TYPE_GSC_BERRY_B = ['lum', 'sitrus']

const PRIZES_TYPE_ITEMS = [...PRIZES_TYPE_ITEMS_A, ...PRIZES_TYPE_ITEMS_B]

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
}]

// TODO Migrate to shared export
const BATTLE_TIERS = {
  Traditional: [
    'potw-003', 'potw-006', 'potw-009', 'potw-010', 'potw-012', 'potw-015', 'potw-018', 'potw-020',
    'potw-022', 'potw-024', 'potw-026', 'potw-028', 'potw-031', 'potw-034', 'potw-036', 'potw-038',
    'potw-040', 'potw-042', 'potw-045', 'potw-047', 'potw-049', 'potw-051', 'potw-053', 'potw-055',
    'potw-057', 'potw-059', 'potw-062', 'potw-065', 'potw-068', 'potw-071', 'potw-073', 'potw-076',
    'potw-078', 'potw-080', 'potw-082', 'potw-083', 'potw-085', 'potw-087', 'potw-089', 'potw-091',
    'potw-094', 'potw-095', 'potw-097', 'potw-099', 'potw-101', 'potw-103', 'potw-105', 'potw-106', 
    'potw-107',
    'potw-108', 'potw-110', 'potw-112', 'potw-113', 'potw-114', 'potw-115', 'potw-117', 'potw-119',
    'potw-121', 'potw-122', 'potw-123', 'potw-124', 'potw-125', 'potw-126', 'potw-127', 'potw-128',
    'potw-130', 'potw-131', 'potw-134', 'potw-135', 'potw-136', 'potw-137', 'potw-139', 'potw-141',
    'potw-142', 'potw-143', 'potw-144', 'potw-145', 'potw-146', 'potw-149', 'potw-151', 'potw-154', 
    'potw-157',
    'potw-160', 'potw-162', 'potw-164', 'potw-166', 'potw-168', 'potw-169', 'potw-171', 'potw-176',
    'potw-178', 'potw-181', 'potw-182', 'potw-184', 'potw-185', 'potw-186', 'potw-189', 'potw-190',
    'potw-192', 'potw-193', 'potw-195', 'potw-196', 'potw-197', 'potw-198', 'potw-199', 'potw-200',
    'potw-201', 'potw-203', 'potw-205', 'potw-206', 'potw-207', 'potw-208', 'potw-210', 'potw-211',
    'potw-212', 'potw-213', 'potw-214', 'potw-215', 'potw-217', 'potw-219', 'potw-221', 'potw-222',
    'potw-224', 'potw-225', 'potw-226', 'potw-227', 'potw-229', 'potw-230', 'potw-232', 'potw-233',
    'potw-234', 'potw-235', 'potw-237', 'potw-241', 'potw-242', 'potw-243' ,'potw-244', 'potw-245',
    'potw-248', 'potw-249', 'potw-250', 'potw-251',
  ],
  // 'Red Cup': [
  //   'potw-003', 'potw-006', 'potw-009', 'potw-010', 'potw-012', 'potw-015', 'potw-018', 'potw-020',
  //   'potw-022', 'potw-024', 'potw-026', 'potw-028', 'potw-031', 'potw-034', 'potw-036', 'potw-038',
  //   'potw-040', 'potw-042', 'potw-045', 'potw-047', 'potw-049', 'potw-051', 'potw-053', 'potw-055',
  //   'potw-057', 'potw-059', 'potw-062', 'potw-065', 'potw-068', 'potw-071', 'potw-073', 'potw-076',
  //   'potw-078', 'potw-080', 'potw-082', 'potw-083', 'potw-085', 'potw-087', 'potw-089', 'potw-091',
  //   'potw-094', 'potw-097', 'potw-099', 'potw-101', 'potw-103', 'potw-105', 'potw-106', 'potw-107',
  //   'potw-108', 'potw-110', 'potw-112', 'potw-113', 'potw-114', 'potw-115', 'potw-117', 'potw-119',
  //   'potw-121', 'potw-122', 'potw-123', 'potw-124', 'potw-125', 'potw-126', 'potw-127', 'potw-128',
  //   'potw-130', 'potw-131', 'potw-134', 'potw-135', 'potw-136', 'potw-137', 'potw-139', 'potw-141',
  //   'potw-142', 'potw-143', 'potw-144', 'potw-145', 'potw-146', 'potw-149', 'potw-150', 'potw-151',
  // ],
  // 'Tiny Cup': [
  //   'potw-001', 'potw-004', 'potw-007', 'potw-010', 'potw-013', 'potw-016', 'potw-019', 'potw-021',
  //   'potw-023', 'potw-025', 'potw-027', 'potw-029', 'potw-032', 'potw-129'
  // ]
}

const BATTLE_RULES = {
  Traditional: {
    PokemonSlots: 1
  }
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
  const {species, heldItems, tier, practice}: BattleStadiumRequest = data

  // Check the last time for the player
  const cooldown = 60 * 60 // 1 Hour
  const userLastSnapshot = await db.collection('battleStadium')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'desc')
      .limit(1)
      .get()
  if (userLastSnapshot.docs && userLastSnapshot.docs[0] && !practice) {
    const userLastTimestamp = userLastSnapshot.docs[0].data().timestamp.seconds
    const timeDiff = new Date().getTime()/1000 - userLastTimestamp
    const minutes = Math.ceil((cooldown - timeDiff) / 60) // Seconds -> minutes
    if (timeDiff < cooldown) {
      throw new functions.https.HttpsError('failed-precondition', 
        `You've been playing too much. Try again later: ${minutes} minutes difference.`)
    }
  }

  const userDoc = await db.collection('users').doc(userId).get()
  let {battleStadiumRecord, items, currentBadges} = userDoc.data()

  if (!BATTLE_TIERS[tier]) {
    throw new functions.https.HttpsError('failed-precondition',
        `Tier ${tier} does not seem to exist`)
  }
 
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
      if (species.length < 2) {
        throw new functions.https.HttpsError('not-found',
          'Practice battles now require you to select both your Pokemon and your opponent from your collection.')
      }
      const opponent = [species[1]]
      const oppoHeldItems = [heldItems[1]]
      return {opponent, oppoHeldItems}
    } else {
        const querySnapshot = await db.collection('battleStadium')
        .where('tier', '==', tier)
        .orderBy('timestamp', 'desc')
        .limit(1)
        .get()
      // Don't get the last match anymore, but second-to-last
      const lastMatchDoc = querySnapshot.docs[0]
      const lastMatch = lastMatchDoc.data() as BattleStadiumDoc
      const opponent = lastMatch.species
      const oppoHeldItems = lastMatch.heldItems
      return {opponent, oppoHeldItems}
    }
  })()


  console.log('Matchup', species, 'v', opponent)
  const SLICE = BATTLE_RULES[tier].PokemonSlots
  const match = await matchup(
    species.slice(0, SLICE), heldItems,
    opponent.slice(0, SLICE), oppoHeldItems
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
      const user = await transaction.get(userDoc.ref)
      const {items} = user.data()
      match.playerHeldItemsConsumed.forEach(item => {
        if (item === undefined) return;
        items[item]--
      })
      await transaction.update(user.ref, { items })
    })
  }

  let prize
  if (match.result === RESULT_PLAYER_VICTORY) {
    // Award a prize to the user based on their total win count
    const userWins = battleStadiumRecord[RESULT_PLAYER_VICTORY]

    for (const prizeTier of PRIZES) {
      if (userWins >= prizeTier.wins) {
        prize = randomItem(prizeTier.items)
        console.log(`${battleRef.id} ${userId} ${userWins} => ${prize} for ${prizeTier.wins}`)
      }
    }
  }
  await db.runTransaction(async (transaction) => {
    const user = await transaction.get(userDoc.ref)
    const {items} = user.data()
    if (prize) {
      if (items[prize] && items[prize] > 0) {
        items[prize]++
      } else {
        items[prize] = 1
      }
    }
    await transaction.update(user.ref, { battleStadiumRecord, items })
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
  return {
    match,
    species,
    opponent,
    prize,
    record
  }
})

import * as Sprite from './sprites'
exports.battle_stadium_history = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid;
  const userSnapshot = await db.collection('users').doc(userId).get()
  const {battleStadiumRecord} = userSnapshot.data()

  const userCollectionBattles = await db.collection('users')
    .doc(userId)
    .collection('adventureLog')
    .doc('battleStadium')
    .get()

  let boxSnapshotDocs
  if (userCollectionBattles.exists && userCollectionBattles.data().upToDate) {
    boxSnapshotDocs = userCollectionBattles.data().docs
  } else {
    console.log('Need to regenerate battle stadium history')
    const boxSnapshot = await db.collection('battleStadium')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'asc')
      .get()
    boxSnapshotDocs = boxSnapshot.docs.map(doc => doc.data())
    await db.collection('users').doc(userId).collection('adventureLog').doc('battleStadium').set({
      docs: boxSnapshot.docs.map(doc => doc.data()),
      upToDate: true
    })
  }

  let html = ''
  // Move from old->new  =>  new->old
  for (const battle of boxSnapshotDocs.reverse()) {
    let dateString;
    if (battle.timestamp._seconds) {
      // Type of Timestamp
      dateString = new Date(battle.timestamp._seconds * 1000).toDateString()
    } else if (battle.timestamp) {
      // Type of Number
      dateString = new Date(battle.timestamp).toDateString()
    }
    if (!battle.timestamp) {
      console.warn('Something went weird with the battle timestamp',
        battle,
        userCollectionBattles.data().upToDate,
        userId)
    }
    html += `- Your <img src="${Sprite.pkmn(battle.species)}"/>` +
      ` versus <img src="${Sprite.pkmn(battle.opponent)}"/>` +
      ` on ${dateString}`
    if (battle.result === 1) {
      html += ` (WIN)`
    } else if (battle.result === 2) {
      html += ` (LOSS)`
    } else {
      html += ` (DRAW)`
    }
    html += '<br>'
  }

  const record = `Your record: ${battleStadiumRecord[1]}-${battleStadiumRecord[2]}-${battleStadiumRecord[3]}<br>`

  return {
    html,
    record
  }
})

import * as Utils from './utils'
exports.battle_stadium_leaderboard = functions.https.onRequest(async (_, response) => {
  Utils.middleware(response)
  const leaderboards = await db.collection('battleStadium').doc('record').get()
  response.status(200).send({
    data: leaderboards.data()
  })
})

// Run at midnight every Wednesday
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
      const doc = await db.collection('badges').doc(topPokemon[i]).get()
      topPokemon[i] = doc.data().species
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

    // Next step is to get all-time records
    const recordWins = new Map()
    const recordRatio = new Map()

    recordWins[Symbol.iterator] = function* () {
      yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
    }
    recordRatio[Symbol.iterator] = function* () {
      yield* [...this.entries()].sort((a, b) => b[1] - a[1]);
    }

    const userSnapshot = await db.collection('users').get()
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
    // leaderboard[`${tier}TopPokemon`] = topPokemon
    // leaderboard[`${tier}TopWinsWeekly`] = topWinsWeekly
    // leaderboard[`${tier}TopWins`] = topWins
    // leaderboard[`${tier}TopRatio`] = topRatio
  }

  // Save
  await db.collection('battleStadium').doc('record').set(leaderboard)

  return {
    tiersProcessed: Object.keys(BATTLE_TIERS)
  }
})
