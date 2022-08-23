import { Movepool, getCondition, APPLY_STATUS, APPLY_TEMP_STATUS, removeCondition, BUFF_STAT } from "./movepool"
import { logHeal, Item, Pokemon, Log, logDamage, Stat, Move, MoveInput } from "./types"
import { ConditionMap } from "./status"
import { BadgeId, Type } from "../../../shared/src/pokemon/types"
import { MoveId } from "../../../shared/src/type-move-meta"
import { TeamsBadge } from "../../../shared/src/badge2"
import * as P from '../../../shared/src/type-pokemon'
import {BattleItemId} from '../../../shared/src/type-item'
import { ITEMS } from "../../../shared/src/items-list"
import { typeMultiplier } from "../battle-frontier-2"
import { randomItem } from "../utils"
import { typeMatchup } from "./matchup"
import { get } from "../../../shared/src/pokemon"
import { SupportMoves } from "../../../shared/src/type-move-meta"

type Inventory = {
  [name in BattleItemId]: Item
}

const nop = () => { return new Log()}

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

      const tmMove = Movepool[move]
      let replaced = false
      for (let i = 0; i < caster.movepool.length; i++) {
        if (caster.movepool[i].type === tmMove.type) {
          caster.movepool[i] = tmMove // Replace move entirely
          replaced = true
        }
      }
      if (!replaced) {
        // Or append to the front
        caster.movepool = [Movepool[move], ...caster.movepool]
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
      caster.movepool = [Movepool[move]]
      APPLY_TEMP_STATUS(caster, ConditionMap.Encore)
      return {
        msg: [`${caster.species} learned the move ${move}`]
      }
    },
  }
}

const boostType = (type: Type) => {
  return (_, __, move) => {
    if (move.type === type) move.power *= 1.2
    return new Log()
  }
}

const gem = (type: Type) => {
  return (caster, __, move) => {
    if (move.type === type) {
      move.power *= 1.3
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      return new Log().add(`The ${type} Gem boosted this move's power.`)
    }
    return new Log()
  }
}

const arceusType = (type: Type) => {
  return (caster, _, __) => {
    if (caster.species === 'Arceus') {
      caster.type1 = type
    }
    return new Log()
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
      return new Log().add(`The move's power was weakened with the ${name}`)
    }
    return new Log()
  }
}

function pinchBerry(stat: Stat, berry: string) {
  return (caster: Pokemon, consumed, field) => {
    const log = new Log()
    if (caster.currentHp / caster.totalHp < 0.25 && !consumed) {
      BUFF_STAT(caster, {
        caster,
        field,
        prefix: 'Your',
        targetPrefix: 'Opposing',
        move: Movepool.Acid, /* Placeholder */
        target: caster, /* Placeholder */
        casters: [caster], targets: [caster],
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
    const log = new Log()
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

function performMegaEvolution(holder: Pokemon, expectedSpecies: BadgeId, key: 'mega' | 'megax' | 'megay' = 'mega') {
  const log = new Log()
  const pkmn = get(expectedSpecies)!
  const {species} = pkmn
  const mega = pkmn[key]
  if (holder.species !== species) return log
  if (!mega) return log
  if (holder.heldItemConsumed) {
    log.add('Mega evolutions are not supported in this format.')
    return log
  }
  // Modify stats by a percent change of the mega buff.
  // During raids, this means that the raid buff should remain the same.
  holder.attack *= (mega.attack / pkmn.attack)
  holder.defense *= (mega.defense / pkmn.defense)
  holder.spAttack *= (mega.spAttack / pkmn.spAttack)
  holder.spDefense *= (mega.spDefense / pkmn.spDefense)
  holder.speed *= (mega.speed / pkmn.speed)
  if (mega.type2) {
    holder.type2 = mega.type2
  }
  // Modify & replace first few move slots
  mega.move.forEach((moveId, index) => {
    holder.movepool[index] = Movepool[moveId]
  })
  log.add(`The mega stone has caused ${species} to Mega Evolve!`)
  return log
}

function rksMemory(type: Type): Item {
  return {
    name: `${type} Memory`,
    onBattleStart: (caster) => {
      if (caster.species === 'Silvally') {
        caster.type1 = type
      }
      return new Log()
    }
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
      const log = new Log()
      if (move.attackKey === 'attack') {
        log.add(`${target.species}'s ${target.heldItem!.name} activated`)
        log.add(`${caster.species} took damage`)
        if (getCondition(caster, 'Raid')) {
          log.push(logDamage(caster, caster.totalHp/32, true))
        } else {
          log.push(logDamage(caster, caster.totalHp/8, true))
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
      const log = new Log()
      if (move.attackKey === 'spAttack') {
        log.add(`${target.species}'s ${target.heldItem!.name} activated`)
        log.add(`${caster.species} took damage`)
        if (getCondition(caster, 'Raid')) {
          log.push(logDamage(caster, caster.totalHp/32, true))
        } else {
          log.push(logDamage(caster, caster.totalHp/8, true))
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
        APPLY_TEMP_STATUS(caster, ConditionMap.Energized)
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        return new Log()
          .add(`${caster.species}'s became fired up with the Lansat Berry`)
      }
      return new Log()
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
        return new Log()
          .add(`${caster.species}'s ${stat} rose with the Starf Berry`)
      }
      return new Log()
    },
  },
  enigma: {
    name: 'Enigma Berry',
    onAfterTargetMove: (inp: MoveInput, consumed: boolean) => {
      const {target, move} = inp
      const typeEffective = typeMultiplier(target, move.type)
      const log = new Log()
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
        return new Log()
          .add(`${caster.species}'s ${stat} rose with the Micle Berry`)
      }
      return new Log()
    },
  },
  cutsap: {
    name: 'Cutsap Berry',
    onTurnEnd: (caster: Pokemon, consumed) => {
      if (caster.currentHp / caster.totalHp < 0.25 && !consumed) {
        APPLY_TEMP_STATUS(caster, ConditionMap.Quick)
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        return new Log()
          .add(`${caster.species}'s priority rose with the Cutsap Berry`)
      }
      return new Log()
    },
  },
  oran: {
    name: 'Oran Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return new Log()
      if (caster.currentHp / caster.totalHp > 0.5) return new Log()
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
      if (caster.currentHp <= 0) return new Log()
      if (caster.status && caster.status.name === 'Frozen') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        return new Log()
          .add(`${caster.species} ate an Aspear Berry. It thawed out.`)
      }
      return new Log()
    },
  },
  rawst: {
    name: 'Rawst Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return new Log()
      if (caster.status && caster.status.name === 'Burn') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status.onDeactivation!(caster)
        caster.status = undefined
        return new Log()
          .add(`${caster.species} ate a Rawst Berry. Its burn went away.`)
      }
      return new Log()
    },
  },
  chesto: {
    name: 'Chesto Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return new Log()
      if (caster.status && caster.status.name === 'Asleep') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        return new Log()
          .add(`${caster.species} ate a Chesto Berry. It woke up.`)
      }
      return new Log()
    },
  },
  lum: {
    name: 'Lum Berry',
    onTurnEnd: removeStatus('ate a Lum Berry. It recovered.'),
  },
  cheri: {
    name: 'Cheri Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return new Log()
      if (caster.status && caster.status.name === 'Paralyzed') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status.onDeactivation!(caster)
        caster.status = undefined
        return new Log()
          .add(`${caster.species} ate a Cheri Berry. The paralysis faded away.`)
      }
      return new Log()
    },
  },
  pecha: {
    name: 'Pecha Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return new Log()
      if (caster.status && caster.status.name === 'Poison') {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.status = undefined
        removeCondition(caster, 'PoisonBad') // Remove toxic if applicable.
        return new Log()
          .add(`${caster.species} ate a Pecha Berry. The poison dissolved.`)
      }
      return new Log()
    },
  },
  persim: {
    name: 'Persim Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return new Log()
      const confusion = getCondition(caster, 'Confusion')
      if (confusion) {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        removeCondition(caster, 'Confusion')
        return new Log()
          .add(`${caster.species} ate a Persim Berry. It's no longer confused.`)
      }
      return new Log()
    },
  },
  sitrus: {
    name: 'Sitrus Berry',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return new Log()
      if (caster.currentHp / caster.totalHp > 0.5) return new Log()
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
      if (caster.currentHp <= 0) return new Log()
      if (caster.currentHp / caster.totalHp > 0.5) return new Log()
      const log = logHeal(caster, caster.totalHp / 3)
      log.add(`${caster.species} ate a Figy Berry. It recovered some health.`)
      log.push(APPLY_TEMP_STATUS(caster, ConditionMap.Confusion,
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
      return new Log()
    },
  },
  focusband: {
    name: 'Focus Band',
    onAfterTargetMove: ({caster}, _) => {
      // If the wielder of the item is about to faint, there is
      // a 20% chance the focus band activates and the Pokémon
      // survives with 1 hp
      if (!caster.fainted && caster.currentHp <= 0 && Math.random() < 0.2) {
        caster.currentHp = 1
        return new Log()
          .add(`${caster.species} held on with the Focus Band!`)
      }
      return new Log()
    },
  },
  kingsrock: {
    name: "King's Rock",
    onCasterMove: (_, target) => {
      if (Math.random() < 0.1) {
        // Activate flinch
        APPLY_TEMP_STATUS(target, ConditionMap.Flinch)
      }
      return new Log()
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
      return new Log()
    },
  },
  leftovers: {
    name: 'Leftovers',
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return new Log()
      if (caster.currentHp === caster.totalHp) return new Log()
      const log = logHeal(caster, caster.totalHp / 16)
      log.add(`${caster.species} restored some health with leftovers`)
      return log
    },
  },
  lifeorb: {
    name: 'Life Orb',
    onCasterMove: (caster, _, move) => {
      if (getCondition(caster, 'Raid')) return new Log()
      move.power *= 1.3
      return new Log()
    },
    onAfterCasterMove: ({caster}) => {
      return logDamage(caster, caster.totalHp / 10, true)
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
      return new Log()
    },
  },
  luckypunch: {
    name: 'Lucky Punch',
    onCasterMove: (caster, _, move) => {
      if (caster.species === 'Chansey') {
        // Doubles Chansey's critical-hit ratio
        move.criticalHit *= 3
      }
      return new Log()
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
      return new Log()
    },
  },
  scopelens: {
    name: 'Scope Lens',
    onCasterMove: (_, __, move) => {
      move.criticalHit *= 2
      return new Log()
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
      return new Log()
    },
  },
  quickclaw: {
    name: 'Quick Claw',
  },
  shellbell: {
    name: 'Shell Bell',
    onAfterCasterMove: ({caster}, _, damage: number) => {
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
      return new Log()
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
      return new Log()
    },
  },
  deepseatooth: {
    name: 'Deep Sea Tooth',
    onBattleStart: (caster) => {
      // Doubles spattack stat of Clamperl
      if (new TeamsBadge(caster.badge).toSimple() === P.Clamperl) {
        caster.spAttack *= 2
      }
      return new Log()
    },
  },
  deepseascale: {
    name: 'Deep Sea Scale',
    onBattleStart: (caster) => {
      // Doubles spdef stat of Clamperl
      if (new TeamsBadge(caster.badge).toSimple() === P.Clamperl) {
        caster.spDefense *= 2
      }
      return new Log()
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
        APPLY_TEMP_STATUS(target, ConditionMap.Flinch)
      }
      return new Log()
    },
  },
  razorclaw: {
    name: 'Razor Claw',
    onCasterMove: (_, __, move) => {
      move.criticalHit *= 2
      return new Log()
    },
  },
  widelens: {
    name: 'Wide Lens',
    onCasterMove: (_, __, move) => {
      move.accuracy *= 1.1
      return new Log()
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
  shaloursable: {
    name: 'Shalour Sable',
    onTurnEnd: removeStatus(`ate a Shalour Sable. It recovered.`),
  },
  lumiosegalette: {
    name: 'Lumiouse Galette',
    onTurnEnd: removeStatus(`ate a Lumiose Galette. It recovered.`),
  },
  bigmalasada: {
    name: 'Big Malasada',
    onTurnEnd: removeStatus(`ate a Big Malasada. It recovered.`),
  },
  choiceband: {
    name: 'Choice Band',
    onBattleStart: (caster) => {
      if (caster.movepool.length > 1) {
        caster.movepool.splice(1, caster.movepool.length - 1)
        caster.attack *= 1.5
      }
      return new Log()
      // It would not be fair to boost attack if there was only one usable move
    },
  },
  choicespecs: {
    name: 'Choice Specs',
    onBattleStart: (caster) => {
      if (caster.movepool.length > 1) {
        caster.movepool.splice(1, caster.movepool.length - 1)
        caster.spAttack *= 1.5
      }
      return new Log()
      // It would not be fair to boost if there was only one usable move
    },
  },
  choicescarf: {
    name: 'Choice Scarf',
    onBattleStart: (caster) => {
      if (caster.movepool.length > 1) {
        caster.movepool.splice(1, caster.movepool.length - 1)
        caster.speed *= 1.5
      }
      return new Log()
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
      return new Log()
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
      return logDamage(caster, caster.totalHp / divisor, true)
    },
  },
  flameorb: {
    name: 'Flame Orb',
    onTurnEnd: (caster) => {
      if (caster.type1 === 'Fire' || caster.type2 === 'Fire') {
        return new Log()
      }
      if (!caster.status) {
        return APPLY_STATUS(caster, 'Burn', `${caster.species} burned themselves!`)
      }
      return new Log()
    },
  },
  toxicorb: {
    name: 'Toxic Orb',
    onTurnEnd: (caster) => {
      if (caster.type1 === 'Poison' || caster.type1 === 'Steel' ||
          caster.type2 === 'Poison' || caster.type2 === 'Steel') {
            return new Log()
      }
      if (!caster.status) {
        return APPLY_STATUS(caster, 'Poison', `${caster.species} poisoned themselves!`)
      }
      return new Log()
    },
  },
  metronome: {
    name: 'Metronome',
    onBattleStart: (caster) => {
      if (caster.movepool.length > 1) {
        caster.movepool.splice(1, caster.movepool.length - 1)
      } else {
        caster.heldItemConsumed = true
      }
      return new Log()
    },
    onTurnEnd: (caster) => {
      if (getCondition(caster, 'Switcherooed')) return new Log()
      caster.attack *= 1.1
      caster.spAttack *= 1.1
      return new Log()
    },
  },
  stickybarb: {
    name: 'Sticky barb',
    onTurnEnd: (caster) => {
      const ratio = getCondition(caster, 'Raid') ? 64 : 8
      return logDamage(caster, caster.totalHp / ratio, true)
    },
    onTargetMove: (caster, target, move) => {
      const ratio = getCondition(caster, 'Raid') ? 64 : 8
      const log = new Log()
      if (move.contact) {
        log.push(logDamage(caster, caster.totalHp / ratio, true))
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
      return new Log()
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
      return new Log()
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
      return new Log()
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
      return new Log()
        .push(APPLY_TEMP_STATUS(caster, ConditionMap.Float))
    },
    onAfterTargetMove: ({target}) => {
      if (target.heldItemConsumed) return new Log()
      removeCondition(target, 'Float')
      target.heldItemConsumed = true
      target.heldItemTotallyConsumed = true
      return new Log()
        .add(`${target.species}'s balloon popped!`)
    },
  },
  healthwing: {
    name: 'Health Wing',
    onTurnEnd: (caster) => {
      if (caster.heldItemConsumed) return new Log()
      caster.heldItemConsumed = true
      caster.heldItemTotallyConsumed = true
      // Heals (up to) 12.5% at end of first turn
      return new Log()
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
      return new Log()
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
      return new Log()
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
      return new Log()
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
      return new Log()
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
      return new Log()
        .add(`${caster.species} ate a feather. Its speed improved.`)
    },
  },
  absorbbulb: {
    name: 'Absorb Bulb',
    onAfterTargetMove: ({caster, move}) => {
      const log = new Log()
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
    onAfterTargetMove: ({caster, move}) => {
      const log = new Log()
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
    onAfterTargetMove: ({caster, move}) => {
      const log = new Log()
      if (!move.contact) return log
      const dmg = (() => {
        if (getCondition(caster, 'Raid')) {
          return 128
        }
        return 16
      })()
      log.add(`${caster.species} collided with a rocky helmet`)
      log.push(logDamage(caster, caster.totalHp/dmg, true))
      return log
    },
  },
  ringtarget: {
    name: 'Ring Target',
    onTargetMove: (caster, _, move) => {
      if (caster.heldItemConsumed) return new Log()

      let mult = typeMatchup[move.type][caster.type1]
      if (caster.type2) {
        mult *= typeMatchup[move.type][caster.type2]
      }
      if (mult === 0) {
        move.type = 'Status' // Make it hit neutrally.
      }
      return new Log()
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
      return new Log()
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
  steelgem: {
    name: 'Stel Gem',
    onCasterMove: gem('Steel'),
  },
  chilldrive: {
    name: 'Chill Drive',
  },
  burndrive: {
    name: 'Burn Drive',
  },
  shockdrive: {
    name: 'Shock Drive',
  },
  dousedrive: {
    name: 'Douse Drive',
  },
  mentalherb: {
    name: 'Mental Herb',
    onTurnEnd: (caster) => {
      const log = new Log()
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
      const log = new Log()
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
  },
  assaultvest: {
    name: 'Assault Vest',
    onBattleStart: (caster) => {
      // Remove support moves
      const movepool: Move[] = []
      for (let i = 0; i < caster.movepool.length; i++) {
        if (!SupportMoves.includes(caster.movepool[i].name as MoveId)) {
          movepool.push(caster.movepool[i])
        }
      }
      caster.movepool = movepool
      caster.spDefense *= 1.5 // Boost sp def
      return new Log()
    },
  },
  weaknesspolicy: {
    name: 'weaknesspolicy',
    onAfterTargetMove: (inp: MoveInput, consumed: boolean) => {
      const {target, move} = inp
      const typeEffective = typeMultiplier(target, move.type)
      const log = new Log()
      if (typeEffective.mult > 1 && !consumed) {
        log.add(`${target.species}'s Weakness Policy is filing a claim!`)
        log.push(BUFF_STAT(target, inp, 'attack', 2))
        log.push(BUFF_STAT(target, inp, 'spAttack', 2))
        target.heldItemConsumed = true
        target.heldItemTotallyConsumed = true
      }
      return log
    },
  },
  ironball: {
    name: 'ironball',
    onBattleStart: (caster) => {
      caster.speed /= 2
      return APPLY_TEMP_STATUS(caster, ConditionMap.Grounded, 'SMACK!')
    }
  },
  luminousmoss: {
    name: 'Luminous Moss',
    onAfterTargetMove: (inp) => {
      if (inp.caster.heldItemConsumed) return new Log()
      if (inp.move.type === 'Water') {
        const log = BUFF_STAT(inp.target, inp, 'spDefense', 1)
        log.add('The luminous moss liked the water.')
        inp.target.heldItemConsumed = true
        inp.target.heldItemTotallyConsumed = true
        return log
      }
      return new Log()
    }
  },
  snowball: {
    name: 'Snowball',
    onAfterTargetMove: (inp) => {
      if (inp.caster.heldItemConsumed) return new Log()
      if (inp.move.type === 'Ice') {
        const log = BUFF_STAT(inp.target, inp, 'attack', 1)
        log.add('The snowball liked the ice.')
        inp.target.heldItemConsumed = true
        inp.target.heldItemTotallyConsumed = true
        return log
      }
      return new Log()
    }
  },
  safetygoggles: {
    name: 'Safety Goggles',
  },
  gardevoirite: {
    name: 'Gardevoirite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Gardevoir)
    },    
  },
  venusaurite: {
    name: 'Venusaurite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Venusaur)
    },
  },
  charizarditex: {
    name: 'Charizardite X',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Charizard, 'megax')
    },
  },
  charizarditey: {
    name: 'Charizardite Y',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Charizard, 'megay')
    },
  },
  blastoiseite: {
    name: 'Blastoiseite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Blastoise)
    },
  },
  alakazamite: {
    name: 'Alakazamite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Alakazam)
    },
  },
  gengarite: {
    name: 'Gengarite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Gengar)
    },
  },
  absolite: {
    name: 'Absolite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Absol)
    },
  },
  aerodactylite: {
    name: 'Aerodactylite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Aerodactyl)
    },
  },
  ampharosite: {
    name: 'Ampharosite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Ampharos)
    },
  },
  banetteite: {
    name: 'Banetteite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Banette)
    },
  },
  blueorb: {
    name: 'Blue Orb',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Kyogre)
    },
  },
  gyaradosite: {
    name: 'Gyaradosite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Gyarados)
    },
  },
  heracrossite: {
    name: 'Heracrossite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Heracross)
    },
  },
  lucarioite: {
    name: 'Lucarioite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Lucario)
    },
  },
  manectricite: {
    name: 'Manectricite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Manectric)
    },
  },
  mawileite: {
    name: 'Mawileite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Mawile)
    },
  },
  medichamite: {
    name: 'Medichamite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Medicham)
    },
  },
  mewtwoitex: {
    name: 'Mewtwoite X',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Mewtwo, 'megax')
    },
  },
  mewtwoitey: {
    name: 'Mewtwoite Y',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Mewtwo, 'megay')
    },
  },
  pinsirite: {
    name: 'Pinsirite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Pinsir)
    },
  },
  redorb: {
    name: 'Red Orb',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Groudon)
    },
  },
  scizorite: {
    name: 'Scizorite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Scizor)
    },
  },
  beedrillite: {
    name: 'Beedrillite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Beedrill)
    },
  },
  pidgeotite: {
    name: 'Pidgeotite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Pidgeot)
    },
  },
  slowbroite: {
    name: 'Slowbroite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Slowbro)
    },
  },
  kangaskhanite: {
    name: 'Kangaskhanite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Kangaskhan)
    },
  },
  steelixite: {
    name: 'Steelixite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Steelix)
    },
  },
  houndoomite: {
    name: 'Houndoomite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Houndoom)
    },
  },
  tyranitarite: {
    name: 'Tyranitarite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Tyranitar)
    },
  },
  sceptileite: {
    name: 'Sceptileite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Sceptile)
    },
  },
  abomasnowite: {
    name: 'Abomasnowite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Abomasnow)
    },
  },
  aggronite: {
    name: 'Aggronite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Aggron)
    },
  },
  audinoite: {
    name: 'Audinoite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Audino)
    },
  },
  blazikenite: {
    name: 'Blazikenite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Blaziken)
    },
  },
  galladeite: {
    name: 'Galladeite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Gallade)
    },
  },
  garchompite: {
    name: 'Garchompite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Garchomp)
    },
  },
  glalieite: {
    name: 'Glalieite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Glalie)
    },
  },
  latiasite: {
    name: 'Latiasite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Latias)
    },
  },
  latiosite: {
    name: 'Latiosite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Latios)
    },
  },
  lopunnyite: {
    name: 'Lopunnyite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Lopunny)
    },
  },
  metagrossite: {
    name: 'Metagrossite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Metagross)
    },
  },
  sableyeite: {
    name: 'Sableyeite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Sableye)
    },
  },
  salamenceite: {
    name: 'Salamenceite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Salamence)
    },
  },
  swampertite: {
    name: 'Swampertite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Swampert)
    },
  },
  sharpedoite: {
    name: 'Sharpedoite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Sharpedo)
    },
  },
  cameruptite: {
    name: 'Cameruptite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Camerupt)
    },
  },
  altariaite: {
    name: 'Altariaite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Altaria)
    },
  },
  diancieite: {
    name: 'Diancieite',
    onBattleStart: (caster) => {
      return performMegaEvolution(caster, P.Diancie)
    },
  },
  bigroot: { name: 'Big Root' },
  gripclaw: { name: 'Grip Claw' },
  lightclay: { name: 'Light Clay' },
  quickpowder: {
    name: 'Quick Powder',
    onBattleStart: (caster) => {
      // Boost Ditto's speed
      if (caster.species === 'Ditto') {
        caster.speed *= 2
      }
      return new Log()
    },
  },
  laggingtail: {
    name: 'Lagging Tail',
    onBattleStart: (caster) => {
      caster.speed = 1 // Set to lowest
      return new Log()
    },
    onTurnEnd: (caster, _, field) => {
      if (field.trickRoom) {
        caster.speed = Infinity // Remains slowest even in TR
      } else {
        caster.speed = 1
      }
      return new Log()
    }
  },
  bugmemory: rksMemory('Bug'),
  darkmemory: rksMemory('Dark'),
  dragonmemory: rksMemory('Dragon'),
  fairymemory: rksMemory('Fairy'),
  firememory: rksMemory('Fire'),
  flyingmemory: rksMemory('Flying'),
  electricmemory: rksMemory('Electric'),
  grassmemory: rksMemory('Grass'),
  fightingmemory: rksMemory('Fighting'),
  ghostmemory: rksMemory('Ghost'),
  groundmemory: rksMemory('Ground'),
  rockmemory: rksMemory('Rock'),
  icememory: rksMemory('Ice'),
  poisonmemory: rksMemory('Poison'),
  watermemory: rksMemory('Water'),
  steelmemory: rksMemory('Steel'),
  psychicmemory: rksMemory('Psychic'),
  /*electricseed: {
    name: 'Electric Seed',
    onTurnEnd: (caster, _, field) => {
      if (field.terrain?.name === 'Electric' && !caster.heldItemConsumed) {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.statBuffs.defense++ // Danger of overflow
        return new Log().add(`${caster.species} got a defense buff from the Electric Seed.`)
      }
      return new Log()
    }
  },
  grassyseed: {
    name: 'Grassy Seed',
    onTurnEnd: (caster, _, field) => {
      if (field.terrain?.name === 'Grassy' && !caster.heldItemConsumed) {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.statBuffs.defense++ // Danger of overflow
        return new Log().add(`${caster.species} got a defense buff from the Grassy Seed.`)
      }
      return new Log()
    }
  },
  mistyseed: {
    name: 'Misty Seed',
    onTurnEnd: (caster, _, field) => {
      if (field.terrain?.name === 'Misty' && !caster.heldItemConsumed) {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.statBuffs.spDefense++ // Danger of overflow
        return new Log().add(`${caster.species} got a special defense buff from the Misty Seed.`)
      }
      return new Log()
    }
  },
  psychicseed: {
    name: 'Psychic Seed',
    onTurnEnd: (caster, _, field) => {
      if (field.terrain?.name === 'Psychic' && !caster.heldItemConsumed) {
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        caster.statBuffs.spDefense++ // Danger of overflow
        return new Log().add(`${caster.species} got a special defense buff from the Psychic Seed.`)
      }
      return new Log()
    }
  },*/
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


// Rewrite what Dragon Ascent does
Inventory['tm-Dragon Ascent'] = {
  name: 'TM-099 Dragon Ascent',
  onBattleStart: (caster) => {
    return performMegaEvolution(caster, P.Rayquaza)
  },
}
