import {ItemId} from './items-list'
import * as P from './gen/type-pokemon-ids'
import { BadgeId, PokemonId } from './pokemon/types'
import { CATCH_CHARM_RBY } from './quests'
import { Pokemon } from './badge3'

export type PwtTrainer =
  // Kanto
  //   > Gym Leaders
  'Brock' /*| 'Misty' | 'Lt. Surge' | 'Erika' | 'Sabrina' | 'Koga' | 'Blaine' |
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
}

type TPwtSelection = {
  [name in PwtTrainer]: PwtSelection
}

export const PwtSelections: TPwtSelection = {
  Brock: {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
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
    }, {
      species: Pokemon(P.Marshtomp),
    }, {
      species: Pokemon(P.Croagunk),
    }, {
      species: Pokemon(P.Crobat),
    }, {
      species: Pokemon(P.Sudowoodo),
    }, {
      species: Pokemon(P.Comfey),
    }, {
      species: Pokemon(P.Ninetales),
      heldItem: 'charcoal',
    }],
    prizes: {
      // TODO PokeGear ID
      item: ['hardstone', 'tm-Bide']
    }
  }
}
