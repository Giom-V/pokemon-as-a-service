import test from 'ava'
import { BerryPlot, UserDoc } from '../db-types'
import * as F from '../farming'
import { Berry, ITEMS } from '../items-list'
import * as Pkmn from '../pokemon'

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

/*
0.5176324619
0.5358867313
0.554784736
0.5743491775
0.5946035575
*/
test('Check encounter rate', t => {
  t.is(0.5, F.encounterRate(0))
  t.is(0.5176324619206888, F.encounterRate(1)) // ~3 expected
  t.is(0.5358867312681466, F.encounterRate(2)) // ~6 expected
  t.is(0.5547847360339225, F.encounterRate(3)) // ~10 expected
  t.is(0.5743491774985174, F.encounterRate(4)) // ~14 expected
})

test('Berry yield makes sense', t => {
  const pomeg = ITEMS.pomeg as Berry
  const byield = F.getYield(pomeg)
  t.true(byield >= pomeg.yield.min)
  t.true(byield <= pomeg.yield.max)
})

test('isEmptyPlot', t => {
  const berryPlots: BerryPlot[] = [
    undefined,
    {oran: 123},
    {},
    {sitrus: 234, fertilizer: 'adamantorb'},
  ]
  t.true(F.isEmptyPlot(berryPlots[0]))
  t.false(F.isEmptyPlot(berryPlots[1]))
  t.true(F.isEmptyPlot(berryPlots[2]))
  t.false(F.isEmptyPlot(berryPlots[3]))
})

test('randomVariant', t => {
  t.is(F.randomVariant(Pkmn.get('potw-386')), 0) // Rayquaza
  t.true(F.randomVariant(Pkmn.get('potw-001')) > 0) // Bulbasaur
})

test('fertilizerVariant', t => {
  const realBulbasaur = F.getFertilizerPokemon('miracleseed')
  t.is(realBulbasaur.id, 1)

  const nothing = F.getFertilizerPokemon('adamantorb')
  t.is(nothing, undefined)
})
