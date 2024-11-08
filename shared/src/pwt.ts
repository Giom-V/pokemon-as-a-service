import {ItemId} from './items-list'
import * as P from './gen/type-pokemon-ids'
import { BadgeId, PokemonId } from './pokemon/types'
import { CATCH_CHARM_RBY } from './quests'
import { Pokemon } from './badge3'

export type PwtTrainer =
  // Kanto
  //   > Gym Leaders
  'Brock' | 'Misty' | 'Lt. Surge'/* | 'Erika' | 'Sabrina' | 'Koga' | 'Blaine' |
  'Giovanni'*/

export type PwtTrainerClass = 'VILLAIN' | 'GYM_LEADER' | 'ELITE_FOUR' |
  'RIVAL' | 'ACE_TRAINER' | 'RISING_TRAINER' | 'HERO' | 'ELITE_VILLAIN' |
  'KANTO' | 'JOHTO' | 'HOENN' | 'SINNOH' | 'UNOVA' | 'KALOS' | 'ALOLA' |
  'GALAR' | 'HISUI' | 'PALDEA' | 'ANIME' | 'ORRE' | 'SEVII' | 'CINEMA'

export const defaultPrizes: ItemId[] = [
  'stardust', 'tinymushroom', 'expcandym', 'nugget', 'pearl',
  'prettywing', 'redshard', 'yellowshard', 'blueshard', 'greenshard',
  'heartscale', 'reliccopper', 'tinybambooshoot',
]

interface PwtDialog {
  intro: string
  victory: string
  defeat: string
}

interface PwtSelection {
  trainerClass: PwtTrainerClass[]
  requirement?: string /** Hidden Item ID */
}

interface PwtBattle {
  // All possible Pokémon. Party is pulled randomly.
  allPokemon: {
    species: PokemonId
    heldItem?: ItemId
  }[]
  prizes: {
    pokegearId?: string
    item?: ItemId[]
    shadowPokemon?: BadgeId[]
  }
}

type TPwtDialog = {
  [name in PwtTrainer]: PwtDialog
}

export const PwtDialogs: TPwtDialog = {
  Brock: {
    intro: "Are you ready to rock?",
    victory: "Looks like you need a bit more polish.",
    defeat: "I think I've tumbled a bit."
  },
  Misty: {
    intro: 'I am excited to see you shine with your partner.',
    victory: 'You need a bit more practice.',
    defeat: "Such a victory! I'm sinking.",
  },
  'Lt. Surge': {
    intro: 'Are you ready for an electrifying match?',
    victory: 'You need a power up!',
    defeat: "I'm shocked by your power."
  }
}

type TPwtSelection = {
  [name in PwtTrainer]: PwtSelection
}

export const PwtSelections: TPwtSelection = {
  Brock: {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Misty: {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Lt. Surge': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  }
}

type TPwtBattle = {
  [name in PwtTrainer]: PwtBattle
}

export const PwtBattles: TPwtBattle = {
  Brock: {
    allPokemon: [{
      species: Pokemon(P.Graveler),
      heldItem: 'hardstone',
    }, {
      species: Pokemon(P.Golem),
      heldItem: 'darkgem',
    }, {
      species: Pokemon(P.Onix),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Rhyhorn),
    }, {
      species: Pokemon(P.Omastar),
      heldItem: 'rindo',
    }, {
      species: Pokemon(P.Kabutops),
      heldItem: 'liechi',
    },{
      species: Pokemon(P.Relicanth),
      heldItem: 'rockgem',
    }, {
      species: Pokemon(P.Rampardos),
      heldItem: 'rockyhelmet',
    }, {
      species: Pokemon(P.Aerodactyl),
      heldItem: 'charti',
    }, {
      species: Pokemon(P.Tyranitar),
      heldItem: 'chople',
    }, {
      species: Pokemon(P.Rhyperior),
      heldItem: 'expertbelt',
    }, {
      species: Pokemon(P.Steelix),
      heldItem: 'steelixite',
    }, {
      species: Pokemon(P.Forretress),
      heldItem: 'occa',
    }, {
      species: Pokemon(P.Marshtomp),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Croagunk),
      heldItem: 'poisonbarb',
    }, {
      species: Pokemon(P.Crobat),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Sudowoodo),
      heldItem: 'hardstone',
    }, {
      species: Pokemon(P.Comfey),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Ninetales),
      heldItem: 'charcoal',
    }],
    prizes: {
      // TODO PokeGear ID
      item: ['hardstone', 'tm-Bide']
    }
  },
  Misty: {
    allPokemon: [{
      species: Pokemon(P.Starmie),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Golduck),
      heldItem: 'watergem',
    }, {
      species: Pokemon(P.Quagsire),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Lapras),
      heldItem: 'ganlon',
    }, {
      species: Pokemon(P.Lanturn),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Floatzel),
    }, {
      species: Pokemon(P.Milotic),
    }, {
      species: Pokemon(P.Seaking),
      heldItem: 'wacan',
    }, {
      species: Pokemon(P.Slowbro),
      heldItem: 'apicot',
    }, {
      species: Pokemon(P.Blastoise),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Jellicent),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Swanna),
      heldItem: 'wacan',
    }, {
      species: Pokemon(P.Carracosta),
      heldItem: 'chople',
    }, {
      species: Pokemon(P.Dewgong),
    }, {
      species: Pokemon(P.Vaporeon),
    }, {
      species: Pokemon(P.Politoed),
    }, {
      species: Pokemon(P.Gyarados),
      heldItem: 'gyaradosite',
    }, {
      species: Pokemon(P.Azumarill),
    }, {
      species: Pokemon(P.Clawitzer),
    }, {
      species: Pokemon(P.Seadra),
      heldItem: 'eviolite'
    }, {
      species: Pokemon(P.Corsola),
    }, {
      species: Pokemon(P.Luvdisc),
    }, {
      species: Pokemon(P.Togekiss),
    }],
    prizes: {
      // TODO PokeGear ID
      item: ['mysticwater', 'tm-Bubble Beam']
    }
  },
  'Lt. Surge': {
    allPokemon: [{
      species: Pokemon(P.Raichu),
      heldItem: 'electricgem',
    }, {
      species: Pokemon(P.Electrode),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Magneton),
      heldItem: 'magnet',
    }, {
      species: Pokemon(P.Electabuzz),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Manectric),
      heldItem: 'pinap',
    }, {
      species: Pokemon(P.Magnezone),
      heldItem: 'airballoon',
    }, {
      species: Pokemon(P.Pachirisu),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Electivire),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Jolteon),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Ampharos),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Lanturn),
      heldItem: 'widelens',
    }],
    prizes: {
      // TODO PokeGear ID
      item: ['magnet', 'tm-Thunderbolt'],
    }
  }
}
