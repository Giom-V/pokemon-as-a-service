import test from 'ava'
import { Badge } from '../badge'
import { EvolutionEntry, EvolutionEntryFunction, ItemAvailability } from '../items-availablity'
import * as P from '../type-pokemon'
import * as Pkmn from '../pokemon'

test('Eevee hours', t => {
  const friendship = ItemAvailability.kelpsy
  const eevee = P.Eevee
  const eeveeData = Pkmn.get(eevee)
  const evolution = friendship.pokemon[eevee] as EvolutionEntryFunction
  t.is(evolution(6, eeveeData).badge, P.Umbreon)
  t.is(evolution(7, eeveeData).badge, P.Espeon)
  t.is(evolution(17, eeveeData).badge, P.Espeon)
  t.is(evolution(18, eeveeData).badge, P.Umbreon)
  t.is(evolution(19, eeveeData).badge, P.Umbreon)
})

test('Chingling hours', t => {
  const friendship = ItemAvailability.kelpsy
  const chingling = P.Chingling
  const chinglingData = Pkmn.get(chingling)
  const evolution = friendship.pokemon[chingling] as EvolutionEntryFunction
  t.is(evolution(6, chinglingData).badge, P.Chimecho)
  t.is(evolution(7, chinglingData).badge, P.Chingling)
  t.is(evolution(17, chinglingData).badge, P.Chingling)
  t.is(evolution(18, chinglingData).badge, P.Chimecho)
  t.is(evolution(19, chinglingData).badge, P.Chimecho)
})

test('Gligar and razor fang', t => {
  const razorfang = ItemAvailability.razorfang
  const gligar = P.Gligar
  const evolution = razorfang.pokemon[gligar] as EvolutionEntry
  t.is(evolution.badge, P.Gliscor)
  t.false(razorfang.usable(gligar, [], 15))
  t.true(razorfang.usable(gligar, [], 18))
})
