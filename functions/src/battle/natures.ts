import randomItem from "../../../shared/src/random-item"
import { SupportMoves, MoveId } from "../../../shared/src/type-move-meta"
import { typeMultiplier } from "../battle-frontier-2"
import { getCondition, Movepool } from "./movepool"
import { Move, Pokemon, Stat, Field } from "./types"

export type TargetSelection = (self: Pokemon, turnCount: number, targets: Pokemon[]) => Pokemon
export type MoveSelection = (self: Pokemon, target: Pokemon, field: Field, turnCount: number, inTurnCount: number) => Move | undefined

/**
 * All natures programmed in the main series. Plus Neutral for Pokémon without defined natures.
 * See https://serebii.net/games/natures.shtml
 */
export type Nature = 'Adamant' | 'Neutral'
  | 'Hardy' /*| 'Lonely' | 'Brave' | 'Naughty' | 'Bold' */| 'Docile' /*| 'Relaxed'
  | 'Impish' | 'Lax' | 'Timid' | 'Hasty' */| 'Serious' /*| 'Jolly' | 'Naive'
  | 'Modest' | 'Mild' | 'Quiet' */| 'Bashful' /*| 'Rash' | 'Calm' | 'Gentle'
  | 'Sassy' | 'Careful' */| 'Quirky'

export const statAdjustment: Record<Nature, {buff?: Stat, nerf?: Stat}> = {
  Adamant: { buff: 'attack', nerf: 'spAttack' },
  Hardy: {},
  Docile: {},
  Serious: {},
  Bashful: {},
  Quirky: {},
  Neutral: {},
}

export const targetSelection: Record<Nature, TargetSelection> = {
  Adamant: (_, __, t) => t[0],
  Hardy: (_, __, t) => t[0],
  Docile: (_, __, t) => t[0],
  Serious: (_, __, t) => t[0],
  Bashful: (_, __, t) => t[0],
  Quirky: (_, __, t) => t[0],
  Neutral: (_, __, t) => t[0],
}

/**
 * Returns a selected move if the user is locked into a move.
 * @param caster Pokémon using move
 * @returns A Movepool entry if valid, undefined if not
 */
const getLockedInMove = (caster) => {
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
  if (getCondition(caster, 'Underground')) {
    return {...Movepool.Dig}
  }
  if (getCondition(caster, 'Underwater')) {
    return {...Movepool.Dive}
  }
  if (getCondition(caster, 'SkyDropping')) {
    return {...Movepool['Sky Drop']}
  }
  return undefined
}

/**
 * Gets the support move to use if that weather move is not already set.
 * @param supportMove Move potentially being used
 * @param field Current field conditions
 * @returns Move if reasonable, undefined if not
 */
const getWeatherChangeMove = (supportMove, field) => {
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
  return undefined
}

/**
 * Computes the net multiplier of all possible boosts and nerfs taking into
 * account caster held item and field specifics.
 * @param caster Pokémon using the move
 * @param field The field on which the move is being used
 * @param move The move itself being used
 * @returns The net multiplier
 */
const itemFieldModifier = (caster, field, move) => {
  return ((move.type === 'Fire' && field.weather.name === 'Heat Wave') ? 1.5 : 1) *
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
  ((move.type === 'Psychic' && caster.heldItemKey === 'twistedspoon') ? 1.2 : 1)
}

/**
 * Computes multiplier based on conditions on the target.
 * @param target Target being struck
 * @param mult Type-effectiveness multiplier
 * @param moveType Type of the move being used
 * @returns Multiplier of boosts
 */
const conditionsModifier = (target, mult, moveType) => {
  if (getCondition(target, 'Grounded') && moveType === 'Ground' && mult === 0) {
    // Can be hit by ground moves.
    return 1
  }
  if (getCondition(target, 'Float') && moveType === 'Ground') {
    return 0
  }
  if (getCondition(target, 'FloatUnintentional') && moveType === 'Ground') {
    return 0
  }
  return 1
}

/**
 * Calculate the average net power of a given move.
 * Takes into account accuracy.
 */
const getNetPower = (caster, target, field, move) => {
  const moveType = (() => {
    if (move.onGetType) return move.onGetType(caster, field, move)
    return move.type
  })()
  const {mult} = typeMultiplier(target, moveType)
  let stabMult = 1
  if (moveType === caster.type1 || moveType === caster.type2) {
    stabMult = 1.5
  }
  const accuracy = Math.min(move.accuracy, 1.01)
  const power = Math.min(move.power, 5)
  return mult * power * accuracy * stabMult
    * itemFieldModifier(caster, field, move) * conditionsModifier(target, mult, moveType)
}

/**
 * The move selection function that runs by default.
 * @param caster Caster using the move
 * @param target Target receiving the move
 * @param field Field on which move is executed
 * @param turnCount How many turns have elapsed
 * @param inTurnCount How many moves this Pokémon has used this turn (really only useful for raids)
 * @returns The move that the caster Pokémon will use.
 */
const defaultMoveSelection: MoveSelection = (caster, target, field, turnCount, inTurnCount) => {
  const damageMoves = caster.movepool
      .filter(m => !SupportMoves.includes(m.name as MoveId))
  const secondaryMoves = caster.movepool
      .filter(m => SupportMoves.includes(m.name as MoveId) && !m.recovery)
  const hasSupportMoves = secondaryMoves.length > 0
  const healingMoves = secondaryMoves.filter(x => x.recovery)
  const isRaidBoss = getCondition(caster, 'Raid')

  // Secondary move logic
  if (!isRaidBoss && hasSupportMoves && turnCount === 0 && inTurnCount === 0) {
    const supportMove = {...randomItem(secondaryMoves)} as Move
    const weatherMove = getWeatherChangeMove(supportMove, field)
    if (weatherMove) return weatherMove
  }

  // For Pokemon with recovery moves
  if (!isRaidBoss && hasSupportMoves && turnCount === 2 && inTurnCount === 0) {
    // Do it only on Turn #3
    // We should probably improve this determination in the future
    if (healingMoves.length) {
      return randomItem(healingMoves)
    }
  }

  // Raid move logic
  if (isRaidBoss && hasSupportMoves && !(turnCount % 3) && inTurnCount === 1) {
    // Use once every 3 turns in a second slot
    const supportMove = {...randomItem(secondaryMoves)} as Move
    const weatherMove = getWeatherChangeMove(supportMove, field)
    if (weatherMove) return weatherMove
  }

  // Locked-in moves
  const lockInMove = getLockedInMove(caster)
  if (lockInMove) return lockInMove

  // Default move logic: Get move with net highest power.
  let bestMove = caster.movepool[0]
  let bestMult = 0
  damageMoves.forEach(move => {
    const multUnderTest = getNetPower(caster, target, field, move)
    if (multUnderTest > bestMult) {
      bestMove = move
      bestMult = multUnderTest
    }
  })
  if (bestMult === 0) {
    // If all of a Pokémon's moves are not
    // available, provide some sort of default.
    return {...Movepool.Struggle}
  }
  return {...bestMove}
}

export const moveSelection: Record<Nature, MoveSelection> = {
  Adamant: defaultMoveSelection,
  Hardy: defaultMoveSelection,
  Docile: defaultMoveSelection,
  Serious: defaultMoveSelection,
  Bashful: defaultMoveSelection,
  Quirky: defaultMoveSelection,
  Neutral: defaultMoveSelection,
}
