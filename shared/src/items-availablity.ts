import { Badge, Pokemon } from "./badge";
import { Location } from "./locations-list";
import { datastore } from "./pokemon";
import { PokemonDoc } from "./pokemon/types";
import { ItemId } from "./type-item";
import * as P from './type-pokemon'
import * as Pkmn from './pokemon'

export interface EvolutionEntry {
  /**
   * The badge ID of the new Pokemon
   */
  badge: P.BadgeId
  /**
   * Whether this is an evolution or changing the form
   */
  changeForm?: boolean
  /**
   * Whether this actually changed anything or not
   */
  noop?: boolean
}

export type EvolutionEntryFunction = (hours: number, value: PokemonDoc) => EvolutionEntry

type EvolutionMap = {[pkmnId in P.BadgeId]?: EvolutionEntry | EvolutionEntryFunction}

export interface Availability {
  pokemon: EvolutionMap
  filter: P.BadgeId[]
  usable: (target: P.BadgeId, currentPokemon: P.BadgeId[], hours: number) => boolean
  consumes: (target: P.BadgeId) => boolean
}

const friendshipList: P.BadgeId[] = [
  P.Golbat, P.Chansey, P.Eevee, P.Pichu, P.Cleffa, P.Igglybuff, P.Togepi,
  P.Azurill, P.Budew, P.Chingling, P.Munchlax, P.Buneary, P.Riolu,
  P.Swadloon,
]

const friendshipPokemon: EvolutionMap = {
  [P.Golbat]: {
    badge: P.Crobat
  },
  [P.Chansey]: {
    badge: P.Blissey
  },
  [P.Eevee]: (hours) => {
    if (hours > 6 && hours < 18) {
      return {
        badge: P.Espeon,
      }
    } else {
      return {
        badge: P.Umbreon,
      }
    }
  },
  [P.Pichu]: {
    badge: P.Pikachu,
  },
  [P.Cleffa]: {
    badge: P.Clefairy,
  },
  [P.Igglybuff]: {
    badge: P.Jigglypuff,
  },
  [P.Togepi]: {
    badge: P.Togetic,
  },
  [P.Azurill]: {
    badge: P.Marill
  },
  [P.Budew]: (hours) => {
    if (hours > 6 && hours < 18) {
      return {
        badge: P.Roselia,
      }
    } else {
      return {
        badge: P.Budew,
        noop: true,
      }
    }
  },
  [P.Buneary]: {
    badge: P.Lopunny,
  },
  [P.Chingling]: (hours) => {
    if (hours > 6 && hours < 18) {
      return {
        badge: P.Chingling,
        noop: true,
      }
    } else {
      return {
        badge: P.Chimecho,
      }
    }
  },
  [P.Riolu]: (hours) => {
    if (hours > 6 && hours < 18) {
      return {
        badge: P.Lucario,
      }
    } else {
      return {
        badge: P.Riolu,
        noop: true,
      }
    }
  },
  [P.Munchlax]: {
    badge: P.Snorlax,
  },
  [P.Swadloon]: {
    badge: P.Leavanny,
  },
}

export function getPokemonLevel(level) {
  return Object.entries(datastore).filter(([key, value]) => {
    if (value.levelAt <= level) {
      return true
    }
    return false
  }).map(([key, _]) => key as P.BadgeId)
}

const randomItem = (array: any[]) => {
  return array[Math.floor(array.length * Math.random())]
}

function getPokemonMap(level) {
  const map: EvolutionMap = {}
  Object.entries(datastore).forEach(([key, value]) => {
    if (value.levelAt <= level) {
      if (value.gender) {
        value.gender.forEach(g => {
          map[`${key}-${g}`] = {
            badge: value.levelTo
          }
        })
      } else if (value.forms) {
        // Pokemon with both gender/form changes will still break
        value.forms.forEach(f => {
          map[`${key}-${f}`] = {
            badge: value.levelTo
          }
        })
      }
      if (Array.isArray(value.levelTo)) {
        map[key] = (_, value) => {
          return { badge: randomItem(value.levelTo) }
        }
      } else {
        map[key] = {
          badge: value.levelTo
        }
      }
    }
  })
  return map
}

export const ItemAvailability: {[key in ItemId]?: Availability} = {
  firestone: {
    filter: [
      P.Vulpix,
      P.Growlithe,
      P.Eevee,
    ],
    pokemon: {
      [P.Vulpix]: {
        badge: P.Ninetales,
      },
      [P.Growlithe]: {
        badge: P.Arcanine,
      },
      [P.Eevee]: {
        badge: P.Flareon
      },
    },
    usable: () => true,
    consumes: () => true,
  },
  leafstone: {
    filter: [
      P.Gloom,
      P.Weepinbell,
      P.Exeggcute,
      P.Nuzleaf,
    ],
    pokemon: {
      [P.Gloom]: {
        badge: P.Vileplume,
      },
      [P.Weepinbell]: {
        badge: P.Victreebel,
      },
      [P.Exeggcute]: {
        badge: P.Exeggutor,
      },
      [P.Nuzleaf]: {
        badge: P.Shiftry,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  thunderstone: {
    filter: [
      P.Pikachu,
      P.Eevee,
    ],
    pokemon: {
      [P.Pikachu]: {
        badge: P.Raichu,
      },
      [P.Eevee]: {
        badge: P.Jolteon,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  waterstone: {
    filter: [
      P.Poliwhirl,
      P.Shellder,
      P.Staryu,
      P.Eevee,
      P.Lombre,
    ],
    pokemon: {
      [P.Poliwhirl]: {
        badge: P.Poliwrath,
      },
      [P.Shellder]: {
        badge: P.Cloyster,
      },
      [P.Staryu]: {
        badge: P.Starmie,
      },
      [P.Eevee]: {
        badge: P.Vaporeon,
      },
      [P.Lombre]: {
        badge: P.Ludicolo,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  moonstone: {
    filter: [
      P.Nidorina,
      P.Nidorino,
      P.Clefairy,
      P.Jigglypuff,
      P.Skitty,
    ],
    pokemon: {
      [P.Nidorina]: {
        badge: P.Nidoqueen,
      },
      [P.Nidorino]: {
        badge: P.Nidoking,
      },
      [P.Clefairy]: {
        badge: P.Clefable,
      },
      [P.Jigglypuff]: {
        badge: P.Wigglytuff,
      },
      [P.Skitty]: {
        badge: P.Delcatty,
      },
      // 'potw-517': {
      //   badge: 'potw-517',
      //   name1: 'Munna',
      //   name2: 'Musharna',
      // },
    },
    usable: () => true,
    consumes: () => true,
  },
  sunstone: {
    filter: [
      P.Gloom,
      P.Sunkern,
    ],
    pokemon: {
      [P.Gloom]: {
        badge: P.Bellossom,
      },
      [P.Sunkern]: {
        badge: P.Sunflora,
      },
      // 'potw-546': {
      //   badge: 'potw-547',
      //   name1: 'Cottonee',
      //   name2: 'Whimsicott',
      // },
      // 'potw-548': {
      //   badge: 'potw-549',
      //   name1: 'Petilil',
      //   name2: 'Lilligant',
      // },
      // 'potw-694': {
      //   badge: 'potw-695',
      //   name1: 'Helioptile',
      //   name2: 'Heliolisk',
      // }
    },
    usable: () => true,
    consumes: () => true,
  },
  duskstone: {
    filter: [
      P.Murkrow,
      P.Misdreavus,
    ],
    pokemon: {
      [P.Murkrow]: {
        badge: P.Honchkrow,
      },
      [P.Misdreavus]: {
        badge: P.Mismagius,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  shinystone: {
    filter: [
      P.Togetic,
      P.Roselia,
    ],
    pokemon: {
      [P.Togetic]: {
        badge: P.Togekiss,
      },
      [P.Roselia]: {
        badge: P.Roserade,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  dawnstone: {
    filter: [
      Pokemon(P.Snorunt, {gender: 'female'}),
      Pokemon(P.Kirlia, {gender: 'male'}),
    ],
    pokemon: {
      [Pokemon(P.Snorunt, {gender: 'female'})]: {
        badge: P.Froslass
      },
      [Pokemon(P.Kirlia, {gender: 'male'})]: {
        badge: P.Gallade,
      }
    },
    usable: (target) => {
      const badge = Badge.toBadge(target)
      if (badge.id === 361 && badge.gender === 'female') {
        return true
      }
      if (badge.id === 281 && badge.gender === 'male') {
        return true
      }
      return false
    },
    consumes: () => true,
  },
  protein: {
    filter: [
      P.Tyrogue
    ],
    pokemon: {
      [P.Tyrogue]: {
        badge: P.Hitmonlee,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  iron: {
    filter: [
      P.Tyrogue
    ],
    pokemon: {
      [P.Tyrogue]: {
        badge: P.Hitmonchan,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  carbos: {
    filter: [
      P.Tyrogue,
    ],
    pokemon: {
      [P.Tyrogue]: {
        badge: P.Hitmontop,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  pomeg: {
    filter: friendshipList,
    pokemon: friendshipPokemon,
    usable: (badge, currentBadges) => {
      // Check that this is not a recent Pokémon
      if (currentBadges.indexOf(badge) > currentBadges.length - 5) {
        console.warn('This Pokémon needs to spend more time with you')
        return false
      }
      return true
    },
    consumes: () => true,
  },
  kelpsy: {
    filter: friendshipList,
    pokemon: friendshipPokemon,
    usable: (badge, currentBadges) => {
      // Check that this is not a recent Pokémon, but more recent
      if (currentBadges.indexOf(badge) > currentBadges.length - 3) {
        console.warn('This Pokémon needs to spend more time with you')
        return false
      }
      return true
    },
    consumes: () => true,
  },
  prismscale: {
    filter: [
      P.Feebas,
    ],
    pokemon: {
      [P.Feebas]: {
        badge: P.Milotic,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  razorclaw: {
    filter: [P.Sneasel],
    pokemon: {
      [P.Sneasel]: {
        badge: P.Weavile,
      }
    },
    usable: (target, currentBadges, hours) => {
      // Do this at night
      return hours >= 18 || hours < 6
    },
    consumes: () => true,
  },
  razorfang: {
    filter: [P.Gligar],
    pokemon: {
      [P.Gligar]: {
        badge: P.Gliscor,
      }
    },
    usable: (target, currentBadges, hours) => {
      // Do this at night
      return hours >= 18 || hours < 6
    },
    consumes: () => true,
  },
  ovalstone: {
    filter: [P.Happiny],
    pokemon: {
      [P.Happiny]: {
        badge: P.Chansey,
      }
    },
    usable: (target, currentBadges, hours) => {
      // Do this at day
      return hours < 18 || hours >= 6
    },
    consumes: () => true,
  },
  'tm-Rollout': {
    filter: [P.Lickitung],
    pokemon: {
      [P.Lickitung]: {
        badge: P.Lickilicky,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  'tm-Double Hit': {
    filter: [P.Aipom],
    pokemon: {
      [P.Aipom]: {
        badge: P.Ambipom,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  'tm-Ancient Power': {
    filter: [
      P.Tangela,
      P.Yanma,
      P.Piloswine,
    ],
    pokemon: {
      [P.Tangela]: {
        badge: P.Tangrowth,
      },
      [P.Yanma]: {
        badge: P.Yanmega,
      },
      [P.Piloswine]: {
        badge: P.Mamoswine,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  'tr-Mimic': {
    filter: [P.Bonsly, P.Mime_Jr],
    pokemon: {
      [P.Bonsly]: {
        badge: P.Sudowoodo,
      },
      [P.Mime_Jr]: {
        badge: P.Mr_Mime,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  'tr-Sunny Day': {
    filter: [P.Castform, P.Castform_Rainy, P.Castform_Snowy, P.Cherrim, Pokemon(P.Cherrim, {form: 'overcast'})],
    pokemon: {
      [P.Castform]: {
        badge: P.Castform_Sunny,
        changeForm: true,
      },
      [P.Castform_Rainy]: {
        badge: P.Castform_Sunny,
        changeForm: true,
      },
      [P.Castform_Snowy]: {
        badge: P.Castform_Sunny,
        changeForm: true,
      },
      [P.Cherrim]: {
        badge: Pokemon(P.Cherrim, {form: 'sunshine'}),
        changeForm: true,
      },
      [Pokemon(P.Cherrim, {form: 'overcast'})]: {
        badge: `${P.Cherrim}-sunshine`,
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  'tr-Rain Dance': {
    filter: [P.Castform, P.Castform_Sunny, P.Castform_Snowy],
    pokemon: {
      [P.Castform]: {
        badge: P.Castform_Rainy,
        changeForm: true,
      },
      [P.Castform_Sunny]: {
        badge: P.Castform_Rainy,
        changeForm: true,
      },
      [P.Castform_Snowy]: {
        badge: P.Castform_Rainy,
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  'tr-Hail': {
    filter: [P.Castform, P.Castform_Rainy, P.Castform_Sunny],
    pokemon: {
      [P.Castform]: {
        badge: P.Castform_Snowy,
        changeForm: true,
      },
      [P.Castform_Rainy]: {
        badge: P.Castform_Snowy,
        changeForm: true,
      },
      [P.Castform_Sunny]: {
        badge: P.Castform_Snowy,
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  'tr-Defog': {
    filter: [
      P.Castform_Sunny,
      P.Castform_Rainy,
      P.Castform_Snowy,
      Pokemon(P.Cherrim, {form: 'sunshine'}),
      Pokemon(P.Giratina, {form: 'origin'}),
      Pokemon(P.Shaymin, {form: 'sky'}),
    ],
    pokemon: {
      [P.Castform_Sunny]: {
        badge: P.Castform,
        changeForm: true,
      },
      [P.Castform_Rainy]: {
        badge: P.Castform,
        changeForm: true,
      },
      [P.Castform_Snowy]: {
        badge: P.Castform,
        changeForm: true,
      },
      [Pokemon(P.Cherrim, {form: 'sunshine'})]: {
        badge: Pokemon(P.Cherrim, {form: 'overcast'}),
        changeForm: true,
      },
      [Pokemon(P.Giratina, {form: 'origin'})]: {
        badge: Pokemon(P.Giratina, {form: 'altered'}),
        changeForm: true,
      },
      [Pokemon(P.Shaymin, {form: 'sky'})]: {
        badge: Pokemon(P.Shaymin, {form: 'land'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  griseousorb: {
    filter: [P.Giratina, Pokemon(P.Giratina, {form: 'altered'})],
    pokemon: {
      [P.Giratina]: {
        badge: Pokemon(P.Giratina, {form: 'origin'}),
        changeForm: true,
      },
      [Pokemon(P.Giratina, {form: 'altered'})]: {
        badge: Pokemon(P.Giratina, {form: 'origin'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  gracidea: {
    filter: [P.Shaymin, Pokemon(P.Shaymin, {form: 'land'})],
    pokemon: {
      [P.Shaymin]: {
        badge: Pokemon(P.Shaymin, {form: 'sky'}),
        changeForm: true,
      },
      [Pokemon(P.Shaymin, {form: 'land'})]: {
        badge: Pokemon(P.Shaymin, {form: 'sky'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  brokenfan: {
    filter: [P.Rotom, P.Rotom_Fan, P.Rotom_Frost, P.Rotom_Heat, P.Rotom_Mow, P.Rotom_Wash],
    pokemon: {
      [P.Rotom]: {
        badge: P.Rotom_Fan,
        changeForm: true,
      },
      [P.Rotom_Fan]: {
        badge: P.Rotom_Fan,
        changeForm: true,
        noop: true,
      },
      [P.Rotom_Frost]: {
        badge: P.Rotom_Fan,
        changeForm: true,
      },
      [P.Rotom_Heat]: {
        badge: P.Rotom_Fan,
        changeForm: true,
      },
      [P.Rotom_Mow]: {
        badge: P.Rotom_Fan,
        changeForm: true,
      },
      [P.Rotom_Wash]: {
        badge: P.Rotom_Fan,
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  brokenfridge: {
    filter: [P.Rotom, P.Rotom_Fan, P.Rotom_Frost, P.Rotom_Heat, P.Rotom_Mow, P.Rotom_Wash],
    pokemon: {
      [P.Rotom]: {
        badge: P.Rotom_Frost,
        changeForm: true,
      },
      [P.Rotom_Fan]: {
        badge: P.Rotom_Frost,
        changeForm: true,
      },
      [P.Rotom_Frost]: {
        badge: P.Rotom_Frost,
        changeForm: true,
        noop: true,
      },
      [P.Rotom_Heat]: {
        badge: P.Rotom_Frost,
        changeForm: true,
      },
      [P.Rotom_Mow]: {
        badge: P.Rotom_Frost,
        changeForm: true,
      },
      [P.Rotom_Wash]: {
        badge: P.Rotom_Frost,
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  brokenmicrowave: {
    filter: [P.Rotom, P.Rotom_Fan, P.Rotom_Frost, P.Rotom_Heat, P.Rotom_Mow, P.Rotom_Wash],
    pokemon: {
      [P.Rotom]: {
        badge: P.Rotom_Heat,
        changeForm: true,
      },
      [P.Rotom_Fan]: {
        badge: P.Rotom_Heat,
        changeForm: true,
      },
      [P.Rotom_Frost]: {
        badge: P.Rotom_Heat,
        changeForm: true,
      },
      [P.Rotom_Heat]: {
        badge: P.Rotom_Heat,
        changeForm: true,
        noop: true,
      },
      [P.Rotom_Mow]: {
        badge: P.Rotom_Heat,
        changeForm: true,
      },
      [P.Rotom_Wash]: {
        badge: P.Rotom_Heat,
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  brokenmower: {
    filter: [P.Rotom, P.Rotom_Fan, P.Rotom_Frost, P.Rotom_Heat, P.Rotom_Mow, P.Rotom_Wash],
    pokemon: {
      [P.Rotom]: {
        badge: P.Rotom_Mow,
        changeForm: true,
      },
      [P.Rotom_Fan]: {
        badge: P.Rotom_Mow,
        changeForm: true,
      },
      [P.Rotom_Frost]: {
        badge: P.Rotom_Mow,
        changeForm: true,
      },
      [P.Rotom_Heat]: {
        badge: P.Rotom_Mow,
        changeForm: true,
      },
      [P.Rotom_Mow]: {
        badge: P.Rotom_Mow,
        changeForm: true,
        noop: true,
      },
      [P.Rotom_Wash]: {
        badge: P.Rotom_Mow,
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  brokenwasher: {
    filter: [P.Rotom, P.Rotom_Fan, P.Rotom_Frost, P.Rotom_Heat, P.Rotom_Mow, P.Rotom_Wash],
    pokemon: {
      [P.Rotom]: {
        badge: P.Rotom_Wash,
        changeForm: true,
      },
      [P.Rotom_Fan]: {
        badge: P.Rotom_Wash,
        changeForm: true,
      },
      [P.Rotom_Frost]: {
        badge: P.Rotom_Wash,
        changeForm: true,
      },
      [P.Rotom_Heat]: {
        badge: P.Rotom_Wash,
        changeForm: true,
      },
      [P.Rotom_Mow]: {
        badge: P.Rotom_Wash,
        changeForm: true,
      },
      [P.Rotom_Wash]: {
        badge: P.Rotom_Wash,
        changeForm: true,
        noop: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  brokenlight: {
    filter: [P.Rotom, P.Rotom_Fan, P.Rotom_Frost, P.Rotom_Heat, P.Rotom_Mow, P.Rotom_Wash],
    pokemon: {
      [P.Rotom]: {
        badge: P.Rotom,
        changeForm: true,
        noop: true,
      },
      [P.Rotom_Fan]: {
        badge: P.Rotom,
        changeForm: true,
      },
      [P.Rotom_Frost]: {
        badge: P.Rotom,
        changeForm: true,
      },
      [P.Rotom_Heat]: {
        badge: P.Rotom,
        changeForm: true,
      },
      [P.Rotom_Mow]: {
        badge: P.Rotom,
        changeForm: true,
      },
      [P.Rotom_Wash]: {
        badge: P.Rotom,
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  expcandyxs: {
    // 4/(x * .75) <= 1/2, x ~ 12
    filter: getPokemonLevel(12),
    pokemon: getPokemonMap(12),
    usable: () => true,
    consumes: () => true,
  },
  expcandys: {
    // 4/(x * .5) <= 1/2, x ~ 16
    filter: getPokemonLevel(16),
    pokemon: getPokemonMap(16),
    usable: () => true,
    consumes: () => true,
  },
  expcandym: {
    // 4/(x * .33) <= 1/2, x ~ 24
    filter: getPokemonLevel(24),
    pokemon: getPokemonMap(24),
    usable: () => true,
    consumes: () => true,
  },
  expcandyl: {
    // 4/(x * .25) <= 1/2, x ~ 36
    filter: getPokemonLevel(36),
    pokemon: getPokemonMap(36),
    usable: () => true,
    consumes: () => true,
  },
  expcandyxl: {
    // 4/(x * .15) <= 1/2, x ~ 54
    filter: getPokemonLevel(54),
    pokemon: getPokemonMap(54),
    usable: () => true,
    consumes: () => true,
  },
  rarecandy: {
    // x = yes
    filter: getPokemonLevel(100),
    pokemon: getPokemonMap(100),
    usable: () => true,
    consumes: () => true,
  },
}

export interface ItemUsageParams {
  target: P.BadgeId,
  item: ItemId
  location: Location,
  currentBadges: P.BadgeId[]
  hours: number,
  items: Record<ItemId, number>
}

export interface UseItemOutput {
  index: number
  output: P.BadgeId,
  others?: P.BadgeId[],
  consumedItem: boolean
}

const locationSpecificPokemon: P.BadgeId[] = [P.Magneton, P.Nosepass, P.Eevee]
const evolutionCandy: ItemId[] = ['expcandyxs', 'expcandys', 'expcandym', 'expcandyl', 'expcandyxl', 'rarecandy']

export function useItem(params: ItemUsageParams): UseItemOutput {
  const {target, item, location, currentBadges, hours, items} = params
  const index = currentBadges.indexOf(target)
  const badge = Badge.toBadge(target)
  const processedTargetBadge = {...badge}
  processedTargetBadge.shiny = false
  processedTargetBadge.variant = undefined
  const processedTarget = Badge.toString(processedTargetBadge)
  const simple = Pkmn.get(target).key
  processedTargetBadge.gender = undefined
  const sansgender = Badge.toString(processedTargetBadge)

  const availablity: Availability = ItemAvailability[item]
  if (!availablity) {
    throw new Error(`Cannot use item ${item} on any target`)
  }
  if (Badge.exactSpecies2(availablity.filter, simple)?.length === 0) {
    throw new Error(`Cannot use item ${item} on target ${target}`)
  }
  if (!availablity.usable(processedTarget, currentBadges, hours)) {
    throw new Error(`Cannot use item ${item} on target ${target} at this time`)
  }

  if (evolutionCandy.includes(item) && locationSpecificPokemon.includes(simple)) {
    // eg. If you have a Magneton and it is not in a magnetic field, do nothing here
    if (simple === P.Magneton && location.magneticField) {
      badge.id = Badge.toBadge(P.Magnezone).id
      return {
        consumedItem: true,
        index,
        output: Badge.toString(badge)
      }
    }

    if (simple === P.Nosepass && location.magneticField) {
      badge.id = Badge.toBadge(P.Probopass).id
      return {
        consumedItem: true,
        index,
        output: Badge.toString(badge)
      }
    }

    if (simple === P.Eevee && location.mossyRock) {
      badge.id = Badge.toBadge(P.Leafeon).id
      return {
        consumedItem: true,
        index,
        output: Badge.toString(badge)
      }
    }

    if (simple === P.Eevee && location.icyRock) {
      badge.id = Badge.toBadge(P.Glaceon).id
      return {
        consumedItem: true,
        index,
        output: Badge.toString(badge)
      }
    }

    throw new Error(`Item ${item} cannot be used in this location ${location.label} for ${simple}`)
  }

  let transform: EvolutionEntry;
  if (typeof availablity.pokemon[simple] === 'object') {
    transform = availablity.pokemon[simple] as EvolutionEntry
  } else if (typeof availablity.pokemon[processedTarget] === 'object') {
    transform = availablity.pokemon[processedTarget] as EvolutionEntry
  } else if (typeof availablity.pokemon[sansgender] === 'object') {
    transform = availablity.pokemon[sansgender] as EvolutionEntry
  } else if (typeof availablity.pokemon[simple] === 'function') {
    // Evaluate based on the time.
    const evoFunction = availablity.pokemon[simple] as EvolutionEntryFunction
    transform = evoFunction(hours, Pkmn.get(target))
  } else {
    throw new Error(`Item ${item} has no relationship to ${simple}`)
  }
  if (!transform?.badge) {
    throw new Error(`Item ${item} does nothing to ${simple}`)
  }
  if (transform.noop) {
    throw new Error(`Item ${item} did nothin to ${simple}. Maybe try with other condition?`)
  }

  const transformBadge = Badge.toBadge(transform.badge)
  const currentBadge = Badge.toBadge(currentBadges[index])
  currentBadge.id = transformBadge.id
  if (transformBadge.form) {
    currentBadge.form = transformBadge.form
  } else if (transform.changeForm) {
    // Castform
    currentBadge.form = transformBadge.form
  }
  const response: UseItemOutput = {
    index,
    consumedItem: availablity.consumes(target),
    output: Badge.toString(currentBadge)
  }

  if (badge.id === 290) { // Nincada
    if (items.pokeball > 0) {
      items.pokeball--
      const shedinja = badge
      shedinja.id = 292 // Shedinja
      response.others = [Badge.toString(shedinja)]
    }
  }

  return response
}
