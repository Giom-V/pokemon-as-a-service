import test from 'ava'
import { Users } from '../db-types'
import {addIf, deduplicate, ENCOUNTERS} from '../encounter'
import { Globe, Location } from '../../../shared/src/locations-list'
import { CATCH_CHARM_GSC, CATCH_CHARM_RSE } from '../../../shared/src/quests'
import { BadgeId, PokemonId } from '../../../shared/src/pokemon/types'
import * as P from '../../../shared/src/type-pokemon'
import { Potw } from '../../../shared/src/badge2'
import { Pokemon } from '../../../shared/src/badge3'
import { genReleaseItems, v2Release } from '../collection.utils'
import * as I from '../../../shared/src/type-pokemon-ids'
import { hasPokemon } from '../users.utils'

const defaultValues: Users.Doc = {
  location: 'US-MTV',
  settings: {
    pokeindex: false,
    union: false,
    disableRealtime: false,
    disableSyncTeams: false,
    theme: 'default',
  },
  strikes: 0,
  battleStadiumRecord: [0, 0, 0, 0],
  raidRecord: [0, 0, 0, 0],
  eggs: [],
  hiddenItemsFound: [],
  items: {},
  lastPokeball: 0,
  ldap: 'nobody',
  moveTutors: 0,
  eggsLaid: 0,
  pokemon: {},
}

test('Gatekeeping Sinnoh', t => {
  const common = ENCOUNTERS['pokeball']!
  const userDoc: Users.Doc = {
    ...defaultValues,
    eggs: [],
    hiddenItemsFound: [],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
  }
  const now = new Date()
  const location = Globe['US-CMH'] // Columbus is Forest
  const {list} = common(userDoc, now, location)
  t.false(list.includes('potw-399' as BadgeId)) // Bidoof
})


test('Burmy-Sandy', t => {
  const common = ENCOUNTERS['pokeball']!
  const userDoc: Users.Doc = {
    ...defaultValues,
    eggs: [],
    hiddenItemsFound: [CATCH_CHARM_RSE],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
  }
  const now = new Date()
  const location = Globe['US-BLD'] // Boulder is Mountainous
  const {list} = common(userDoc, now, location)
  t.true(list.includes('potw-412-sandy' as BadgeId))
})

test('Duplicate behavior', t => {
  const common = ENCOUNTERS['pokeball']!
  const userDoc: Users.Doc = {
    ...defaultValues,
    pokemon: {
      [Pokemon(I.Caterpie)]: 1,
      [Pokemon(I.Weedle)]: 1,
      [Pokemon(I.Snorunt)]: 1,
      [Pokemon(I.Snorunt, {gender: 'male'})]: 1,
      [Pokemon(I.Rattata, {shiny: true})]: 1,
      [Pokemon(I.Burmy, {form: 'trash'})]: 1,
      [Pokemon(I.Ekans, {variant: 2})]: 1,
      [Pokemon(I.Ralts, {gender: 'female'})]: 1,
      [Pokemon(I.Ralts, {gender: 'male'})]: 1,
    },
    eggs: [],
    hiddenItemsFound: [CATCH_CHARM_GSC],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
  }
  const now = new Date()
  const location: Location = {...Globe['US-BLD'], forecast: 'Snow'} // Boulder is Mountainous
  const encounter = common(userDoc, now, location)
  t.true(encounter.list.includes('potw-010'))

  const availableList = deduplicate(encounter, userDoc.pokemon, false)
  t.false(availableList.includes('potw-010'), 'Simple Pokemon should be considered duplicate')
  t.true(availableList.includes('potw-361'), 'Genders are considered duplicates')
  t.true(availableList.includes('potw-019'), 'Shinies are considered duplicates')
  t.true(availableList.includes('potw-021'), 'Forms are considered duplicates')
  t.true(availableList.includes('potw-023'), 'Vars are considered duplicates')
  t.false(availableList.includes('potw-280'), 'Genders are considered dupliates if you have both female and male')
})

test('AddIf', t => {
  const userDoc: Users.Doc = {
    ...defaultValues,
    eggs: [],
    hiddenItemsFound: [],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
  }
  const location = Globe['US-BLD'] // Boulder is Mountainous
  const p = {user: userDoc as Users.Doc, location}
  t.deepEqual(addIf(P.Pidgey, {gate: 'LcyYjBeK4KAq1BkYgzlx'}, p), [])
  t.deepEqual(addIf(P.Pidgey, {terrain: 'Mountain'}, p), [P.Pidgey, P.Pidgey])
  t.deepEqual(addIf(P.Pidgey, {terrain: 'Mountain', region: 'North America'}, p), [P.Pidgey, P.Pidgey])
  t.deepEqual(addIf(P.Pidgey, {terrain: 'Mountain', region: 'South America'}, p), [])
  t.deepEqual(addIf(P.Pidgey, {others: [true]}, p), [P.Pidgey, P.Pidgey])
  t.deepEqual(addIf(P.Pidgey, {other: true, count: 3}, p), [P.Pidgey, P.Pidgey, P.Pidgey])
})

test('Unova', t => {
  const userDoc: Users.Doc = {
    ...defaultValues,
    eggs: [],
    hiddenItemsFound: [],
    items: {
      darkstone: 1
    },
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
  }
  const location = Globe['US-BLD'] // Boulder is Mountainous
  const p = {user: userDoc as Users.Doc, location}
  // Unova
  const darkstone = userDoc.items.darkstone! > 0
  const lightstone = userDoc.items.lightstone! > 0
  const haveStone = darkstone || lightstone

  t.deepEqual(addIf(P.Snivy, {other: haveStone}, p), [P.Snivy, P.Snivy])
})

test('Release Pokemon', t => {
  const bulbasaur = Pokemon(I.Bulbasaur)
  const venusaur = Pokemon(I.Venusaur)
  const raichu = Pokemon(I.Raichu)

  const userDoc: Users.Doc = {
    ...defaultValues,
    currentBadges: [
      'potw-245-shiny' as BadgeId,
      'potw-026' as BadgeId,
      'potw-026' as BadgeId,
    ],
    pokemon: {
      ['1#Yf_4' as BadgeId]: 3,
      ['3#Yf_4' as BadgeId]: 3,
      ['5#Yf_4' as BadgeId]: 3,
    }
  }
  t.true(hasPokemon(userDoc, raichu))

  // Remove Raichu
  const items = genReleaseItems(userDoc, ['potw-026' as PokemonId, 'potw-026' as PokemonId])
  t.deepEqual(items, ['greatball', 'greatball'])
  t.deepEqual(userDoc.currentBadges, ['potw-245-shiny' as BadgeId])
  t.deepEqual(userDoc.pokemon, {
    ['1#Yf_4' as BadgeId]: 3,
    ['3#Yf_4' as BadgeId]: 3,
    ['5#Yf_4' as BadgeId]: 3,
  })
  t.deepEqual(userDoc.items, {
    greatball: 2,
  })

  // Remove Bulb
  const items2 = genReleaseItems(userDoc, ['potw-001' as PokemonId])
  t.deepEqual(items2, ['pokeball'])
  t.deepEqual(userDoc.currentBadges, ['potw-245-shiny' as BadgeId])
  t.deepEqual(userDoc.pokemon, {
    ['1#Yf_4' as BadgeId]: 2,
    ['3#Yf_4' as BadgeId]: 3,
    ['5#Yf_4' as BadgeId]: 3,
  })
  t.deepEqual(userDoc.items, {
    pokeball: 1,
    greatball: 2,
  })

  // Remove Venus
  const items3 = genReleaseItems(userDoc, ['potw-003' as PokemonId, 'potw-003' as PokemonId])
  t.deepEqual(items3, ['ultraball', 'ultraball'])
  t.deepEqual(userDoc.currentBadges, ['potw-245-shiny' as BadgeId])
  t.deepEqual(userDoc.pokemon, {
    ['1#Yf_4' as BadgeId]: 2,
    ['3#Yf_4' as BadgeId]: 1,
    ['5#Yf_4' as BadgeId]: 3,
  })
  t.deepEqual(userDoc.items, {
    pokeball: 1,
    greatball: 2,
    ultraball: 2,
  })
})

test('Release Pokemon via BankOperation[]', t => {
  const userDoc: Users.Doc = {
    ...defaultValues,
    currentBadges: [
      'potw-245-shiny' as BadgeId,
      'potw-026' as BadgeId,
      'potw-026' as BadgeId,
    ],
    pokemon: {
      ['1#Yf_4' as BadgeId]: 3,
      ['3#Yf_4' as BadgeId]: 3,
      ['5#Yf_4' as BadgeId]: 3,
    },
    items: {},
  }

  // Remove Bulb
  const items2 = v2Release(userDoc, '1#Yf_4', 1)
  t.deepEqual(items2, ['pokeball'])
  t.deepEqual(userDoc.pokemon, {
    ['1#Yf_4' as BadgeId]: 2,
    ['3#Yf_4' as BadgeId]: 3,
    ['5#Yf_4' as BadgeId]: 3,
  })
  t.deepEqual(userDoc.items, {
    pokeball: 1,
  })

  // Remove Venus
  const items3 = v2Release(userDoc, '3#Yf_4', 2)
  t.deepEqual(items3, ['ultraball', 'ultraball'])
  t.deepEqual(userDoc.pokemon, {
    ['1#Yf_4' as BadgeId]: 2,
    ['3#Yf_4' as BadgeId]: 1,
    ['5#Yf_4' as BadgeId]: 3,
  })
  t.deepEqual(userDoc.items, {
    pokeball: 1,
    ultraball: 2,
  })
})
