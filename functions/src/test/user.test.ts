import test from 'ava'
import { BadgeId } from '../../../shared/src/pokemon/types'
import { Users } from '../db-types'
import { calculateNetWorth, hasPokemon } from '../users.utils'

const user: Users.Doc = {
  currentBadges: [],
  eggs: [],
  hiddenItemsFound: [],
  items: {},
  lastPokeball: 0,
  ldap: 'placeholder',
  battleStadiumRecord: [0, 0, 0, 0],
  location: 'US-MTV',
  raidRecord: [0, 0, 0, 0],
  settings: {
    disableRealtime: false,
    disableSyncTeams: false,
    pokeindex: false,
    union: false,
    theme: 'default',
  },
  strikes: 0,
  moveTutors: 0,
  eggsLaid: 0,
}

test('User wealth general', t => {
  user.items = {
    greatball: 2,
    ultraball: 2,
  }
  t.is(calculateNetWorth(user), 18)
})

test('User wealth Poké Balls', t => {
  user.items = {
    pokeball: 10,
    raidpass: 2,
  }
  t.is(calculateNetWorth(user), 12)
})

test('User wealth negative', t => {
  user.items = {
    greatball: -2,
    pokeball: 10
  }
  t.is(calculateNetWorth(user), 4)
})

test('User wealth NaN', t => {
  user.items = {
    greatball: NaN,
    pokeball: 10
  }
  t.is(calculateNetWorth(user), 10)
})

test('hasPokemon', t => {
  user.currentBadges = ['potw-001', 'potw-002']
  user.pokemon = {
    ['3#Yf_4' as BadgeId]: 2,
    ['4#Yf_4' as BadgeId]: 1,
    ['7#3Yf_4' as BadgeId]: 1, // Squirtle w/MasterBall
  }
  t.true(hasPokemon(user, 'potw-001'), 'Should have a Bulbasaur')
  t.true(hasPokemon(user, ['potw-001', 'potw-002']), 'Should have both Pkmn')
  t.true(hasPokemon(user, 'potw-003' as BadgeId), 'Should have Venusaur in compat format')
  t.true(hasPokemon(user, '3#Yf_4' as BadgeId), 'Should have Venusaur in new format')
  t.true(hasPokemon(user, ['3#Yf_4', '4#Yf_4'] as unknown as BadgeId[]), 'Should have both new format')
  t.true(hasPokemon(user, 'potw-007'), 'Should recognize Squirtle even with Master Ball')

  t.false(hasPokemon(user, 'potw-010'), 'Should not have Venusaur')
  t.false(hasPokemon(user, ['potw-001', 'potw-001']), 'Should not have 2 Bulbas')
  t.false(hasPokemon(user, ['4#Yf_4', '4#Yf_4'] as unknown as BadgeId[]), 'Only has one Charm')
  t.false(hasPokemon(user, ['5#Yf_4'] as unknown as BadgeId[]), 'Does not have any Charmeleons')
})
