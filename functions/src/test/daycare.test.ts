// Initialize Firebase
const admin = require('firebase-admin');
admin.initializeApp();

import test from 'ava'
import { Badge, Pokemon } from '../shared/badge';
import { compatibleEggGroup, getEggMoveVariation, updateEggBadge, daycareItems } from '../day-care'
import * as P from '../shared/type-pokemon'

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
test('Test INVALID for single-element arrays', t => {
  const incompatible = compatibleEggGroup(['Water 1'], ['Amorphous'])
  t.is(incompatible, 'INVALID')

  const compatible = compatibleEggGroup(['Bug'], ['Bug'])
  t.is(compatible, 'MOTHER-LIKE')
})

test('Test unpopulated data', t => {
  const undefinedFather = compatibleEggGroup('Bug', undefined)
  t.is(undefinedFather, 'INVALID')
})

test('Egg moves', t => {
  // Pidgey w/o egg move
  const pidgeyPlain = getEggMoveVariation('potw-018', 'potw-018', 'potw-016')
  t.is('potw-016', pidgeyPlain)

  // Skarmory breeds Steel Wing
  const pidgeySteelWing = getEggMoveVariation('potw-018', 'potw-227', 'potw-016')
  t.is('potw-016-var1', pidgeySteelWing)

  // Donphan's `move` is a string
  const phanpyPlayRough = getEggMoveVariation('potw-231', 'potw-303', 'potw-230')
  t.is('potw-230-var1', phanpyPlayRough)

  // Breed variant Pokémon from variant Pokemon
  const roseliaShadowBall = getEggMoveVariation('potw-315', 'potw-315-var1', 'potw-315')
  t.is('potw-315-var1', roseliaShadowBall)

  // Check var2 works as well
  const whismurDisarmingVoice = getEggMoveVariation('potw-295', 'potw-174', 'potw-293')
  t.is('potw-293-var2', whismurDisarmingVoice)

  // Ensure shiny Pokémon do not break
  const shinyWhismur = getEggMoveVariation('potw-295', 'potw-174', 'potw-293-shiny')
  t.is('potw-293-shiny-var2', shinyWhismur)

  // Ensure var0 Pokémon cannot be passed
  const caterpieSimple = getEggMoveVariation('potw-012-var0', 'potw-012-var0', 'potw-010')
  t.is('potw-010', caterpieSimple)

  // Ensure support moves (stored in `.moveAll` get passed along)
  const igglybuffSing = getEggMoveVariation('potw-040-var1', 'potw-040-var1', 'potw-174')
  t.is('potw-174-var1', igglybuffSing)
})

test('Spinda baby has random form', t => {
  const spindaUnobtainable = `${P.Spinda}-form`
  const spindaBadge = Badge.toBadge(spindaUnobtainable)
  t.is(spindaBadge.form, 'form')
  const spindaBaby = Badge.toBadge(spindaUnobtainable)
  updateEggBadge(P.Spinda, P.Spinda, spindaBaby)
  t.true(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'].includes(spindaBaby.form))
})

test('updateEggBadge', t => {
  const caterpie = Pokemon(P.Caterpie, {})
  const burmyPlant = Pokemon(P.Burmy, {form: 'plant'})
  const babyCaterpie = Pokemon(P.Caterpie, {})
  const babyBadge = Badge.toBadge(babyCaterpie)
  updateEggBadge(caterpie, babyCaterpie, babyBadge)
  t.not(babyBadge.form, 'plant')

  const gastrodonWest = Pokemon(P.Gastrodon, {form: 'westsea'})
  const babyShellos = Pokemon(P.Shellos, {})
  const babyBadge2 = Badge.toBadge(babyShellos)
  updateEggBadge(gastrodonWest, babyShellos, babyBadge2)
  t.is(babyBadge2.form, 'westsea')
})

test('Happiny through Incense', t => {
  const speciesId = P.Blissey
  const randomItem = daycareItems.charcoal(speciesId)
  t.is(randomItem.speciesId, undefined) // No special effect

  const incense = daycareItems.luckincense(speciesId)
  t.is(incense.speciesId, P.Happiny)
})
