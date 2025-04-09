import test from 'ava'
import {rank, rankChamberStage} from '../purification'
import * as Pkmn from '../pokemon';
import { Chamber } from '../server-types';

test('Chamber stages: Type1 -> Type1 is Neutral', t => {
  const vulpix = Pkmn.get('potw-037')!
  const pidgey = Pkmn.get('potw-017')!

  const rank = rankChamberStage(vulpix, pidgey)
  t.is(rank, 1)
})

test('Chamber stages: Type1 -> Type1 is SE', t => {
  const vulpix = Pkmn.get('potw-037')!
  const caterpie = Pkmn.get('potw-010')!

  // Caterpie <- Vulpix
  const rank = rankChamberStage(caterpie, vulpix)
  t.is(rank, 2)
})

test('Chamber stages: Type1 -> Type1 is NVE', t => {
  const vulpix = Pkmn.get('potw-037')!
  const caterpie = Pkmn.get('potw-010')!

  // Caterpie <- Vulpix
  const rank = rankChamberStage(vulpix, caterpie)
  t.is(rank, 0.5)
})

test('Chamber stages: Type1 + Type2 is SE', t => {
  const tangela = Pkmn.get('potw-114')!
  const onix = Pkmn.get('potw-095')!

  const rank = rankChamberStage(onix, tangela)
  t.is(rank, 4)
})

test('Chamber stages is HNE', t => {
  const diglett = Pkmn.get('potw-050')!
  const pidgey = Pkmn.get('potw-017')!

  const rank = rankChamberStage(pidgey, diglett)
  t.is(rank, 0)
})

test('Chamber end-to-end', t => {
  const chamber: Chamber = {
    center: '1#Yf_4',
    timestampReady: 0,
    species: [
      'B#Yf_4', // Vulpix
      'S#Yf_4', // Psyduck
      'H#Yf_4', // Oddish
    ]
  }
  const score = rank(chamber)
  t.is(score, 6) // Should be end-to-end super-effective
})
