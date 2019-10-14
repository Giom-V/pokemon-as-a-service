import test from 'ava'
import * as S from '../sprites'

test('Get item correctly', t => {
  t.is(
    'https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-pokeball.png?alt=media',
    S.item('pokeball')
  )
})

test('Generate img tag', t => {
  t.is(
    '<img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-pokeball.png?alt=media" />',
    S.img(S.item('pokeball'))
  )
})
