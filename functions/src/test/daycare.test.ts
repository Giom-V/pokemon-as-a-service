// Initialize Firebase
const admin = require('firebase-admin');
admin.initializeApp();

import test from 'ava'
import { compatibleEggGroup } from '../day-care'

test('Test one mother and one father egg group', t => {
  const result = compatibleEggGroup('Monster', 'Monster')
  t.is(result, 'MOTHER-LIKE')
})

test('Test multiple egg groups', t => {
  const motherTwoFatherOneSlotZero = compatibleEggGroup(['Monster', 'Water 1'], 'Monster')
  t.is(motherTwoFatherOneSlotZero, 'MOTHER-LIKE')

  const motherTwoFatherOneSlotOne = compatibleEggGroup(['Water 1', 'Monster'], 'Monster')
  t.is(motherTwoFatherOneSlotOne, 'MOTHER-LIKE')

  const motherOneFatherTwoSlotZero = compatibleEggGroup('Monster', ['Monster', 'Water 1'])
  t.is(motherOneFatherTwoSlotZero, 'MOTHER-LIKE')

  const motherOneFatherTwoSlotOne = compatibleEggGroup('Monster', ['Water 1', 'Monster'])
  t.is(motherOneFatherTwoSlotOne, 'MOTHER-LIKE')

  const motherTwoFatherTwo = compatibleEggGroup(['Monster', 'Water 1'], ['Water 1', 'Bug'])
  t.is(motherTwoFatherTwo, 'MOTHER-LIKE')
})

test('Test Ditto', t => {
  const mommyDitto = compatibleEggGroup('Ditto', 'Dragon')
  t.is(mommyDitto, 'FATHER-LIKE')

  const daddyDitto = compatibleEggGroup('Dragon', 'Ditto')
  t.is(daddyDitto, 'MOTHER-LIKE')

  const parentsDitto = compatibleEggGroup('Ditto', 'Ditto')
  t.is(parentsDitto, 'INVALID')
})

test('Test INVALID', t => {
  const motherInvalid = compatibleEggGroup('Undiscovered', 'Bug')
  t.is(motherInvalid, 'INVALID')

  const fatherInvalid = compatibleEggGroup('Bug', 'Undiscovered')
  t.is(fatherInvalid, 'INVALID')
})

test('Test unpopulated data', t => {
  const undefinedFather = compatibleEggGroup('Bug', undefined)
  t.is(undefinedFather, 'INVALID')
})
