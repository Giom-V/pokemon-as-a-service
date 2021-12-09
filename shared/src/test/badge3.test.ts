import test from 'ava'
import * as B from '../badge3'
import {Badge} from '../badge3'
import { toBase16 } from '../baseconv'
import { BadgeId } from '../pokemon/types'
import { LocationId } from '../type-location'
import * as P from '../type-pokemon'

const BASCULIN = 550
const SNORUNT =  361

test('Verify base conversion', t => {
  t.is('51800103', toBase16('1hw043'))
})

test('Verify full encode/decode', t => {
  const basculin = new Badge(B.Pokemon(BASCULIN, {
    pokeball: 'repeatball',
    variant: 1,
    gender: '',
    shiny: false,
    affectionate: false,
    form: 'bluestripe',
    location: 'AT-VIE',
  }))
  t.is(basculin.toString(), '8C#h4043')

  const snorunt = new Badge(B.Pokemon(SNORUNT, {
    affectionate: false,
    gender: 'female', // 12 -> B
    pokeball: 'premierball', // 18 -> 12
    location: 'AT-VIE',
    shiny: true, // 2
    variant: undefined, // F
    form: undefined, // FF
  }))
  // This string is as long as 'potw-361' but encodes much more
  // information.
  // An analog would be 'potw-361-female-shiny', nearly 3x as long
  // while containing less data.
  t.is(snorunt.toString(), '5F#i-LY3')

  const bulbPkmn = B.Pokemon(1, {
    affectionate: false,
    gender: '',
    pokeball: 'pokeball',
    location: 'Unknown' as LocationId,
    shiny: false, // 2
    variant: undefined, // F
    form: undefined, // FF
  })
  const bulbasaur = new Badge(bulbPkmn)
  t.is(bulbasaur.toString(), '1#YfY0')
})

test('Personality parsing', t => {
  const basculin = B.toPersonality('h4043', 550)
  t.is('repeatball', basculin.pokeball)
  t.is(1, basculin.variant)
  t.is('', basculin.gender)
  t.false(basculin.shiny)
  t.false(basculin.affectionate)
  t.is('bluestripe', basculin.form)
  t.is('AT-VIE', basculin.location)

  const femaleSnorunt = B.toPersonality('i-LY3', 361)
  t.log(femaleSnorunt)
  t.is('premierball', femaleSnorunt.pokeball)
  t.falsy(femaleSnorunt.variant)
  t.is('female', femaleSnorunt.gender)
  t.true(femaleSnorunt.shiny)

  const bulbasaur = B.toPersonality('YfY0', 1)
  t.is('pokeball', bulbasaur.pokeball)
})

test('Personality encoding', t => {
  const basculin: B.Personality = {
    affectionate: false,
    form: 'bluestripe',
    location: 'AT-VIE',
    pokeball: 'repeatball',
    gender: '',
    shiny: false,
    variant: 1,
  }
  t.is(B.fromPersonality(basculin, 550), 'h4043')

  const femaleSnorunt: B.Personality = {
    affectionate: false,
    gender: 'female', // 12 -> B
    pokeball: 'premierball', // 18 -> 12
    location: 'AT-VIE',
    shiny: true, // 2
    variant: undefined, // F
    form: undefined, // FF
  }
  // 12_FE_FF_03
  t.is(B.fromPersonality(femaleSnorunt, 361), 'i-LY3')
})

test('Default tags I/O', t => {
  // K_64 -> 46_10
  t.deepEqual(B.toDefaultTags('K'), [
    'BREED', 'RELEASE', 'BATTLE', 'BUDDY'
  ], 'Decode example 1')
  t.is(B.fromDefaultTags([
    'BREED', 'RELEASE', 'BATTLE', 'BUDDY'
  ]), 'K', 'Encode example 1')
})

test('Tags I/O', t => {
  // Represents tag indicies only
  t.deepEqual(B.toTags('x2a_D'), [2, 10, 62, 39], 'Decode example 1')
  t.deepEqual(B.fromTags([2, 10, 62, 39]), /*x*/'2a_D', 'Encode example 1')
})

test('toLabel', t => {
  const basculin = new Badge(B.Pokemon(BASCULIN, {
    pokeball: 'repeatball',
    variant: 1,
    gender: '',
    shiny: false,
    affectionate: false,
    form: 'bluestripe',
    location: 'AT-VIE',
  }))
  t.is(basculin.toLabel(), 'Basculin Bluestripe¹')

  const snorunt = new Badge(B.Pokemon(SNORUNT, {
    affectionate: false,
    gender: 'female', // 12 -> B
    pokeball: 'premierball', // 18 -> 12
    location: 'AT-VIE',
    shiny: true, // 2
    variant: undefined, // F
    form: undefined, // FF
  }))
  t.is(snorunt.toLabel(), 'Snorunt ♀✨')
})
