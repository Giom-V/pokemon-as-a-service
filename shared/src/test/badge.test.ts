import test from 'ava'
import { Badge } from '../badge'

const expected = {
  'potw-001': {id: 1, form: '', gender: '', shiny: false},
  'potw-012': {id: 12, form: '', gender: '', shiny: false},
  'potw-012-shiny': {id: 12, form: '', gender: '', shiny: true},
  'potw-201-a': {id: 201, form: 'a', gender: '', shiny: false},
  'potw-415-female': {id: 415, form: '', gender: 'female', shiny: false},
  'potw-004-var0': {id: 4, form: '', gender: '', shiny: false, variant: 0},
  'potw-007-var1': {id: 7, form: '', gender: '', shiny: false, variant: 1},
  'potw-012-shiny-var0': {id: 12, form: '', gender: '', shiny: true, variant: 0},
}

test('Deserialize correctly', t => {
  for (const badgeId of Object.keys(expected)) {
    const expectedBadge = expected[badgeId]
    const badge = Badge.toBadge(badgeId)
    t.deepEqual(expectedBadge, badge)
  }
})

test('Serialize correctly', t => {
  for (const badgeId of Object.keys(expected)) {
    const badge = expected[badgeId]
    const expectedId = Badge.toString(badge) 
    t.deepEqual(expectedId, badgeId)
  }
})

test('Badge.toLabel', t => {
  t.is(Badge.toLabel('potw-001'), 'Bulbasaur')
  t.is(Badge.toLabel('potw-001-shiny'), 'Bulbasaur (Shiny)')
  t.is(Badge.toLabel('potw-001-female'), 'Bulbasaur Female')
  t.is(Badge.toLabel('potw-001-a'), 'Bulbasaur A')
  t.is(Badge.toLabel('potw-001-sunny'), 'Bulbasaur Sunny')
  t.is(Badge.toLabel('potw-001-var0'), 'Bulbasaur⁰')
  t.is(Badge.toLabel('potw-001-cloudy-male-shiny-var1'), 'Bulbasaur¹ Male (Shiny)')
  t.is(Badge.toLabel('potw-001-sunny-male-shiny-var1'), 'Bulbasaur Sunny¹ Male (Shiny)')
})

test('Badge.toSimpleString', t => {
  t.is(Badge.toSimpleString('potw-001'), 'potw-001')
  t.is(Badge.toSimpleString('potw-012-shiny'), 'potw-012')
  t.is(Badge.toSimpleString('potw-415-female'), 'potw-415')
  t.is(Badge.toSimpleString('potw-201-a'), 'potw-201')
})

test('Badge.containsSpecies', t => {
  t.true(Badge.containsSpecies(['potw-001'], 'potw-001'))
  t.true(Badge.containsSpecies(['potw-001-shiny'], 'potw-001'))
  t.true(Badge.containsSpecies(['potw-201'], 'potw-201-a'))

  t.false(Badge.containsSpecies(['potw-001'], 'potw-002'))
})

test('Badge.containsExactSpecies', t => {
  t.true(Badge.containsExactSpecies(['potw-001'], 'potw-001'))
  t.true(Badge.containsExactSpecies(['potw-201-a'], 'potw-201-a'))
  t.true(Badge.containsExactSpecies(['potw-001-var1'], 'potw-001-var1'))
  t.true(Badge.containsExactSpecies(['potw-001-var1'], 'potw-001'))
  t.true(Badge.containsExactSpecies(
    ['potw-001', 'potw-201-a', 'potw-001-var1-shiny', 'potw-001-shiny'],
    'potw-001-shiny'
  ))
  t.true(Badge.containsExactSpecies(
    ['potw-001', 'potw-201-a', 'potw-001-var1-shiny'],
    'potw-001-shiny'
  ))
  t.true(Badge.containsExactSpecies(
    ['potw-145', 'potw-145-shiny-var1', 'potw-145-var1', 'potw-146'],
    'potw-145-shiny'
  ))
  t.true(Badge.containsExactSpecies(['potw-145-male'], 'potw-145'))
  t.true(Badge.containsExactSpecies(['potw-145-male'], 'potw-145-male'))
  t.true(Badge.containsExactSpecies(['potw-413-plant-female-shiny'], 'potw-413-plant'))
  t.true(Badge.containsExactSpecies(['potw-413-sandy-female-var2'], 'potw-413-sandy'))
  t.true(Badge.containsExactSpecies(['potw-413-trash'], 'potw-413-trash'))

  t.false(Badge.containsExactSpecies(['potw-001'], 'potw-002'))
  t.false(Badge.containsExactSpecies(['potw-201'], 'potw-201-a'))
  t.false(Badge.containsExactSpecies(['potw-201-j'], 'potw-201-a'))
  t.false(Badge.containsExactSpecies(['potw-001-var1'], 'potw-001-shiny'))
  t.false(Badge.containsExactSpecies(['potw-001'], 'potw-001-var1'))
  t.false(Badge.containsExactSpecies(['potw-145-shiny'], 'potw-145-shiny-var1'))
  t.false(Badge.containsExactSpecies(['potw-145-male'], 'potw-145-female'))
})

test('Badge.indexOfSpecies', t => {
  t.is(0, Badge.indexOfSpecies(['potw-001'], 'potw-001'))
  t.is(1, Badge.indexOfSpecies(['potw-002', 'potw-001'], 'potw-001'))
  t.is(1, Badge.indexOfSpecies(['potw-002', 'potw-001-shiny'], 'potw-001'))
  t.is(0, Badge.indexOfSpecies(
    ['potw-001', 'potw-201-a', 'potw-001-var1-shiny', 'potw-001-shiny'],
    'potw-001-shiny'
  ))

  t.is(-1, Badge.indexOfSpecies(['potw-002', 'potw-002-shiny'], 'potw-001'))
})

test('Badge.indexOfExactSpecies', t => {
  t.is(0, Badge.indexOfExactSpecies(['potw-001'], 'potw-001'))
  t.is(1, Badge.indexOfExactSpecies(['potw-002', 'potw-001'], 'potw-001'))
  t.is(1, Badge.indexOfExactSpecies(['potw-002', 'potw-001-shiny'], 'potw-001'))
  t.is(2, Badge.indexOfExactSpecies(
    ['potw-001', 'potw-201-a', 'potw-001-var1-shiny', 'potw-001-shiny'],
    'potw-001-shiny'
  ))
  t.is(1, Badge.indexOfExactSpecies(
    ['potw-145', 'potw-145-shiny-var1', 'potw-145-var1', 'potw-146'],
    'potw-145-shiny'
  ))
  t.is(2, Badge.indexOfExactSpecies(
    ['potw-184', 'potw-185', 'potw-185-shiny', 'potw-185-var1', 'potw-185-shiny'],
    'potw-185-shiny'
  ))
  t.is(1, Badge.indexOfExactSpecies(
    ['potw-184', 'potw-185-shiny', 'potw-185', 'potw-185-var1', 'potw-185-shiny'],
    'potw-185'
  ))

  t.is(-1, Badge.indexOfExactSpecies(['potw-002', 'potw-001'], 'potw-001-shiny'))
  t.is(-1, Badge.indexOfExactSpecies(['potw-002', 'potw-002-shiny'], 'potw-001'))
  t.is(-1, Badge.indexOfExactSpecies(
    ['potw-145', 'potw-145-var1', 'potw-145-var1', 'potw-146'],
    'potw-145-shiny'
  ))
})

test('Badge.countOfSpecies', t => {
  t.is(1, Badge.countOfSpecies(['potw-001'], 'potw-001'))
  t.is(2, Badge.countOfSpecies(['potw-001', 'potw-001'], 'potw-001'))
  t.is(2, Badge.countOfSpecies(['potw-001', 'potw-001-shiny'], 'potw-001'))
  t.is(1, Badge.countOfSpecies(['potw-002', 'potw-001-shiny'], 'potw-001'))

  t.is(0, Badge.countOfSpecies(['potw-002', 'potw-002-shiny'], 'potw-001'))
})

test('Badge.countOfExactSpecies', t => {
  t.is(1, Badge.countOfExactSpecies(['potw-001'], 'potw-001'))
  t.is(2, Badge.countOfExactSpecies(['potw-001', 'potw-001'], 'potw-001'))
  t.is(2, Badge.countOfExactSpecies(['potw-001', 'potw-001-shiny'], 'potw-001'))
  t.is(1, Badge.countOfExactSpecies(['potw-001', 'potw-001-shiny'], 'potw-001-shiny'))

  t.is(0, Badge.countOfExactSpecies(['potw-002', 'potw-001'], 'potw-001-shiny'))
  t.is(0, Badge.countOfExactSpecies(['potw-002', 'potw-002-shiny'], 'potw-001'))
})

test('Badge.setOfSpecies', t => {
  t.deepEqual(
    ['potw-001'],
    Badge.setOfSpecies(['potw-001', 'potw-001'], 'potw-001')
  )
  t.deepEqual(
    ['potw-001', 'potw-001-shiny'],
    Badge.setOfSpecies(['potw-001', 'potw-001', 'potw-001-shiny'], 'potw-001')
  )
  t.deepEqual(
    ['potw-201-a', 'potw-201-b'],
    Badge.setOfSpecies(['potw-201-a', 'potw-201-a', 'potw-201-b'], 'potw-201')
  )
})
