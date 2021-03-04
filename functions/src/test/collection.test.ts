import test from 'ava'
import { UserDoc } from '../db-types'
import {ENCOUNTERS} from '../encounter'
import { Globe } from '../shared/locations-list'
import { CATCH_CHARM_RSE } from '../shared/quests'
import { BadgeId } from '../shared/type-pokemon'

test('Gatekeeping Sinnoh', t => {
  const common = ENCOUNTERS['pokeball']
  const userDoc: UserDoc = {
    currentBadges: [],
    eggs: [],
    hiddenItemsFound: [],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
    battleStadiumRecord: [],
  }
  const now = new Date()
  const location = Globe['US-CMH'] // Columbus is Forest
  const {list} = common(userDoc, now, location)
  t.false(list.includes('potw-399' as BadgeId)) // Bidoof
})


test('Burmy-Sandy', t => {
  const common = ENCOUNTERS['pokeball']
  const userDoc: UserDoc = {
    currentBadges: [],
    eggs: [],
    hiddenItemsFound: [CATCH_CHARM_RSE],
    items: {},
    lastPokeball: 0,
    ldap: 'nobody',
    battleBoxRecord: [],
    battleStadiumRecord: [],
  }
  const now = new Date()
  const location = Globe['US-BLD'] // Boulder is Mountainous
  const {list} = common(userDoc, now, location)
  t.true(list.includes('potw-412-sandy' as BadgeId))
})
