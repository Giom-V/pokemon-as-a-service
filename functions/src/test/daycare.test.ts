// Initialize Firebase
const admin = require('firebase-admin');
admin.initializeApp();

import test from 'ava'
import { Badge, Pokemon } from '../shared/badge';
import { compatibleEggGroup, getEggMoveVariation, updateEggBadge, daycareItems, generateEgg, canBeShiny } from '../day-care'
import * as P from '../shared/type-pokemon'
import { babyProduced } from '../shared/breeding-club';
import { SHINY_LIST } from '../shared/shiny';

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
  const pidgeyPlain = getEggMoveVariation('potw-018', 'potw-018')
  t.is(undefined, pidgeyPlain)

  // Skarmory breeds Steel Wing
  const pidgeySteelWing = getEggMoveVariation('potw-018', 'potw-227')
  t.is(1, pidgeySteelWing)

  // Donphan's `move` is a string
  const phanpyPlayRough = getEggMoveVariation('potw-231', 'potw-303')
  t.is(1, phanpyPlayRough)

  // Breed variant Pokémon from variant Pokemon
  const roseliaShadowBall = getEggMoveVariation('potw-315', 'potw-315-var1')
  t.is(1, roseliaShadowBall)

  // Check var2 works as well
  const whismurDisarmingVoice = getEggMoveVariation('potw-295', 'potw-174')
  t.is(2, whismurDisarmingVoice)

  // Ensure shiny Pokémon do not break
  const shinyWhismur = getEggMoveVariation('potw-295-shiny', 'potw-174-shiny')
  t.is(2, shinyWhismur)

  // Ensure var0 Pokémon cannot be passed
  const caterpieSimple = getEggMoveVariation('potw-012-var0', 'potw-012-var0')
  t.is(undefined, caterpieSimple)

  // Ensure support moves (stored in `.moveAll` get passed along)
  const igglybuffSing = getEggMoveVariation('potw-040-var1', 'potw-040-var1')
  t.is(1, igglybuffSing)

  // Ensure this is passed to the baby
  const igglybuffBaby = generateEgg(
    Pokemon(P.Wigglytuff, {var: 1}),
    Pokemon(P.Wigglytuff, {var: 1}),
    'MOTHER-LIKE',
    {itemConsumed: false},
  )
  t.is('potw-174-var1', igglybuffBaby)
})

test('Spinda baby has random form', t => {
  const spindaUnobtainable = `${P.Spinda}-form`
  const spindaBadge = Badge.toBadge(spindaUnobtainable)
  t.is(spindaBadge.form, 'form')
  const spindaBaby = Badge.toBadge(generateEgg(P.Spinda, P.Spinda, 'MOTHER-LIKE', {itemConsumed: false}))
  t.true([...'abcdefghij'].includes(spindaBaby.form))
})

test('generateEgg', t => {
  const caterpie = Pokemon(P.Caterpie, {})
  const burmyPlant = Pokemon(P.Burmy, {form: 'plant'})
  const babyBadge = Badge.toBadge(generateEgg(caterpie, burmyPlant, 'MOTHER-LIKE', {itemConsumed: false}))
  t.not(babyBadge.form, 'plant')

  const gastrodonWest = Pokemon(P.Gastrodon, {form: 'westsea'})
  const babyBadge2 = Badge.toBadge(generateEgg(gastrodonWest, gastrodonWest, 'MOTHER-LIKE', {itemConsumed: false}))
  t.is(babyBadge2.form, 'westsea')

  const snorunt = Pokemon(P.Snorunt, {})
  const babyBadge3 = Badge.toBadge(generateEgg(snorunt, snorunt, 'MOTHER-LIKE', {itemConsumed: false}))
  t.true(['male', 'female'].includes(babyBadge3.gender))

  const butterfree0 = Pokemon(P.Butterfree, {var: 0})
  const venonat1 = Pokemon(P.Venonat, {var: 1})
  const babyBadge4 = Badge.toBadge(generateEgg(butterfree0, venonat1, 'MOTHER-LIKE', {itemConsumed: false}))
  t.is(babyBadge4.variant, undefined)
})

test('Happiny through Incense', t => {
  const speciesId = P.Blissey
  const randomItem = daycareItems.charcoal(speciesId)
  t.is(randomItem.speciesId, undefined) // No special effect

  const incense = daycareItems.luckincense(speciesId)
  t.is(incense.speciesId, P.Happiny)

  const babyBadge = generateEgg(P.Chansey, P.Chansey, 'MOTHER-LIKE', incense)
  t.is('potw-440', babyBadge)

  const babyBadge2 = generateEgg(P.Chansey, P.Chansey, 'MOTHER-LIKE', {itemConsumed: false}, incense)
  t.is('potw-440', babyBadge2)
})

test('canBeShiny', t => {
  t.deepEqual(canBeShiny(P.Giratina), {list: false, club: false}, 'Giratina cannot be shiny')
  t.deepEqual(canBeShiny(P.Deoxys), {list: true, club: false}, 'Deoxys can be shiny but is not in club')
  t.deepEqual(canBeShiny(Pokemon(P.Deoxys, {var: 1})), {list: true, club: false}, 'Deoxys can be shiny but is not in club')
  t.deepEqual(canBeShiny(Pokemon(babyProduced[0], {})), {list: true, club: true}, 'This baby is in the club')
  t.deepEqual(canBeShiny(Pokemon(babyProduced[0], {var: 1})), {list: true, club: true}, 'This baby is in the club')
})
