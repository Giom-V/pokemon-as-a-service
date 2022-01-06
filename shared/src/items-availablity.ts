import { Badge, MATCH_FILTER, Pokemon } from "./badge3";
import { Location } from "./locations-list";
import { datastore } from "./pokemon";
import { BadgeId, PokemonDoc, PokemonForm } from "./pokemon/types";
import { ItemId } from "./items-list";
import * as P from './type-pokemon'
import * as PI from './type-pokemon-ids'
import * as Pkmn from './pokemon'
import { MoveId } from "./type-move";
import randomItem from "./random-item";
import * as B2 from './badge2'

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
  usable: (target: Badge, currentPokemon: {[pkmnId in BadgeId]?: number}, hours: number) => boolean
  consumes: (target: Badge) => boolean
}

const friendshipList: BadgeId[] = [
  B2.Pokemon(P.Golbat), B2.Pokemon(P.Chansey), B2.Pokemon(P.Eevee), B2.Pokemon(P.Pichu),
  B2.Pokemon(P.Cleffa), B2.Pokemon(P.Igglybuff), B2.Pokemon(P.Togepi), B2.Pokemon(P.Azurill),
  B2.Pokemon(P.Budew), B2.Pokemon(P.Chingling), B2.Pokemon(P.Munchlax), B2.Pokemon(P.Buneary),
  B2.Pokemon(P.Riolu), B2.Pokemon(P.Woobat), B2.Pokemon(P.Swadloon),
]

const friendshipPokemon: EvolutionMap = {
  [B2.Pokemon(P.Golbat)]: {
    badge: B2.Pokemon(P.Crobat)
  },
  [B2.Pokemon(P.Chansey)]: {
    badge: B2.Pokemon(P.Blissey)
  },
  [B2.Pokemon(P.Eevee)]: (hours) => {
    if (hours > 6 && hours < 18) {
      return {
        badge: B2.Pokemon(P.Espeon),
      }
    } else {
      return {
        badge: B2.Pokemon(P.Umbreon),
      }
    }
  },
  [B2.Pokemon(P.Pichu)]: {
    badge: B2.Pokemon(P.Pikachu),
  },
  [B2.Pokemon(P.Cleffa)]: {
    badge: B2.Pokemon(P.Clefairy),
  },
  [B2.Pokemon(P.Igglybuff)]: {
    badge: B2.Pokemon(P.Jigglypuff),
  },
  [B2.Pokemon(P.Togepi)]: {
    badge: B2.Pokemon(P.Togetic),
  },
  [B2.Pokemon(P.Azurill)]: {
    badge: B2.Pokemon(P.Marill)
  },
  [B2.Pokemon(P.Budew)]: (hours) => {
    if (hours > 6 && hours < 18) {
      return {
        badge: B2.Pokemon(P.Roselia),
      }
    } else {
      return {
        badge: B2.Pokemon(P.Budew),
        noop: true,
      }
    }
  },
  [B2.Pokemon(P.Buneary)]: {
    badge: B2.Pokemon(P.Lopunny),
  },
  [B2.Pokemon(P.Chingling)]: (hours) => {
    if (hours > 6 && hours < 18) {
      return {
        badge: B2.Pokemon(P.Chingling),
        noop: true,
      }
    } else {
      return {
        badge: B2.Pokemon(P.Chimecho),
      }
    }
  },
  [B2.Pokemon(P.Riolu)]: (hours) => {
    if (hours > 6 && hours < 18) {
      return {
        badge: B2.Pokemon(P.Lucario),
      }
    } else {
      return {
        badge: B2.Pokemon(P.Riolu),
        noop: true,
      }
    }
  },
  [B2.Pokemon(P.Munchlax)]: {
    badge: B2.Pokemon(P.Snorlax),
  },
  [B2.Pokemon(P.Woobat)]: {
    badge: B2.Pokemon(P.Swoobat),
  },
  [B2.Pokemon(P.Swadloon)]: {
    badge: B2.Pokemon(P.Leavanny),
  },
}

const RotomFilter = [
  B2.Pokemon(P.Rotom),
  B2.Pokemon(P.Rotom, {form: 'fan'}),
  B2.Pokemon(P.Rotom, {form: 'frost'}),
  B2.Pokemon(P.Rotom, {form: 'heat'}),
  B2.Pokemon(P.Rotom, {form: 'mow'}),
  B2.Pokemon(P.Rotom, {form: 'wash'}),
]

const RotomMap = (form?: PokemonForm) => {
  return {
    [B2.Pokemon(P.Rotom)]: {
      badge: B2.Pokemon(P.Rotom, {form}),
      changeForm: true,
      noop: form === undefined,
    },
    [B2.Pokemon(P.Rotom, {form: 'fan'})]: {
      badge: B2.Pokemon(P.Rotom, {form}),
      changeForm: true,
      noop: form === 'fan',
    },
    [B2.Pokemon(P.Rotom, {form: 'frost'})]: {
      badge: B2.Pokemon(P.Rotom, {form}),
      changeForm: true,
      noop: form === 'frost',
    },
    [B2.Pokemon(P.Rotom, {form: 'heat'})]: {
      badge: B2.Pokemon(P.Rotom, {form}),
      changeForm: true,
      noop: form === 'heat',
    },
    [B2.Pokemon(P.Rotom, {form: 'mow'})]: {
      badge: B2.Pokemon(P.Rotom, {form}),
      changeForm: true,
      noop: form === 'mow',
    },
    [B2.Pokemon(P.Rotom, {form: 'wash'})]: {
      badge: B2.Pokemon(P.Rotom, {form}),
      changeForm: true,
      noop: form === 'wash',
    },
  }
}

export function getPokemonLevel(level) {
  return Object.entries(datastore).filter(([, value]) => {
    if (value.levelAt !== undefined && value.levelAt <= level) {
      return true
    }
    return false
  }).map(([key]) => Badge.fromLegacy(key).toString() as BadgeId)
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
      B2.Pokemon(P.Vulpix),
      B2.Pokemon(P.Growlithe),
      B2.Pokemon(P.Eevee),
      B2.Pokemon(P.Pansear),
    ],
    pokemon: {
      [B2.Pokemon(P.Vulpix)]: {
        badge: B2.Pokemon(P.Ninetales),
      },
      [B2.Pokemon(P.Growlithe)]: {
        badge: B2.Pokemon(P.Arcanine),
      },
      [B2.Pokemon(P.Eevee)]: {
        badge: B2.Pokemon(P.Flareon)
      },
      [B2.Pokemon(P.Pansear)]: {
        badge: B2.Pokemon(P.Simisear),
      },
    },
    usable: () => true,
    consumes: () => true,
  },
  leafstone: {
    filter: [
      B2.Pokemon(P.Gloom),
      B2.Pokemon(P.Weepinbell),
      B2.Pokemon(P.Exeggcute),
      B2.Pokemon(P.Nuzleaf),
      B2.Pokemon(P.Pansage),
    ],
    pokemon: {
      [B2.Pokemon(P.Gloom)]: {
        badge: B2.Pokemon(P.Vileplume),
      },
      [B2.Pokemon(P.Weepinbell)]: {
        badge: B2.Pokemon(P.Victreebel),
      },
      [B2.Pokemon(P.Exeggcute)]: {
        badge: B2.Pokemon(P.Exeggutor),
      },
      [B2.Pokemon(P.Nuzleaf)]: {
        badge: B2.Pokemon(P.Shiftry),
      },
      [B2.Pokemon(P.Pansage)]: {
        badge: B2.Pokemon(P.Simisage),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  thunderstone: {
    filter: [
      B2.Pokemon(P.Pikachu),
      B2.Pokemon(P.Eevee),
      B2.Pokemon(P.Eelektrik),
    ],
    pokemon: {
      [B2.Pokemon(P.Pikachu)]: {
        badge: B2.Pokemon(P.Raichu),
      },
      [B2.Pokemon(P.Eevee)]: {
        badge: B2.Pokemon(P.Jolteon),
      },
      [B2.Pokemon(P.Eelektrik)]: {
        badge: B2.Pokemon(P.Eelektross),
      },
    },
    usable: () => true,
    consumes: () => true,
  },
  waterstone: {
    filter: [
      B2.Pokemon(P.Poliwhirl),
      B2.Pokemon(P.Shellder),
      B2.Pokemon(P.Staryu),
      B2.Pokemon(P.Eevee),
      B2.Pokemon(P.Lombre),
      B2.Pokemon(P.Panpour),
    ],
    pokemon: {
      [B2.Pokemon(P.Poliwhirl)]: {
        badge: B2.Pokemon(P.Poliwrath),
      },
      [B2.Pokemon(P.Shellder)]: {
        badge: B2.Pokemon(P.Cloyster),
      },
      [B2.Pokemon(P.Staryu)]: {
        badge: B2.Pokemon(P.Starmie),
      },
      [B2.Pokemon(P.Eevee)]: {
        badge: B2.Pokemon(P.Vaporeon),
      },
      [B2.Pokemon(P.Lombre)]: {
        badge: B2.Pokemon(P.Ludicolo),
      },
      [B2.Pokemon(P.Panpour)]: {
        badge: B2.Pokemon(P.Simipour),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  moonstone: {
    filter: [
      B2.Pokemon(P.Nidorina),
      B2.Pokemon(P.Nidorino),
      B2.Pokemon(P.Clefairy),
      B2.Pokemon(P.Jigglypuff),
      B2.Pokemon(P.Skitty),
      B2.Pokemon(P.Munna),
    ],
    pokemon: {
      [B2.Pokemon(P.Nidorina)]: {
        badge: B2.Pokemon(P.Nidoqueen),
      },
      [B2.Pokemon(P.Nidorino)]: {
        badge: B2.Pokemon(P.Nidoking),
      },
      [B2.Pokemon(P.Clefairy)]: {
        badge: B2.Pokemon(P.Clefable),
      },
      [B2.Pokemon(P.Jigglypuff)]: {
        badge: B2.Pokemon(P.Wigglytuff),
      },
      [B2.Pokemon(P.Skitty)]: {
        badge: B2.Pokemon(P.Delcatty),
      },
      [B2.Pokemon(P.Munna)]: {
        badge: B2.Pokemon(P.Musharna),
      },
    },
    usable: () => true,
    consumes: () => true,
  },
  sunstone: {
    filter: [
      B2.Pokemon(P.Gloom),
      B2.Pokemon(P.Sunkern),
      B2.Pokemon(P.Cottonee),
      B2.Pokemon(P.Petilil),
    ],
    pokemon: {
      [B2.Pokemon(P.Gloom)]: {
        badge: B2.Pokemon(P.Bellossom),
      },
      [B2.Pokemon(P.Sunkern)]: {
        badge: B2.Pokemon(P.Sunflora),
      },
      [B2.Pokemon(P.Cottonee)]: {
        badge: B2.Pokemon(P.Whimsicott),
      },
      [B2.Pokemon(P.Petilil)]: {
        badge: B2.Pokemon(P.Lilligant),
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
      B2.Pokemon(P.Murkrow),
      B2.Pokemon(P.Misdreavus),
      B2.Pokemon(P.Lampent),
    ],
    pokemon: {
      [B2.Pokemon(P.Murkrow)]: {
        badge: B2.Pokemon(P.Honchkrow),
      },
      [B2.Pokemon(P.Misdreavus)]: {
        badge: B2.Pokemon(P.Mismagius),
      },
      [B2.Pokemon(P.Lampent)]: {
        badge: B2.Pokemon(P.Chandelure),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  shinystone: {
    filter: [
      B2.Pokemon(P.Togetic),
      B2.Pokemon(P.Roselia),
      B2.Pokemon(P.Minccino),
    ],
    pokemon: {
      [B2.Pokemon(P.Togetic)]: {
        badge: B2.Pokemon(P.Togekiss),
      },
      [B2.Pokemon(P.Roselia)]: {
        badge: B2.Pokemon(P.Roserade),
      },
      [B2.Pokemon(P.Minccino)]: {
        badge: B2.Pokemon(P.Cinccino),
      },
    },
    usable: () => true,
    consumes: () => true,
  },
  dawnstone: {
    filter: [
      B2.Pokemon(P.Snorunt, {gender: 'female'}),
      B2.Pokemon(P.Kirlia, {gender: 'male'}),
    ],
    pokemon: {
      [B2.Pokemon(P.Snorunt, {gender: 'female'})]: {
        badge: B2.Pokemon(P.Froslass)
      },
      [B2.Pokemon(P.Kirlia, {gender: 'male'})]: {
        badge: B2.Pokemon(P.Gallade),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  protein: {
    filter: [
      B2.Pokemon(P.Tyrogue),
    ],
    pokemon: {
      [B2.Pokemon(P.Tyrogue)]: {
        badge: B2.Pokemon(P.Hitmonlee),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  iron: {
    filter: [
      B2.Pokemon(P.Tyrogue),
    ],
    pokemon: {
      [B2.Pokemon(P.Tyrogue)]: {
        badge: B2.Pokemon(P.Hitmonchan),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  carbos: {
    filter: [
      B2.Pokemon(P.Tyrogue),
    ],
    pokemon: {
      [B2.Pokemon(P.Tyrogue)]: {
        badge: B2.Pokemon(P.Hitmontop),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  pomeg: {
    filter: friendshipList,
    pokemon: friendshipPokemon,
    usable: (badge) => {
      // Check that this is not a recent Pokémon
      if (!badge.personality.affectionate) {
        // This Pokémon needs to spend more time with you
        // FIXME: Pass through affection
        // return false
      }
      return true
    },
    consumes: () => true,
  },
  kelpsy: {
    filter: friendshipList,
    pokemon: friendshipPokemon,
    usable: (badge) => {
      // Check that this is not a recent Pokémon, but more recent
      if (!badge.personality.affectionate) {
        // FIXME: Pass through affection
        // return false
      }
      return true
    },
    consumes: () => true,
  },
  prismscale: {
    filter: [
      B2.Pokemon(P.Feebas),
    ],
    pokemon: {
      [B2.Pokemon(P.Feebas)]: {
        badge: B2.Pokemon(P.Milotic),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  razorclaw: {
    filter: [
      B2.Pokemon(P.Sneasel),
    ],
    pokemon: {
      [B2.Pokemon(P.Sneasel)]: {
        badge: B2.Pokemon(P.Weavile),
      }
    },
    usable: (_, __, hours) => {
      // Do this at night
      return hours >= 18 || hours < 6
    },
    consumes: () => true,
  },
  razorfang: {
    filter: [
      B2.Pokemon(P.Gligar),
    ],
    pokemon: {
      [B2.Pokemon(P.Gligar)]: {
        badge: B2.Pokemon(P.Gliscor),
      }
    },
    usable: (_, __, hours) => {
      // Do this at night
      return hours >= 18 || hours < 6
    },
    consumes: () => true,
  },
  ovalstone: {
    filter: [
      B2.Pokemon(P.Happiny)
    ],
    pokemon: {
      [B2.Pokemon(P.Happiny)]: {
        badge: B2.Pokemon(P.Chansey),
      }
    },
    usable: (_, __, hours) => {
      // Do this at day
      return hours < 18 || hours >= 6
    },
    consumes: () => true,
  },
  'tm-Rollout': {
    filter: [
      B2.Pokemon(P.Lickitung),
    ],
    pokemon: {
      [B2.Pokemon(P.Lickitung)]: {
        badge: B2.Pokemon(P.Lickilicky),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  'tm-Double Hit': {
    filter: [
      B2.Pokemon(P.Aipom),
    ],
    pokemon: {
      [B2.Pokemon(P.Aipom)]: {
        badge: B2.Pokemon(P.Ambipom),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  'tm-Ancient Power': {
    filter: [
      B2.Pokemon(P.Tangela),
      B2.Pokemon(P.Yanma),
      B2.Pokemon(P.Piloswine),
    ],
    pokemon: {
      [B2.Pokemon(P.Tangela)]: {
        badge: B2.Pokemon(P.Tangrowth),
      },
      [B2.Pokemon(P.Yanma)]: {
        badge: B2.Pokemon(P.Yanmega),
      },
      [B2.Pokemon(P.Piloswine)]: {
        badge: B2.Pokemon(P.Mamoswine),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  'tr-Mimic': {
    filter: [
      B2.Pokemon(P.Bonsly),
      B2.Pokemon(P.Mime_Jr),
    ],
    pokemon: {
      [B2.Pokemon(P.Bonsly)]: {
        badge: B2.Pokemon(P.Sudowoodo),
      },
      [B2.Pokemon(P.Mime_Jr)]: {
        badge: B2.Pokemon(P.Mr_Mime),
      }
    },
    usable: () => true,
    consumes: () => true,
  },
  'tr-Sunny Day': {
    filter: [
      B2.Pokemon(P.Castform),
      B2.Pokemon(P.Castform, {form: 'rainy'}),
      B2.Pokemon(P.Castform, {form: 'snowy'}),
      B2.Pokemon(P.Cherrim),
      B2.Pokemon(P.Cherrim, {form: 'overcast'})],
    pokemon: {
      [B2.Pokemon(P.Castform)]: {
        badge: B2.Pokemon(P.Castform, {form: 'sunny'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Castform, {form: 'rainy'})]: {
        badge: B2.Pokemon(P.Castform, {form: 'sunny'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Castform, {form: 'rainy'})]: {
        badge: B2.Pokemon(P.Castform, {form: 'sunny'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Cherrim)]: {
        badge: B2.Pokemon(P.Cherrim, {form: 'sunshine'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Cherrim, {form: 'overcast'})]: {
        badge: `${P.Cherrim}-sunshine`,
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  'tr-Rain Dance': {
    filter: [
      B2.Pokemon(P.Castform),
      B2.Pokemon(P.Castform, {form: 'sunny'}),
      B2.Pokemon(P.Castform, {form: 'snowy'}),
    ],
    pokemon: {
      [B2.Pokemon(P.Castform)]: {
        badge: B2.Pokemon(P.Castform, {form: 'rainy'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Castform, {form: 'sunny'})]: {
        badge: B2.Pokemon(P.Castform, {form: 'rainy'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Castform, {form: 'snowy'})]: {
        badge: B2.Pokemon(P.Castform, {form: 'rainy'}),
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  'tr-Hail': {
    filter: [
      B2.Pokemon(P.Castform),
      B2.Pokemon(P.Castform, {form: 'rainy'}),
      B2.Pokemon(P.Castform, {form: 'sunny'}),
    ],
    pokemon: {
      [B2.Pokemon(P.Castform)]: {
        badge: B2.Pokemon(P.Castform, {form: 'snowy'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Castform, {form: 'rainy'})]: {
        badge: B2.Pokemon(P.Castform, {form: 'snowy'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Castform, {form: 'sunny'})]: {
        badge: B2.Pokemon(P.Castform, {form: 'snowy'}),
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  'tr-Defog': {
    filter: [
      B2.Pokemon(P.Castform, {form: 'sunny'}),
      B2.Pokemon(P.Castform, {form: 'rainy'}),
      B2.Pokemon(P.Castform, {form: 'snowy'}),
      B2.Pokemon(P.Cherrim, {form: 'sunshine'}),
      B2.Pokemon(P.Giratina, {form: 'origin'}),
      B2.Pokemon(P.Shaymin, {form: 'sky'}),
      B2.Pokemon(P.Meloetta, {form: 'pirouette'}),
      B2.Pokemon(P.Keldeo, {form: 'resolute'}),
      B2.Pokemon(P.Kyurem, {form: 'black'}),
      B2.Pokemon(P.Kyurem, {form: 'white'}),
    ],
    pokemon: {
      [B2.Pokemon(P.Castform, {form: 'sunny'})]: {
        badge: B2.Pokemon(P.Castform),
        changeForm: true,
      },
      [B2.Pokemon(P.Castform, {form: 'rainy'})]: {
        badge: B2.Pokemon(P.Castform),
        changeForm: true,
      },
      [B2.Pokemon(P.Castform, {form: 'snowy'})]: {
        badge: B2.Pokemon(P.Castform),
        changeForm: true,
      },
      [B2.Pokemon(P.Cherrim, {form: 'sunshine'})]: {
        badge: B2.Pokemon(P.Cherrim, {form: 'overcast'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Giratina, {form: 'origin'})]: {
        badge: B2.Pokemon(P.Giratina, {form: 'altered'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Shaymin, {form: 'sky'})]: {
        badge: B2.Pokemon(P.Shaymin, {form: 'land'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Keldeo, {form: 'resolute'})]: {
        badge: B2.Pokemon(P.Keldeo, {form: 'ordinary'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Meloetta, {form: 'pirouette'})]: {
        badge: B2.Pokemon(P.Meloetta, {form: 'aria'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Kyurem, {form: 'black'})]: {
        badge: B2.Pokemon(P.Kyurem),
        changeForm: true,
      },
      [B2.Pokemon(P.Kyurem, {form: 'white'})]: {
        badge: B2.Pokemon(P.Kyurem),
        changeForm: true,
      },
    },
    usable: () => true,
    consumes: () => false,
  },
  'tm-Relic Song': {
    filter: [B2.Pokemon(P.Meloetta, {form: 'aria'})],
    pokemon: {
      [B2.Pokemon(P.Meloetta, {form: 'aria'})]: {
        badge: B2.Pokemon(P.Meloetta, {form: 'pirouette'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  'tm-Secret Sword': {
    filter: [B2.Pokemon(P.Keldeo, {form: 'ordinary'})],
    pokemon: {
      [B2.Pokemon(P.Keldeo, {form: 'ordinary'})]: {
        badge: B2.Pokemon(P.Keldeo, {form: 'resolute'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  griseousorb: {
    filter: [
      B2.Pokemon(P.Giratina),
      B2.Pokemon(P.Giratina, {form: 'altered'})
    ],
    pokemon: {
      [B2.Pokemon(P.Giratina)]: {
        badge: B2.Pokemon(P.Giratina, {form: 'origin'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Giratina, {form: 'altered'})]: {
        badge: B2.Pokemon(P.Giratina, {form: 'origin'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  gracidea: {
    filter: [
      B2.Pokemon(P.Shaymin),
      B2.Pokemon(P.Shaymin, {form: 'land'})
    ],
    pokemon: {
      [B2.Pokemon(P.Shaymin)]: {
        badge: B2.Pokemon(P.Shaymin, {form: 'sky'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Shaymin, {form: 'land'})]: {
        badge: B2.Pokemon(P.Shaymin, {form: 'sky'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  brokenfan: {
    filter: RotomFilter,
    pokemon: RotomMap('fan'),
    usable: () => true,
    consumes: () => false,
  },
  brokenfridge: {
    filter: RotomFilter,
    pokemon: RotomMap('frost'),
    usable: () => true,
    consumes: () => false,
  },
  brokenmicrowave: {
    filter: RotomFilter,
    pokemon: RotomMap('heat'),
    usable: () => true,
    consumes: () => false,
  },
  brokenmower: {
    filter: RotomFilter,
    pokemon: RotomMap('mow'),
    usable: () => true,
    consumes: () => false,
  },
  brokenwasher: {
    filter: RotomFilter,
    pokemon: RotomMap('wash'),
    usable: () => true,
    consumes: () => false,
  },
  brokenlight: {
    filter: RotomFilter,
    pokemon: RotomMap(undefined),
    usable: () => true,
    consumes: () => false,
  },
  dnasplicerblack: {
    filter: [B2.Pokemon(P.Kyurem)],
    pokemon: {
      [B2.Pokemon(P.Kyurem)]: {
        badge: B2.Pokemon(P.Kyurem, {form: 'black'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  dnasplicerwhite: {
    filter: [B2.Pokemon(P.Kyurem)],
    pokemon: {
      [B2.Pokemon(P.Kyurem)]: {
        badge: B2.Pokemon(P.Kyurem, {form: 'white'}),
        changeForm: true,
      }
    },
    usable: () => true,
    consumes: () => false,
  },
  revealglass: {
    filter: [
      B2.Pokemon(P.Tornadus, {form: 'incarnate'}),
      B2.Pokemon(P.Tornadus, {form: 'therian'}),
      B2.Pokemon(P.Thundurus, {form: 'incarnate'}),
      B2.Pokemon(P.Thundurus, {form: 'therian'}),
      B2.Pokemon(P.Landorus, {form: 'incarnate'}),
      B2.Pokemon(P.Landorus, {form: 'therian'}),
    ],
    pokemon: {
      [B2.Pokemon(P.Tornadus, {form: 'incarnate'})]: {
        badge: B2.Pokemon(P.Tornadus, {form: 'therian'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Tornadus, {form: 'therian'})]: {
        badge: B2.Pokemon(P.Tornadus, {form: 'incarnate'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Thundurus, {form: 'incarnate'})]: {
        badge: B2.Pokemon(P.Thundurus, {form: 'therian'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Thundurus, {form: 'therian'})]: {
        badge: B2.Pokemon(P.Thundurus, {form: 'incarnate'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Landorus, {form: 'incarnate'})]: {
        badge: B2.Pokemon(P.Landorus, {form: 'therian'}),
        changeForm: true,
      },
      [B2.Pokemon(P.Landorus, {form: 'therian'})]: {
        badge: B2.Pokemon(P.Landorus, {form: 'incarnate'}),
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
  pokemon: {[badge in BadgeId]?: number}
  hours: number,
  items: Record<ItemId, number>
}

export interface UseItemOutput {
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

const locationSpecificPokemon: BadgeId[] = [
  B2.Pokemon(P.Magneton),
  B2.Pokemon(P.Nosepass), 
  B2.Pokemon(P.Eevee),
]
// Make a specific list here so that something like 'ragecandybar' doesn't get
// identified as 'candy'.
const evolutionCandy: ItemId[] = [
  'expcandyxs', 'expcandys', 'expcandym', 'expcandyl', 'expcandyxl', 'rarecandy'
]

export function useItem(params: ItemUsageParams): UseItemOutput {
  const {target, item, location, pokemon, hours, items} = params
  // We assume this Pokemon exists
  const badge = target.startsWith('potw-') ? Badge.fromLegacy(target) : new Badge(target)
  const processedTargetBadge = target.startsWith('potw-') ? Badge.fromLegacy(target) : new Badge(target)
  processedTargetBadge.personality.shiny = false
  processedTargetBadge.personality.variant = undefined
  const processedTarget = processedTargetBadge.toLegacyString()
  const simple = badge.toSimple()
  processedTargetBadge.personality.gender = ''
  const sansgender = processedTargetBadge.toLegacyString()

  const availability: Availability = ItemAvailability[item]!
  if (!availability) {
    throw new Error(`Cannot use item ${item} on any target`)
  }
  // FIXME: Need to normalize this badge
  const filter = availability.filter.map(x => {
    if (x.startsWith('potw-')) return x
    return new Badge(x).toLegacyString()
  })
  if (!B2.Badge.match(badge.toLegacyString(), filter, MATCH_FILTER).match) {
    throw new Error(`Cannot use item ${item} on target ${target}/${badge.toLegacyString()}: ${filter}`)
  }
  if (!availability.usable(badge, pokemon, hours)) {
    throw new Error(`Cannot use item ${item} on target ${target}/${badge.toLegacyString()} at this time`)
  }

  if (evolutionCandy.includes(item) && locationSpecificPokemon.includes(simple)) {
    // eg. If you have a Magneton and it is not in a magnetic field, do nothing here
    if (badge.id === PI.Magneton && location.magneticField) {
      badge.id = PI.Magnezone
      return {
        consumedItem: true,
        output: badge.toLegacyString()
      }
    }

    if (badge.id === PI.Nosepass && location.magneticField) {
      badge.id = PI.Probopass
      return {
        consumedItem: true,
        output: badge.toLegacyString(),
      }
    }

    if (badge.id === PI.Eevee && location.mossyRock) {
      badge.id = PI.Leafeon
      return {
        consumedItem: true,
        output: badge.toLegacyString(),
      }
    }

    if (badge.id === PI.Eevee && location.icyRock) {
      badge.id = PI.Glaceon
      return {
        consumedItem: true,
        output: badge.toLegacyString(),
      }
    }

    throw new Error(`Item ${item} cannot be used in this location ${location.label} for ${simple}`)
  }

  let transform: EvolutionEntry;
  if (typeof availability.pokemon[target] === 'object') {
    transform = availability.pokemon[target] as EvolutionEntry
  } else if (typeof availability.pokemon[processedTarget] === 'object') {
    transform = availability.pokemon[processedTarget] as EvolutionEntry
  } else if (typeof availability.pokemon[simple] === 'object') {
    transform = availability.pokemon[simple] as EvolutionEntry
  } else if (typeof availability.pokemon[sansgender] === 'object') {
    transform = availability.pokemon[sansgender] as EvolutionEntry
  } else if (typeof availability.pokemon[simple] === 'function') {
    // Evaluate based on the time.
    const evoFunction = availability.pokemon[simple] as EvolutionEntryFunction
    transform = evoFunction(hours, Pkmn.get(target)!)
  } else {
    throw new Error(`Item ${item} has no relationship to ${simple} (${target}, ${processedTarget}), must match ${JSON.stringify(availability.pokemon)}, got ${typeof availability.pokemon[target]}`)
  }
  if (!transform?.badge) {
    throw new Error(`Item ${item} does nothing to ${simple}`)
  }
  if (transform.noop) {
    throw new Error(`Item ${item} did nothing to ${simple}. Maybe try with other conditions?`)
  }

  const transformBadge = Badge.fromLegacy(transform.badge)
  const dbTransform = Pkmn.get(transform.badge)!
  badge.id = transformBadge.id
  if (transformBadge.personality.form) {
    badge.personality.form = transformBadge.personality.form
  } else if (transform.changeForm) {
    // Castform
    badge.personality.form = transformBadge.personality.form
  }
  if (!transform.changeForm) {
    // For Burmy-X to Mothim
    if (!dbTransform.syncableForms?.includes(badge.personality.form!) && transformBadge.personality.form !== badge.personality.form) {
      badge.personality.form = randomItem(dbTransform.syncableForms || [])
    }
    // For Cherubi to Cherrim-X
    if (dbTransform.syncableForms && !badge.personality.form) {
      badge.personality.form = randomItem(dbTransform.syncableForms)
    }
  }
  const response: UseItemOutput = {
    consumedItem: availability.consumes(badge),
    output: badge.toLegacyString()
  }

  if (badge.id === PI.Ninjask) {
    if (items.pokeball > 0) {
      items.pokeball--
      const shedinja = badge
      shedinja.id = PI.Shedinja // Shedinja
      response.others = [shedinja.toLegacyString()]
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
  const badge = species.startsWith('potw-') ? Badge.fromLegacy(species) : new Badge(species)
  const badgeStr = badge.toLegacyString()
  const dbPkmn = Pkmn.get(badgeStr)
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
