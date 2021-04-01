import test from 'ava'
import * as S from '../sprites'
import * as fs from 'fs'
import { ITEMS } from '../items-list'
import { ItemId } from '../type-item'
import { BadgeId, Froslass } from '../type-pokemon'
import { datastore } from '../pokemon'
import { Badge } from '../badge'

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

test('Check all items', t => {
  const items = Object.keys(ITEMS)
  items.forEach(item => {
    const sprite = S.item(item as ItemId)
    t.true(fs.existsSync(`../${sprite}`), `Cannot find sprite ${sprite}`)
  })
})

test('Check all Pkmn', t => {
  const pkmn = Object.entries(datastore)
  pkmn.forEach(([key, p]) => {
    const badge = Badge.toBadge(key)
    const sprite = S.pkmn(key as BadgeId)
    badge.shiny = true
    const sprite2 = S.pkmn(Badge.toString(badge))
    t.true(fs.existsSync(`../${sprite}`), `Cannot find sprite ${sprite}`)
    t.true(fs.existsSync(`../${sprite2}`), `Cannot find sprite ${sprite2}`)
    if (p.gender) {
      p.gender.forEach(g => {
        badge.gender = g
        badge.shiny = false
        const sprite = S.pkmn(Badge.toString(badge))
        badge.shiny = true
        const sprite2 = S.pkmn(Badge.toString(badge))
        t.true(fs.existsSync(`../${sprite}`), `Cannot find sprite ${sprite}`)
        t.true(fs.existsSync(`../${sprite2}`), `Cannot find sprite ${sprite2}`)
      })
    }
    if (p.forms) {
      p.forms.forEach(f => {
        badge.gender = undefined
        badge.form = f
        badge.shiny = false
        const sprite = S.pkmn(Badge.toString(badge))
        badge.shiny = true
        const sprite2 = S.pkmn(Badge.toString(badge))
        t.true(fs.existsSync(`../${sprite}`), `Cannot find sprite ${sprite}`)
        t.true(fs.existsSync(`../${sprite2}`), `Cannot find sprite ${sprite2}`)
      })
    }
  })
})
