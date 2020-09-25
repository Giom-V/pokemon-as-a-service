import { Movepool, getCondition, APPLY_TEMP_STATUS, removeCondition } from "./movepool"
import { logHeal, Item, Pokemon } from "./types"
import { StatusMap } from "./status"
import { Type } from "../pokemon/types"
import { MoveId } from "../type-move"
import { Badge } from "../badge"
import * as P from '../type-pokemon'
import {ItemId} from '../type-item'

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

const nothing = () => {
  return {
    name: '',
    onBattleStart: nop,
    onTargetMove: nop,
    onTurnEnd: nop,
    onCasterMove: nop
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
    onTargetMove: function (_, target, move) {
      if (move.type === 'Normal') {
        move.power /= 2
        target.heldItemConsumed = true
        target.heldItemTotallyConsumed = true
        return {
          msg: [`The move's power was weakened with the Chilan Berry`]
        }
      }
      return { msg: [] }
    },
    onCasterMove: nop,
    onTurnEnd: nop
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
    onTurnEnd: (caster) => {
      if (caster.currentHp <= 0) return { msg: [] }
      if (caster.status && caster.status.name) { // Any status condition
        caster.heldItemConsumed = true
        caster.heldItemTotallyConsumed = true
        if (caster.status.onDeactivation) {
          caster.status.onDeactivation(caster)
        }
        caster.status = undefined
        return {
          msg: [`${caster.species} ate a Lum Berry. It recovered.`]
        }
      }
      return { msg: [] }
    },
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
      // a 20% chance the focus band activates and the Pokemon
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
      move.power *= 1.25
      caster.currentHp -= caster.totalHp / 10
      return { msg: [] }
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
  /** TMs */
  'tm-Hyper Beam': itemTechnicalMachine('Hyper Beam'),
  'tm-Solar Beam': itemTechnicalMachine('Solar Beam'),
  'tm-Ice Punch': itemTechnicalMachine('Ice Punch'),
  'tm-Thunder Punch': itemTechnicalMachine('Thunder Punch'),
  'tm-Fire Punch': itemTechnicalMachine('Fire Punch'),
  'tm-Dream Eater': itemTechnicalMachine('Dream Eater'),
  'tm-Snore': itemTechnicalMachine('Snore'),
  'tm-Tri Attack': itemTechnicalMachine('Tri Attack'),
  'tm-Double-Edge': itemTechnicalMachine('Double-Edge'),
  'tm-Dragon Rage': itemTechnicalMachine('Dragon Rage'),
  'tm-Dig': itemTechnicalMachine('Dig'),
  'tm-Bide': itemTechnicalMachine('Bide'),
  'tm-Bubble Beam': itemTechnicalMachine('Bubble Beam'),
  'tm-Thunderbolt': itemTechnicalMachine('Thunderbolt'),
  'tm-Mega Drain': itemTechnicalMachine('Mega Drain'),
  'tm-Sludge': itemTechnicalMachine('Sludge'),
  'tm-Psywave': itemTechnicalMachine('Psywave'),
  'tm-Fire Blast': itemTechnicalMachine('Fire Blast'),
  'tm-Earthquake': itemTechnicalMachine('Earthquake'),
  'tm-Zap Cannon': itemTechnicalMachine('Zap Cannon'),
  'tm-Steel Wing': itemTechnicalMachine('Steel Wing'),
  'tm-Mud-Slap': itemTechnicalMachine('Mud-Slap'),
  'tm-Fury Cutter': itemTechnicalMachine('Fury Cutter'),
  'tm-Rollout': itemTechnicalMachine('Rollout'),
  'tm-Shadow Ball': itemTechnicalMachine('Shadow Ball'),
  'tm-Dynamic Punch': itemTechnicalMachine('Dynamic Punch'),
  'tm-Iron Tail': itemTechnicalMachine('Iron Tail'),
  'tm-Icy Wind': itemTechnicalMachine('Icy Wind'),
  'tm-Dragon Breath': itemTechnicalMachine('Dragon Breath'),
  'tm-Egg Bomb': itemTechnicalMachine('Egg Bomb'),
  'tm-Swift': itemTechnicalMachine('Swift'),
  'tm-Rock Tomb': itemTechnicalMachine('Rock Tomb'),
  'tm-Focus Punch': itemTechnicalMachine('Focus Punch'),
  'tm-Shock Wave': itemTechnicalMachine('Shock Wave'),
  'tm-Overheat': itemTechnicalMachine('Overheat'),
  'tm-Facade': itemTechnicalMachine('Facade'),
  'tm-Aerial Ace': itemTechnicalMachine('Aerial Ace'),
  'tm-Extrasensory': itemTechnicalMachine('Extrasensory'),
  'tm-Water Pulse': itemTechnicalMachine('Water Pulse'),
  'tm-Rock Slide': itemTechnicalMachine('Rock Slide'),
  'tm-Volt Tackle': itemTechnicalMachine('Volt Tackle'),
  'tm-Smelling Salts': itemTechnicalMachine('Smelling Salts'),
  'tm-Hyper Voice': itemTechnicalMachine('Hyper Voice'),
  'tm-Petal Blizzard': itemTechnicalMachine('Petal Blizzard'),
  'tm-Rock Blast': itemTechnicalMachine('Rock Blast'),
  'tm-Spark': itemTechnicalMachine('Spark'),
  'tm-Giga Impact': itemTechnicalMachine('Giga Impact'),
  'tm-Dive': itemTechnicalMachine('Dive'),
  'tm-Fly': itemTechnicalMachine('Fly'),
  'tm-Dazzling Gleam': itemTechnicalMachine('Dazzling Gleam'),
  'tm-Nature Power': itemTechnicalMachine('Nature Power'),
  'tm-Secret Power': itemTechnicalMachine('Secret Power'),
  'tm-Dark Pulse': itemTechnicalMachine('Dark Pulse'),
  'tm-Superpower': itemTechnicalMachine('Superpower'),
  /** TRs */
  'tr-String Shot': itemTechnicalRecord('String Shot'),
  'tr-Protect': itemTechnicalRecord('Protect'),
  'tr-Swagger': itemTechnicalRecord('Swagger'),
  'tr-Defense Curl': itemTechnicalRecord('Defense Curl'),
  'tr-Swords Dance': itemTechnicalRecord('Swords Dance'),
  'tr-Mimic': itemTechnicalRecord('Mimic'),
  'tr-Self-Destruct': itemTechnicalRecord('Self-Destruct'),
  'tr-Thunder Wave': itemTechnicalRecord('Thunder Wave'),
  'tr-Metronome': itemTechnicalRecord('Metronome'),
  'tr-Hypnosis': itemTechnicalRecord('Hypnosis'),
  'tr-Will-O-Wisp': itemTechnicalRecord('Will-O-Wisp'),
  'tr-Poison Powder': itemTechnicalRecord('Poison Powder'),
  'tr-Confuse Ray': itemTechnicalRecord('Confuse Ray'),
  'tr-Bulk Up': itemTechnicalRecord('Bulk Up'),
  'tr-Calm Mind': itemTechnicalRecord('Calm Mind'),
  'tr-Dragon Dance': itemTechnicalRecord('Dragon Dance'),
  'tr-Mud Sport': itemTechnicalRecord('Mud Sport'),
  'tr-Frenzy Plant': itemTechnicalRecord('Frenzy Plant'),
  'tr-Blast Burn': itemTechnicalRecord('Blast Burn'),
  'tr-Hydro Cannon': itemTechnicalRecord('Hydro Cannon'),
  'tr-Iron Defense': itemTechnicalRecord('Iron Defense'),
  'tr-Tickle': itemTechnicalRecord('Tickle'),
  'tr-Fake Tears': itemTechnicalRecord('Fake Tears'),
  'tr-Feather Dance': itemTechnicalRecord('Feather Dance'),
  'tr-Charm': itemTechnicalRecord('Charm'),
  'tr-Hail': itemTechnicalRecord('Hail'),
  'tr-Sandstorm': itemTechnicalRecord('Sandstorm'),
  'tr-Sunny Day': itemTechnicalRecord('Sunny Day'),
  'tr-Rain Dance': itemTechnicalRecord('Rain Dance'),
  'tr-Knock Off': itemTechnicalRecord('Knock Off'),
  'tr-Agility': itemTechnicalRecord('Agility'),
  'tr-Flatter': itemTechnicalRecord('Flatter'),
  'tr-Nasty Plot': itemTechnicalRecord('Nasty Plot'),
  'tr-Grass Whistle': itemTechnicalRecord('Grass Whistle'),
  'tr-Reflect': itemTechnicalRecord('Reflect'),
  'tr-Light Screen': itemTechnicalRecord('Light Screen'),
  'tr-Belly Drum': itemTechnicalRecord('Belly Drum'),
  'tr-Cotton Spore': itemTechnicalRecord('Cotton Spore'),
  'tr-Haze': itemTechnicalRecord('Haze'),
  'tr-Safeguard': itemTechnicalRecord('Safeguard'),
}
