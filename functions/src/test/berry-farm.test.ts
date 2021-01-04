import test from 'ava'
import { UserDoc } from '../db-types'
import * as B from '../berry-farm'
import * as F from '../farming'
import { Berry, ITEMS } from '../items-list'

test('Checking plots', t => {
  const user: UserDoc = {
    currentBadges: [],
    eggs: [],
    hiddenItemsFound: [],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    berryPlots: 2
  }
  t.is(12, F.getTotalPlots(user.berryPlots))
  t.is(400, F.getNextPlotCost(user.berryPlots))
})

test('Berry yield makes sense', t => {
  const pomeg = ITEMS.pomeg as Berry
  const byield = B.getYield(pomeg, undefined)
  t.true(byield >= pomeg.yield.min)
  t.true(byield <= pomeg.yield.max)
})
