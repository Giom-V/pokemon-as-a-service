import test from 'ava'
import { tradeEvolution, trainerVerify, swap } from '../gts.utils'
import { Users } from '../db-types'

test('Evolutions map', t => {
  const machokeEvolution = tradeEvolution('potw-067', undefined, 'potw-001')!
  t.is(68, machokeEvolution.badgeId)
  t.is('Machoke', machokeEvolution.name1)
  t.is('Machamp', machokeEvolution.name2)
  t.false(machokeEvolution.consumesItem)

  const machokeEvolution2 = tradeEvolution('potw-067', 'oran', 'potw-001')!
  t.is('Machamp', machokeEvolution2.name2)
  t.false(machokeEvolution2.consumesItem)

  const seadraEvolution = tradeEvolution('potw-117', 'oran', 'potw-001')
  t.is(undefined, seadraEvolution)

  const porygonEvolution = tradeEvolution('potw-137', 'upgrade', 'potw-001')!
  t.is('Porygon', porygonEvolution.name1)
  t.is('Porygon2', porygonEvolution.name2)
  t.true(porygonEvolution.consumesItem)

  const clampearlEvolution = tradeEvolution('potw-366', 'deepseatooth', 'potw-001')!
  t.is(367, clampearlEvolution.badgeId)
  t.is('Huntail', clampearlEvolution.name2)
  t.true(clampearlEvolution.consumesItem)

  const shelmetNoop = tradeEvolution('potw-616', 'raidpass', 'potw-616')!
  t.is(shelmetNoop, undefined)

  const shelmetEvolution = tradeEvolution('potw-616', 'raidpass', 'potw-588')!
  t.is(617, shelmetEvolution.badgeId)
  t.is('Accelgor', shelmetEvolution.name2)
  t.false(shelmetEvolution.consumesItem)
})

test('Verify trainer data', t => {
  const trainer1 = {
    currentBadges: ['potw-001'],
    items: {
      pokeball: 1,
      greatball: 0,
    }
  }
  t.true(trainerVerify(trainer1 as Users.Doc, 'potw-001'))
  t.true(trainerVerify(trainer1 as Users.Doc, 'potw-001', 'pokeball'))
  t.throws(() => trainerVerify(trainer1 as Users.Doc, 'potw-002'))
  t.throws(() => trainerVerify(trainer1 as Users.Doc, 'potw-001', 'greatball'))
  t.throws(() => trainerVerify(trainer1 as Users.Doc, 'potw-001', 'ultraball'))
})

test('Swap', t => {
  const trainer1 = {
    currentBadges: ['potw-001', 'potw-075', 'potw-061'],
    items: {
      pokeball: 2,
      greatball: 0,
      kingsrock: 1,
    }
  }
  const trainer2 = {
    currentBadges: ['potw-002', 'potw-067', 'potw-005'],
    items: {
      pokeball: 0,
      greatball: 2,
      kingsrock: 0,
    }
  }

  // Simple trade
  swap(trainer1 as Users.Doc, trainer2 as Users.Doc, 'trainer2', 'potw-001', undefined, 'potw-001')
  t.deepEqual(trainer1.currentBadges, ['potw-075', 'potw-061'])
  t.deepEqual(trainer2.currentBadges, ['potw-002', 'potw-067', 'potw-005', 'potw-001'])

  swap(trainer2 as Users.Doc, trainer1 as Users.Doc, 'trainer1', 'potw-002', undefined, 'potw-001')
  t.deepEqual(trainer1.currentBadges, ['potw-075', 'potw-061', 'potw-002'])
  t.deepEqual(trainer2.currentBadges, ['potw-067', 'potw-005', 'potw-001'])

  // Trade items and basic trade evolutions
  swap(trainer1 as Users.Doc, trainer2 as Users.Doc, 'trainer2', 'potw-075', 'pokeball', 'potw-001')
  t.deepEqual(trainer1.currentBadges, ['potw-061', 'potw-002'])
  t.is(trainer1.items.pokeball, 1)
  t.is(trainer2.items.pokeball, 1)
  t.deepEqual(trainer2.currentBadges, ['potw-067', 'potw-005', 'potw-001', 'potw-076'])

  swap(trainer2 as Users.Doc, trainer1 as Users.Doc, 'trainer1', 'potw-067', 'greatball', 'potw-001')
  t.deepEqual(trainer1.currentBadges, ['potw-061', 'potw-002', 'potw-068'])
  t.is(trainer1.items.greatball, 1)
  t.is(trainer2.items.greatball, 1)
  t.deepEqual(trainer2.currentBadges, ['potw-005', 'potw-001', 'potw-076'])

  // Trade evolution that consumes item
  swap(trainer1 as Users.Doc, trainer2 as Users.Doc, 'trainer2', 'potw-061', 'kingsrock', 'potw-001')
  t.deepEqual(trainer1.currentBadges, ['potw-002', 'potw-068'])
  t.is(trainer1.items.kingsrock, 0)
  t.is(trainer2.items.kingsrock, 0)
  t.deepEqual(trainer2.currentBadges, ['potw-005', 'potw-001', 'potw-076', 'potw-186'])
})
