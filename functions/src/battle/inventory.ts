import { Movepool, getCondition, APPLY_STATUS, APPLY_TEMP_STATUS, removeCondition, BUFF_STAT } from "./movepool"
import { logHeal, Item, Pokemon, newLog, logDamage, Stat, Move } from "./types"
import { StatusMap } from "./status"
import { Type } from "../shared/pokemon/types"
import { MoveId } from "../shared/type-move"
import { Badge } from "../shared/badge"
import * as P from '../shared/type-pokemon'
import {ItemId} from '../shared/type-item'
import { ITEMS } from "../shared/items-list"
import { turn, typeMultiplier } from "../battle-frontier-2"
import { randomItem } from "../utils"
import { typeMatchup } from "./matchup"

type Inventory = {
  [name in ItemId]?: Item
}

const nop = () => { return { msg: [] }}

// Sprites:
//   https://bulbapedia.bulbagarden.net/wiki/File:Bag_TM_Normal_Sprite.png
const itemTechnicalMachine = (move: MoveId) => {
  return {
    name: `TM ${move}`,
    onBattleStart: (caster: Pokemon) => {
      // Check for TM compatibility
      if (caster.moveTMs === undefined || !caster.moveTMs.includes(move)) {
        return {
          msg: [`${caster.species} cannot learn the move ${move}!`]
        }
      }

      if (Array.isArray(caster.movePrimary)) {
        // Prioritize this move
        caster.movePrimary = [Movepool[move], ...caster.movePrimary]
      } else {
        caster.movePrimary = [Movepool[move], caster.movePrimary]
      }
      return { msg: [`${caster.species} learned the move ${move}`] }
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  }
}

const itemTechnicalRecord = (move: MoveId) => {
  return {
    name: `TR ${move}`,
    onBattleStart: (caster: Pokemon) => {
      if (caster.moveTMs === undefined || !caster.moveTMs.includes(move)) {
        return {
          msg: [`${caster.species} cannot use the move ${move}!`]
        }
      }

      // Overwrite the move
      caster.movePrimary = Movepool[move]
      caster.moveSecondary = [Movepool[move]]
      APPLY_TEMP_STATUS(caster, StatusMap.Encore)
      return {
        msg: [`${caster.species} learned the move ${move}`]
      }
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  }
}

const boostType = (type: Type) => {
  return (_, __, move) => {
    if (move.type === type) move.power *= 1.2
    return { msg: [] }
  }
}

const gem = (type: Type) => {
  return (caster, __, move) => {
    if (move.type === type) {
      move.power *= 1.3
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return newLog().add(`The ${type} Gem boosted this move's power.`)
    }
    return { msg: [] }
  }
}

const arceusType = (type: Type) => {
  return (caster, _, __) => {
    if (caster.species === 'Arceus') {
      caster.type1 = type
    }
    return newLog()
  }
}

const nothing = () => {
  return {
    name: '',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: nop
  }
}

function halvingBerry(type: Type, name: string) {
  return (_, target, move) => {
    if (move.type === type) {
      move.power /= 2
      target.heldItemConsumed = true
      target.heldItemTotallyConsumed = true
      return {
        msg: [`The move's power was weakened with the ${name}`]
      }
    }
    return { msg: [] }
  }
}

function pinchBerry(stat: Stat, berry: string) {
  return (caster: Pokemon, consumed, field) => {
    const log = newLog()
    if (caster.currentHp / caster.totalHp < 0.25 && !consumed) {
      BUFF_STAT(caster, {
        caster,
        field,
        prefix: 'Your',
        targetPrefix: 'Opposing',
        move: Movepool.Acid, /* Placeholder */
        target: caster, /* Placeholder */
      }, stat, 1)
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      log.add(`${caster.species}'s ${stat} rose with the ${berry}`)
    }
    return log
  }
}

function removeStatus(msg: string) {
  return (caster: Pokemon) => {
    const log = newLog()
    if (caster.currentHp <= 0) return log
    if (caster.heldItemConsumed) return log
    if (caster.status && caster.status.name) { // Any status condition
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      if (caster.status.onDeactivation) {
        caster.status.onDeactivation(caster)
      }
      caster.status = undefined
      removeCondition(caster, 'PoisonBad')
      log.add(`${caster.species} ${msg}`)
    }
    return log
  }
}

export const Inventory: Inventory = {
  /* TYPE-BOOSTING ITEMS */
  blackbelt: {
    name: 'Black Belt',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Fighting')
  },
  blackglasses: {
    name: 'Black Glasses',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Dark')
  },
  charcoal: {
    name: 'Charcoal',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Fire')
  },
  dragonfang: {
    name: 'Dragon Fang',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Dragon')
  },
  hardstone: {
    name: 'Hard Stone',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Rock')
  },
  magnet: {
    name: 'Magnet',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Electric')
  },
  metalcoat: {
    name: 'Metal Coat',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Steel')
  },
  miracleseed: {
    name: 'Miracle Seed',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Grass')
  },
  mysticwater: {
    name: 'Mystic Water',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Water')
  },
  nevermeltice: {
    name: 'Never-Melt Ice',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Ice')
  },
  poisonbarb: {
    name: 'Poison Barb',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Poison')
  },
  sharpbeak: {
    name: 'Sharp Beak',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Flying')
  },
  silkscarf: {
    name: 'Silk Scarf',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Normal')
  },
  silverpowder: {
    name: 'Silver Powder',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Bug')
  },
  softsand: {
    name: 'Soft Sand',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Ground')
  },
  spelltag: {
    name: 'Spell Tag',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Ghost')
  },
  twistedspoon: {
    name: 'Twisted Spoon',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Psychic')
  },
  /* BERRIES */
  pomeg: {
    name: 'Pomeg Berry',
    onBattleStart: nop,
    onTargetMove:nop,
    onCasterMove: nop,
    onTurnEnd: nop
  },
  kelpsy: {
    name: 'Kelpsy Berry',
    onBattleStart: nop,
    onTargetMove:nop,
    onCasterMove: nop,
    onTurnEnd: nop
  },
  chilan: {
    name: 'Chilan Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Normal', 'Chilan Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  occa: {
    name: 'Occa Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Fire', 'Occa Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  passho: {
    name: 'Passho Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Water', 'Passho Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  wacan: {
    name: 'Wacan Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Electric', 'Wacan Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  rindo: {
    name: 'Rindo Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Grass', 'Rindo Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  yache: {
    name: 'Yache Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Ice', 'Yache Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  chople: {
    name: 'Chople Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Fighting', 'Chople Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  kebia: {
    name: 'Kebia Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Poison', 'Kebia Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  shuca: {
    name: 'Shuca Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Ground', 'Shuca Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  coba: {
    name: 'Coba Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Flying', 'Coba Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  payapa: {
    name: 'Payapa Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Psychic', 'Payapa Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  tanga: {
    name: 'Tanga Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Bug', 'Tanga Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  charti: {
    name: 'Charti Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Rock', 'Charti Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  kasib: {
    name: 'Kasib Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Ghost', 'Kasib Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  haban: {
    name: 'Haban Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Dragon', 'Haban Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  colbur: {
    name: 'Colbur Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Dark', 'Colbur Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  babiri: {
    name: 'Babiri Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Steel', 'Babiri Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  liechi: {
    name: 'Liechi Berry',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: pinchBerry('attack', 'Liechi Berry'),
  },
  ganlon: {
    name: 'Ganlon Berry',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: pinchBerry('defense', 'Ganlon Berry'),
  },
  salac: {
    name: 'Salac Berry',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: pinchBerry('speed', 'Salac Berry'),
  },
  petaya: {
    name: 'Petaya Berry',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: pinchBerry('spAttack', 'Petaya Berry'),
  },
  apicot: {
    name: 'Apicot Berry',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: pinchBerry('spDefense', 'Apicot Berry'),
  },
  roseli: {
    name: 'Roseli Berry',
    onBattleStart: nop,
    onTargetMove: halvingBerry('Fairy', 'Roseli Berry'),
    onCasterMove: nop,
    onTurnEnd: nop
  },
  jaboca: {
    name: 'Jaboca Berry',
    onBattleStart: nop,
    onTargetMove: (caster, target, move, _) => {
      const log = newLog()
      if (move.attackKey === 'attack') {
        log.add(`${target.species}'s ${target.heldItem!.name} activated`)
        log.add(`${caster.species} took damage`)
        if (getCondition(caster, 'Raid')) {
          log.push(logDamage(caster, caster.totalHp/32))
        } else {
          log.push(logDamage(caster, caster.totalHp/8))
        }
        target.heldItemConsumed = true
        target.heldItemTotallyConsumed = true
      }
      return log
    },
    onCasterMove: nop,
    onTurnEnd: nop
  },
  rowap: {
    name: 'Rowap Berry',
    onBattleStart: nop,
    onTargetMove: (caster, target, move, _) => {
      const log = newLog()
      if (move.attackKey === 'spAttack') {
        log.add(`${target.species}'s ${target.heldItem!.name} activated`)
        log.add(`${caster.species} took damage`)
        if (getCondition(caster, 'Raid')) {
          log.push(logDamage(caster, caster.totalHp/32))
        } else {
          log.push(logDamage(caster, caster.totalHp/8))
        }
        target.heldItemConsumed = true
        target.heldItemTotallyConsumed = true
      }
      return log
    },
    onCasterMove: nop,
    onTurnEnd: nop
  },
  lansat: {
    name: 'Lansat Berry',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: (caster: Pokemon, consumed) => {
      // Boost crit-hit in pinch
      if (caster.currentHp / caster.totalHp < 0.25 && !consumed) {
        APPLY_TEMP_STATUS(caster, StatusMap['Energized'])
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        return {
          msg: [`${caster.species}'s became fired up with the Lansat Berry`]
        }
      }
      return { msg: [] }
    },
  },
  starf: {
    name: 'Starf Berry',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: (caster: Pokemon, consumed) => {
      // Boost random stat in pinch
      if (caster.currentHp / caster.totalHp < 0.25 && !consumed) {
        const stat = randomItem(['attack', 'defense', 'spAttack', 'spDefense', 'speed'])
        caster.statBuffs[stat]++
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        return {
          msg: [`${caster.species}'s ${stat} rose with the Starf Berry`]
        }
      }
      return { msg: [] }
    },
  },
  enigma: {
    name: 'Enigma Berry',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onAfterTargetMove: (_, target: Pokemon, move: Move<unknown>, consumed: boolean, __) => {
      const typeEffective = typeMultiplier(target, move.type)
      const log = newLog()
      if (typeEffective.mult > 1 && !consumed) {
        log.push(logHeal(target, target.totalHp / 4))
        log.add(`${target.species} healed damage with the Enigma Berry`)
        target.heldItemConsumed = true
        target.heldItemTotallyConsumed = true
      }
      return log
    },
    onTurnEnd: nop,
  },
  micle: {
    name: 'Micle Berry',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: (caster: Pokemon, consumed) => {
      // Replicate Starf Berry, as Accuracy does not exist
      // Boost random stat in pinch
      if (caster.currentHp / caster.totalHp < 0.25 && !consumed) {
        const stat = randomItem(['attack', 'defense', 'spAttack', 'spDefense', 'speed'])
        caster.statBuffs[stat]++
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        return {
          msg: [`${caster.species}'s ${stat} rose with the Micle Berry`]
        }
      }
      return { msg: [] }
    },
  },
  cutsap: {
    name: 'Cutsap Berry',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: (caster: Pokemon, consumed) => {
      if (caster.currentHp / caster.totalHp < 0.25 && !consumed) {
        APPLY_TEMP_STATUS(caster, {...StatusMap['Quick']})
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        return {
          msg: [`${caster.species}'s priority rose with the Cutsap Berry`]
        }
      }
      return { msg: [] }
    },
  },
  oran: {
    name: 'Oran Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.currentHp / caster.totalHp > 0.5) return { msg: [] }
      const log = logHeal(caster, 10)
      log.add(`${caster.species} ate an Oran Berry. It recovered some health.`)
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return log
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  aspear: {
    name: 'Aspear Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status && caster.status.name === 'Frozen') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        return {
          msg: [`${caster.species} ate an Aspear Berry. It thawed out.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  rawst: {
    name: 'Rawst Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status && caster.status.name === 'Burn') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status.onDeactivation!(caster)
        caster.status = undefined
        return {
          msg: [`${caster.species} ate a Rawst Berry. Its burn went away.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  chesto: {
    name: 'Chesto Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status && caster.status.name === 'Asleep') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        return {
          msg: [`${caster.species} ate a Chesto Berry. It woke up.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  lum: {
    name: 'Lum Berry',
    onTurnEnd: removeStatus('ate a Lum Berry. It recovered.'),
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  cheri: {
    name: 'Cheri Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status && caster.status.name === 'Paralyzed') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status.onDeactivation!(caster)
        caster.status = undefined
        return {
          msg: [`${caster.species} ate a Cheri Berry. The paralysis faded away.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  pecha: {
    name: 'Pecha Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status && caster.status.name === 'Poison') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        removeCondition(caster, 'PoisonBad') // Remove toxic if applicable.
        return {
          msg: [`${caster.species} ate a Pecha Berry. The poison dissolved.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  persim: {
    name: 'Persim Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      const confusion = getCondition(caster, 'Confusion')
      if (confusion) {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        removeCondition(caster, 'Confusion')
        return {
          msg: [`${caster.species} ate a Persim Berry. It's no longer confused.`]
        }
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  sitrus: {
    name: 'Sitrus Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.currentHp / caster.totalHp > 0.5) return { msg: [] }
      const log = logHeal(caster, caster.totalHp / 4)
      log.add(`${caster.species} ate a Sitrus Berry. It recovered some health.`)
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return log
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  figy: {
    name:'Figy Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.currentHp / caster.totalHp > 0.5) return { msg: [] }
      const log = logHeal(caster, caster.totalHp / 3)
      log.add(`${caster.species} ate a Figy Berry. It recovered some health.`)
      log.push(APPLY_TEMP_STATUS(caster, StatusMap.Confusion,
          `${caster.species} became confused.`))
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return log
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  /* OTHER HELD ITEMS */
  amuletcoin: {
    name: 'Amulet Coin',
    onTargetMove: nop,
    onBattleStart: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  brightpowder: {
    name: 'Bright Powder',
    onTargetMove: (_, __, move) => {
      move.accuracy -= 0.1 // Remove 10% from accuracy
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  focusband: {
    name: 'Focus Band',
    onAfterTargetMove: (caster, _) => {
      // If the wielder of the item is about to faint, there is
      // a 20% chance the focus band activates and the Pokémon
      // survives with 1 hp
      if (!caster.fainted && caster.currentHp <= 0 && Math.random() < 0.2) {
        caster.currentHp = 1
        return {
          msg: [`${caster.species} held on with the Focus Band!`]
        }
      }
      return { msg: [] }
    },
    onTurnEnd: nop,
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  kingsrock: {
    name: 'King\'s Rock',
    onCasterMove: (_, target) => {
      if (Math.random() < 0.1) {
        // Activate flinch
        APPLY_TEMP_STATUS(target, StatusMap.Flinch)
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  leek: {
    name: 'Leek',
    onCasterMove: (caster, _, move) => {
      // Boosts critical-hit ratio for these birds
      if (caster.species === `Farfetch'd` ||
          caster.species === `Sirfetch'd`) {
            move.criticalHit *= 3
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop
  },
  leftovers: {
    name: 'Leftovers',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.currentHp === caster.totalHp) return { msg: [] }
      const log = logHeal(caster, caster.totalHp / 16)
      log.add(`${caster.species} restored some health with leftovers`)
      return log
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
  },
  lifeorb: {
    name: 'Life Orb',
    onCasterMove: (caster, _, move) => {
      if (getCondition(caster, 'Raid')) return newLog()
      move.power *= 1.3
      return logDamage(caster, caster.totalHp / 10)
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  lightball: {
    name: 'Light Ball',
    onBattleStart: (caster) => {
      // Boost Pikachu's attacks
      if (caster.species === 'Pikachu') {
        caster.attack *= 2
        caster.spAttack *= 2
      }
      return { msg: [] }
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop
  },
  luckypunch: {
    name: 'Lucky Punch',
    onCasterMove: (caster, _, move) => {
      if (caster.species === 'Chansey') {
        // Doubles Chansey's critical-hit ratio
        move.criticalHit *= 3
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  metalpowder: {
    name: 'Metal Powder',
    onBattleStart: (caster) => {
      // Boost Ditto's defenses
      if (caster.species === 'Ditto') {
        caster.defense *= 1.5
        caster.spDefense *= 1.5
      }
      return { msg: [] }
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop
  },
  scopelens: {
    name: 'Scope Lens',
    onBattleStart: nop,
    onCasterMove: (_, __, move) => {
      move.criticalHit *= 2
      return { msg: [] }
    },
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  thickclub: {
    name: 'Thick Club',
    onBattleStart: (caster) => {
      // Doubles attack stat of Cubone and Marowak
      if (caster.species === 'Cubone' ||
          caster.species === 'Marowak') {
            caster.attack *= 2
      }
      return { msg: [] }
    },
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  quickclaw: {
    name: 'Quick Claw',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  shellbell: {
    name: 'Shell Bell',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
    onAfterCasterMove: (caster, __, ___, ____, damage: number) => {
      return logHeal(caster, damage / 8)
    }
  },
  souldew: {
    name: 'Soul Dew',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: (caster, _, move) => {
      // Increases Psychic/Dragon type moves
      if (caster.species === 'Latias' || caster.species === 'Latios') {
        if (move.type === 'Dragon' || move.type === 'Psychic') {
          move.power *= 1.2
        }
      }
      return {msg: []}
    },
    onTurnEnd: nop,
  },
  /** Held items, RSE */
  seaincense: {
    name: 'Sea Incense',
    onCasterMove: boostType('Water'),
    onTargetMove: nop,
    onBattleStart: nop,
    onTurnEnd: nop
  },
  laxincense: {
    // Same as Brightpowder
    name: 'Lax Incense',
    onTargetMove: (_, __, move) => {
      move.accuracy -= 0.1 // Remove 10% from accuracy
      return { msg: [] }
    },
    onBattleStart: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  deepseatooth: {
    name: 'Deep Sea Tooth',
    onBattleStart: (caster) => {
      // Doubles spattack stat of Clamperl
      if (Badge.toSimpleString(caster.badge) === P.Clamperl) {
        caster.spAttack *= 2
      }
      return { msg: [] }
    },
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  deepseascale: {
    name: 'Deep Sea Scale',
    onBattleStart: (caster) => {
      // Doubles spdef stat of Clamperl
      if (Badge.toSimpleString(caster.badge) === P.Clamperl) {
        caster.spDefense *= 2
      }
      return { msg: [] }
    },
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  /** Held items, DPPt */
  rockincense: {
    name: 'Rock Incense',
    onCasterMove: boostType('Rock'),
    onTargetMove: nop,
    onBattleStart: nop,
    onTurnEnd: nop
  },
  oddincense: {
    name: 'Odd Incense',
    onCasterMove: boostType('Psychic'),
    onTargetMove: nop,
    onBattleStart: nop,
    onTurnEnd: nop
  },
  fullincense: {
    name: 'Full Incense',
    onTargetMove: nop,
    onBattleStart: (caster) => {
      // Should make the caster last in the priority tier
      // But let's just cut the speed to be simpler
      caster.speed /= 2 
      return nop()
    },
    onCasterMove: nop,
    onTurnEnd: nop,
  },
  roseincense: {
    name: 'Rose Incense',
    onCasterMove: boostType('Grass'),
    onTargetMove: nop,
    onBattleStart: nop,
    onTurnEnd: nop
  },
  waveincense: {
    name: 'Wave Incense',
    onCasterMove: boostType('Water'),
    onTargetMove: nop,
    onBattleStart: nop,
    onTurnEnd: nop
  },
  razorfang: {
    name: 'Razor Fang',
    onCasterMove: (_, target) => {
      if (Math.random() < 0.1) {
        // Activate flinch
        APPLY_TEMP_STATUS(target, StatusMap.Flinch)
      }
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  razorclaw: {
    name: 'Razor Claw',
    onCasterMove: (_, __, move) => {
      move.criticalHit *= 2
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop
  },
  widelens: {
    name: 'Wide Lens',
    onCasterMove: (_, __, move) => {
      move.accuracy *= 1.1
      return { msg: [] }
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop
  },
  pewtercrunchies: {
    name: 'Pewter Crunchies',
    onTurnEnd: removeStatus('ate Pewter Crunchies. It recovered.'),
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  ragecandybar: {
    name: 'Rage Candy Bar',
    onTurnEnd: removeStatus('ate a Rage Candy Bar. It recovered.'),
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  lavacookie: {
    name: 'Lava Cookie',
    onTurnEnd: removeStatus('ate a Lava Cookie. It recovered.'),
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  oldgateau: {
    name: 'Old Gateau',
    onTurnEnd: removeStatus(`ate an Old Gateau. It recovered.`),
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  casteliacone: {
    name: 'Castelia Cone',
    onTurnEnd: removeStatus(`ate a Castelia Cone. It recovered.`),
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
  },
  choiceband: {
    name: 'Choice Band',
    onBattleStart: (caster) => {
      if (Array.isArray(caster.movePrimary)) {
        if (caster.movePrimary.length > 1) {
          caster.movePrimary.splice(1, caster.movePrimary.length - 1)
          caster.attack *= 1.5
        }
      }
      return newLog()
      // It would not be fair to boost attack if there was only one usable move
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  choicespecs: {
    name: 'Choice Specs',
    onBattleStart: (caster) => {
      if (Array.isArray(caster.movePrimary)) {
        if (caster.movePrimary.length > 1) {
          caster.movePrimary.splice(1, caster.movePrimary.length - 1)
          caster.spAttack *= 1.5
        }
      }
      return newLog()
      // It would not be fair to boost if there was only one usable move
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  choicescarf: {
    name: 'Choice Scarf',
    onBattleStart: (caster) => {
      if (Array.isArray(caster.movePrimary)) {
        if (caster.movePrimary.length > 1) {
          caster.movePrimary.splice(1, caster.movePrimary.length - 1)
          caster.speed *= 1.5
        }
      }
      return newLog()
      // It would not be fair to boost if there was only one usable move
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  expertbelt: {
    name: 'Expert Belt',
    onCasterMove: (caster, target, move) => {
      const typeEffective = typeMultiplier(target, move.type)
      if (typeEffective.mult > 1) {
        move.power *= 1.2
      }
      return newLog()
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  blacksludge: {
    name: 'Black Sludge',
    onTurnEnd: (caster) => {
      const divisor = (() => {
        if (getCondition(caster, 'Raid')) {
          return 32
        }
        return 16
      })()
      if (caster.type1 === 'Poison' || caster.type2 === 'Poison') {
        return logHeal(caster, caster.totalHp / divisor)
      }
      return logDamage(caster, caster.totalHp / divisor)
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
  },
  flameorb: {
    name: 'Flame Orb',
    onTurnEnd: (caster) => {
      if (caster.type1 === 'Fire' || caster.type2 === 'Fire') {
        return newLog()
      }
      if (!caster.status) {
        return APPLY_STATUS(caster, StatusMap.Burn, `${caster.species} burned themselves!`)
      }
      return newLog()
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
  },
  toxicorb: {
    name: 'Toxic Orb',
    onTurnEnd: (caster) => {
      if (caster.type1 === 'Poison' || caster.type1 === 'Steel' ||
          caster.type2 === 'Poison' || caster.type2 === 'Steel') {
            return newLog()
      }
      if (!caster.status) {
        return APPLY_STATUS(caster, StatusMap.Poison, `${caster.species} poisoned themselves!`)
      }
      return newLog()
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
  },
  metronome: {
    name: 'Metronome',
    onBattleStart: (caster) => {
      if (Array.isArray(caster.movePrimary)) {
        if (caster.movePrimary.length > 1) {
          caster.movePrimary.splice(1, caster.movePrimary.length - 1)
        } else {
          caster.heldItemConsumed = true
        }
      } else {
        caster.heldItemConsumed = true
      }
      return newLog()
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: (caster) => {
      if (getCondition(caster, 'Switcherooed')) return newLog()
      caster.attack *= 1.1
      caster.spAttack *= 1.1
      return newLog()
    },
  },
  stickybarb: {
    name: 'Sticky barb',
    onTurnEnd: (caster) => {
      return logDamage(caster, caster.totalHp / 8)
    },
    onBattleStart: nop,
    onTargetMove: (caster, target, move) => {
      const log = newLog()
      if (move.contact) {
        log.push(logDamage(caster, caster.totalHp / 8))
      }
      if (!caster.heldItem) {
        caster.heldItem = target.heldItem
        target.heldItem = undefined
        log.add(`The sticky barb detached from ${target.species} and clung to ${caster.species}.`)
      }
      return log
    },
    onCasterMove: nop,
  },
  adamantorb: {
    name: 'Adamant Orb',
    onCasterMove: (caster, _, move) => {
      if (caster.species === 'Dialga') {
        if (move.type === 'Steel' || move.type === 'Dragon') {
          move.power *= 1.2
        }
      }
      return newLog()
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  griseousorb: {
    name: 'Griseous Orb',
    onCasterMove: (caster, _, move) => {
      if (caster.species === 'Girantina') {
        if (move.type === 'Ghost' || move.type === 'Dragon') {
          move.power *= 1.2
        }
      }
      return newLog()
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  lustrousorb: {
    name: 'Lustrous Orb',
    onCasterMove: (caster, _, move) => {
      if (caster.species === 'Palkia') {
        if (move.type === 'Water' || move.type === 'Dragon') {
          move.power *= 1.2
        }
      }
      return newLog()
    },
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  insectplate: {
    name: 'Insect Plate',
    onBattleStart: arceusType('Bug'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Bug')
  },
  dreadplate: {
    name: 'Dread Plate',
    onBattleStart: arceusType('Dark'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Dark')
  },
  dracoplate: {
    name: 'Draco Plate',
    onBattleStart: arceusType('Dragon'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Dragon')
  },
  earthplate: {
    name: 'Earth Plate',
    onBattleStart: arceusType('Ground'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Ground')
  },
  fistplate: {
    name: 'Fist Plate',
    onBattleStart: arceusType('Fighting'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Fighting')
  },
  flameplate: {
    name: 'Flame Plate',
    onBattleStart: arceusType('Fire'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Fire')
  },
  icicleplate: {
    name: 'Icicle Plate',
    onBattleStart: arceusType('Ice'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Ice')
  },
  ironplate: {
    name: 'Iron Plate',
    onBattleStart: arceusType('Steel'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Steel')
  },
  meadowplate: {
    name: 'Meadow Plate',
    onBattleStart: arceusType('Grass'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Grass')
  },
  mindplate: {
    name: 'Mind Plate',
    onBattleStart: arceusType('Psychic'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Psychic')
  },
  pixieplate: {
    name: 'Pixie Plate',
    onBattleStart: arceusType('Fairy'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Fairy')
  },
  skyplate: {
    name: 'Sky Plate',
    onBattleStart: arceusType('Flying'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Flying')
  },
  splashplate: {
    name: 'Splash Plate',
    onBattleStart: arceusType('Water'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Water')
  },
  spookyplate: {
    name: 'Spooky Plate',
    onBattleStart: arceusType('Ghost'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Ghost')
  },
  stoneplate: {
    name: 'Stone Plate',
    onBattleStart: arceusType('Rock'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Rock')
  },
  toxicplate: {
    name: 'Toxic Plate',
    onBattleStart: arceusType('Poison'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Poison')
  },
  zapplate: {
    name: 'Zap Plate',
    onBattleStart: arceusType('Electric'),
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: boostType('Electric')
  },
  airballoon: {
    name: 'Air Balloon',
    onBattleStart: (caster) => {
      return newLog()
        .push(APPLY_TEMP_STATUS(caster, {...StatusMap['Float']}))
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onAfterTargetMove: (caster) => {
      if (caster.heldItemConsumed) return newLog()
      removeCondition(caster, 'Float')
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return newLog()
        .add(`${caster.species}'s balloon popped!`)
    },
    onTurnEnd: nop,
  },
  healthwing: {
    name: 'Health Wing',
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: (caster) => {
      if (caster.heldItemConsumed) return newLog()
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      // Heals (up to) 12.5% at end of first turn
      return newLog()
        .add!(`${caster.species} ate a feather. It's health improved.`)
        .push!(logHeal(caster, caster.totalHp / 8))
    },
  },
  musclewing: {
    name: 'Muscle Wing',
    onBattleStart: (caster) => {
      // Boosts one stat level
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      caster.statBuffs.attack++
      return newLog()
        .add(`${caster.species} ate a feather. Its attack improved.`)
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  resistwing: {
    name: 'Resist Wing',
    onBattleStart: (caster) => {
      // Boosts one stat level
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      caster.statBuffs.defense++
      return newLog()
        .add(`${caster.species} ate a feather. Its defense improved.`)
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  geniuswing: {
    name: 'Genius Wing',
    onBattleStart: (caster) => {
      // Boosts one stat level
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      caster.statBuffs.spAttack++
      return newLog()
        .add(`${caster.species} ate a feather. Its special attack improved.`)
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  cleverwing: {
    name: 'Clever Wing',
    onBattleStart: (caster) => {
      // Boosts one stat level
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      caster.statBuffs.spDefense++
      return newLog()
        .add(`${caster.species} ate a feather. Its special defense improved.`)
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  swiftwing: {
    name: 'Swift Wing',
    onBattleStart: (caster) => {
      // Boosts one stat level
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      caster.statBuffs.speed++
      return newLog()
        .add(`${caster.species} ate a feather. Its speed improved.`)
    },
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  },
  absorbbulb: {
    name: 'Absorb Bulb',
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onAfterTargetMove: (caster, _, move) => {
      const log = newLog()
      if (caster.heldItemConsumed) return log
      if (move.type !== 'Water') return log
      caster.statBuffs.spAttack++
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return log
        .add(`${caster.species}'s bulb took the attack. Their special attack rose.`)
    }
  },
  cellbattery: {
    name: 'Cell Battery',
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onAfterTargetMove: (caster, _, move) => {
      const log = newLog()
      if (caster.heldItemConsumed) return log
      if (move.type !== 'Electric') return log
      caster.statBuffs.attack++
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return log
        .add(`${caster.species}'s battery took the attack. Their attack rose.`)
    }
  },
  rockyhelmet: {
    name: 'Rocky Helmet',
    onBattleStart: nop,
    onTargetMove: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
    onAfterCasterMove: nop,
    onAfterTargetMove: (caster, _, move) => {
      const log = newLog()
      if (!move.contact) return log
      const dmg = (() => {
        if (getCondition(caster, 'Raid')) {
          return 128
        }
        return 16
      })()
      log.add(`${caster.species} collided with a rocky helmet`)
      log.push(logDamage(caster, caster.totalHp/dmg))
      return log
    },
  },
  ringtarget: {
    name: 'Ring Target',
    onBattleStart: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
    onTargetMove: (caster, _, move) => {
      if (caster.heldItemConsumed) return newLog()

      let mult = typeMatchup[move.type][caster.type1]
      if (caster.type2) {
        mult *= typeMatchup[move.type][caster.type2]
      }
      if (mult === 0) {
        move.type = 'Status' // Make it hit neutrally.
      }
      return newLog()
    }
  },
  bindingband: {
    name: 'Binding Band',
    onBattleStart: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  eviolite: {
    name: 'Eviolite',
    onBattleStart: nop,
    onCasterMove: nop,
    onTurnEnd: nop,
    onTargetMove: (caster, _, move) => {
      if (caster.levelTo) {
        move.power /= 1.5
      }
      return newLog()
    }
  },
  fightinggem: {
    name: 'Fighting Gem',
    onBattleStart: nop,
    onCasterMove: gem('Fighting'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  darkgem: {
    name: 'Dark Gem',
    onBattleStart: nop,
    onCasterMove: gem('Dark'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  dragongem: {
    name: 'Dragon Gem',
    onBattleStart: nop,
    onCasterMove: gem('Dragon'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  rockgem: {
    name: 'Rock Gem',
    onBattleStart: nop,
    onCasterMove: gem('Rock'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  grassgem: {
    name: 'Grass Gem',
    onBattleStart: nop,
    onCasterMove: gem('Grass'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  watergem: {
    name: 'Water Gem',
    onBattleStart: nop,
    onCasterMove: gem('Water'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  icegem: {
    name: 'Ice Gem',
    onBattleStart: nop,
    onCasterMove: gem('Ice'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  groundgem: {
    name: 'Ground Gem',
    onBattleStart: nop,
    onCasterMove: gem('Ground'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  normalgem: {
    name: 'Normal Gem',
    onBattleStart: nop,
    onCasterMove: gem('Normal'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  buggem: {
    name: 'Bug Gem',
    onBattleStart: nop,
    onCasterMove: gem('Bug'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  ghostgem: {
    name: 'Ghost Gem',
    onBattleStart: nop,
    onCasterMove: gem('Ghost'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  firegem: {
    name: 'Fire Gem',
    onBattleStart: nop,
    onCasterMove: gem('Fire'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  electricgem: {
    name: 'Electric Gem',
    onBattleStart: nop,
    onCasterMove: gem('Electric'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  poisongem: {
    name: 'Poison Gem',
    onBattleStart: nop,
    onCasterMove: gem('Poison'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  flyinggem: {
    name: 'Flying Gem',
    onBattleStart: nop,
    onCasterMove: gem('Flying'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  psychicgem: {
    name: 'Psychic Gem',
    onBattleStart: nop,
    onCasterMove: gem('Psychic'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  fairygem: {
    name: 'Fairy Gem',
    onBattleStart: nop,
    onCasterMove: gem('Fairy'),
    onTurnEnd: nop,
    onTargetMove: nop,
  },
  mentalherb: {
    name: 'Mental Herb',
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: (caster) => {
      const log = newLog()
      if (getCondition(caster, 'Infatuated')) {
        log.add(`${caster.species} used its Mental Herb`)
        removeCondition(caster, 'Infatuated')
      }
      return log
    }
  },
  whiteherb: {
    name: 'White Herb',
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: (caster) => {
      const log = newLog()
      let consume = false
      if (caster.statBuffs.attack < 0) {
        consume = true
        caster.statBuffs.attack = 0
      }
      if (caster.statBuffs.defense < 0) {
        consume = true
        caster.statBuffs.defense = 0
      }
      if (caster.statBuffs.spAttack < 0) {
        consume = true
        caster.statBuffs.spAttack = 0
      }
      if (caster.statBuffs.spDefense < 0) {
        consume = true
        caster.statBuffs.spDefense = 0
      }
      if (caster.statBuffs.speed < 0) {
        consume = true
        caster.statBuffs.speed = 0
      }
      if (consume) {
        log.add(`${caster.species} returned its stats to normal`)
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
      }
      return log
    }
  },
  powerherb: {
    name: 'Power Herb',
    onBattleStart: nop,
    onCasterMove: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
  }
}

// Add in all TM/TRs
Object.entries(ITEMS).forEach(([key, item]) => {
  if (item.category === 'tms') {
    Inventory[key] = itemTechnicalMachine(key.substring(3) as MoveId)
  }
  if (item.category === 'trs') {
    Inventory[key] = itemTechnicalRecord(key.substring(3) as MoveId)
  }
})
