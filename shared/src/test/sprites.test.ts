import test from 'ava'
import * as S from '../sprites'

test('Get item correctly', t => {
  t.is(
    '/images/sprites/items/potw-item-pokeball.png',
    S.item('pokeball')
  )
})

test('Generate img tag', t => {
  t.is(
    '<img src="/images/sprites/items/potw-item-pokeball.png" />',
    S.img(S.item('pokeball'))
  )
})

test('Get item sprite correct with indirection', t => {
  t.is(
    '/images/sprites/items/potw-item-tm-Grass.png',
    S.item('tm-Leaf Storm')
  )
  t.is(
    '/images/sprites/items/potw-item-tr-Electric.png',
    S.item('tr-Thunder Wave')
  )
  t.is(
    '/images/sprites/berries/cheri.png',
    S.item('cheri')
  )
  t.is(
    '/images/sprites/items/potw-item-dawnstone.png',
    S.item('dawnstone')
  )
})
