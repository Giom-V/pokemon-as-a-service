import { Badge, MATCH_FILTER, Pokemon } from "./badge2";
import { Location } from "./locations-list";
import { datastore } from "./pokemon";
import { BadgeId, PokemonDoc } from "./pokemon/types";
import { ItemId } from "./items-list";
import * as P from './type-pokemon'
import * as Pkmn from './pokemon'
import { MoveId } from "./type-move";
import randomItem from "./random-item";

export interface EvolutionEntry {
  /**
   * The badge ID of the new Pokemon
   */
  badge: BadgeId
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

type EvolutionMap = {[pkmnId in BadgeId]?: EvolutionEntry | EvolutionEntryFunction}

export interface Availability {
  pokemon: EvolutionMap
  filter: BadgeId[]
  usable: (target: BadgeId, currentPokemon: BadgeId[], hours: number) => boolean
  consumes: (target: BadgeId) => boolean
}

const friendshipList: BadgeId[] = [
  P.Golbat, P.Chansey, P.Eevee, P.Pichu, P.Cleffa, P.Igglybuff, P.Togepi,
  P.Azurill, P.Budew, P.Chingling, P.Munchlax, P.Buneary, P.Riolu,
  P.Woobat, P.Swadloon,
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
  [P.Woobat]: {
    badge: P.Swoobat,
  },
  [P.Swadloon]: {
    badge: P.Leavanny,
  },
}

export function getPokemonLevel(level) {
  return Object.entries(datastore).filter(([, value]) => {
    if (value.levelAt !== undefined && value.levelAt <= level) {
      return true
    }
    return false
  }).map(([key]) => key as BadgeId)
}

function getPokemonMap(level) {
  const map: EvolutionMap = {}
  Object.entries(datastore).forEach(([key, value]) => {
    if (value.levelAt !== undefined && value.levelAt <= level) {
      if (value.gender) {
        value.gender.forEach(g => {
          map[`${key}-${g}`] = {
            badge: value.levelTo as BadgeId
          }
        })
      } else if (value.forms) {
        // Pokemon with both gender/form changes will still break
        value.forms.forEach(f => {
          map[`${key}-${f}`] = {
            badge: value.levelTo as BadgeId
          }
        })
      }
      if (Array.isArray(value.levelTo)) {
        map[key] = (_, value) => {
          return { badge: randomItem(value.levelTo as BadgeId[]) as BadgeId }
        }
      } else {
        map[key] = {
          badge: value.levelTo!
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
      P.Pansear,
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
      [P.Pansear]: {
        badge: P.Simisear,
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
      P.Pansage,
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
      },
      [P.Pansage]: {
        badge: P.Simisage,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  thunderstone: {
    filter: [
      P.Pikachu,
      P.Eevee,
      P.Eelektrik,
    ],
    pokemon: {
      [P.Pikachu]: {
        badge: P.Raichu,
      },
      [P.Eevee]: {
        badge: P.Jolteon,
      },
      [P.Eelektrik]: {
        badge: P.Eelektross,
      },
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
      P.Panpour,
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
      },
      [P.Panpour]: {
        badge: P.Simipour,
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
      P.Munna,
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
      [P.Munna]: {
        badge: P.Musharna,
      },
    },
    usable: () => true,
    consumes: () => true,
  },
  sunstone: {
    filter: [
      P.Gloom,
      P.Sunkern,
      P.Cottonee,
      P.Petilil,
    ],
    pokemon: {
      [P.Gloom]: {
        badge: P.Bellossom,
      },
      [P.Sunkern]: {
        badge: P.Sunflora,
      },
      [P.Cottonee]: {
        badge: P.Whimsicott,
      },
      [P.Petilil]: {
        badge: P.Lilligant,
      },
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
      P.Lampent,
    ],
    pokemon: {
      [P.Murkrow]: {
        badge: P.Honchkrow,
      },
      [P.Misdreavus]: {
        badge: P.Mismagius,
      },
      [P.Lampent]: {
        badge: P.Chandelure,
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  shinystone: {
    filter: [
      P.Togetic,
      P.Roselia,
      P.Minccino,
    ],
    pokemon: {
      [P.Togetic]: {
        badge: P.Togekiss,
      },
      [P.Roselia]: {
        badge: P.Roserade,
      },
      [P.Minccino]: {
        badge: P.Cinccino,
      },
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
    usable: () => true,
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
      Pokemon(P.Meloetta, {form: 'pirouette'}),
      Pokemon(P.Keldeo, {form: 'resolute'}),
      Pokemon(P.Kyurem, {form: 'black'}),
      Pokemon(P.Kyurem, {form: 'white'}),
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
      },
      [Pokemon(P.Keldeo, {form: 'resolute'})]: {
        badge: Pokemon(P.Keldeo, {form: 'ordinary'}),
        changeForm: true,
      },
      [Pokemon(P.Meloetta, {form: 'pirouette'})]: {
        badge: Pokemon(P.Meloetta, {form: 'aria'}),
        changeForm: true,
      },
      [Pokemon(P.Kyurem, {form: 'black'})]: {
        badge: P.Kyurem,
        changeForm: true,
      },
      [Pokemon(P.Kyurem, {form: 'white'})]: {
        badge: P.Kyurem,
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  'tm-Relic Song': {
    filter: [Pokemon(P.Meloetta, {form: 'aria'})],
    pokemon: {
      [Pokemon(P.Meloetta, {form: 'aria'})]: {
        badge: Pokemon(P.Meloetta, {form: 'pirouette'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  'tm-Secret Sword': {
    filter: [Pokemon(P.Keldeo, {form: 'ordinary'})],
    pokemon: {
      [Pokemon(P.Keldeo, {form: 'ordinary'})]: {
        badge: Pokemon(P.Keldeo, {form: 'resolute'}),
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
  dnasplicerblack: {
    filter: [P.Kyurem],
    pokemon: {
      [P.Kyurem]: {
        badge: Pokemon(P.Kyurem, {form: 'black'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  dnasplicerwhite: {
    filter: [P.Kyurem],
    pokemon: {
      [P.Kyurem]: {
        badge: Pokemon(P.Kyurem, {form: 'white'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  revealglass: {
    filter: [
      Pokemon(P.Tornadus, {form: 'incarnate'}),
      Pokemon(P.Tornadus, {form: 'therian'}),
      Pokemon(P.Thundurus, {form: 'incarnate'}),
      Pokemon(P.Thundurus, {form: 'therian'}),
      Pokemon(P.Landorus, {form: 'incarnate'}),
      Pokemon(P.Landorus, {form: 'therian'}),
    ],
    pokemon: {
      [Pokemon(P.Tornadus, {form: 'incarnate'})]: {
        badge: Pokemon(P.Tornadus, {form: 'therian'}),
        changeForm: true,
      },
      [Pokemon(P.Tornadus, {form: 'therian'})]: {
        badge: Pokemon(P.Tornadus, {form: 'incarnate'}),
        changeForm: true,
      },
      [Pokemon(P.Thundurus, {form: 'incarnate'})]: {
        badge: Pokemon(P.Thundurus, {form: 'therian'}),
        changeForm: true,
      },
      [Pokemon(P.Thundurus, {form: 'therian'})]: {
        badge: Pokemon(P.Thundurus, {form: 'incarnate'}),
        changeForm: true,
      },
      [Pokemon(P.Landorus, {form: 'incarnate'})]: {
        badge: Pokemon(P.Landorus, {form: 'therian'}),
        changeForm: true,
      },
      [Pokemon(P.Landorus, {form: 'therian'})]: {
        badge: Pokemon(P.Landorus, {form: 'incarnate'}),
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
  target: BadgeId,
  item: ItemId
  location: Location,
  currentBadges: BadgeId[]
  hours: number,
  items: Record<ItemId, number>
}

export interface UseItemOutput {
  /**
   * @deprecated We are using a map now
   */
  index: number
  /**
   * Badge of the changed Pokemon
   */
  output: BadgeId,
  /**
   * Really only useful for Shedinja
   */
  others?: BadgeId[],
  /**
   * Whether the provided item should be removed.
   */
  consumedItem: boolean
}

const locationSpecificPokemon: BadgeId[] = [P.Magneton, P.Nosepass, P.Eevee]
// Make a specific list here so that something like 'ragecandybar' doesn't get
// identified as 'candy'.
const evolutionCandy: ItemId[] = [
  'expcandyxs', 'expcandys', 'expcandym', 'expcandyl', 'expcandyxl', 'rarecandy'
]

export function useItem(params: ItemUsageParams): UseItemOutput {
  const {target, item, location, currentBadges, hours, items} = params
  const index = currentBadges.indexOf(target)
  const badge = new Badge(target)
  const processedTargetBadge = new Badge(target)
  processedTargetBadge.shiny = false
  processedTargetBadge.variant = undefined
  const processedTarget = processedTargetBadge.toString()
  const simple = Pkmn.get(target)!.key
  processedTargetBadge.gender = ''
  const sansgender = processedTargetBadge.toString()

  const availablity: Availability = ItemAvailability[item]!
  if (!availablity) {
    throw new Error(`Cannot use item ${item} on any target`)
  }
  if (!Badge.match(target, availablity.filter, MATCH_FILTER).match) {
    throw new Error(`Cannot use item ${item} on target ${target}`)
  }
  if (!availablity.usable(processedTarget, currentBadges, hours)) {
    throw new Error(`Cannot use item ${item} on target ${target} at this time`)
  }

  if (evolutionCandy.includes(item) && locationSpecificPokemon.includes(simple)) {
    // eg. If you have a Magneton and it is not in a magnetic field, do nothing here
    if (simple === P.Magneton && location.magneticField) {
      badge.id = new Badge(P.Magnezone).id
      return {
        consumedItem: true,
        index,
        output: badge.toString()
      }
    }

    if (simple === P.Nosepass && location.magneticField) {
      badge.id = new Badge(P.Probopass).id
      return {
        consumedItem: true,
        index,
        output: badge.toString()
      }
    }

    if (simple === P.Eevee && location.mossyRock) {
      badge.id = new Badge(P.Leafeon).id
      return {
        consumedItem: true,
        index,
        output: badge.toString()
      }
    }

    if (simple === P.Eevee && location.icyRock) {
      badge.id = new Badge(P.Glaceon).id
      return {
        consumedItem: true,
        index,
        output: badge.toString()
      }
    }

    throw new Error(`Item ${item} cannot be used in this location ${location.label} for ${simple}`)
  }

  let transform: EvolutionEntry;
  if (typeof availablity.pokemon[target] === 'object') {
    transform = availablity.pokemon[target] as EvolutionEntry
  } else if (typeof availablity.pokemon[processedTarget] === 'object') {
    transform = availablity.pokemon[processedTarget] as EvolutionEntry
  } else if (typeof availablity.pokemon[simple] === 'object') {
    transform = availablity.pokemon[simple] as EvolutionEntry
  } else if (typeof availablity.pokemon[sansgender] === 'object') {
    transform = availablity.pokemon[sansgender] as EvolutionEntry
  } else if (typeof availablity.pokemon[simple] === 'function') {
    // Evaluate based on the time.
    const evoFunction = availablity.pokemon[simple] as EvolutionEntryFunction
    transform = evoFunction(hours, Pkmn.get(target)!)
  } else {
    throw new Error(`Item ${item} has no relationship to ${simple} (${target}, ${processedTarget}), must match ${JSON.stringify(availablity.pokemon)}, got ${typeof availablity.pokemon[target]}`)
  }
  if (!transform?.badge) {
    throw new Error(`Item ${item} does nothing to ${simple}`)
  }
  if (transform.noop) {
    throw new Error(`Item ${item} did nothing to ${simple}. Maybe try with other conditions?`)
  }

  const transformBadge = new Badge(transform.badge)
  const dbTransform = Pkmn.get(transform.badge)!
  const currentBadge = new Badge(currentBadges[index])
  currentBadge.id = transformBadge.id
  if (transformBadge.form) {
    currentBadge.form = transformBadge.form
  } else if (transform.changeForm) {
    // Castform
    currentBadge.form = transformBadge.form
  }
  if (!transform.changeForm) {
    // For Burmy-X to Mothim
    if (!dbTransform.syncableForms?.includes(currentBadge.form) && transformBadge.form !== currentBadge.form) {
      currentBadge.form = randomItem(dbTransform.syncableForms || [])
    }
    // For Cherubi to Cherrim-X
    if (dbTransform.syncableForms && !currentBadge.form) {
      currentBadge.form = randomItem(dbTransform.syncableForms)
    }
  }
  const response: UseItemOutput = {
    index,
    consumedItem: availablity.consumes(target),
    output: currentBadge.toString()
  }

  if (badge.id === 290) { // Nincada
    if (items.pokeball > 0) {
      items.pokeball--
      const shedinja = badge
      shedinja.id = 292 // Shedinja
      response.others = [shedinja.toString()]
    }
  }

  return response
}

export function getEligiblePokemonForMove(move: MoveId, isTr: boolean): Availability {
  const pokemon = {}
  Object.entries(datastore).forEach(([key, pkmn]) => {
    pkmn.novelMoves?.forEach(moveList => {
      if (moveList.includes(move)) {
        // Will have issues for duplicate moves in different variants
        pokemon[key] = {
          badge: key, // Placeholder
        }
      }
    })
  })

  return {
    filter: Object.keys(pokemon) as BadgeId[],
    pokemon,
    usable: () => true,
    consumes: () => isTr, // TODO: Depends on TM/TR
  }
}

export function getVariantForMove(species: BadgeId, move: MoveId) {
  const dbPkmn = Pkmn.get(species)
  if (dbPkmn === undefined) {
    throw new Error(`${species} DNE`)
  }
  if (dbPkmn.novelMoves === undefined) {
    throw new Error(`${species} cannot learn any other moves`)
  }
  for (let i = 1; i < dbPkmn?.novelMoves.length; i++) {
    if (dbPkmn.novelMoves[i].includes(move)) {
      return i
    }
  }
  return undefined
}
