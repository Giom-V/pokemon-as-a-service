import test from 'ava'
import { Users } from '../db-types'
import {addIf, deduplicate, ENCOUNTERS} from '../encounter'
import { Globe, Location } from '../../../shared/src/locations-list'
import { CATCH_CHARM_GSC, CATCH_CHARM_RSE } from '../../../shared/src/quests'
import { BadgeId } from '../../../shared/src/pokemon/types'
import * as P from '../../../shared/src/type-pokemon'
import { Potw } from '../../../shared/src/badge2'
import { Pokemon } from '../../../shared/src/badge3'
import { genReleaseItems, v2Release } from '../collection.utils'
import * as I from '../../../shared/src/type-pokemon-ids'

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
    currentBadges: [
      P.Caterpie,
      P.Weedle,
      P.Snorunt,
      Potw(P.Snorunt, {gender: 'male'}),
      Potw(P.Rattata, {shiny: true}),
      Potw(P.Spearow, {form: 'a'}),
      Potw(P.Ekans, {var: 2}),
      Potw(P.Ralts, {gender: 'female'}),
      Potw(P.Ralts, {gender: 'male'}),
    ],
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

  const availableList = deduplicate(encounter, userDoc.currentBadges as BadgeId[], false)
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

  // Remove Raichu
  const items = genReleaseItems(userDoc, [raichu, raichu])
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
  const items2 = genReleaseItems(userDoc, [bulbasaur])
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
  const items3 = genReleaseItems(userDoc, [venusaur, venusaur])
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
