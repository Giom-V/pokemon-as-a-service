import test from 'ava'
import { PokemonQuestArgs, captureMewtwo, OptCapt } from '../dowsing-machine.utils'
import { PLACEHOLDER_SANDSTORM } from './location.test'
import * as P from '../shared/type-pokemon'
import { captureRegirock, MEWTWO } from '../shared/legendary-quests'

// Need to rewrite tests
test.skip('Dowse Mewtwo', t => {
  const newb: PokemonQuestArgs = {
    battleStadiumRecord: [],
    hiddenItemsFound: [],
    id: MEWTWO,
    items: {},
    location: PLACEHOLDER_SANDSTORM,
    currentBadges: [],
    userJoinedDate: Date.now(),
    researchCompleted: 0,
    raidRecord: [0, 0, 0, 0],
    berryGrown: 0,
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
    currentBadges: [P.Onix, `${P.Starmie}-var1` as P.BadgeId,
      `${P.Raichu}-shiny` as P.BadgeId, `${P.Vileplume}-var1-shiny` as P.BadgeId],
    userJoinedDate: 0,
    researchCompleted: 0,
    raidRecord: [0, 0, 0, 0],
    berryGrown: 0,
  }
  const mewtwoCapture2 = captureMewtwo(pro)
  t.is(mewtwoCapture2, undefined)
})

test.skip('Cannot dowse Regirock', t => {
  const pro: PokemonQuestArgs = {
    battleStadiumRecord: [],
    hiddenItemsFound: [],
    id: MEWTWO,
    items: {},
    location: PLACEHOLDER_SANDSTORM,
    currentBadges: [],
    userJoinedDate: 0,
    researchCompleted: 0,
    raidRecord: [0, 0, 0, 0],
    berryGrown: 0,
  }

  // const regirockCapture = captureRegirock(pro)
  // t.is((regirockCapture as OptCapt).html,
    // `There are rumors of an ancient fish that has not actually gone extinct.`)
})
