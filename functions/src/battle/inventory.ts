import { Movepool, getCondition, APPLY_STATUS, APPLY_TEMP_STATUS, removeCondition, BUFF_STAT } from "./movepool"
import { logHeal, Item, Pokemon, newLog, logDamage, Stat, Move } from "./types"
import { StatusMap } from "./status"
import { Type } from "../shared/pokemon/types"
import { MoveId } from "../shared/type-move"
import { Badge } from "../shared/badge2"
import * as P from '../shared/type-pokemon'
import {ItemId} from '../shared/type-item'
import { ITEMS } from "../shared/items-list"
import { typeMultiplier } from "../battle-frontier-2"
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
    onCasterMove: boostType('Fighting')
  },
  blackglasses: {
    name: 'Black Glasses',
    onCasterMove: boostType('Dark')
  },
  charcoal: {
    name: 'Charcoal',
    onCasterMove: boostType('Fire')
  },
  dragonfang: {
    name: 'Dragon Fang',
    onCasterMove: boostType('Dragon')
  },
  hardstone: {
    name: 'Hard Stone',
    onCasterMove: boostType('Rock')
  },
  magnet: {
    name: 'Magnet',
    onCasterMove: boostType('Electric')
  },
  metalcoat: {
    name: 'Metal Coat',
    onCasterMove: boostType('Steel')
  },
  miracleseed: {
    name: 'Miracle Seed',
    onCasterMove: boostType('Grass')
  },
  mysticwater: {
    name: 'Mystic Water',
    onCasterMove: boostType('Water')
  },
  nevermeltice: {
    name: 'Never-Melt Ice',
    onCasterMove: boostType('Ice')
  },
  poisonbarb: {
    name: 'Poison Barb',
    onCasterMove: boostType('Poison')
  },
  sharpbeak: {
    name: 'Sharp Beak',
    onCasterMove: boostType('Flying')
  },
  silkscarf: {
    name: 'Silk Scarf',
    onCasterMove: boostType('Normal')
  },
  silverpowder: {
    name: 'Silver Powder',
    onCasterMove: boostType('Bug')
  },
  softsand: {
    name: 'Soft Sand',
    onCasterMove: boostType('Ground')
  },
  spelltag: {
    name: 'Spell Tag',
    onCasterMove: boostType('Ghost')
  },
  twistedspoon: {
    name: 'Twisted Spoon',
    onCasterMove: boostType('Psychic')
  },
  /* BERRIES */
  pomeg: {
    name: 'Pomeg Berry',
  },
  kelpsy: {
    name: 'Kelpsy Berry',
  },
  chilan: {
    name: 'Chilan Berry',
    onTargetMove: halvingBerry('Normal', 'Chilan Berry'),
  },
  occa: {
    name: 'Occa Berry',
    onTargetMove: halvingBerry('Fire', 'Occa Berry'),
  },
  passho: {
    name: 'Passho Berry',
    onTargetMove: halvingBerry('Water', 'Passho Berry'),
  },
  wacan: {
    name: 'Wacan Berry',
    onTargetMove: halvingBerry('Electric', 'Wacan Berry'),
  },
  rindo: {
    name: 'Rindo Berry',
    onTargetMove: halvingBerry('Grass', 'Rindo Berry'),
  },
  yache: {
    name: 'Yache Berry',
    onTargetMove: halvingBerry('Ice', 'Yache Berry'),
  },
  chople: {
    name: 'Chople Berry',
    onTargetMove: halvingBerry('Fighting', 'Chople Berry'),
  },
  kebia: {
    name: 'Kebia Berry',
    onTargetMove: halvingBerry('Poison', 'Kebia Berry'),
  },
  shuca: {
    name: 'Shuca Berry',
    onTargetMove: halvingBerry('Ground', 'Shuca Berry'),
  },
  coba: {
    name: 'Coba Berry',
    onTargetMove: halvingBerry('Flying', 'Coba Berry'),
  },
  payapa: {
    name: 'Payapa Berry',
    onTargetMove: halvingBerry('Psychic', 'Payapa Berry'),
  },
  tanga: {
    name: 'Tanga Berry',
    onTargetMove: halvingBerry('Bug', 'Tanga Berry'),
  },
  charti: {
    name: 'Charti Berry',
    onTargetMove: halvingBerry('Rock', 'Charti Berry'),
  },
  kasib: {
    name: 'Kasib Berry',
    onTargetMove: halvingBerry('Ghost', 'Kasib Berry'),
  },
  haban: {
    name: 'Haban Berry',
    onTargetMove: halvingBerry('Dragon', 'Haban Berry'),
  },
  colbur: {
    name: 'Colbur Berry',
    onTargetMove: halvingBerry('Dark', 'Colbur Berry'),
  },
  babiri: {
    name: 'Babiri Berry',
    onTargetMove: halvingBerry('Steel', 'Babiri Berry'),
  },
  liechi: {
    name: 'Liechi Berry',
    onTurnEnd: pinchBerry('attack', 'Liechi Berry'),
  },
  ganlon: {
    name: 'Ganlon Berry',
    onTurnEnd: pinchBerry('defense', 'Ganlon Berry'),
  },
  salac: {
    name: 'Salac Berry',
    onTurnEnd: pinchBerry('speed', 'Salac Berry'),
  },
  petaya: {
    name: 'Petaya Berry',
    onTurnEnd: pinchBerry('spAttack', 'Petaya Berry'),
  },
  apicot: {
    name: 'Apicot Berry',
    onTurnEnd: pinchBerry('spDefense', 'Apicot Berry'),
  },
  roseli: {
    name: 'Roseli Berry',
    onTargetMove: halvingBerry('Fairy', 'Roseli Berry'),
  },
  jaboca: {
    name: 'Jaboca Berry',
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
  },
  rowap: {
    name: 'Rowap Berry',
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
  },
  lansat: {
    name: 'Lansat Berry',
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
  },
  micle: {
    name: 'Micle Berry',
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
  },
  lum: {
    name: 'Lum Berry',
    onTurnEnd: removeStatus('ate a Lum Berry. It recovered.'),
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
  },
  /* OTHER HELD ITEMS */
  amuletcoin: {
    name: 'Amulet Coin',
  },
  brightpowder: {
    name: 'Bright Powder',
    onTargetMove: (_, __, move) => {
      move.accuracy -= 0.1 // Remove 10% from accuracy
      return { msg: [] }
    },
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
  },
  lifeorb: {
    name: 'Life Orb',
    onCasterMove: (caster, _, move) => {
      if (getCondition(caster, 'Raid')) return newLog()
      move.power *= 1.3
      return logDamage(caster, caster.totalHp / 10)
    },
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
  },
  scopelens: {
    name: 'Scope Lens',
    onCasterMove: (_, __, move) => {
      move.criticalHit *= 2
      return { msg: [] }
    },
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
  },
  quickclaw: {
    name: 'Quick Claw',
  },
  shellbell: {
    name: 'Shell Bell',
    onAfterCasterMove: (caster, __, ___, ____, damage: number) => {
      return logHeal(caster, damage / 8)
    }
  },
  souldew: {
    name: 'Soul Dew',
    onCasterMove: (caster, _, move) => {
      // Increases Psychic/Dragon type moves
      if (caster.species === 'Latias' || caster.species === 'Latios') {
        if (move.type === 'Dragon' || move.type === 'Psychic') {
          move.power *= 1.2
        }
      }
      return {msg: []}
    },
  },
  /** Held items, RSE */
  seaincense: {
    name: 'Sea Incense',
    onCasterMove: boostType('Water'),
  },
  laxincense: {
    // Same as Brightpowder
    name: 'Lax Incense',
    onTargetMove: (_, __, move) => {
      move.accuracy -= 0.1 // Remove 10% from accuracy
      return { msg: [] }
    },
  },
  deepseatooth: {
    name: 'Deep Sea Tooth',
    onBattleStart: (caster) => {
      // Doubles spattack stat of Clamperl
      if (new Badge(caster.badge).toSimple() === P.Clamperl) {
        caster.spAttack *= 2
      }
      return { msg: [] }
    },
  },
  deepseascale: {
    name: 'Deep Sea Scale',
    onBattleStart: (caster) => {
      // Doubles spdef stat of Clamperl
      if (new Badge(caster.badge).toSimple() === P.Clamperl) {
        caster.spDefense *= 2
      }
      return { msg: [] }
    },
  },
  /** Held items, DPPt */
  rockincense: {
    name: 'Rock Incense',
    onCasterMove: boostType('Rock'),
  },
  oddincense: {
    name: 'Odd Incense',
    onCasterMove: boostType('Psychic'),
  },
  fullincense: {
    name: 'Full Incense',
    onBattleStart: (caster) => {
      // Should make the caster last in the priority tier
      // But let's just cut the speed to be simpler
      caster.speed /= 2
      return nop()
    },
  },
  roseincense: {
    name: 'Rose Incense',
    onCasterMove: boostType('Grass'),
  },
  waveincense: {
    name: 'Wave Incense',
    onCasterMove: boostType('Water'),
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
  },
  razorclaw: {
    name: 'Razor Claw',
    onCasterMove: (_, __, move) => {
      move.criticalHit *= 2
      return { msg: [] }
    },
  },
  widelens: {
    name: 'Wide Lens',
    onCasterMove: (_, __, move) => {
      move.accuracy *= 1.1
      return { msg: [] }
    },
  },
  pewtercrunchies: {
    name: 'Pewter Crunchies',
    onTurnEnd: removeStatus('ate Pewter Crunchies. It recovered.'),
  },
  ragecandybar: {
    name: 'Rage Candy Bar',
    onTurnEnd: removeStatus('ate a Rage Candy Bar. It recovered.'),
  },
  lavacookie: {
    name: 'Lava Cookie',
    onTurnEnd: removeStatus('ate a Lava Cookie. It recovered.'),
  },
  oldgateau: {
    name: 'Old Gateau',
    onTurnEnd: removeStatus(`ate an Old Gateau. It recovered.`),
  },
  casteliacone: {
    name: 'Castelia Cone',
    onTurnEnd: removeStatus(`ate a Castelia Cone. It recovered.`),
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
  },
  insectplate: {
    name: 'Insect Plate',
    onBattleStart: arceusType('Bug'),
    onCasterMove: boostType('Bug')
  },
  dreadplate: {
    name: 'Dread Plate',
    onBattleStart: arceusType('Dark'),
    onCasterMove: boostType('Dark')
  },
  dracoplate: {
    name: 'Draco Plate',
    onBattleStart: arceusType('Dragon'),
    onCasterMove: boostType('Dragon')
  },
  earthplate: {
    name: 'Earth Plate',
    onBattleStart: arceusType('Ground'),
    onCasterMove: boostType('Ground')
  },
  fistplate: {
    name: 'Fist Plate',
    onBattleStart: arceusType('Fighting'),
    onCasterMove: boostType('Fighting')
  },
  flameplate: {
    name: 'Flame Plate',
    onBattleStart: arceusType('Fire'),
    onCasterMove: boostType('Fire')
  },
  icicleplate: {
    name: 'Icicle Plate',
    onBattleStart: arceusType('Ice'),
    onCasterMove: boostType('Ice')
  },
  ironplate: {
    name: 'Iron Plate',
    onBattleStart: arceusType('Steel'),
    onCasterMove: boostType('Steel')
  },
  meadowplate: {
    name: 'Meadow Plate',
    onBattleStart: arceusType('Grass'),
    onCasterMove: boostType('Grass')
  },
  mindplate: {
    name: 'Mind Plate',
    onBattleStart: arceusType('Psychic'),
    onCasterMove: boostType('Psychic')
  },
  pixieplate: {
    name: 'Pixie Plate',
    onBattleStart: arceusType('Fairy'),
    onCasterMove: boostType('Fairy')
  },
  skyplate: {
    name: 'Sky Plate',
    onBattleStart: arceusType('Flying'),
    onCasterMove: boostType('Flying')
  },
  splashplate: {
    name: 'Splash Plate',
    onBattleStart: arceusType('Water'),
    onCasterMove: boostType('Water')
  },
  spookyplate: {
    name: 'Spooky Plate',
    onBattleStart: arceusType('Ghost'),
    onCasterMove: boostType('Ghost')
  },
  stoneplate: {
    name: 'Stone Plate',
    onBattleStart: arceusType('Rock'),
    onCasterMove: boostType('Rock')
  },
  toxicplate: {
    name: 'Toxic Plate',
    onBattleStart: arceusType('Poison'),
    onCasterMove: boostType('Poison')
  },
  zapplate: {
    name: 'Zap Plate',
    onBattleStart: arceusType('Electric'),
    onCasterMove: boostType('Electric')
  },
  airballoon: {
    name: 'Air Balloon',
    onBattleStart: (caster) => {
      return newLog()
        .push(APPLY_TEMP_STATUS(caster, {...StatusMap['Float']}))
    },
    onAfterTargetMove: (caster) => {
      if (caster.heldItemConsumed) return newLog()
      removeCondition(caster, 'Float')
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return newLog()
        .add(`${caster.species}'s balloon popped!`)
    },
  },
  healthwing: {
    name: 'Health Wing',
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
  },
  absorbbulb: {
    name: 'Absorb Bulb',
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
  },
  eviolite: {
    name: 'Eviolite',
    onTargetMove: (caster, _, move) => {
      if (caster.levelTo) {
        move.power /= 1.5
      }
      return newLog()
    }
  },
  fightinggem: {
    name: 'Fighting Gem',
    onCasterMove: gem('Fighting'),
  },
  darkgem: {
    name: 'Dark Gem',
    onCasterMove: gem('Dark'),
  },
  dragongem: {
    name: 'Dragon Gem',
    onCasterMove: gem('Dragon'),
  },
  rockgem: {
    name: 'Rock Gem',
    onCasterMove: gem('Rock'),
  },
  grassgem: {
    name: 'Grass Gem',
    onCasterMove: gem('Grass'),
  },
  watergem: {
    name: 'Water Gem',
    onCasterMove: gem('Water'),
  },
  icegem: {
    name: 'Ice Gem',
    onCasterMove: gem('Ice'),
  },
  groundgem: {
    name: 'Ground Gem',
    onCasterMove: gem('Ground'),
  },
  normalgem: {
    name: 'Normal Gem',
    onCasterMove: gem('Normal'),
  },
  buggem: {
    name: 'Bug Gem',
    onCasterMove: gem('Bug'),
  },
  ghostgem: {
    name: 'Ghost Gem',
    onCasterMove: gem('Ghost'),
  },
  firegem: {
    name: 'Fire Gem',
    onCasterMove: gem('Fire'),
  },
  electricgem: {
    name: 'Electric Gem',
    onCasterMove: gem('Electric'),
  },
  poisongem: {
    name: 'Poison Gem',
    onCasterMove: gem('Poison'),
  },
  flyinggem: {
    name: 'Flying Gem',
    onCasterMove: gem('Flying'),
  },
  psychicgem: {
    name: 'Psychic Gem',
    onCasterMove: gem('Psychic'),
  },
  fairygem: {
    name: 'Fairy Gem',
    onCasterMove: gem('Fairy'),
  },
  mentalherb: {
    name: 'Mental Herb',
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
