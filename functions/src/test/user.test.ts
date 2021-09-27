import test from 'ava'
import { Users } from '../db-types'
import { calculateNetWorth } from '../users.utils'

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
