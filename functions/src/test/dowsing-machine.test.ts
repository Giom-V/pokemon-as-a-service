import test from 'ava'
import { PokemonQuestArgs, captureMewtwo, OptCapt } from '../dowsing-machine.types'
import { MEWTWO, MEW } from '../quests'
import { PLACEHOLDER_SANDSTORM } from './location.test'
import * as P from '../type-pokemon'
import { captureRegirock } from '../secret-quests'

test('Dowse Mewtwo', t => {
  const newb: PokemonQuestArgs = {
    battleStadiumRecord: [],
    hiddenItemsFound: [],
    id: MEWTWO,
    items: {},
    location: PLACEHOLDER_SANDSTORM,
    simpleBadges: [],
    userJoinedDate: Date.now()
  }
  const mewtwoCapture = captureMewtwo(newb)
  t.not(mewtwoCapture, undefined) // Has some HTML
  t.is((mewtwoCapture as OptCapt).html,
    `You feel a powerful force around you. It doesn't seem to think you're worthy.`)

  const pro: PokemonQuestArgs = {
    battleStadiumRecord: [],
    hiddenItemsFound: [],
    id: MEWTWO,
    items: {},
    location: PLACEHOLDER_SANDSTORM,
    simpleBadges: [P.Onix, P.Starmie, P.Raichu, P.Vileplume],
    userJoinedDate: 0
  }
  const mewtwoCapture2 = captureMewtwo(pro)
  t.is(mewtwoCapture2, undefined)
})

test('Cannot dowse Regirock', t => {
  const pro: PokemonQuestArgs = {
    battleStadiumRecord: [],
    hiddenItemsFound: [],
    id: MEWTWO,
    items: {},
    location: PLACEHOLDER_SANDSTORM,
    simpleBadges: [],
    userJoinedDate: 0
  }

  const regirockCapture = captureRegirock(pro)
  t.is((regirockCapture as OptCapt).html,
    `There are rumors of an ancient fish that has not actually gone extinct.`)
})
