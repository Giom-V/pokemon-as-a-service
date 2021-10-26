import test from 'ava'
import { optionallyRecycle } from '../recycler'
import { Pokemon } from '../shared/badge2'
import { AZELF, SHAYMIN, UXIE } from '../shared/legendary-quests'
import { BadgeId } from '../shared/pokemon/types'
import * as P from '../shared/type-pokemon'

test('Nothing to be recycled', t => {
  const obtained = [AZELF, UXIE]
  const currentBadges: BadgeId[] = [P.Azelf, P.Uxie]
  const {needsUpdate, hiddenItemsFound} = optionallyRecycle(obtained, currentBadges)
  t.false(needsUpdate)
  t.deepEqual(hiddenItemsFound, [AZELF, UXIE])
})

test('Reset a pixie', t => {
  const obtained = [AZELF, UXIE]
  const currentBadges: BadgeId[] = [P.Azelf]
  const {needsUpdate, hiddenItemsFound} = optionallyRecycle(obtained, currentBadges)
  t.true(needsUpdate)
  t.deepEqual(hiddenItemsFound, [AZELF])
})

test('Do not reset formed Shaymin', t => {
  const obtained = [SHAYMIN]
  const currentBadges: BadgeId[] = [Pokemon(P.Shaymin, {form: 'sky'})]
  const {needsUpdate, hiddenItemsFound} = optionallyRecycle(obtained, currentBadges)
  t.false(needsUpdate)
  t.deepEqual(hiddenItemsFound, [SHAYMIN])
})
