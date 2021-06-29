import { Pokemon, Log, newLog, logDamage, Move } from "./types";
import { Type } from "../shared/pokemon/types";
import { WeatherType } from "../shared/locations-list";

const nop = () => { return { msg: [] }}

export interface WeatherEvent {
  name: string
  turnsActive: number
  weatherBall: Type
  onActivation:   (battlers: Pokemon[]) => Log
  onDeactivation: (battlers: Pokemon[]) => Log
  onCasterMove:   (caster: Pokemon, target: Pokemon, move: Move<unknown>) => Log
  onTurnEnd:      (battlers: Pokemon[]) => Log
}

type WeathersMapType = {[weather in WeatherType]: WeatherEvent}

export const Weathers: WeathersMapType = {
  Cloudy: {
    name: 'Cloudy',
    turnsActive: 0,
    weatherBall: 'Normal',
    onActivation: nop,
    onDeactivation: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  Sunny: {
    name: 'Sunny',
    turnsActive: 0,
    weatherBall: 'Normal',
    onActivation: nop,
    onDeactivation: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  "Diamond Dust": {
    // Same as hail in battle
    name: 'Hail',
    turnsActive: 0,
    weatherBall: 'Ice',
    onActivation: () => {
      return {
        msg: ['It has started to hail']
      }
    },
    onDeactivation: nop,
    onCasterMove: nop,
    onTurnEnd: (battlers) => {
      const log = newLog()
      battlers.forEach(battler => {
        // Take 1/16 damage each turn
        const fraction = battler['raidBoss'] ? 32 : 16
        if (battler.type1 !== 'Ice' && battler.type2 !== 'Ice') {
          log.add(`${battler.species} was hit by the hail`)
          log.push(logDamage(battler, battler.totalHp / fraction))
        }
      })
      return log
    }
  },
  Snow: {
    // Same as hail in battle
    name: 'Hail',
    turnsActive: 0,
    weatherBall: 'Ice',
    onActivation: () => {
      return {
        msg: ['It has started to hail']
      }
    },
    onDeactivation: nop,
    onCasterMove: nop,
    onTurnEnd: (battlers) => {
      const log = newLog()
      battlers.forEach(battler => {
        // Take 1/16 damage each turn
        const fraction = battler['raidBoss'] ? 32 : 16
        if (battler.type1 !== 'Ice' && battler.type2 !== 'Ice') {
          log.add(`${battler.species} was hit by the hail`)
          log.push(logDamage(battler, battler.totalHp / fraction))
        }
      })
      return log
    }
  },
  "Heat Wave": {
    name: 'Heat Wave',
    turnsActive: 0,
    weatherBall: 'Fire',
    onActivation: () => {
      return {
        msg: ['It is bright and sunny']
      }
    },
    onDeactivation: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Fire') {
        // Boost Fire power by 1.5x
        move.power *= 1.5
      } else if (move.type === 'Water') {
        // Weaken water power
        move.power /= 1.5
      }
      return nop()
    },
    onTurnEnd: nop
  },
  Rain: {
    name: 'Rain',
    turnsActive: 0,
    weatherBall: 'Water',
    onActivation: () => {
      return {
        msg: ['It has started to rain']
      }
    },
    onDeactivation: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Water') {
        move.power *= 1.5
      } else if (move.type === 'Fire') {
        move.power /= 1.5
      }
      return nop()
    },
    onTurnEnd: nop
  },
  Thunderstorm: {
    name: 'Rain',
    turnsActive: 0,
    weatherBall: 'Water',
    onActivation: () => {
      return {
        msg: ['It has started to rain']
      }
    },
    onDeactivation: nop,
    onCasterMove: (_, __, move) => {
      if (move.type === 'Water') {
        move.power *= 1.5
      } else if (move.type === 'Fire') {
        move.power /= 1.5
      }
      return nop()
    },
    onTurnEnd: nop
  },
  Sandstorm: {
    name: 'Sandstorm',
    turnsActive: 0,
    weatherBall: 'Rock',
    onActivation: (battlers) => {
      // battlers.forEach(battler => {
      //   if (battler.type1 === 'Rock' || battler.type2 === 'Rock') {
      //     // Boost SpDef
      //     battler.spDefense *= 1.5
      //   }
      // })
      return {
        msg: ['A sandstorm has started']
      }
    },
    onDeactivation: (battlers) => {
      // battlers.forEach(battler => {
      //   if (battler.type1 === 'Rock' || battler.type2 === 'Rock') {
      //     // Debuff
      //     battler.spDefense /= 1.5
      //   }
      // })
      return newLog()
    },
    onCasterMove: (_, target, move) => {
      if (target.type1 === 'Rock' || target.type2 === 'Rock') {
        // Boost SpDef by lowering the power of a move
        if (move.defenseKey === 'spDefense') {
          move.power /= 1.5
        }
      }
      return newLog()
    },
    onTurnEnd: (battlers) => {
      const log = newLog()
      battlers.forEach(battler => {
        // Take 1/16 damage each turn
        const fraction = battler['raidBoss'] ? 32 : 16
        const isBattlerGround = battler.type1 === 'Ground' || battler.type2 === 'Ground'
        const isBattlerRock = battler.type1 === 'Rock' || battler.type2 === 'Rock'
        const isBattlerSteel = battler.type1 === 'Steel' || battler.type2 === 'Steel'
        if (!isBattlerGround && !isBattlerRock && !isBattlerSteel) {
          log.add(`${battler.species} was hit by the sandstorm`)
          log.push(logDamage(battler, battler.totalHp / fraction))
        }
      })
      return log
    }
  },
  Fog: {
    name: 'Fog',
    turnsActive: 0,
    weatherBall: 'Normal',
    onActivation: () => {
      return { msg: ['A thick fog has rolled in'] }
    },
    onDeactivation: nop,
    onTurnEnd: nop,
    onCasterMove: (_, __, move) => {
      move.accuracy *= 0.6 // Lower accuracy
      return {msg:[]}
    }
  },
  // FIXME: Add effect eventually
  Windy: {
    name: 'Windy',
    turnsActive: 0,
    weatherBall: 'Normal',
    onActivation: nop,
    onDeactivation: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
}

export interface TerrainEvent {
  name: string
  turnsActive: number
  onActivation:   (caster: Pokemon, target: Pokemon) => Log
  onDeactivation: (caster: Pokemon, target: Pokemon) => Log
  onCasterMove:   (caster: Pokemon, target: Pokemon) => Log
  onTurnEnd:      (battlers: Pokemon[]) => Log
}

type TerrainsMapType = {[weather in WeatherType]?: TerrainEvent}

export const Terrains: TerrainsMapType = {
}
