import test from 'ava'
import { UserDoc } from '../db-types'
import { calculateNetWorth } from '../users.utils'

const user: UserDoc = {
  currentBadges: [],
  eggs: [],
  hiddenItemsFound: [],
  items: {},
  lastPokeball: 0,
  ldap: 'placeholder',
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
