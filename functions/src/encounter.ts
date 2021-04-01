import { DbRaid, UserDoc, Users } from "./db-types";
import { CLEAR_BELL, SHINY_CHARM, CATCH_CHARM_RBY, CATCH_CHARM_GSC, CATCH_CHARM_RSE } from "./shared/quests";
import { BadgeId } from "./shared/type-pokemon";
import * as P from './shared/type-pokemon'
import { SHINY_LIST } from "./shared/shiny";
import { Badge, Pokemon } from "./shared/badge";
import {ItemId} from './shared/type-item'
import { RED_ORB, BLUE_ORB } from "./shared/legendary-quests";
import { season, Location, WeatherType, TerrainType, RegionType } from './shared/locations-list'
import spacetime from 'spacetime'
import { timeOfDay } from "./location.utils";

import {kanto} from './shared/pokemon/kanto'
import {johto} from './shared/pokemon/johto'
import {hoenn} from './shared/pokemon/hoenn'
import {sinnoh} from './shared/pokemon/sinnoh'
import { PokemonData } from './shared/pokemon/types'

function fromDatabase(gift: ItemId) {
  return [
    ...fromRegion(kanto, gift),
    ...fromRegion(johto, gift),
    ...fromRegion(hoenn, gift),
    ...fromRegion(sinnoh, gift),
  ]
}

function fromRegion(region: PokemonData, gift: ItemId) {
  const ids = []
  const entries = Object.entries(region)
  entries.forEach(value => {
    const [key, pokemon] = value
    if (pokemon.release === gift) {
      ids.push(key)
    }
  })
  return ids
}

export const RELEASE_ULTRA = [ 'potw-003', 'potw-006', 'potw-009', 'potw-012', 'potw-015', 'potw-018',  'potw-031',
  'potw-034', 'potw-065', 'potw-068', 'potw-071', 'potw-076', 'potw-094', 'potw-122', 'potw-123',
  'potw-124', 'potw-125', 'potw-126', 'potw-144', 'potw-145', 'potw-146', 'potw-148', 'potw-149',
  'potw-150', 'potw-151', 'potw-154', 'potw-157', 'potw-160', 'potw-181', 'potw-189', 'potw-242', 'potw-243',
  'potw-244', 'potw-245', 'potw-248', 'potw-249', 'potw-250', 'potw-251',
  P.Kingdra, P.Steelix, P.Scizor, P.Porygon2, P.Slowking, P.Politoed,
  P.Sceptile, P.Blaziken, P.Swampert, P.Gardevoir, P.Slaking,
  P.Exploud, P.Aggron, P.Flygon, P.Walrein, P.Huntail,
  P.Gorebyss, P.Salamence, P.Metagross, P.Regirock, P.Regice,
  P.Registeel, P.Latias, P.Latios, P.Kyogre, P.Groudon,
  P.Rayquaza, P.Jirachi, P.Deoxys, P.Deoxys_Attack,
  P.Deoxys_Defense, P.Deoxys_Speed,
  P.Lickilicky,
  ...fromDatabase('ultraball')
]

export const RELEASE_GREAT = [ 'potw-002', 'potw-005', 'potw-008', 'potw-011', 'potw-014', 'potw-017', 'potw-020', 'potw-022',
  'potw-025', 'potw-026', 'potw-030', 'potw-033', 'potw-037', 'potw-044', 'potw-045', 'potw-047', 'potw-049',
  'potw-053', 'potw-055', 'potw-059', 'potw-062', 'potw-064', 'potw-067', 'potw-070', 'potw-078', 'potw-080',
  'potw-082', 'potw-083', 'potw-085', 'potw-091', 'potw-093', 'potw-097', 'potw-103', 'potw-105', 'potw-106',
  'potw-107', 'potw-108', 'potw-112', 'potw-113', 'potw-114', 'potw-115', 'potw-119', 'potw-121', 'potw-130', 'potw-134',
  'potw-135', 'potw-136', 'potw-137', 'potw-138', 'potw-139', 'potw-140', 'potw-141', 'potw-142', 'potw-143',
  'potw-147', 'potw-153', 'potw-156', 'potw-159', 'potw-169', 'potw-171', 'potw-176', 'potw-180', 'potw-182', 'potw-185',
  'potw-188', 'potw-192', 'potw-195', 'potw-196', 'potw-197','potw-205',
  'potw-210', 'potw-217', 'potw-219', 'potw-221', 'potw-229', 'potw-237',
  'potw-247',
  P.Mightyena, P.Linoone, P.Beautifly, P.Dustox, P.Ludicolo,
  P.Shiftry, P.Swellow, P.Pelipper, P.Kirlia, P.Masquerain,
  P.Breloom, P.Vigoroth, P.Ninjask, P.Shedinja, P.Loudred,
  P.Hariyama, P.Delcatty, P.Lairon, P.Medicham, P.Manectric,
  P.Swalot, P.Sharpedo, P.Wailord, P.Camerupt, P.Grumpig,
  P.Vibrava, P.Cacturne, P.Altaria, P.Whiscash, P.Crawdaunt,
  P.Claydol, P.Cradily, P.Armaldo, P.Milotic, P.Banette,
  P.Dusclops, P.Tropius, P.Chimecho, P.Absol, P.Glalie,
  P.Sealeo, P.Relicanth, P.Shelgon, P.Metang,
  P.Spiritomb, P.Dusknoir,
  ...fromDatabase('greatball')
]

export function deduplicate(encounters: Encounter, currentBadges: BadgeId[], duplicates: boolean) {
  return duplicates ?
    encounters.list :
    encounters.list
      .filter(i => !currentBadges.includes(i))
      .filter(i => !(currentBadges.includes(`${i}-male` as BadgeId) &&
        currentBadges.includes(`${i}-female` as BadgeId)))
}

const nop = () => ''

export const moonstoneEvent = () => {
  const now = new Date()
  return now.getDay() === 1 && now.getHours() >= 20
}

export const bugcatchingContest = () => {
  const now = new Date()
  return now.getDay() === 2 || now.getDay() === 4
}

const enableGsc = (user: UserDoc) => {
  return user.hiddenItemsFound.includes(CATCH_CHARM_RBY)
}

const enableRse = (user: UserDoc) => {
  return user.hiddenItemsFound.includes(CATCH_CHARM_GSC)
}

const enableDppt = (user: UserDoc) => {
  return user.hiddenItemsFound.includes(CATCH_CHARM_RSE)
}

interface EncounterRule {
  /**
   * Need a catch charm
   */
  gate?: 'yuQPa32crRiPBJvi9HU9' | 'LcyYjBeK4KAq1BkYgzlx' |
    'vJHZReab8dpsCgz6ixJy'
  /**
   * Weather effect that is required
   */
  weather?: WeatherType
  /**
   * Terrain that is required
   */
  terrain?: TerrainType
  /**
   * Region that is required
   */
  region?: RegionType
  /**
   * Another boolean check
   */
  other?: boolean
  /**
   * List of boolean checks
   */
  others?: boolean[]
  /**
   * Number of mons to add if valid
   */
  count?: number
}

interface EncounterParams {
  user: Users.Doc
  location?: Location
}

export function addIf(pokemon: BadgeId, opts: EncounterRule, params: EncounterParams) {
  const willAdd = (() => {
    if (opts.gate && !params.user.hiddenItemsFound.includes(opts.gate)) {
      return false
    }
    if (opts.weather && params.location?.forecast !== opts.weather) {
      return false
    }
    if (opts.terrain && params.location?.terrain !== opts.terrain) {
      return false
    }
    if (opts.region && params.location?.region !== opts.region) {
      return false
    }
    if (opts.other !== undefined && !opts.other) {
      return false
    }
    if (opts.others) {
      for (const conditional of opts.others) {
        if (!conditional) return false
      }
    }
    return true
  })()
  if (willAdd) {
    return Array(opts.count || 2).fill(pokemon)
  }
  return []
}

const ENCOUNTERS_COMMON = (user: UserDoc, now: Date, location?: Location) => {
  const johto = enableGsc(user)
  const hoenn = enableRse(user)
  const sinnoh = enableDppt(user)
  const p = {user: user as Users.Doc, location}
  const time = timeOfDay(spacetime(now, location.timezone))

  const list: BadgeId[] = [
    P.Caterpie, P.Weedle, P.Pidgey, P.Rattata, P.Spearow, P.Ekans, P.Nidoran_F,
    P.Nidoran_M, P.Jigglypuff, P.Oddish, P.Paras, P.Venonat, P.Meowth,
    P.Psyduck, P.Mankey, P.Poliwag, P.Bellsprout, P.Shellder, P.Voltorb,
    P.Exeggcute, P.Koffing, P.Goldeen, P.Magikarp, P.Eevee
  ]
  // Clefairy are available with a Poké Ball & Moon Stone on Monday nights 20:00 - 23:59
  list.push(...addIf(P.Clefairy, {count: 5, other: moonstoneEvent()}, p))
  list.push(...addIf(P.Zubat, {other: time === 'Night'}, p))

  // Johto
  list.push(...addIf(P.Chikorita, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Cyndaquil, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Totodile, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Sentret, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Hoothoot, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Ledyba, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Spinarak, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Natu, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Marill, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Wooper, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Snubbull, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Teddiursa, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Slugma, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Swinub, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Remoraid, {gate: CATCH_CHARM_RBY, count: 1}, p))
  // Holiday bird in December
  list.push(...addIf(P.Delibird, {other: now.getMonth() === 11}, p))
  list.push(...addIf(P.Houndour, {gate: CATCH_CHARM_RBY, count: 1}, p))
  list.push(...addIf(P.Phanpy, {gate: CATCH_CHARM_RBY, count: 1}, p))
  
  // Hoenn
  list.push(...addIf(P.Treecko, {gate: CATCH_CHARM_GSC, count: 1}, p))
  list.push(...addIf(P.Torchic, {gate: CATCH_CHARM_GSC, count: 1}, p))
  list.push(...addIf(P.Mudkip, {gate: CATCH_CHARM_GSC, count: 1}, p))
  list.push(...addIf(P.Zigzagoon, {gate: CATCH_CHARM_GSC, count: 1}, p))
  list.push(...addIf(P.Taillow, {gate: CATCH_CHARM_GSC, count: 1}, p))
  list.push(...addIf(P.Lotad, {gate: CATCH_CHARM_GSC, weather: 'Rain'}, p))
  list.push(...addIf(P.Ralts, {gate: CATCH_CHARM_GSC, count: 1}, p))
  list.push(...addIf(P.Makuhita, {gate: CATCH_CHARM_GSC, count: 1}, p))
  list.push(...addIf(P.Electrike, {gate: CATCH_CHARM_GSC, weather: 'Thunderstorm', terrain: 'Rural'}, p))
  list.push(...addIf(P.Spoink, {gate: CATCH_CHARM_GSC, count: 1}, p))
  list.push(...addIf(P.Baltoy, {gate: CATCH_CHARM_GSC, other: time === 'Day'}, p))
  list.push(...addIf(P.Shuppet, {gate: CATCH_CHARM_GSC, other: time === 'Night'}, p))
  list.push(...addIf(P.Duskull, {gate: CATCH_CHARM_GSC, other: time === 'Night'}, p))

  // Sinnoh
  list.push(...addIf(P.Stunky, {gate: CATCH_CHARM_RSE, weather: 'Fog'}, p))
  list.push(...addIf(P.Cherubi, {gate: CATCH_CHARM_RSE, weather: 'Heat Wave'}, p))

  if (location) {
    if (location.forecast === 'Thunderstorm' && sinnoh) {
      list.push(P.Shinx, P.Shinx)
    }
    if (location.forecast === 'Sandstorm' && johto) {
      list.push('potw-207', 'potw-207') // Gligar
    }
    if (location.forecast === 'Snow' && hoenn) {
      list.push('potw-361', 'potw-361') // Snorunt
    }
    if (location.forecast === 'Sunny' && hoenn) {
      list.push(P.Seedot, P.Seedot)
    }
    if (location.region === 'Mediterranean') {
      list.push('potw-098', 'potw-098') // Krabby
    }
    if (location.region === 'North America' && johto) {
      list.push('potw-204', 'potw-204') // Pineco
    }
    if (location.terrain === 'Bay' || location.terrain === 'Beach') {
      if (hoenn) {
        list.push(P.Wingull, P.Wingull,
          P.Spheal, P.Spheal)
      }
      if (sinnoh) {
        list.push(P.Buizel, P.Buizel,
          Pokemon(P.Burmy, {form: 'sandy'}),
          Pokemon(P.Burmy, {form: 'sandy'}),
        )
      }
    }
    if (location.terrain === 'Desert') {
      if (sinnoh) {
        list.push(P.Hippopotas, P.Hippopotas,
          Pokemon(P.Burmy, {form: 'sandy'}),
          Pokemon(P.Burmy, {form: 'sandy'}),
        )
      }
    }
    if (location.terrain === 'Forest') {
      if (johto) {
        list.push('potw-234', 'potw-234') // Stantler
      }
      if (hoenn) {
        list.push('potw-285', 'potw-285') // Shroomish
      }
      if (sinnoh) {
        list.push(P.Bidoof, P.Bidoof,
          Pokemon(P.Burmy, {form: 'plant'}),
          Pokemon(P.Burmy, {form: 'plant'}),
        )
      }
    }
    if (location.terrain === 'Gardens') {
      if (johto) {
        list.push('potw-187', 'potw-187') // Hoppip
      }
      if (sinnoh) {
        list.push(P.Budew, P.Budew, 
          Pokemon(P.Burmy, {form: 'plant'}),
          Pokemon(P.Burmy, {form: 'plant'}),
        )
      }
    }
    if (location.terrain === 'Grasslands') {
      if (johto) {
        list.push('potw-179', 'potw-179') // Mareep
      }
      if (sinnoh) {
        list.push(P.Kricketot, P.Kricketot,
          Pokemon(P.Burmy, {form: 'plant'}),
          Pokemon(P.Burmy, {form: 'plant'}),
        )
      }
    }
    if (location.terrain === 'Mountain') {
      list.push('potw-081', 'potw-081') // Magnemite
      if (hoenn) {
        list.push('potw-304', 'potw-304') // Aron
      }
      if (sinnoh) {
        list.push(
          Pokemon(P.Burmy, {form: 'sandy'}),
          Pokemon(P.Burmy, {form: 'sandy'}),
        )
      }
    }
    if (location.terrain === 'Oceanic') {
      list.push('potw-086', 'potw-086') // Seel
      if (sinnoh) {
        list.push(
          Pokemon(P.Burmy, {form: 'sandy'}),
          Pokemon(P.Burmy, {form: 'sandy'}),
        )
      }
    }
    if (location.terrain === 'Rainforest') {
      if (johto) {
        list.push('potw-190', 'potw-190') // Aipom
      }
      if (hoenn) {
        list.push('potw-287', 'potw-287') // Slakoth
      }
      if (sinnoh) {
        list.push(
          Pokemon(P.Burmy, {form: 'plant'}),
          Pokemon(P.Burmy, {form: 'plant'}),
        )
      }
    }
    if (location.terrain === 'Rural') {
      if (hoenn) {
        list.push('potw-261', 'potw-261') // Poochyena
      }
      if (sinnoh) {
        list.push(P.Buneary, P.Buneary, 
          Pokemon(P.Burmy, {form: 'plant'}),
          Pokemon(P.Burmy, {form: 'plant'}),
        )
      }
    }
    if (location.terrain === 'Tropical') {
      if (sinnoh) {
        list.push(P.Buneary, P.Buneary, 
          Pokemon(P.Burmy, {form: 'sandy'}),
          Pokemon(P.Burmy, {form: 'sandy'}),
        )
      }
    }
    if (location.terrain === 'Urban') {
      list.push('potw-088', 'potw-088') // Grimer
      if (hoenn) {
        list.push('potw-293', 'potw-293') // Whismur
      }
      if (sinnoh) {
        list.push(P.Glameow, P.Glameow,
          Pokemon(P.Burmy, {form: 'trash'}),
          Pokemon(P.Burmy, {form: 'trash'}),
        )
      }
    }
    if (location.mossyRock && sinnoh) {
      list.push(P.Turtwig, P.Turtwig)
    }
    if (location.magneticField && sinnoh) {
      list.push(P.Chimchar, P.Chimchar)
    }
    if (location.icyRock && sinnoh) {
      list.push(P.Piplup, P.Piplup)
    }
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: (species) => {
      if (species === 'potw-035' && moonstoneEvent()) {
        return 'moonstone'
      }
      return ''
    }
  }
}

const ENCOUNTERS_UNCOMMON = (user, now: Date, location?: Location) => {
  const johto = enableGsc(user)
  const hoenn = enableRse(user)
  const sinnoh = enableDppt(user)
  const list: BadgeId[] = [
    'potw-001',  // Bulbasaur
    'potw-004',  // Charmander
    'potw-007',  // Squirtle
    'potw-011',  // Metapod
    'potw-014',  // Kakuna
    'potw-017',  // Pidgeotto
    'potw-020',  // Raticate
    'potw-022',  // Fearow
    'potw-025',  // Pikachu
    'potw-027',  // Sandshrew
    'potw-035',  // Clefairy
    'potw-037',  // Vulpix
    'potw-047',  // Parasect
    'potw-049',  // Venomoth
    'potw-051',  // Dugtrio
    'potw-057',  // Primeape
    'potw-058',  // Growlithe
    'potw-061',  // Poliwhirl
    'potw-063',  // Abra
    'potw-066',  // Machop
    'potw-077',  // Ponyta
    'potw-081',  // Magnemite
    'potw-084',  // Doduo
    'potw-089',  // Muk
    'potw-092',  // Gastly
    'potw-095',  // Onix
    'potw-096',  // Drowzee
    'potw-099',  // Kingler
    'potw-101',  // Electrode
    'potw-104',  // Cubone
    'potw-111',  // Rhyhorn
    'potw-117',  // Seadra
  ]

  if (johto) {
    list.push(
      'potw-153',  // Bayleef
      'potw-156',  // Quilava
      'potw-159',  // Crocnaw
      'potw-162',  // Furret
      'potw-164',  // Noctowl
      'potw-166',  // Ledian
      'potw-178',  // Xatu
      'potw-184',  // Azumarill
      'potw-188',  // Skiploom
      'potw-190',  // Aipom
      'potw-191',  // Sunkern
      'potw-195',  // Quagsire
      'potw-207',  // Gligar
      'potw-210',  // Granbull
      'potw-215',  // Sneasel
      'potw-221',  // Piloswine
      'potw-227',  // Skarmory
      'potw-234',  // Stantler
    )
  }

  if (hoenn) {
    list.push(
      'potw-253',  // Grovyle
      'potw-256',  // Combusken
      'potw-259',  // Marshtomp
      'potw-264',  // Linoone
      'potw-266',  // Silcoon
      'potw-268',  // Cascoon
      'potw-277',  // Swellow
      'potw-281',  // Kirlia
      P.Banette,
      P.Dusclops,
      P.Chimecho,
      P.Absol,
      P.Claydol,
    )
  }

  if (now.getDay() === 5) {
    // Lapras are available with a Great Ball or Ultra Ball on Fridays
    list.push(P.Lapras)
    if (sinnoh) {
      list.push(P.Drifloon)
    }
  }
  if (location) {
    const time = timeOfDay(spacetime(now, location.timezone))
    if (time === 'Night') {
      list.push(P.Golbat)
    }
    if (location.forecast === 'Cloudy') {
      list.push('potw-044', 'potw-044') // Gloom
      if (hoenn) {
        list.push(P.Castform)
      }
    }
    if (location.forecast === 'Fog') {
      list.push('potw-110', 'potw-110') // Weezing
      list.push('potw-147', 'potw-147') // Dratini
      if (hoenn) {
        list.push(P.Swablu, P.Swablu, P.Castform)
      }
    }
    if (location.forecast === 'Heat Wave') {
      if (johto) {
        list.push('potw-219', 'potw-219') // Magcargo
      }
      if (hoenn) {
        list.push(P.Torkoal, P.Torkoal, P.Castform_Sunny)
      }
    }
    if (location.forecast === 'Rain') {
      if (hoenn) {
        list.push(P.Castform_Rainy)
      }
      if (sinnoh) {
        if (location.hemiLong === 'West') {
          const westsea = `${P.Shellos}-westsea` as BadgeId
          list.push(westsea, westsea)
        } else {
          const eastsea = `${P.Shellos}-eastsea` as BadgeId
          list.push(eastsea, eastsea)
        }
      }
    }
    if (location.forecast === 'Sandstorm') {
      if (hoenn) {
        list.push(P.Trapinch, P.Trapinch)
      }
      if (sinnoh) {
        list.push(P.Gible, P.Gible)
      }
    }
    if (location.forecast === 'Snow') {
      if (hoenn) {
        list.push(P.Glalie, P.Glalie, P.Castform_Snowy)
      }
      if (sinnoh) {
        list.push(P.Snover, P.Snover)
      }
    }
    if (location.forecast === 'Sunny' && hoenn) {
      list.push(P.Nuzleaf, P.Nuzleaf, P.Castform_Sunny)
    }
    if (location.forecast === 'Thunderstorm') {
      list.push('potw-082', 'potw-082') // Magneton
      if (hoenn) {
        if (location.terrain === 'Rural') {
          list.push(P.Manectric, P.Manectric)
        }
        list.push(P.Beldum, P.Beldum)
      }
      if (sinnoh) {
        list.push(P.Luxio, P.Luxio)
      }
    }
    if (location.forecast === 'Cloudy') {
      list.push('potw-055', 'potw-055') // Golduck
    }
    if (location.region === 'Africa / Middle East') {
      list.push('potw-024', 'potw-024') // Arbok
      if (hoenn) {
        list.push(P.Numel, P.Numel)
      }
      if (sinnoh) {
        list.push(P.Bronzor, P.Bronzor)
      }
    }
    if (location.region === 'Asia' && hoenn) {
      list.push(P.Meditite, P.Meditite)
    }
    if (location.region === 'Mediterranean') {
      if (hoenn) {
        list.push(P.Corphish, P.Corphish)
      }
      if (sinnoh) {
        list.push(P.Lumineon, P.Lumineon)
      }
    }
    if (location.region === 'North America') {
      if (hoenn) {
        list.push(P.Plusle, P.Plusle,
          P.Nincada, P.Nincada)
      }
      if (sinnoh) {
        list.push(P.Pachirisu, P.Pachirisu)
      }
    }
    if (location.region === 'North Europe' && hoenn) {
      list.push('potw-313', 'potw-313', // Volbeat
          'potw-312', 'potw-312') // Minun
    }
    if (location.region === 'Pacific Islands') {
      list.push('potw-053', 'potw-053') // Persian
      if (hoenn) {
        list.push(P.Nosepass, P.Nosepass)
      }
    }
    if (location.region === 'South America') {
      list.push('potw-079', 'potw-079') // Slowpoke
      if (hoenn) {
        list.push('potw-314', 'potw-314', // Illumise
          'potw-311', 'potw-311') // Plusle
      }
      if (sinnoh) {
        list.push(P.Chatot, P.Chatot)
      }
    }
    if (location.region === 'Asia') {
      list.push('potw-119', 'potw-119') // Seaking
    }
    if (location.terrain === 'Bay' || location.terrain === 'Beach') {
      if (hoenn) {
        list.push(P.Pelipper, P.Pelipper,
          P.Sealeo, P.Sealeo)
      }
      if (sinnoh) {
        list.push(P.Floatzel, P.Floatzel)
      }
    }
    if (location.terrain === 'Desert') {
      list.push('potw-028', 'potw-028') // Sandslash
      if (hoenn) {
        list.push('potw-331', 'potw-331') // Cacnea
      }
    }
    if (location.terrain === 'Gardens' && hoenn) {
      list.push('potw-315', 'potw-315') // Roselia
    }
    if (location.terrain === 'Forest') {
      list.push('potw-083', 'potw-083') // Farfetch'd
      if (hoenn) {
        list.push('potw-286', 'potw-286') // Breloom
      }
      if (sinnoh) {
        list.push(P.Bibarel, P.Bibarel)
      }
    }
    if (location.terrain === 'Mountain' && hoenn) {
      list.push(P.Lairon, P.Lairon,
        P.Bagon, P.Bagon)
    }
    if (location.terrain === 'Oceanic') {
      list.push('potw-087', 'potw-087') // Dewgong
      if (johto) {
        list.push('potw-226', 'potw-226') // Mantine
      }
      if (hoenn) {
        list.push('potw-320', 'potw-320') // Wailmer
      }
    }
    if (location.terrain === 'Rainforest' && hoenn) {
      list.push('potw-288', 'potw-288') // Vigoroth
    }
    if (location.terrain === 'Rural') {
      if (hoenn) {
        list.push('potw-262', 'potw-262') // Mightyena
      }
    }
    if (location.terrain === 'Urban') {
      if (hoenn) {
        list.push(P.Loudred, P.Loudred,
          P.Gulpin, P.Gulpin)
      }
      if (sinnoh) {
        list.push(P.Purugly, P.Purugly)
      }
    }
    if (location.mossyRock && sinnoh) {
      list.push(P.Grotle, P.Grotle)
    }
    if (location.magneticField && sinnoh) {
      list.push(P.Monferno, P.Monferno)
    }
    if (location.icyRock && sinnoh) {
      list.push(P.Prinplup, P.Prinplup)
    }
  }
  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

const ENCOUNTERS_RARE = (user: UserDoc, now: Date, location?: Location) => {
  const johto = enableGsc(user)
  const hoenn = enableRse(user)
  const sinnoh = enableDppt(user)
  const list: BadgeId[] = [
    'potw-002',  // Ivysaur
    'potw-003',  // Venusaur
    'potw-005',  // Charmeleon
    'potw-006',  // Charizard
    'potw-008',  // Wartortle
    'potw-009',  // Blastoise
    'potw-012',  // Butterfree
    'potw-015',  // Beedrill
    'potw-018',  // Pidgeot
    'potw-028',  // Sandslash
    'potw-030',  // Nidorina
    'potw-033',  // Nidorino
    'potw-053',  // Persian
    'potw-055',  // Golduck
    'potw-064',  // Kadabra
    'potw-067',  // Machoke
    'potw-070',  // Weepinbell
    'potw-078',  // Rapidash
    'potw-080',  // Slowbro
    'potw-082',  // Magneton
    'potw-083',  // Farfetch'd
    'potw-085',  // Dodrio
    'potw-093',  // Haunter
    'potw-097',  // Hypno
    'potw-105',  // Marowak
    'potw-108',  // Lickitung
    'potw-112',  // Rhydon
    'potw-113',  // Chansey
    'potw-114',  // Tangela
    'potw-119',  // Seaking
    'potw-130',  // Gyarados
    'potw-137',  // Porygon
    'potw-147',  // Dratini
    'potw-148',  // Dragonair
  ]

  if (johto) {
    list.push(
      'potw-154',  // Meganium
      'potw-157',  // Typhlosion
      'potw-160',  // Feraligatr
      'potw-181',  // Ampharos
      'potw-202',  // Wobbuffet
      'potw-203',  // Girafarig
      'potw-205',  // Forretress
      'potw-217',  // Ursaring
      'potw-224',  // Octillery
      'potw-229',  // Houndoom
      'potw-232',  // Donphan
      'potw-246',  // Larvitar
    )
  }

  if (hoenn) {
    list.push(
      P.Sceptile,
      P.Blaziken,
      P.Swampert,
      'potw-297',  // Hariyama
      P.Grumpig,
      P.Gardevoir,
      P.Shelgon,
    )
    const simpleBadges = user.currentBadges.map(badge => Badge.toSimpleString(badge))
    if (simpleBadges.includes(P.Seviper)) {
      list.push(P.Zangoose)
    }
    if (simpleBadges.includes(P.Zangoose)) {
      list.push(P.Seviper)
    }
  }

  if (user.battleStadiumRecord && user.battleStadiumRecord[1] > 6) {
    // If the player has won at least six times in the Battle Stadium,
    // Hitmonlee and Hitmonchan are available w/ Ultra Ball.
    list.push('potw-106')
    list.push('potw-107')
  }
  if (now.getDay() === 5) {
    // Lapras are available with a Great Ball or Ultra Ball on Fridays
    list.push('potw-131')
    if (sinnoh) {
      list.push(P.Drifblim)
    }
  }
  if (location) {
    const nowSeason = season(location, now)
    if (nowSeason === 'Winter') {
      list.push('potw-225') // Delibird
    }
    if (location.forecast === 'Cloudy') {
      if (sinnoh) {
        list.push(`${P.Cherrim}-overcast` as BadgeId, `${P.Cherrim}-overcast` as BadgeId)
      }
    }
    if (location.forecast === 'Diamond Dust') {
      list.push(P.Ditto)
      list.push(P.Smeargle)
      if (sinnoh) {
        list.push(P.Abomasnow, P.Abomasnow)
      }
    }
    if (location.forecast === 'Fog' && hoenn) {
      list.push(P.Altaria, P.Altaria)
    }
    if (location.forecast === 'Heat Wave') {
      list.push('potw-126', 'potw-126') // Magmar
      if (sinnoh) {
        list.push(`${P.Cherrim}-sunshine` as BadgeId, `${P.Cherrim}-sunshine` as BadgeId)
      }
    }
    if (location.forecast === 'Rain') {
      if (hoenn) {
        list.push(P.Lombre, P.Lombre)
      }
      if (sinnoh) {
        if (location.hemiLong === 'West') {
          const westsea = `${P.Gastrodon}-westsea` as BadgeId
          list.push(westsea, westsea)
        } else {
          const eastsea = `${P.Gastrodon}-eastsea` as BadgeId
          list.push(eastsea, eastsea)
        }
      }
    }
    if (location.forecast === 'Sandstorm') {
      if (hoenn) {
        list.push(P.Vibrava, P.Vibrava)
      }
      if (sinnoh) {
        list.push(P.Gabite, P.Gabite)
      }
    }
    if (location.forecast === 'Snow') {
      list.push('potw-124', 'potw-124') // Jynx
      if (sinnoh) {
        list.push(P.Abomasnow, P.Abomasnow)
      }
    }
    if (location.forecast === 'Snow' || location.forecast === 'Diamond Dust') {
      list.push('potw-225', 'potw-225') // Delibird
    }
    if (location.forecast === 'Thunderstorm') {
      list.push('potw-125', 'potw-125') // Electabuzz
      if (hoenn) {
        list.push(P.Metang, P.Metang)
      }
      if (sinnoh) {
        list.push(P.Luxray, P.Luxray)
        if (location.terrain === 'Urban' &&
            timeOfDay(spacetime(now, location.timezone)) === 'Night') {
          list.push(P.Rotom, P.Rotom)
        }
      }
    }
    if (location.region === 'Africa / Middle East') {
      if (hoenn) {
        list.push(P.Camerupt, P.Camerupt)
      }
      if (sinnoh) {
        list.push(P.Bronzong, P.Bronzong)
      }
    }
    if (location.region === 'Asia' && hoenn) {
      list.push(P.Medicham, P.Medicham)
    }
    if (location.region === 'Australia / New Zealand' && location.forecast === 'Cloudy') {
      list.push('potw-115', 'potw-115') // Kangaskhan
    }
    if (location.region === 'North Europe') {
      list.push('potw-122', 'potw-122') // Mr. Mime
    }
    if (location.region === 'Pacific Islands' && johto) {
      list.push('potw-171', 'potw-171') // Lanturn
    }
    if (nowSeason === 'Spring' || nowSeason === 'Summer') {
      if (location.hemiLat === 'North') {
        list.push(P.Solrock, P.Solrock)
      } else {
        list.push(P.Lunatone, P.Lunatone)
      }
    }
    if (nowSeason === 'Autumn' || nowSeason === 'Winter') {
      if (location.hemiLat === 'North') {
        list.push(P.Lunatone, P.Lunatone)
      } else {
        list.push(P.Solrock, P.Solrock)
      }
    }
    if ((location.terrain === 'Bay' || location.terrain === 'Beach') && hoenn) {
      list.push(P.Walrein, P.Walrein)
    }
    if (location.terrain === 'Desert') {
      if (hoenn) {
        list.push('potw-332', 'potw-332') // Cacturne
      }
      if (sinnoh) {
        list.push(P.Hippowdon, P.Hippowdon)
      }
    }
    if (location.terrain === 'Forest') {
      list.push('potw-123', 'potw-123') // Scyther
    }
    if (location.terrain === 'Mountain') {
      if (hoenn) {
        list.push(P.Aggron, P.Aggron,
          P.Shelgon, P.Shelgon)
      }
      if (sinnoh) {
        list.push(P.Riolu, P.Riolu)
      }
    }
    if (location.terrain === 'Mountain' && location.forecast === 'Sandstorm' && johto) {
      list.push('potw-248', 'potw-248') // Tyranitar
    }
    if (location.terrain === 'Oceanic' && location.forecast === 'Fog') {
      list.push('potw-149', 'potw-149') // Dragonite
    }
    if (location.terrain === 'Oceanic' && hoenn) {
      list.push('potw-321', 'potw-321') // Wailord
    }
    if (location.terrain === 'Rainforest' && hoenn) {
      list.push('potw-289', 'potw-289') // Slaking
    }
    if (location.terrain === 'Rural' && johto) {
      list.push('potw-200', 'potw-200') // Misdreavus
    }
    if (location.terrain === 'Tropical' && hoenn) {
      list.push(
        'potw-357', 'potw-357', // Tropius
        'potw-267', 'potw-267', // Beautifly
        'potw-269', 'potw-269', // Dustox
      )
    }
    if (location.terrain === 'Urban' && hoenn) {
      list.push('potw-295', 'potw-295', // Exploud
        P.Swalot, P.Swalot)
    }
    if (location.mossyRock && sinnoh) {
      list.push(P.Torterra, P.Torterra)
    }
    if (location.magneticField && sinnoh) {
      list.push(P.Infernape, P.Infernape)
    }
    if (location.icyRock && sinnoh) {
      list.push(P.Empoleon, P.Empoleon)
    }
  }
  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

function ENCOUNTERS_LEGENDARY(user: UserDoc, _, location): Encounter {
  const johto = enableGsc(user)
  const hoenn = enableRse(user)
  const sinnoh = enableDppt(user)
  const list: BadgeId[] = [
    P.Articuno,
    P.Zapdos,
    P.Moltres,
    P.Dragonite,
  ]

  if (johto) {
    list.push(
      P.Raikou,
      P.Entei,
      P.Tyranitar,
    )
  }

  if (location) {
    if (location.forecast === 'Sandstorm') {
      if (hoenn) {
        list.push(P.Flygon, P.Flygon)
      }
      if (sinnoh) {
        list.push(P.Garchomp, P.Garchomp)
      }
    }
    if (location.forecast === 'Thunderstorm' && hoenn) {
      list.push(P.Metagross, P.Metagross)
    }
    if (location.terrain === 'Mountain' && hoenn) {
      list.push(P.Salamence, P.Salamence)
    }
  }

  if (user.hiddenItemsFound.includes(CLEAR_BELL)) {
    list.push(P.Suicune)
  }

  if (user.hiddenItemsFound.includes(RED_ORB)) {
    list.push(P.Latios)
  }

  if (user.hiddenItemsFound.includes(BLUE_ORB)) {
    list.push(P.Latias)
  }

  if (user.currentBadges.includes(P.Azelf) &&
      user.currentBadges.includes(P.Uxie) &&
      !user.currentBadges.includes(P.Mesprit)) {
    list.push(P.Mesprit)
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

const ENCOUNTERS_SAFARI = (user) => {
  const sinnoh = enableDppt(user)
  const list: BadgeId[] = [
    'potw-029',  // Nidoran F
    'potw-032',  // Nidoran M
    'potw-084',  // Doduo
    'potw-102',  // Exeggcute
    'potw-111',  // Rhyhorn
    'potw-113',  // Chansey
    'potw-114',  // Tangela
    'potw-115',  // Kangaskhan (exclusive)
    'potw-123',  // Scyther
    'potw-127',  // Pinsir (exclusive*)
    'potw-128',  // Tauros (exclusive)
    'potw-147',  // Dratini
  ]

  if (sinnoh) {
    list.push(P.Staravia, P.Yanma, P.Budew,
      P.Bidoof, P.Skorupi, P.Croagunk,
      P.Carnivine)
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

// Fast Ball
const ENCOUNTERS_WHITE_APRICORN = (user) => {
  const hoenn = enableRse(user)
  const list: BadgeId[] = [
    'potw-101', // Electrode
    'potw-051', // Dugtrio
    'potw-053', // Persian
    'potw-064', // Kadabra
    'potw-078', // Rapidash
    'potw-123', // Scyther
    'potw-189', // Jumpluff (exclusive)
    'potw-215', // Sneasel
  ]

  if (hoenn) {
    list.push(
      'potw-253', // Grovyle
    )
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

// Friend Ball
const ENCOUNTERS_GREEN_APRICORN = () => {
  const list: BadgeId[] = [
    'potw-042', // Golbat
    'potw-133', // Eevee
    'potw-133', // Eevee
    'potw-113', // Chansey
    'potw-025', // Pikachu
    'potw-035', // Clefairy
    'potw-039', // Jigglypuff
    'potw-176', // Togetic (exclusive*)
    'potw-183', // Marill
  ]

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

// Heavy Ball
const ENCOUNTERS_BLACK_APRICORN = (user) => {
  const hoenn = enableRse(user)
  const list: BadgeId[] = [
    'potw-143', // Snorlax
    'potw-130', // Gyarados
    'potw-095', // Onix
    'potw-075', // Graveler
    'potw-149', // Dragonite
    'potw-217', // Ursaring
    'potw-226', // Mantine
    'potw-247', // Pupitar (exclusive)
    'potw-248', // Tyranitar
  ]

  if (hoenn) {
    list.push(
      'potw-297', // Hariyama
    )
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

// Level Ball
const ENCOUNTERS_RED_APRICORN = (user) => {
  const hoenn = enableRse(user)
  const list: BadgeId[] = [
    'potw-012', // Butterfree
    'potw-015', // Beedrill
    'potw-162', // Furret
    'potw-164', // Noctowl
    'potw-166', // Ledian
    'potw-168', // Ariados
    'potw-195', // Quagsire
    'potw-180', // Flaaffy (exclusive)
  ]

  if (hoenn) {
    list.push(
      'potw-264', // Linoone
    )
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

// Love Ball
const ENCOUNTERS_PINK_APRICORN = (user) => {
  const hoenn = enableRse(user)
  const list: BadgeId[] = [
    'potw-029', // Nidoran F
    'potw-032', // Nidoran M
    'potw-128', // Tauros
    'potw-113', // Chansey
    'potw-124', // Jynx
    'potw-030', // Nidorina
    'potw-033', // Nidorino
    'potw-241', // Miltank (exclusive)
  ]

  if (hoenn) {
    list.push(
      'potw-280', // Ralts
      'potw-361', // Snorunt
    )
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

// Lure Ball
const ENCOUNTERS_BLUE_APRICORN = (user) => {
  const hoenn = enableRse(user)
  const list: BadgeId[] = [
    'potw-118', // Goldeen
    'potw-129', // Magikarp
    'potw-158', // Totodile
    'potw-170', // Chinchou (exclusive)
    'potw-211', // Qwilfish (exclusive)
    'potw-222', // Corsola
    'potw-223', // Remoraid
    'potw-226', // Mantine
  ]

  if (hoenn) {
    list.push(
      'potw-370', // Luvdisc
    )
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

// Moon Ball
const ENCOUNTERS_YELLOW_APRICORN = (user) => {
  const hoenn = enableRse(user)
  const list: BadgeId[] = [
    'potw-133', // Eevee
    'potw-030', // Nidorina
    'potw-033', // Nidorino
    'potw-035', // Clefairy
    'potw-039', // Jigglypuff
    'potw-198', // Murkrow (exclusive)
    'potw-215', // Sneasel
    'potw-228', // Houndour
  ]

  if (hoenn) {
    list.push(
      'potw-300', // Skitty (exclusive*)
    )
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: nop
  }
}

// Sport Ball
const ENCOUNTERS_BUG_CATCHING = (_, now: Date, location?: Location) => {
  const list: BadgeId[] = [
    'potw-010', // Caterpie
    'potw-011', // Metapod
    'potw-012', // Butterfree
    'potw-013', // Weedle
    'potw-014', // Kakuna
    'potw-015', // Beedrill
    'potw-046', // Paras
    'potw-048', // Venonat
    'potw-123', // Scyther
    'potw-127', // Pinsir
    'potw-165', // Ledyba
    'potw-166', // Ledian
    'potw-167', // Spinarak
    'potw-168', // Ariados
    'potw-204', // Pineco
  ]

  if (bugcatchingContest()) {
    // On Tuesdays and Thursdays, make certain Pokémon more common
    list.push('potw-123', 'potw-123', 'potw-123', 'potw-123', 'potw-123',
      'potw-127', 'potw-127', 'potw-127', 'potw-127', 'potw-127',
      'potw-193', 'potw-193', 'potw-193')
  }

  if (location) {
    if (location.terrain === 'Rainforest' || location.terrain === 'Forest') {
      list.push('potw-205') // Foretress
    }
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: (species, _, location) => {
      if (location && location.terrain === 'Rainforest' && species === 'potw-205') {
        return 'bigmushroom'
      }
      if (bugcatchingContest()) {
        return 'tinymushroom'
      }
      return ''
    },
  }
}

const ENCOUNTERS_DIVE = () => {
  const list: BadgeId[] = [
    P.Sharpedo,
    P.Relicanth,
    P.Lanturn,
    P.Corsola,
    P.Horsea,
    P.Staryu,
    P.Clamperl,
    P.Luvdisc,
  ]

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: (species) => {
      const p = Math.random()
      if (species === P.Clamperl) {
        if (p < 0.125) {
          return 'deepseatooth'
        } else if (p < 0.25) {
          return 'deepseascale'
        }
      } else {
        if (p < 0.05) {
          return 'pearl'
        } else if (p < 0.075) {
          return 'deepseatooth'
        } else if (p < 0.1) {
          return 'deepseascale'
        }
      }
      return ''
    }
  }
}

const ENCOUNTERS_LUXURY = () => {
  const list: BadgeId[] = [
    'potw-300', // Skitty
    'potw-113', // Chansey
    'potw-042', // Golbat
    'potw-039', // Jigglypuff
    'potw-133', // Eevee
    'potw-025', // Pikachu
    'potw-035', // Clefairy
    'potw-183', // Marill
  ]

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: () => {
      const p = Math.random()
      if (p < 0.025) {
        return 'kelpsy'
      } else if (p < 0.05) {
        return 'pomeg'
      }
      return ''
    }
  }
}

const ENCOUNTERS_NEST = () => {
  const list: BadgeId[] = [
    'potw-010', // Caterpie
    'potw-013', // Weedle,
    'potw-165', // Ledyba
    'potw-167', // Spinarak
    'potw-194', // Wooper
    'potw-179', // Mareep
    'potw-265', // Wurmple
  ]

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: () => {
      const p = Math.random()
      if (p < 0.04) {
        return 'oran'
      } else if (p < 0.05) {
        return 'sitrus'
      }
      return ''
    }
  }
}

const ENCOUNTERS_NET = (_, __, location?: Location) => {
  const list: BadgeId[] = [
    'potw-204', // Pineco
    'potw-266', // Silcoon
    'potw-268', // Cascoon
    'potw-079', // Slowpoke
    'potw-223', // Remoraid
    'potw-118', // Goldeen
    'potw-120', // Staryu
    'potw-283', // Surskit
  ]

  if (location && location.feebas) {
    list.push(P.Feebas)
  }

  return {
    shinyMultipler: 1,
    list,
    guaranteedItem: (species) => {
      const p = Math.random()
      if (species === P.Feebas && p < 0.15) {
        return 'prismscale' // 15%
      }
      if (p < 0.025) {
        return 'mysticwater'
      } else if (p < 0.05) {
        return 'silverpowder'
      }
      return ''
    }
  }
}

const ENCOUNTERS_DUSK = (user, now: Date, location: Location) => {
  const hoenn =  enableRse(user)
  const sinnoh =  enableDppt(user)
  const list: BadgeId[] = [
    P.Zubat, P.Sneasel, P.Houndour, P.Gligar, P.Murkrow, P.Misdreavus,
  ]
  if (hoenn) {
    list.push(P.Duskull)
  }
  if (location) {
    const time = timeOfDay(spacetime(now, location.timezone))
    if (sinnoh && time === 'Night') {
      list.push(P.Chingling)
    }
    if (location.forecast === 'Fog') {
      if (sinnoh) {
        list.push(P.Skuntank)
      }
    }
    if (location.region === 'Asia') {
      if (sinnoh) {
        list.push(P.Spiritomb)
      }
    }
    if (location.terrain === 'Grasslands') {
      if (sinnoh) {
        list.push(P.Kricketune)
      }
    }
  }

  return {
    shinyMultipler: 1.5,
    list,
    guaranteedItem: nop
  }
}

function ENCOUNTERS_QUICK(user): Encounter {
  const hoenn =  enableRse(user)
  const list: BadgeId[] = [
    P.Electabuzz, P.Magmar, P.Tangela, P.Yanma, P.Lickitung, P.Aipom,
    P.Gligar, P.Sneasel, P.Magneton, P.Rhyhorn, P.Porygon, P.Murkrow,
    P.Misdreavus,
  ]
  if (hoenn) {
    list.push(P.Nosepass, P.Duskull, P.Roselia, P.Ralts, P.Snorunt)
  }

  return {
    list,
    shinyMultipler: 1.5,
    guaranteedItem: nop,
  }
}

// repeatball: Don't allow just _any_ Pokémon to be recaught
const invalidList = [
  ...RELEASE_ULTRA,
  P.Graveler, P.Kadabra, P.Haunter, P.Machoke, // Too easy to spam-create trades for Ultra Balls
  P.Articuno, P.Zapdos, P.Moltres, P.Mewtwo, P.Mew,
  P.Raikou, P.Entei, P.Suicune, P.Lugia, P.Ho_Oh, P.Celebi,
  P.Regirock, P.Regice, P.Registeel, P.Latias, P.Latios,
  P.Kyogre, P.Groudon, P.Rayquaza, P.Jirachi, P.Deoxys,
  P.Deoxys_Attack, P.Deoxys_Defense, P.Deoxys_Speed,
]

type EncounterTable = {
  [key in ItemId]?: (user: UserDoc, time: Date, location?: Location) => Encounter;
};

interface Encounter {
  shinyMultipler: number
  list: BadgeId[]
  guaranteedItem: (species: string, time: Date, location?: Location) => (ItemId | string)
}

export const ENCOUNTERS: EncounterTable = {
  pokeball: ENCOUNTERS_COMMON,
  greatball: ENCOUNTERS_UNCOMMON,
  ultraball: ENCOUNTERS_RARE,
  masterball: ENCOUNTERS_LEGENDARY,
  safariball: ENCOUNTERS_SAFARI,
  fastball: ENCOUNTERS_WHITE_APRICORN,
  friendball: ENCOUNTERS_GREEN_APRICORN,
  heavyball: ENCOUNTERS_BLACK_APRICORN,
  levelball: ENCOUNTERS_RED_APRICORN,
  loveball: ENCOUNTERS_PINK_APRICORN,
  lureball: ENCOUNTERS_BLUE_APRICORN,
  moonball: ENCOUNTERS_YELLOW_APRICORN,
  competitionball: ENCOUNTERS_BUG_CATCHING,
  diveball: ENCOUNTERS_DIVE,
  luxuryball: ENCOUNTERS_LUXURY,
  nestball: ENCOUNTERS_NEST,
  netball: ENCOUNTERS_NET,
  duskball: ENCOUNTERS_DUSK,
  quickball: ENCOUNTERS_QUICK,
  repeatball: (user) => {
    const validBadges = user.currentBadges.map(
      x => Badge.toSimpleString(x)
    ).filter(
      badge => SHINY_LIST.includes(badge) && !invalidList.includes(badge)
    )
    return {
      shinyMultipler: 2,
      list: validBadges as BadgeId[],
      guaranteedItem: nop,
    }
  },
  premierball: (user, time, location) => {
    const {list, guaranteedItem} = ENCOUNTERS_COMMON(user, time, location)
    return {
      shinyMultipler: 3,
      list,
      guaranteedItem
    }
  },
}

// 5% chance of finding an item
export const HOLD_ITEMS_5: {[pid in BadgeId]?: ItemId} = {
  [P.Squirtle]: 'blackglasses',
  'potw-012': 'silverpowder',
  'potw-015': 'poisonbarb',
  [P.Rattata]: 'chilan',
  [P.Raticate]: 'chilan',
  'potw-022': 'sharpbeak',
  'potw-025': 'lightball',
  'potw-035': 'moonstone',
  'potw-046': 'bigmushroom',
  'potw-047': 'bigmushroom',
  'potw-051': 'softsand',
  [P.Mankey]: 'payapa',
  [P.Primeape]: 'payapa',
  'potw-061': 'kingsrock',
  'potw-064': 'twistedspoon',
  'potw-065': 'twistedspoon',
  'potw-066': 'blackbelt',
  'potw-067': 'focusband',
  'potw-070': 'leafstone',
  'potw-074': 'everstone',
  'potw-075': 'everstone',
  'potw-076': 'everstone',
  [P.Ponyta]: 'shuca',
  [P.Rapidash]: 'shuca',
  'potw-079': 'kingsrock',
  'potw-081': 'magnet',
  'potw-082': 'magnet',
  'potw-083': 'leek',
  'potw-085': 'sharpbeak',
  'potw-088': 'nugget',
  'potw-089': 'nugget',
  'potw-090': 'bigpearl',
  [P.Cloyster]: 'bigpearl',
  'potw-095': 'nugget',
  'potw-105': 'thickclub',
  'potw-106': 'protein',
  'potw-107': 'iron',
  [P.Chansey]: 'luckypunch',
  [P.Horsea]: 'dragonscale',
  [P.Seadra]: 'dragonscale',
  [P.Staryu]: 'starpiece',
  [P.Starmie]: 'starpiece',
  [P.Mr_Mime]: 'leppa',
  'potw-123': 'silverpowder',
  'potw-124': 'nevermeltice',
  'potw-125': 'electirizer',
  'potw-126': 'magmarizer',
  'potw-130': 'deepseatooth',
  'potw-131': 'mysticwater',
  [P.Ditto]: 'metalpowder',
  'potw-143': 'leftovers',
  [P.Dratini]: 'dragonscale',
  [P.Dragonair]: 'dragonscale',
  [P.Dragonite]: 'dragonfang',
  [P.Sentret]: 'oran',
  [P.Furret]: 'sitrus',
  [P.Chinchou]: 'deepseascale',
  [P.Lanturn]: 'deepseascale',
  [P.Pichu]: 'oran',
  [P.Cleffa]: 'moonstone',
  'potw-184': 'mysticwater',
  'potw-186': 'kingsrock',
  'potw-189': 'miracleseed',
  [P.Sunkern]: 'coba',
  [P.Yanma]: 'widelens',
  'potw-198': 'blackglasses',
  'potw-199': 'kingsrock',
  'potw-200': 'spelltag',
  'potw-203': 'persim',
  'potw-208': 'metalcoat',
  [P.Qwilfish]: 'poisonbarb',
  [P.Sneasel]: 'quickclaw',
  [P.Teddiursa]: 'sitrus',
  [P.Ursaring]: 'sitrus',
  'potw-219': 'hardstone',
  'potw-221': 'nevermeltice',
  [P.Corsola]: 'redshard',
  'potw-225': 'nugget',
  [P.Skarmory]: 'sharpbeak',
  'potw-230': 'dragonscale',
  [P.Phanpy]: 'passho',
  [P.Donphan]: 'passho',
  'potw-233': 'upgrade',
  [P.Elekid]: 'electirizer',
  [P.Magby]: 'magmarizer',
  // [P.Ho_Oh]: 'sacredash',
  [P.Poochyena]: 'pecha',
  [P.Mightyena]: 'pecha',
  [P.Zigzagoon]: 'oran',
  [P.Linoone]: 'sitrus',
  [P.Beautifly]: 'silverpowder',
  [P.Dustox]: 'silverpowder',
  // [P.Lotad]: 'mentalherb',
  // [P.Lombre]: 'mentalherb',
  // [P.Ludicolo]: 'mentalherb',
  // [P.Seedot]: 'powerherb',
  // [P.Nuzleaf]: 'powerherb',
  // [P.Shiftry]: 'powerherb',
  [P.Taillow]: 'charti',
  [P.Swellow]: 'charti',
  // [P.Surskit]: 'honey',
  [P.Masquerain]: 'silverpowder',
  [P.Shroomish]: 'kebia',
  [P.Breloom]: 'kebia',
  [P.Nincada]: 'softsand',
  [P.Whismur]: 'chesto',
  [P.Loudred]: 'chesto',
  [P.Exploud]: 'chesto',
  [P.Makuhita]: 'blackbelt',
  [P.Hariyama]: 'kingsrock',
  [P.Nosepass]: 'hardstone',
  [P.Mawile]: 'occa',
  [P.Skitty]: 'leppa',
  [P.Delcatty]: 'leppa',
  [P.Aron]: 'hardstone',
  [P.Lairon]: 'hardstone',
  [P.Aggron]: 'hardstone',
  [P.Roselia]: 'poisonbarb',
  'potw-316': 'bigpearl',
  'potw-317': 'bigpearl',
  [P.Carvanha]: 'deepseatooth',
  [P.Sharpedo]: 'deepseatooth',
  [P.Spoink]: 'tanga',
  [P.Grumpig]: 'tanga',
  'potw-327': 'chesto',
  'potw-328': 'softsand',
  [P.Flygon]: 'softsand',
  [P.Cacnea]: 'poisonbarb',
  [P.Cacturne]: 'poisonbarb',
  [P.Zangoose]: 'quickclaw',
  [P.Lunatone]: 'moonstone',
  [P.Solrock]: 'sunstone',
  // [P.Baltoy]: 'lightclay',
  // [P.Claydol]: 'lightclay',
  // [P.Lileep]: 'bigroot',
  // [P.Cradily]: 'bigroot',
  [P.Milotic]: 'mysticwater',
  [P.Kecleon]: 'persim',
  [P.Shuppet]: 'spelltag',
  [P.Banette]: 'spelltag',
  [P.Duskull]: 'kasib',
  [P.Dusclops]: 'kasib',
  [P.Chimecho]: 'colbur',
  // [P.Snorunt]: 'babiri',
  // [P.Glalie]: 'babiri',
  [P.Glalie]: 'nevermeltice',
  [P.Clamperl]: 'blueshard',
  [P.Huntail]: 'deepseatooth',
  [P.Gorebyss]: 'deepseascale',
  [P.Relicanth]: 'greenshard',
  [P.Bagon]: 'dragonfang',
  [P.Shelgon]: 'dragonfang',
  [P.Salamence]: 'dragonscale',
  [P.Beldum]: 'metalcoat',
  [P.Metang]: 'metalcoat',
  [P.Metagross]: 'metalcoat',
  [P.Latias]: 'souldew',
  [P.Latios]: 'souldew',
  [P.Jirachi]: 'starpiece',
  [P.Starly]: 'yache',
  [P.Staravia]: 'yache',
  [P.Staraptor]: 'yache',
  [P.Bibarel]: 'sitrus',
  [P.Kricketot]: 'metronome',
  [P.Kricketune]: 'metronome',
  [P.Budew]: 'poisonbarb',
  [P.Roserade]: 'poisonbarb',
  // Does this work? FIXME
  [P.Wormadam_Plant]: 'poisonbarb',
  [P.Wormadam_Sandy]: 'poisonbarb',
  [P.Wormadam_Trash]: 'poisonbarb',
  [P.Mothim]: 'poisonbarb',
  // [P.Vespiquen]: 'poisonbarb',
  [P.Buizel]: 'wacan',
  [P.Floatzel]: 'wacan',
  [P.Cherubi]: 'miracleseed',
  [P.Cherrim]: 'miracleseed',
  // [P.Drifblim]: 'airballoon',
  [P.Buneary]: 'chople',
  [P.Lopunny]: 'chople',
  [P.Glameow]: 'cheri',
  [P.Purugly]: 'cheri',
  [P.Chingling]: 'colbur',
  [P.Stunky]: 'pecha',
  [P.Skuntank]: 'pecha',
  [P.Bronzor]: 'metalcoat',
  [P.Bronzong]: 'metalcoat',
  [P.Mime_Jr]: 'leppa',
  [P.Happiny]: 'luckypunch',
  // [P.Chatot]: 'metronome',
  [P.Gible]: 'haban',
  [P.Gabite]: 'haban',
  [P.Garchomp]: 'haban',
  [P.Skorupi]: 'poisonbarb',
  [P.Drapion]: 'poisonbarb',
  [P.Croagunk]: 'blacksludge',
  [P.Toxicroak]: 'blacksludge',
  [P.Finneon]: 'rindo',
  [P.Lumineon]: 'rindo',
  [P.Snover]: 'nevermeltice',
  [P.Abomasnow]: 'nevermeltice',
  [P.Weavile]: 'razorclaw',
  [P.Magnezone]: 'metalcoat',
  // [P.Lickilicky]: 'laggingtail',
  [P.Electivire]: 'electirizer',
  [P.Magmortar]: 'magmarizer',
  [P.Yanmega]: 'widelens',
  [P.Probopass]: 'hardstone',
  [P.Dusknoir]: 'kasib',
  // [P.Froslass]: 'babiri',
}

// 15% chance of finding an item
export const HOLD_ITEMS_15: {[pid in BadgeId]?: ItemId} = {
  [P.Raticate]: 'oran',
  [P.Pikachu]: 'oran',
  [P.Clefairy]: 'leppa',
  [P.Clefable]: 'leppa',
  [P.Vulpix]: 'rawst',
  [P.Ninetales]: 'rawst',
  [P.Paras]: 'tinymushroom',
  [P.Parasect]: 'bigmushroom',
  [P.Growlithe]: 'rawst',
  [P.Arcanine]: 'rawst',
  [P.Seel]: 'aspear',
  [P.Dewgong]: 'aspear',
  [P.Shellder]: 'pearl',
  [P.Cloyster]: 'pearl',
  [P.Staryu]: 'stardust',
  [P.Starmie]: 'stardust',
  [P.Jynx]: 'aspear',
  [P.Magmar]: 'rawst',
  // [P.Ditto]: 'quickpowder',
  [P.Snorlax]: 'leftovers',
  [P.Furret]: 'oran',
  [P.Cleffa]: 'leppa',
  [P.Shuckle]: 'oran',
  [P.Teddiursa]: 'oran',
  [P.Ursaring]: 'oran',
  [P.Swinub]: 'aspear',
  [P.Piloswine]: 'aspear',
  [P.Jynx]: 'aspear',
  [P.Magby]: 'rawst',
  [P.Linoone]: 'oran',
  // [P.Wingull]: 'prettywing',
  // [P.Pelipper]: 'prettywing',
  [P.Numel]: 'rawst',
  [P.Camerupt]: 'rawst',
  [P.Lunatone]: 'stardust',
  [P.Solrock]: 'stardust',
  [P.Feebas]: 'prismscale',
  [P.Castform]: 'mysticwater',
  [P.Clamperl]: 'pearl',
  [P.Luvdisc]: 'heartscale',
  [P.Bibarel]: 'oran',
  // [P.Combee]: 'honey',
  [P.Buneary]: 'pecha',
  [P.Lopunny]: 'pecha',
  [P.Happiny]: 'ovalstone',
  [P.Munchlax]: 'leftovers',
  // [P.Weavile]: 'gripclaw',
  [P.Rotom]: 'brokenlight',
  // [P.Shaymin]: 'lum',
}

export const SHINY_RATE = (hiddenItemsFound: string[]) => {
  if (hiddenItemsFound.includes(SHINY_CHARM)) {
    return 3/1024
  }
  return 1/1024
}
