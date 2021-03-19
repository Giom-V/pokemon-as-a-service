import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import spacetime from 'spacetime'

import { randomItem } from './utils'
import { Badge } from './shared/badge';
import {PokemonDoc} from './shared/pokemon/types'
import * as Pkmn from './shared/pokemon'
import * as P from './shared/type-pokemon'
import { UserDoc, DbRaid, Notification, Users } from './db-types';
import { Location } from './shared/locations-list'
import {
  SHINY_CHARM, POKEDOLL, CATCH_CHARM_RBY, CATCH_CHARM_GSC, GLOBAL_QUEST_DATE,
} from './shared/quests';
import { isAdmin } from './game-config'
import { Movepool } from './battle/movepool';
import { Inventory } from './battle/inventory';
import {Move, Pokemon} from './battle/types'
import {execute, ExecuteLog, BattleOptions} from './battle-frontier-2'
import { RuntimeOptions } from 'firebase-functions';
import {PokemonQuestArgs} from './dowsing-machine.utils'
import { violatesSpeciesClause, violatesRoomSize } from './battle-raid.utils';
import { getLocation } from './location';
import { RaidBoss, standardBosses, regionBoss, forecastBoss, terrainBoss, conditionalBosses, timeBoss, bossPrizes } from './shared/raid-bosses';
import {potentialPrizes} from './raid/prizes'
import { hasItem, awardItem, calculateNetWorth } from './users.utils';
import { ItemId } from './shared/type-item';
import { timeOfDay } from './location.utils';
import { StatusMap } from './battle/status';

import * as A from './adventure-log'
import { TransactionDecision } from 'actions-on-google';
import { SupportMoves } from './shared/type-move-meta';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue
const allSettled = require('promise.allsettled');

const getRaidBoss = (rating: number, location: Location, charms: string[], questArgs: PokemonQuestArgs): RaidBoss => {
  const allBosses = [...standardBosses[rating]]
  const johto = charms.includes(CATCH_CHARM_RBY)
  const hoenn = charms.includes(CATCH_CHARM_GSC)
  if (rating >= 1 && rating <= 3 && johto) {
    allBosses.push(...regionBoss[location.region])
  }
  if (rating === 3 || rating === 4) {
    allBosses.push(...forecastBoss[location.forecast])
  }
  if (rating >= 2 && rating <= 4 && hoenn) {
    allBosses.push(...terrainBoss[location.terrain])
  }
  if (rating <= 2) {
    const tod = timeOfDay(spacetime(new Date(), location.timezone))
    allBosses.push(...timeBoss[tod])
  }
  if (rating === 5) {
    for (const [species, quest] of Object.entries(conditionalBosses)) {
      let includeBoss = true
      const {hints} = quest
      for (const hint of hints) {
        const hintCompleted = hint.completed(questArgs) as boolean
        if (!hintCompleted) {
          includeBoss = false
          break
        }
      }
      if (includeBoss) {
        allBosses.push({
          species: species as P.BadgeId
        })
      }
    }
  }

  if (!allBosses || !allBosses.length) {
    console.error(`Error trying to get bosses for a ${rating}-star raid`)
    return {
      species: 'potw-129'
    }
  }
  const simpleBoss = randomItem(allBosses) as RaidBoss
  const badge = Badge.toBadge(simpleBoss.species)
  if (Pkmn.get(simpleBoss.species).gender) {
    // Give them a random gender if possible
    badge.gender = randomItem(Pkmn.get(simpleBoss.species).gender)
  }
  return {
    species: Badge.toString(badge)
  }
}

const checkShiny = (raid) => {
  if (raid.shinyCharm) {
    return 3/256
  }
  return 1/256
}

interface RaidBattleSetting {
  buff: (opponent: Pokemon) => void
  moves: (self: Pokemon) => number
  targetingLogic: (self: Pokemon, turnCount: number, targets: Pokemon[]) => Pokemon
  moveLogic: (self: Pokemon, turnCount: number, inTurnCount: number) => Move | undefined
  pctLogs: Array<Array<number | string>>
}

const raidBattleSettings: RaidBattleSetting[] = [
  // 0-Star
  {
    buff: () => {},
    moves: () => 1,
    moveLogic: () => undefined,
    targetingLogic: (_, __, targets) => randomItem(targets),
    pctLogs: [],
  },
  // 1-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 8
      opponent.currentHp *= 8
      opponent.attack *= 3.25
      opponent.spAttack *= 3.25
      opponent.defense *= 4
      opponent.spDefense *= 4
      opponent.speed *= 2
    },
    moves: () => 2,
    moveLogic: (_, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        const prob = Math.random()
        if (prob < 0.5) {
          return {...Movepool['Raid Protect']}
        }
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        if (prob < 0.083) { // 1/12 chance, up to 1/4 a turn
          return {...Movepool['Raid Sword']}
        } else if (prob < 0.167) { // 1/12 chance, up to 1/4 a turn
          return {...Movepool['Raid Shield']}
        } else if (prob < 0.2) { // 1/30 chance, up to 1/10 a turn
          return {...Movepool['Raid Heal']}
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.5, 'The opponent is growing weary.'],
    ],
  },
  // 2-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 12.5
      opponent.currentHp *= 12.5
      opponent.attack *= 3.75
      opponent.spAttack *= 3.75
      opponent.defense *= 4.75
      opponent.spDefense *= 4.75
      opponent.speed *= 2.25
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.25) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (_, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        const prob = Math.random()
        if (prob < 0.8) {
          return {...Movepool['Raid Protect']}
        }
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        if (prob < 0.083) { // 1/12 chance, up to 1/4 a turn
          return {...Movepool['Raid Sword']}
        } else if (prob < 0.167) { // 1/12 chance, up to 1/4 a turn
          return {...Movepool['Raid Shield']}
        } else if (prob < 0.2) { // 1/30 chance, up to 1/10 a turn
          return {...Movepool['Raid Heal']}
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.25, 'The opponent is looking tired. It is acting more aggressively!']
    ],
  },
  // 3-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 16
      opponent.currentHp *= 16
      opponent.attack *= 3.75
      opponent.spAttack *= 3.75
      opponent.defense *= 5
      opponent.spDefense *= 5
      opponent.speed *= 2.5
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.5) {
        // Be more aggressive
        return 3
      }
      return 2
    },
    moveLogic: (self: Pokemon, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.5) {
          // Different behavior when weakened
          if (prob < 0.15) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          }
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more aggressively!']
    ],
  },
  // 4-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 20
      opponent.currentHp *= 20
      opponent.attack *= 4
      opponent.spAttack *= 4
      opponent.defense *= 5.25
      opponent.spDefense *= 5.25
      opponent.speed *= 2.75
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.5) {
        // Be more aggressive
        return 4
      }
      return 3
    },
    moveLogic: (self: Pokemon, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.5) {
          // Different behavior when weakened
          if (prob < 0.15) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          }
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more aggressively!']
    ],
  },
  // 5-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 24
      opponent.currentHp *= 24
      opponent.attack *= 4
      opponent.spAttack *= 4
      opponent.defense *= 6
      opponent.spDefense *= 6
      opponent.speed *= 3
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.25) {
        // Be more aggressive
        return 5
      }
      return 4
    },
    moveLogic: (self: Pokemon, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.5) {
          // Different behavior when weakened
          if (prob < 0.15) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          }
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more defensively!'],
      [0.25, 'The opponent is looking exhausted. It is acting more aggressively!'],
    ],
  },
  // 6-Star
  {
    buff: (opponent: Pokemon) => {
      opponent.totalHp *= 26
      opponent.currentHp *= 26
      opponent.attack *= 4
      opponent.spAttack *= 4
      opponent.defense *= 6.5
      opponent.spDefense *= 6.5
      opponent.speed *= 3
    },
    moves: (self: Pokemon) => {
      if (self.currentHp / self.totalHp < 0.15) {
        // Be more aggressive
        return 6
      }
      return 5
    },
    moveLogic: (self: Pokemon, turn, inTurn) => {
      if (turn % 5 === 0 && inTurn === 0) {
        return {...Movepool['Raid Protect']}
      }
      if (inTurn > 1) {
        // Use a random support move
        const prob = Math.random()
        const pct = self.currentHp / self.totalHp
        if (pct < 0.5) {
          // Different behavior when weakened
          if (prob < 0.15) {
            return {...Movepool['Raid Shield']} 
          } else if (prob < 0.3) {
            return {...Movepool['Raid Heal']}
          }
        } else {
          if (prob < 0.1) {
            return {...Movepool['Raid Sword']}
          } else if (prob < 0.2) {
            return {...Movepool['Raid Shield']}
          } else if (prob < 0.225) {
            return {...Movepool['Raid Heal']}
          }
        }
      }
      // Use default move logic
      return undefined
    },
    targetingLogic: (_, turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    },
    pctLogs: [
      [0.5, 'The opponent is looking tired. It is acting more defensively!'],
      [0.15, 'The opponent is looking exhausted. It is acting more aggressively!'],
    ],
  },
]

// STATES
const CREATED = 0
const COMPLETED = 1
const IN_PROGRESS = 2
const EXPIRED = 3
const NEARLY_COMPLETED = 4 // Before submitting full results

exports.raid_create = functions.https.onCall(async (data, context) => {
  const host = context.auth.uid
  const {rating} = data

  if (!Number.isInteger(rating)) {
    throw new functions.https.HttpsError('failed-precondition',
      `You cannot create a raid with this condition`)
  }

  if (isAdmin(host)) {
    // Consider special six-star raids
    if (rating < 1 || rating > 6) {
      throw new functions.https.HttpsError('failed-precondition',
          `You cannot create a ${rating}-star raid`)
    }
  } else {
    const supportLegendaryRaid = GLOBAL_QUEST_DATE()
    const maxRaidRating = supportLegendaryRaid ? 6 : 5
    if (rating < 1 || rating > maxRaidRating) {
      throw new functions.https.HttpsError('failed-precondition',
          `You, yes you specifically, cannot create a ${rating}-star raid`)
    }
  }

  const hostDoc = await db.collection('users').doc(host).get()
  const hostData = hostDoc.data() as Users.Doc
  if (!hostData.hiddenItemsFound.includes(POKEDOLL)) {
    throw new functions.https.HttpsError('failed-precondition',
    'To host raids you must first have a transit pass')
  }

  // Get player current location
  const hostLocation = hostData.location || 'US-MTV'
  const location = await getLocation(hostLocation)
  // Check eligibility
  const {lastPokeball} = hostData
  const userJoin = (() => {
    if (lastPokeball['toMillis']) {
      return lastPokeball['toMillis']()
    }
    console.info(`lastPokeball not a timestamp ${lastPokeball}`)
    return lastPokeball
  })()
  const questArgs: PokemonQuestArgs = {
    battleStadiumRecord: hostData.battleStadiumRecord,
    currentBadges: hostData.currentBadges as P.BadgeId[],
    hiddenItemsFound: hostData.hiddenItemsFound,
    id: '', // Don't need this
    items: hostData.items,
    location,
    raidRecord: hostData.raidRecord,
    researchCompleted: hostData.researchCompleted,
    userJoinedDate: userJoin,
    berryGrown: hostData.berryGrown,
  }
  const boss = getRaidBoss(rating, location, hostData.hiddenItemsFound, questArgs)
  console.info(`Select boss ${boss.species}`)
  if (!boss || !boss.species) {
    throw new functions.https.HttpsError('out-of-range',
      `Unable to get a raid boss for a ${rating}-star raid. ` +
      `Boss ${boss} does not exist.`)
  }
  // Create a raid object
  // Auto-enroll host
  const entry: any = {
    host,
    players: {
      [host]: {
        ldap: hostData.ldap,
        ready: false,
        species: hostData.currentBadges[0],
      }
    },
    playerList: [host],
    timestamp: FieldValue.serverTimestamp(),
    timestampLastUpdated: FieldValue.serverTimestamp(),
    rating,
    boss: boss.species,
    location: hostLocation,
    locationLabel: location.label,
    locationWeather: location.forecast,
    shinyCharm: hostData.hiddenItemsFound.includes(SHINY_CHARM),
    state: CREATED,
    isPublic: false,
  }

  if (!hostData.lastRaidDate) {
    // Add this field before the following transaction
    await db.runTransaction(async transaction => {
      const ref = db.collection('users').doc(host)
      const lastRaidDate = 0
      await transaction.update(ref, {lastRaidDate})
    })
  }

  let {raidActive} = hostData
  if (!raidActive) {
    raidActive = {}
  }

  // Give raid pass
  await db.runTransaction(async transaction => {
    // Raid pass
    const ref = db.collection('users').doc(host)
    const userDoc = await transaction.get(ref)
    const user = userDoc.data() as Users.Doc
    const {items} = user

    const hasWishingPieces = hasItem(user, 'wishingpiece', rating)
    // Check against a `lastRaidDate` field to prevent someone from
    // creating too many raids at the same time
    if (user.lastRaidDate) {
      const timeDiff = Date.now() - user.lastRaidDate
      const minCooldown = 1000 * 60 * 60 * 2 // 2 hours
      const minMinutes = Math.ceil((minCooldown - timeDiff) / 1000 / 60) // Seconds -> minutes
      if (!hasWishingPieces) {
        throw new functions.https.HttpsError('failed-precondition', 
          `You do not have enough wishing pieces to do this.`)
      }
      if (timeDiff < minCooldown) {
        throw new functions.https.HttpsError('failed-precondition', 
          `You've been raiding far too much. Try again later: ${minMinutes} minutes difference.`)
      }
      // Wishing piece deduction behavior
      items.wishingpiece -= rating
    }
    const lastRaidDate = Date.now()
    await transaction.update(ref, {items, lastRaidDate})
  })

  const raidId = await db.collection('raids').add(entry)

  raidActive[raidId.id] = {
    boss: boss.species as P.BadgeId,
    rating,
    reason: 'Created raid'
  }

  // Update
  await hostDoc.ref.update({ raidActive })

  return {
    raidId: raidId.id,
    boss
  }
})

exports.raid_publicize = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {raidId} = data
  const doc = await db.collection('raids').doc(raidId).get()
  const raid = doc.data() as DbRaid
  if (raid.host !== userId) {
    throw new functions.https.HttpsError('failed-precondition',
      'Only the host can publish a new raid')
  }
  if (raid.state !== CREATED) {
    throw new functions.https.HttpsError('failed-precondition',
      `The raid cannot be published in its current state ${raid.state}`)
  }

  await db.collection('raids').doc(raidId).update({isPublic: true})

  await db.runTransaction(async transaction => {
    const publicDoc = await transaction.get(db.collection('raids').doc('_public'))
    const {list} = publicDoc.data() as {list: any[]}

    if (list.filter(entry => entry.id === raidId).length) {
      throw new functions.https.HttpsError('already-exists',
        'This raid is already marked as public.')
    }

    list.unshift({
      boss: raid.boss,
      id: raidId,
      rating: raid.rating
    })
    await transaction.update(publicDoc.ref, {list})
  })
})

exports.raid_wish = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {raidId} = data
  const raidRef = db.collection('raids').doc(raidId)
  const ref = db.collection('users').doc(userId)
  let user
  // Check user wishing pieces and update
  const {isPublic, newboss} = await db.runTransaction(async transaction => {
    // Get raid preconditions
    const doc = await transaction.get(raidRef)
    const raid = doc.data() as DbRaid

    if (raid.rating < 1 || raid.rating > 5) {
      throw new functions.https.HttpsError('failed-precondition',
          `You cannot wish about a ${raid.rating}-star raid`)
    }
  
    if (raid.host !== userId) {
      throw new functions.https.HttpsError('failed-precondition',
          `You cannot wish when it is not your raid`)
    }
  
    const timestamp = raid.timestamp as FirebaseFirestore.Timestamp
    if (timestamp.toMillis() < Date.now() - EXPIRY_TIME) {
      // await doc.ref.update({ state: EXPIRED })
      throw new functions.https.HttpsError('failed-precondition',
        'This raid has expired')
    }

    // Raid pass
    user = await transaction.get(ref)
    const {items} = user.data()
    if (items.wishingpiece && items.wishingpiece > 0) {
      items.wishingpiece--
    } else {
      throw new functions.https.HttpsError('failed-precondition',
        `You do not have a wishing piece`)
    }
    await transaction.update(ref, {items})

    // Reselect boss
    const {boss, locationWeather} = raid
    // Get player current location
    const hostData = user.data() as Users.Doc
    const hostLocation = hostData.location || 'US-MTV'
    const location = await getLocation(hostLocation)
    location.forecast = locationWeather // Static weather
    // Check eligibility
    const {lastPokeball} = hostData
    const userJoin = (() => {
      if (lastPokeball['toMillis']) {
        return lastPokeball['toMillis']()
      }
      console.info('lastPokeball not a timestamp', lastPokeball)
      return lastPokeball
    })()
    const questArgs: PokemonQuestArgs = {
      battleStadiumRecord: hostData.battleStadiumRecord,
      currentBadges: hostData.currentBadges as P.BadgeId[],
      hiddenItemsFound: hostData.hiddenItemsFound,
      id: '', // Don't need this
      items: hostData.items,
      location,
      raidRecord: hostData.raidRecord,
      researchCompleted: hostData.researchCompleted,
      userJoinedDate: userJoin,
      berryGrown: hostData.berryGrown,
    }

    const newboss = (() => {
      let nextBoss: RaidBoss = {
        species: boss as P.BadgeId
      }
      while (nextBoss.species === boss) {
        nextBoss = getRaidBoss(raid.rating, location, user.data().hiddenItemsFound, questArgs)
      }
      return nextBoss
    })()

    // Nobody is ready for this
    Object.keys(raid.players).forEach(key => {
      raid.players[key].ready = false
    })

    // Update raid
    await transaction.update(raidRef, {
      boss: newboss.species,
      players: raid.players,
      timestampLastUpdated: FieldValue.serverTimestamp()
    })

    // Update active raids
    const {raidActive} = hostData
    if (!raidActive[raidId]) {
      raidActive[raidId] = {
        boss: boss as P.BadgeId,
        rating: raid.rating,
        reason: 'Created raid'
      }
    }
    raidActive[raidId].boss = newboss.species as P.BadgeId
    await transaction.update(ref, { raidActive })

    return {
      isPublic: raid.isPublic,
      newboss,
    }
  })

  if (isPublic) {
    await db.runTransaction(async transaction => {
      const publicDoc = await transaction.get(db.collection('raids').doc('_public'))
      const {list} = publicDoc.data() as {list: any[]}
      const listIndex = list.findIndex(value => value.id === raidId)
      list[listIndex].boss = newboss.species
      await transaction.update(publicDoc.ref, {list})
    })
  }
})

const EXPIRY_TIME = 1000 * 60 * 60 * 24 * 3.25 // Start within ~3 days!

/**
 * Closes raid in a transaction in a 'best case' approach.
 * If the transaction fails, don't do anything about it.
 * This may result in stale public raids.
 *
 * @param raidId /raids/<doc-id>
 */
async function closeRaid(raidId) {
  const transaction = db.runTransaction(async transaction => {
    const publicDoc = await transaction.get(db.collection('raids').doc('_public'))
    const {list} = publicDoc.data() as {list: any[]}
    const listIndex = list.findIndex(value => value.id === raidId)
    if (listIndex > -1) {
      list.splice(listIndex, 1)
      await transaction.update(publicDoc.ref, {list})
    }
  })
  await allSettled([transaction])
}

exports.raid_select = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {item, raidId} = data
  let {species, ready} = data
  if (ready === undefined) {
    ready = true
  }

  const doc = await db.collection('raids').doc(raidId).get()
  const raid = doc.data() as DbRaid
  if (raid.state != CREATED) {
    throw new functions.https.HttpsError('failed-precondition',
      'Cannot join this raid')
  }
  const timestamp = raid.timestamp as FirebaseFirestore.Timestamp
  if (timestamp.toMillis() < Date.now() - EXPIRY_TIME) {
    // await doc.ref.update({ state: EXPIRED })
    throw new functions.https.HttpsError('failed-precondition',
      'This raid has expired')
  }

  const userDoc = await db.collection('users').doc(userId).get()
  const user = userDoc.data() as Users.Doc

  if (species !== 'null' && conditionalBosses[raid.boss]) {
    // Check eligibility
    const {lastPokeball} = user
    const location = await getLocation(raid.location)
    const userJoin = (() => {
      if (lastPokeball['toMillis']) {
        return lastPokeball['toMillis']()
      }
      console.info(`lastPokeball not a timestamp: ${lastPokeball}`)
      return lastPokeball
    })()
    const questArgs: PokemonQuestArgs = {
      battleStadiumRecord: user.battleStadiumRecord,
      currentBadges: user.currentBadges as P.BadgeId[],
      hiddenItemsFound: user.hiddenItemsFound,
      id: '', // Don't need this
      items: user.items,
      location,
      raidRecord: user.raidRecord,
      researchCompleted: user.researchCompleted,
      userJoinedDate: userJoin,
      berryGrown: user.berryGrown,
    }
    let conditionalErr = ''
    const {hints} = conditionalBosses[raid.boss]
    for (const hint of hints) {
      const hintCompleted = hint.completed(questArgs) as boolean
      if (!hintCompleted) {
        conditionalErr = hint.msg
        break
      }
    }
    if (conditionalErr) {
      throw new functions.https.HttpsError('failed-precondition',
        `Not eligible to join this raid: ${conditionalErr}`)
    }
  }

  const raidPrice = Math.ceil(raid.rating / 2)
  if (species === 'null' && raid.players[userId]) {
    if (userId !== raid.host) {
      // Return raid passes if you are not hosting
      await db.runTransaction(async transaction => {
        // Raid pass
        const userDoc = await transaction.get(db.collection('users').doc(userId))
        const raidDoc = await transaction.get(db.collection('raids').doc(raidId))
        const raid = raidDoc.data() as DbRaid
        if (!raid.playerList.includes(userId)) {
          throw new functions.https.HttpsError('failed-precondition',
            'You are not in this raid. Sorry.')
        }

        // Leave room
        delete raid.players[userId]
        const playerList = Object.keys(raid.players)

        const {items} = userDoc.data()
        if (items.raidpass) {
          items.raidpass += raidPrice
        } else {
          items.raidpass = raidPrice
        }

        await transaction.update(userDoc.ref, {items})
        await transaction.update(raidDoc.ref, {
          'players': raid.players,
          playerList,
          timestampLastUpdated: FieldValue.serverTimestamp()
        })
      })
    }
    return 'ok'
  } else if (species === 'null') {
    return 'you are not in this raid but ok'
  }

  if (violatesRoomSize(raid, userId)) {
    throw new functions.https.HttpsError('failed-precondition',
      `Precheck: The raid cannot handle any more players`)
  }

  if (userId !== raid.host && !(userId in raid.players)) {
    const {items} = user
    if ('raidpass' in items && items.raidpass < raidPrice) {
      throw new functions.https.HttpsError('failed-precondition',
        `Precheck - You do not have the necessary ${raidPrice} number of raid passes`)
    }
    if (raid.isPublic &&
        Date.now() - timestamp.toMillis() < 1000 * 60 * 5 &&
        calculateNetWorth(user) > 1_000_000) {
      throw new functions.https.HttpsError('out-of-range',
        'Let someone else have a chance to join this raid first. You can join ' +
        '5 minutes after the raid was created.')
    }
  }

  try {
    await db.runTransaction(async transaction => {
      // Do this in a transaction to avoid race conditions
      const raidDoc = await transaction.get(db.collection('raids').doc(raidId))
      const raid = raidDoc.data() as DbRaid

      // Check room size in transaction
      const playerList = Object.keys(raid.players)
      raid.playerList = playerList

      if (violatesRoomSize(raid, userId)) {
        if (raid.isPublic) {
          // At this point we should remove from the public list
          await closeRaid(raidId)
        }
        throw new functions.https.HttpsError('failed-precondition',
          `The raid cannot handle any more players`)
      }

      // Raid pass
      const userDoc = await transaction.get(db.collection('users').doc(userId))
      const user = userDoc.data() as Users.Doc
      const {items, ldap, currentBadges} = user

      // Check items
      if (item) {
        if (!hasItem(user, item)) {
          throw new functions.https.HttpsError('failed-precondition',
            `You don't have the item ${item}`)
        }
      }

      const speciesToJoin = (() => {
        if (species === 'first') {
          // Join raid quickly
          return currentBadges[0]
        } else {
          // User selected a real Pokémon, do checks
          if (!currentBadges.includes(species)) {
            throw new functions.https.HttpsError('not-found',
              `You do not have that Pokémon ${species}`)
          }

          if (violatesSpeciesClause(raid, userId, species)) {
            throw new functions.https.HttpsError('failed-precondition',
              `You cannot select species ${species} for this raid (Species Clause)`)
          }
          return species
        }
      })()

      if (userId !== raid.host && !(userId in raid.players)) {
        if (!hasItem(user, 'raidpass')) {
          // This player has not even conceived of raid passes yet
          // Allow them to participate with backwards compat
          items['raidpass'] = 5 - raidPrice // Give them some to start with
        } else if (items.raidpass >= raidPrice) {
          items.raidpass -= raidPrice
        } else {
          throw new functions.https.HttpsError('failed-precondition',
            `You do not have the necessary ${raidPrice} number of raid passes`)
        }
      }

      // Join the room!
      if (item) {
        raid.players[userId] = {
          species: speciesToJoin,
          item, ready, ldap,
        }
      } else {
        raid.players[userId] = {
          species: speciesToJoin,
          ready, ldap,
        }
      }

      let {raidActive} = user
      if (!raidActive) {
        raidActive = {}
      }
      raidActive[raidId] = {
        boss: raid.boss as P.BadgeId,
        rating: raid.rating,
        reason: 'Joined this raid',
      }

      await transaction.update(userDoc.ref, {items, raidActive})
      await transaction.update(raidDoc.ref, {
        'players': raid.players,
        playerList: Object.keys(raid.players),
        timestampLastUpdated: FieldValue.serverTimestamp()
      })
    })
  } catch (e) {
    throw new functions.https.HttpsError('deadline-exceeded',
      `Too many people are doing this right now. Please give it a second: ${e}`)
  }

  return raid.players[userId]
})

function buffRaidBoss(opponentPokemon, rating) {
  raidBattleSettings[rating].buff(opponentPokemon)
}

async function matchup(players: string[], heldItems: string[], opponent: string, rating: number, location: Location): Promise<ExecuteLog> {

  const playerPokemon = players.map((id, index) => {
    const data = {...Pkmn.get(id)} as PokemonDoc
    const pkmn: Pokemon = {...data,
      badge: id,
      fainted: false,
      totalHp: (data.hp || 50) * 4,
      currentHp: (data.hp || 50) * 4,
      movePrimary: (() => {
        if (Array.isArray(data.move)) {
          return data.move.filter(move => !SupportMoves.includes(move))
            .map(move => Movepool[move] || Movepool.Tackle)
        } else {
          return Movepool[data.move] || Movepool.Tackle
        }
      })(),
      moveSecondary: (() => {
        if (Array.isArray(data.move)) {
          return data.move.filter(move => SupportMoves.includes(move))
            .map(move => Movepool[move])
        }
        return undefined
      })(),
      heldItem: Inventory[heldItems[index]],
      heldItemKey: heldItems[index],
      heldItemConsumed: false,
      heldItemTotallyConsumed: false,
      moves: {lastMove: ''},
      statBuffs: {
        attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
      },
    }
    return pkmn
  })

  const data = {...Pkmn.get(opponent)} as PokemonDoc
  const opponentPokemon: Pokemon = {
    ...Pkmn.get(opponent),
    badge: opponent,
    fainted: false,
    totalHp: (data.hp || 50) * 4,
    currentHp: (data.hp || 50) * 4,
    movePrimary: (() => {
      if (Array.isArray(data.move)) {
        return data.move.filter(move => !SupportMoves.includes(move))
          .map(move => Movepool[move] || Movepool.Tackle)
      } else {
        return Movepool[data.move] || Movepool.Tackle
      }
    })(),
    moveSecondary: (() => {
      if (Array.isArray(data.move)) {
        return data.move.filter(move => SupportMoves.includes(move))
          .map(move => Movepool[move])
      }
      return undefined
    })(),
    heldItem: Inventory.lum, // Hold Lum Berry
    heldItemKey: 'lum',
    heldItemConsumed: false,
    heldItemTotallyConsumed: false,
    moves: {lastMove: ''},
    statBuffs: {
      attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
    },
    conditions: [StatusMap.Raid],
  }

  // Buff Raid Boss
  buffRaidBoss(opponentPokemon, rating)

  const options: BattleOptions = {
    opponentMoves: raidBattleSettings[rating].moves,
    startMsg: `A ${opponentPokemon.species} has appeared and lets out a loud cry! It is dramatically larger than it should be!`,
    lossMsg: `The ${opponentPokemon.species} was overwhelming!`,
    victoryMsg: `The ${opponentPokemon.species} was defeated! It reverted to normal size!`,
    moveLogic: raidBattleSettings[rating].moveLogic,
    targetingLogic: raidBattleSettings[rating].targetingLogic,
    pctLogs: [...raidBattleSettings[rating].pctLogs],
  }
  return execute(playerPokemon, [opponentPokemon], options, location)
}

function prizesPromise(raidId: string, raid: DbRaid, prizesMap: any, userId: string) {
  // Do we do one prize per person? Do we add more based on difficulty?
  // Make prizes change for each person
  return db.runTransaction(async transaction => {
    const userDoc = await transaction.get(db.collection('users').doc(userId))
    if (!userDoc.exists) return Promise.resolve()
    const user = userDoc.data() as UserDoc
    const {currentBadges, items, strikes} = user
    if (strikes) {
      return userId // Exit early without rewards or record change
    }
    let {raidRecord} = user
    // Get prizes
    const amuletMult = raid.players[userId].item === 'amuletcoin' ? 2 : 1
    const netWorth = calculateNetWorth(user)
    const netMult = netWorth < 1000 ? 2 : 1
    const numPrizes = Math.max(raid.rating - 3, 1) * amuletMult * netMult

    prizesMap[userId] = []
    for (let i = 0; i < numPrizes; i++) {
      const prizesArr = [...potentialPrizes[raid.rating]]
      if (bossPrizes[Badge.toSimpleString(raid.boss)]) {
        prizesArr.push(...bossPrizes[Badge.toSimpleString(raid.boss)])
      }
      const prize = randomItem(prizesArr) || 'pokeball'
      prizesMap[userId].push(prize)
      awardItem(user, prize)
    }
    if (raidRecord) {
      raidRecord[1]++
    } else {
      raidRecord = [0, 1, 0, 0]
    }
    console.log('Player', userId, 'gets', prizesMap[userId], raidId, raid.rating)
    // Player then captures the Pokémon
    currentBadges.push(raid.boss)
    await transaction.update(userDoc.ref, { currentBadges, items, raidRecord })
    return userDoc.id
  })
}

const raidStartRuntime = {
  timeoutSeconds: 120,
} as RuntimeOptions
exports.raid_start = functions.runWith(raidStartRuntime).https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {raidId, override} = data
  const doc = await db.collection('raids').doc(raidId).get()
  const raid = doc.data() as DbRaid
  if (raid.state !== CREATED) {
    throw new functions.https.HttpsError('failed-precondition',
      'Cannot start this raid as it has already started: (' + raid.state + ')')
  }
  if (userId !== raid.host) {
    throw new functions.https.HttpsError('failed-precondition',
      'You cannot start this raid')
  }
  const timestamp = raid.timestamp as FirebaseFirestore.Timestamp
  if (timestamp.toMillis() < Date.now() - EXPIRY_TIME) {
    await doc.ref.update({ state: EXPIRED })
    if (raid.isPublic) {
      try {
        await closeRaid(raidId)
      } catch (e) {
        throw new functions.https.HttpsError('data-loss',
          'Cannot splice public raid list for expired raid: ' + e)
      }
    }
    // Return all of the user passes that they had put into it
    // await allSettled(raid.playerList.map(async (userId) => {
    //   return await db.runTransaction(async transaction => {
    //     const doc = await transaction.get(db.collection('users').doc(userId))
    //     const {items} = doc.data() as UserDoc
    //     const raidPrice = Math.ceil(raid.rating / 2)
    //     items.raidpass += raidPrice
    //     await transaction.update(doc.ref, {items})
    //   })
    // }))
    throw new functions.https.HttpsError('failed-precondition',
      'This raid has expired. Raid passes are returned once a day.')
  }

  // Wait >15 sec after creation
  if (timestamp.toMillis() > Date.now() - 1000 * 15) {
    throw new functions.https.HttpsError('failed-precondition',
      'This raid is still forming. Give it some time.')
  }

  // Wait >5s after last update
  // if (timestampUpdated.toMillis() > Date.now() - 1000 * 5) {
  //   throw new functions.https.HttpsError('failed-precondition',
  //     'Players are still preparing. Give them a second.')
  // }

  Object.values(raid.players).forEach(player => {
    if (!player.ready && !override) {
      throw new functions.https.HttpsError('failed-precondition',
        'Not everyone is ready yet. Do you want to start anyway?')
    }
  })

  if (Object.values(raid.players).length === 0) {
    throw new functions.https.HttpsError('not-found',
      'You cannot start a raid without any Pokémon!')
  }

  // Mark as in-progress to prevent last-minute submissions
  try {
    await db.runTransaction(async transaction => {
      const doc = await transaction.get(db.collection('raids').doc(raidId))
      const raid = doc.data() as DbRaid
      if (raid.state === COMPLETED) {
        throw new functions.https.HttpsError('invalid-argument',
          'This raid already completed. It cannot be started again')
      }
      await transaction.update(doc.ref, {
        state: IN_PROGRESS,
        timestampLastUpdated: FieldValue.serverTimestamp()
      })
    })
  } catch (e) {
    throw new functions.https.HttpsError('unavailable',
      'Cannot mark raid as in-progress for some reason: ' + e)
  }

  /// Look at battle-frontier-2.ts
  const players = [
    ...Object.keys(raid.players).sort()
      .filter(key => raid.players[key].tank)
      .map(key => raid.players[key].species),
    ...Object.keys(raid.players).sort()
      .filter(key => !raid.players[key].tank)
      .map(key => raid.players[key].species),
  ]

  const playerItems = [
    ...Object.keys(raid.players).sort()
      .filter(key => raid.players[key].tank)
      .map(key => raid.players[key].item),
    ...Object.keys(raid.players).sort()
      .filter(key => !raid.players[key].tank)
      .map(key => raid.players[key].item),
  ]

  // Run the battle
  console.log(`${raidId} - Preconditions complete`)
  const location = await getLocation(raid.location)
  location.forecast = raid.locationWeather // Static weather
  const result = await matchup(players, playerItems, raid.boss, raid.rating, location)
  console.log(`${raidId} - Match complete`)

  // Mark as completed to prevent repeatedly running raid past this point
  try {
    await db.runTransaction(async transaction => {
      const doc = await transaction.get(db.collection('raids').doc(raidId))
      const raid = doc.data() as DbRaid
      if (raid.state === COMPLETED) {
        console.error(`${raidId} - Already completed`)
        throw new functions.https.HttpsError('invalid-argument',
          'This raid already completed. It cannot be completed again')
      }
      if (raid.state !== IN_PROGRESS) {
        console.error(`${raidId} - State is not in-progress`)
        throw new functions.https.HttpsError('invalid-argument',
          'How did you get to this point? I am very confused.')
      }
      await transaction.update(doc.ref, {state: COMPLETED, log: ''})
    })
  } catch (e) {
    console.error(`${raidId} - Cannot mark as completed: ${e}`)
    throw new functions.https.HttpsError('unavailable',
      'Cannot mark raid as nearly completed for some reason: ' + e)
  }
  console.log(`${raidId} - Mark as complete`)

  if (raid.isPublic) {
    try {
      await closeRaid(raidId)
    } catch (e) {
      throw new functions.https.HttpsError('data-loss',
        'Cannot splice completed public raid: ' + e)
    }
    console.log(`${raidId} - Splice public raid complete`)
  }

  // Consume items
  const playerIds = [
    ...Object.keys(raid.players).sort()
      .filter(key => raid.players[key].tank),
    ...Object.keys(raid.players).sort()
      .filter(key => !raid.players[key].tank),
  ]
  // If this runs multiple times we can lose too many items
  const itemConsumePromises = []
  if (result.playerHeldItemsConsumed.length) {
    // Remove these items from the player's bag
    playerIds.forEach((userId, i) => {
      const item = result.playerHeldItemsConsumed[i]
      // Only remove items if the item has been consumed
      if (item === undefined) return;
      itemConsumePromises.push(db.runTransaction(async transaction => {
        const userDoc = await transaction.get(db.collection('users').doc(userId))
        if (!userDoc.exists) return Promise.resolve()
        const user = userDoc.data() as Users.Doc
        const {items} = user
        items[item]--
        await transaction.update(userDoc.ref, {
          items,
        })
      }))
    })
  }
  try {
    await Promise.all(itemConsumePromises)
  } catch (e) {
    // await doc.ref.update({ state: CREATED })
    throw new functions.https.HttpsError('data-loss',
      'Player documents are unavailable to manage item removal: ' + e)
  }
  console.log(`${raidId} - Item consumption complete`)

  // Update adventure logs, notify users, remove active raid
  const adventureLogUpdates = playerIds.map(async (userId) => {
    await db.runTransaction(async t => {
      const userDoc = await t.get(db.collection('users').doc(userId))
      if (!userDoc.exists) return Promise.resolve()
      const user = userDoc.data() as Users.Doc
      const resultLabels = ['Unknown', 'Victory', 'Loss', 'Tie']
      const notify: Notification = {
        cat: 'RAID_COMPLETE',
        link: `/raids?${raidId}`,
        msg: `${Badge.toLabel(raid.boss)} completed - ${resultLabels[raid.result]}`,
        timestamp: Date.now()
      }
      let {raidActive} = user
      if (!raidActive) {
        raidActive = {}
      } else {
        delete raidActive[raidId]
      }

      await t.update(userDoc.ref, {
        raidActive,
        notifications: FieldValue.arrayUnion(notify)
      })
    })
    // await db.runTransaction(async t => {
    //   A.updateRaid(t, {
    //     userId,
    //     raid: {
    //       id: doc.id,
    //       time: (raid.timestampLastUpdated as FirebaseFirestore.Timestamp).toMillis(),
    //       boss: raid.boss as P.BadgeId,
    //       rating: raid.rating,
    //       result: raid.result,
    //       host: raid.host
    //     }
    //   })
    // })
  })

  try {
    await allSettled(adventureLogUpdates)
  } catch (e) {
    throw new functions.https.HttpsError('data-loss',
      `Cannot update adventure logs for players: ${e}`)
  }
  console.log(`${raidId} - Adventure logging complete`)

  // Determine shinyness for raid boss
  if ((Math.random() / raid.rating) < checkShiny(raid)) {
    const badge = Badge.toBadge(raid.boss)
    badge.shiny = true
    raid.boss = Badge.toString(badge)
  }

  const prizesMap = {}
  const claimUsers = []
  if (result.result === 1) {
    // Award Prizes
    // Run in sequence as there seems to be a larger issue happening when this
    // runs in parallel. The function seems to just stop and timeout.
    for (const userId of playerIds) {
      try {
        await prizesPromise(raidId, raid, prizesMap, userId)
        console.log(`${raidId} - Prize allocation complete for ${userId}`)
      } catch (e) {
        console.error(`${raidId} - Transaction failed for ${userId}: ${e}`)
        prizesMap[userId].unshift(
          'Prize allocation failed: ' +
          e.toString()
        )
        claimUsers.push(userId)
      }
    }
    console.log(`${raidId} - Prizes Map: ${prizesMap}`)
  }
  console.log(`${raidId} - Final stretch`)

  // Post log for everyone
  try {
    await db.collection('raids').doc(raidId).update({
      boss: raid.boss,
      log: result.msg.join('\n'),
      matchState: {
        playerHps: result.playerHps,
        opponentHps: result.opponentHps,
      },
      prizes: prizesMap,
      state: COMPLETED,
      result: result.result,
      claimUsers,
      timestampLastUpdated: FieldValue.serverTimestamp(),
    })
  } catch (e) {
    throw new functions.https.HttpsError('aborted',
      `Cannot update raid result data: ${e}`)
  }
  console.log(`${raidId} - Result compilations complete`)

  return { result }
})

exports.raid_claim = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {raidId} = data
  const prizes = await db.runTransaction(async transaction => {
    const raidDoc = await transaction.get(db.collection('raids').doc(raidId))
    const {boss, prizes, playerList, claimUsers} = raidDoc.data() as DbRaid
    if (!playerList.includes(userId)) {
      throw new functions.https.HttpsError('not-found',
        'You cannot claim prizes')
    }
    if (!prizes[userId]) {
      throw new functions.https.HttpsError('failed-precondition',
        'Prize cannot be allocated')
    }
    if (!prizes[userId][0].includes('Prize allocation failed')) {
      throw new functions.https.HttpsError('failed-precondition',
        'Prize already allocated')
    }
    const prizesToAllocate = prizes[userId].slice(1)

    const userRef = await transaction.get(db.collection('users').doc(userId))
    if (!userRef.exists) return Promise.resolve()
    const user = userRef.data() as Users.Doc
    const {currentBadges, items} = user
    let {raidRecord} = user
    // Get prizes
    prizesToAllocate.forEach(prize => {
      awardItem(user, prize as ItemId)
    })
    if (raidRecord) {
      raidRecord[1]++
    } else {
      raidRecord = [0, 1, 0, 0]
    }
    console.log('Player', userId, 'claims', prizesToAllocate, raidId)
    // Player then captures the Pokémon
    currentBadges.push(boss as P.BadgeId)
    let {raidActive} = user
    if (!raidActive) {
      raidActive = {}
    } else {
      delete raidActive[raidId]
    }
    await transaction.update(userRef.ref, { currentBadges, items, raidActive })
    // Mark that the prize has been given to prevent duplicate awards
    if (claimUsers) {
      const updatedClaimUsers = claimUsers.filter(id => id !== userId)
      await transaction.update(raidDoc.ref, {
        [`prizes.${userId}`]: prizesToAllocate,
        claimUsers: updatedClaimUsers
      })
    } else {
      // Fix in 3 days
      await transaction.update(raidDoc.ref, {
        [`prizes.${userId}`]: prizesToAllocate,
      })
    }
    // Mark raid as having allocated prize
    return prizesToAllocate
  })
  return {
    prizes
  }
})

exports.raid_tank = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {raidId, playerId, isTank} = data
  const doc = await db.collection('raids').doc(raidId).get()
  const raid = doc.data() as DbRaid
  if (raid.state !== CREATED) {
    throw new functions.https.HttpsError('failed-precondition',
      'You cannot change this for as the raid is set in stone.')
  }
  if (raid.host !== userId) {
    throw new functions.https.HttpsError('failed-precondition',
      'Only the host can do this.')
  }
  if (isTank === undefined || !playerId) {
    throw new functions.https.HttpsError('failed-precondition',
      'Failed precondition.')
  }
  if (!raid.playerList.includes(playerId)) {
    throw new functions.https.HttpsError('failed-precondition',
      'Failed precondition 2.')
  }

  await db.collection('raids').doc(raidId).update({
    [`players.${playerId}.tank`]: isTank === true
  })
})

/**
 * This can now be pulled in directly through Users.Doc.raidActive
 * @deprecated
 */
exports.raid_list = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  // Do a list query with the smallest number of document reads
  const raids = []
  const userDoc = await db.collection('users').doc(userId).get()
  const user = userDoc.data() as Users.Doc
  const {raidActive} = user
  if (raidActive) {
    Object.entries(raidActive).forEach(([key, value]) => {
      raids.push({
        id: key,
        boss: value.boss,
        rating: value.rating,
        reason: value.reason
      })
    })
  }
  // A list of raids that need to be claimed
  const toClaimDocs = await db.collection('raids')
    .where('state', '==', COMPLETED)
    .where('claimUsers', 'array-contains', userId)
    .limit(5)
    .get()
  toClaimDocs.docs.forEach(doc => {
    const {boss, rating} = doc.data() as DbRaid
    raids.unshift({
      id: doc.id,
      boss,
      rating,
      reason: 'Claim prize'
    })
  })
  return raids
})

// Run daily
const raidDispenseRuntime = {
  timeoutSeconds: 540,
  memory: '2GB'
} as RuntimeOptions
// Daily, 1AM GMT
exports.raid_dispense = functions.runWith(raidDispenseRuntime)
    .pubsub.schedule('0 1 */1 * *').onRun(async _ => {

  const querySnapshot = await db.collection('users').get()
  const itemUpdatePromises = []
  for (const doc of querySnapshot.docs) {
    if (doc.id.startsWith('npc')) {
      // This is a virtual user, mostly used for testing and GTS
      continue;
    }
    const transaction = db.runTransaction(async transaction => {
      const user = await transaction.get(doc.ref)
      const {items} = user.data() as UserDoc;

      if (items.raidpass && items.raidpass > 10) {
        // Do not change, allowing one to theoretically have many
      } else if (items.raidpass) {
        // Do not let players get more than 10 in total
        items.raidpass = Math.min(items.raidpass + 5, 10)
      } else {
        items.raidpass = 5
      }

      if (items.wishingpiece && items.wishingpiece > 10) {
        // Do not change, allowing one to theoretically have many
      } else if (items.wishingpiece) {
        // Do not let players get more than 5 in total
        items.wishingpiece = Math.min(items.wishingpiece + 2, 10)
      } else {
        items.wishingpiece = 2
      }
      await transaction.update(doc.ref, {items})
    })
    itemUpdatePromises.push(transaction)
  }
  await allSettled(itemUpdatePromises)
  return 'Dispensed Raid Passes'
})

export const getAdventureLog = async (userId: string) => {
  const raidHistory = await A.readRaid(userId, {limit: 1})

  if (raidHistory.length) {
    return {
      history: raidHistory,
    }
  }

  // Retroactively generate

  const raidSnapshot = await db.collection('raids')
      .where('playerList', 'array-contains', userId)
      .orderBy('timestamp', 'asc')
      .get()
  const raidSnapshotDocs = raidSnapshot.docs.map(
    doc => ({
      id: doc.id,
      boss: doc.data().boss,
      rating: doc.data().rating,
      result: doc.data().result,
      host: doc.data().host,
      timestamp: doc.data().timestamp,
    })
  )

  await db.runTransaction(async t => {
    for (const doc of raidSnapshotDocs) {
      let timestamp
      if (Number.isInteger(doc.timestamp)) {
        timestamp = doc.timestamp
      } else {
        timestamp = (doc.timestamp as FirebaseFirestore.Timestamp).toMillis()
      }
      await A.updateRaid(t, {
        userId,
        raid: {
          id: doc.id,
          boss: doc.boss as P.BadgeId,
          result: doc.result,
          host: doc.host,
          rating: doc.rating,
          time: timestamp,
        }
      })
    }
  })

  return {
    history: raidSnapshotDocs,
  }
}

exports.raid_history = functions.https.onCall(async (_, context) => {
  const userId = context.auth.uid
  const raids = await getAdventureLog(userId)
  const raidsWon = raids.history.filter(raid => raid.result === 1).length
  const raidsLost = raids.history.filter(raid => raid.result === 2).length
  const raidsTie = raids.history.filter(raid => raid.result === 3).length
  const raidRecord = [0, raidsWon, raidsLost, raidsTie]
  await db.collection('users').doc(userId).update({
    raidRecord,
  })
  return {
    raids,
    raidRecord,
  }
})

// Periodically, 1AM GMT
export const raid_public_remove = functions.pubsub.schedule('0 1 */1 * *').onRun(async _ => {
  // Run through all expired raids, refund
  const expiredRaids = await db.collection('raids')
    .where('timestamp', '<', new Date(Date.now() - EXPIRY_TIME))
    .where('state', '==', CREATED)
    .get()
  for (const doc of expiredRaids.docs) {
    console.log(`Expire raid ${doc.id}`)
    const raid = doc.data() as DbRaid
    if (!raid.playerList) continue // Don't continue with bad raid
    // Return all of the user passes that they had put into it
    await allSettled(raid.playerList.map(async (userId) => {
      return await db.runTransaction(async transaction => {
        const doc = await transaction.get(db.collection('users').doc(userId))
        const {items} = doc.data() as UserDoc
        const raidPrice = Math.ceil(raid.rating / 2)
        items.raidpass += raidPrice
        await transaction.update(doc.ref, {items})
      })
    }))
    await doc.ref.update({state: EXPIRED})
    const notify: Notification = {
      cat: 'RAID_EXPIRE',
      link: `/raids?${doc.id}`,
      msg: `Your ${Badge.toLabel(raid.boss)} raid has expired.`,
      timestamp: Date.now()
    }
    await db.collection('users').doc(raid.host).update({
      notifications: FieldValue.arrayUnion(notify),
    })
  }

  const stalledRaids = await db.collection('raids')
    .where('state', '==', COMPLETED)
    .where('log', '==', '') // Empty string
    .get()
  for (const doc of stalledRaids.docs) {
    const raid = doc.data() as DbRaid
    // Reset them
    await doc.ref.update({
      state: CREATED,
      timestamp: FieldValue.serverTimestamp(),
    })
    const notify: Notification = {
      cat: 'RAID_RESET',
      link: `/raids?${doc.id}`,
      msg: `Your ${Badge.toLabel(raid.boss)} raid was automatically reset after getting stuck somehow.`,
      timestamp: Date.now()
    }
    await db.collection('users').doc(raid.host).update({
      notifications: FieldValue.arrayUnion(notify),
    })
  }

  const publicRaids = await db.collection('raids').doc('_public').get()
  const {list} = publicRaids.data() as {list: any[]}
  const staleRaids = []
  const listedRaids = list.map(raid => db.collection('raids').doc(raid.id).get())
  const raidDocs = await Promise.all(listedRaids)
  raidDocs.forEach(raidDoc => {
    const {timestamp, state} = raidDoc.data() as DbRaid
    const timestampStamp = timestamp as FirebaseFirestore.Timestamp
    if (timestampStamp.toMillis() < Date.now() - EXPIRY_TIME) {
      staleRaids.push(raidDoc.id)
    }
    if (state === COMPLETED || state === EXPIRED) {
      staleRaids.push(raidDoc.id)
    }
  })

  const transaction = db.runTransaction(async transaction => {
    const publicDoc = await transaction.get(db.collection('raids').doc('_public'))
    const {list} = publicDoc.data() as {list: any[]}
    for (const raidId of staleRaids) {
      // Iterate through all the invalid raids and prune them
      const listIndex = list.findIndex(value => value.id === raidId)
      if (listIndex > -1) {
        list.splice(listIndex, 1)
      }
    }
    // Update our public list
    await transaction.update(publicDoc.ref, {list})
  })
  await transaction
  console.info(`Removed ${staleRaids.length} raids from the public list`)
})

/**
 * Function that clears the 'raidActive' field of the UserDoc indiscriminantly.
 */
export const raid_active_clear = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  await db.runTransaction(async t => {
    // const userDoc = await t.get(db.collection('users').doc(userId))
    const userRef = db.collection('users').doc(userId)
    t.update(userRef, {
      raidActive: {}
    })
  })
})
