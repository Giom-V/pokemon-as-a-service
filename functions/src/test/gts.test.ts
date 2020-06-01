import test from 'ava'
import { tradeEvolution } from '../gts.utils'

test('Evolutions map', t => {
  const machokeEvolution = tradeEvolution('potw-067', undefined)
  t.is(68, machokeEvolution.badgeId)
  t.is('Machoke', machokeEvolution.name1)
  t.is('Machamp', machokeEvolution.name2)
  t.false(machokeEvolution.consumesItem)

  const machokeEvolution2 = tradeEvolution('potw-067', 'oranberry')
  t.is('Machamp', machokeEvolution2.name2)
  t.false(machokeEvolution2.consumesItem)

  const seadraEvolution = tradeEvolution('potw-117', 'oranberry')
  t.is(undefined, seadraEvolution)

  const porygonEvolution = tradeEvolution('potw-137', 'upgrade')
  t.is('Porygon', porygonEvolution.name1)
  t.is('Porygon2', porygonEvolution.name2)
  t.true(porygonEvolution.consumesItem)

  const clampearlEvolution = tradeEvolution('potw-366', 'deepseatooth')
  t.is(367, clampearlEvolution.badgeId)
  t.is('Huntail', clampearlEvolution.name2)
  t.true(clampearlEvolution.consumesItem)
})