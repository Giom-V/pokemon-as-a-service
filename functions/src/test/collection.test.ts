import test from 'ava'
import { UserDoc, Users } from '../db-types'
import {addIf, deduplicate, ENCOUNTERS} from '../encounter'
import { Globe } from '../shared/locations-list'
import { CATCH_CHARM_RSE } from '../shared/quests'
import { BadgeId } from '../shared/type-pokemon'
import * as P from '../shared/type-pokemon'
import { Pokemon } from '../shared/badge'

test('Gatekeeping Sinnoh', t => {
  const common = ENCOUNTERS['pokeball']
  const userDoc: UserDoc = {
    currentBadges: [],
    eggs: [],
    hiddenItemsFound: [],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
    battleStadiumRecord: [],
  }
  const now = new Date()
  const location = Globe['US-CMH'] // Columbus is Forest
  const {list} = common(userDoc, now, location)
  t.false(list.includes('potw-399' as BadgeId)) // Bidoof
})


test('Burmy-Sandy', t => {
  const common = ENCOUNTERS['pokeball']
  const userDoc: UserDoc = {
    currentBadges: [],
    eggs: [],
    hiddenItemsFound: [CATCH_CHARM_RSE],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
    battleStadiumRecord: [],
  }
  const now = new Date()
  const location = Globe['US-BLD'] // Boulder is Mountainous
  const {list} = common(userDoc, now, location)
  t.true(list.includes('potw-412-sandy' as BadgeId))
})

test('Duplicate behavior', t => {
  const common = ENCOUNTERS['pokeball']
  const userDoc: UserDoc = {
    currentBadges: [
      P.Caterpie,
      P.Weedle,
      Pokemon(P.Pidgey, {gender: 'male'}),
      Pokemon(P.Rattata, {shiny: true}),
      Pokemon(P.Spearow, {form: 'a'}),
      Pokemon(P.Ekans, {var: 2}),
      Pokemon(P.Paras, {gender: 'female'}),
      Pokemon(P.Paras, {gender: 'male'}),
    ],
    eggs: [],
    hiddenItemsFound: [],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
    battleStadiumRecord: [],
  }
  const now = new Date()
  const location = Globe['US-BLD'] // Boulder is Mountainous
  const encounter = common(userDoc, now, location)
  t.true(encounter.list.includes('potw-010' as BadgeId))

  const availableList = deduplicate(encounter, userDoc.currentBadges as BadgeId[], false)
  t.false(availableList.includes('potw-010'), 'Simple Pokemon should be considered duplicate')
  t.true(availableList.includes('potw-016'), 'Genders are considered duplicates')
  t.true(availableList.includes('potw-019'), 'Shinies are considered duplicates')
  t.true(availableList.includes('potw-021'), 'Forms are considered duplicates')
  t.true(availableList.includes('potw-023'), 'Vars are considered duplicates')
  t.false(availableList.includes('potw-046'), 'Genders are considered dupliates if you have both female and male')
})

test('AddIf', t => {
  const userDoc: UserDoc = {
    currentBadges: [],
    eggs: [],
    hiddenItemsFound: [],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
    battleStadiumRecord: [],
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
