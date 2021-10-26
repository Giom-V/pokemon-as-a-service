import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import spacetime from 'spacetime'

import { randomItem } from './utils'
import { Badge } from './shared/badge';
import {BadgeId, PokemonDoc} from './shared/pokemon/types'
import * as Pkmn from './shared/pokemon'
import * as P from './shared/type-pokemon'
import { UserDoc, DbRaid, Notification, Users } from './db-types';
import { Location } from './shared/locations-list'
import {
  SHINY_CHARM, POKEDOLL, GLOBAL_QUEST_DATE,
} from './shared/quests';
import { isAdmin } from './game-config'
import { Movepool } from './battle/movepool';
import { Inventory } from './battle/inventory';
import {Pokemon} from './battle/types'
import {execute, ExecuteLog, BattleOptions} from './battle-frontier-2'
import { RuntimeOptions } from 'firebase-functions';
import { violatesSpeciesClause, violatesRoomSize, raidBattleSettings, getPityCount } from './battle-raid.utils';
import { getLocation } from './location';
import { RaidBoss, standardBosses, bossPrizes, BOOSTED_SHINY, getAvailableBosses } from './shared/raid-bosses';
import { hasItem, awardItem, calculateNetWorth } from './users.utils';
import { ItemId } from './shared/items-list';
import { timeOfDay } from './location.utils';
import { StatusMap } from './battle/status';

import * as A from './adventure-log'
import { SupportMoves } from './shared/type-move-meta';
import { BATTLE_TIERS } from './shared/battle-tiers';
import { Requirements } from './shared/legendary-quests';
import { forEveryUser } from './admin';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue
const allSettled = require('promise.allsettled');

const getRaidBoss = (rating: number, location: Location, charms: string[], questArgs: Requirements, desiredBoss?: BadgeId): RaidBoss => {
  const tod = timeOfDay(spacetime(new Date(), location.timezone))
  const filterBosses = getAvailableBosses(rating, location, charms, questArgs, tod)

  const simpleBoss = (() => {
    if (desiredBoss && filterBosses.find(b => b.species === desiredBoss)) {
      return {species: desiredBoss}
    }
    return randomItem(filterBosses) as RaidBoss
  })()
  const badge = Badge.toBadge(simpleBoss.species)
  if (Pkmn.get(simpleBoss.species)!.gender) {
    // Give them a random gender if possible
    badge.gender = randomItem(Pkmn.get(simpleBoss.species)!.gender!)
  }
  return {
    species: Badge.toString(badge)
  }
}

const checkShiny = (raid) => {
  const raidDefault = (() => {
    const boss = Badge.toBadge(raid.boss)
    for (const booster of BOOSTED_SHINY) {
      const boostedBadge = Badge.toBadge(booster)
      if (boostedBadge.id === boss.id) {
        return 64 // 4x as likely
      }
    }
    return 256
  })()
  if (raid.shinyCharm) {
    return 3/raidDefault
  }
  return 1/raidDefault
}

// STATES
const CREATED = 0
const COMPLETED = 1
const IN_PROGRESS = 2
const EXPIRED = 3
const NEARLY_COMPLETED = 4 // Before submitting full results

exports.raid_create = functions.https.onCall(async (data, context) => {
  const host = context.auth!.uid
  const {rating} = data

  if (!Number.isInteger(rating)) {
    throw new functions.https.HttpsError('failed-precondition',
      `You cannot create a raid with this condition`)
  }

  if (isAdmin(host)) {
    // Consider special six-star raids
    if (rating < 1 || rating > 8) {
      throw new functions.https.HttpsError('failed-precondition',
          `You cannot create a ${rating}-star raid`)
    }
  } else {
    const supportLegendaryRaid = GLOBAL_QUEST_DATE()
    if (rating === 6 && !supportLegendaryRaid) {
      throw new functions.https.HttpsError('failed-precondition',
          `You, yes you specifically, cannot create a ${rating}-star raid`)
    }
    if (rating < 1 || rating > 8) {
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
  const questArgs: Requirements = {
    battleStadiumRecord: hostData.battleStadiumRecord,
    currentBadges: hostData.currentBadges as BadgeId[],
    hiddenItemsFound: hostData.hiddenItemsFound,
    id: '', // Don't need this
    items: hostData.items,
    location,
    raidRecord: hostData.raidRecord,
    researchCompleted: hostData.researchCompleted!,
    userJoinedDate: userJoin,
    berryGrown: hostData.berryGrown!,
    totalTrades: hostData.trainersTraded! + hostData.gtsTraded!,
    pokedex: hostData.pokedex!
  }
  if (raidBattleSettings[rating].eligible && !raidBattleSettings[rating].eligible!(questArgs)) {
    throw new functions.https.HttpsError('failed-precondition',
      `You are ineligible to create a ${rating}-star raid`)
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
  let filterBadges = hostData.currentBadges
  if (rating === 7) {
    filterBadges = filterBadges.filter(
      b => BATTLE_TIERS['Tiny Cup'].eligible.includes(Badge.toSimpleString(b)))
  }
  const entry: any = {
    host,
    players: {
      [host]: {
        ldap: hostData.ldap,
        ready: false,
        species: filterBadges[0],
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
    wishes: 0,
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

    const wishes = raidBattleSettings[rating].wishes
    const hasWishingPieces = hasItem(user, 'wishingpiece', wishes)
    // Check against a `lastRaidDate` field to prevent someone from
    // creating too many raids at the same time
    if (user.lastRaidDate) {
      const timeDiff = Date.now() - user.lastRaidDate
      const minCooldown = 1000 * 60 * 60 * 0.5 // 1/2 hour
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
      items.wishingpiece! -= wishes
    }
    const lastRaidDate = Date.now()
    await transaction.update(ref, {items, lastRaidDate})
  })

  const raidId = await db.collection('raids').add(entry)

  raidActive[raidId.id] = {
    boss: boss.species as BadgeId,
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
  const userId = context.auth!.uid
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

/**
 * API params for raid_wish
 */
interface RaidWishParams {
  /**
   * ID of the raid to wish for. You must own this raid.
   */
  raidId: string
  /**
   * The boss you wish for. You must be pityable and this must be a valid boss.
   */
  wishForBoss?: BadgeId
}
exports.raid_wish = functions.https.onCall(async (data: RaidWishParams, context) => {
  const userId = context.auth!.uid
  const {raidId, wishForBoss} = data
  const raidRef = db.collection('raids').doc(raidId)
  const ref = db.collection('users').doc(userId)
  // Check user wishing pieces and update
  const {isPublic, newboss, willPity} = await db.runTransaction(async transaction => {
    // Get raid preconditions
    const doc = await transaction.get(raidRef)
    const raid = doc.data() as DbRaid

    if (raid.rating < 1 || raid.rating > 8) {
      throw new functions.https.HttpsError('failed-precondition',
          `You cannot wish about a ${raid.rating}-star raid`)
    }

    if (raid.rating === 6) {
      // Special case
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
    const user = await transaction.get(ref)

    let willPity = false
    if (raid.wishes > getPityCount(user.data() as Users.Doc)) {
      console.info('Bad luck buddy')
      if (wishForBoss) {
        console.info(`You really want to get a ${wishForBoss}`)
      }
      willPity = true
    }

    if (!willPity) {
      const {items} = user.data()!
      if (items.wishingpiece && items.wishingpiece > 0) {
        items.wishingpiece--
      } else {
        throw new functions.https.HttpsError('failed-precondition',
          `You do not have a wishing piece`)
      }
      await transaction.update(ref, {items})
    }

    // Reselect boss
    const {boss, locationWeather, wishes} = raid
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
    const questArgs: Requirements = {
      battleStadiumRecord: hostData.battleStadiumRecord,
      currentBadges: hostData.currentBadges as BadgeId[],
      hiddenItemsFound: hostData.hiddenItemsFound,
      id: '', // Don't need this
      items: hostData.items,
      location,
      raidRecord: hostData.raidRecord,
      researchCompleted: hostData.researchCompleted!,
      userJoinedDate: userJoin,
      berryGrown: hostData.berryGrown!,
      totalTrades: hostData.trainersTraded! + hostData.gtsTraded!,
      pokedex: hostData.pokedex!
    }

    const newboss = (() => {
      let nextBoss: RaidBoss = {
        species: boss as BadgeId
      }
      while (nextBoss.species === boss) {
        // We may pity the player and let them pick.
        // The UI to do this may come later.
        nextBoss = getRaidBoss(raid.rating, location, user.data()!.hiddenItemsFound, questArgs, willPity ? wishForBoss : undefined)
      }
      return nextBoss
    })()

    // Nobody is ready for this
    Object.keys(raid.players!).forEach(key => {
      raid.players![key].ready = false
    })

    // Update raid
    await transaction.update(raidRef, {
      boss: newboss.species,
      players: raid.players,
      timestampLastUpdated: FieldValue.serverTimestamp(),
      wishes: wishes + 1,
    })

    // Update active raids
    const {raidActive} = hostData
    if (!raidActive![raidId]) {
      raidActive![raidId] = {
        boss: boss as BadgeId,
        rating: raid.rating,
        reason: 'Created raid'
      }
    }
    raidActive![raidId].boss = newboss.species as BadgeId
    await transaction.update(ref, { raidActive })

    return {
      isPublic: raid.isPublic,
      newboss,
      willPity,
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

  return {
    isPublic,
    newboss,
    raidId,
    willPity,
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
  const userId = context.auth!.uid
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

  const conditionalBosses = {}
  for (const tier of standardBosses) {
    for (const boss of tier) {
      if (boss.condition) {
        conditionalBosses[boss.species] = boss.condition
      }
    }
  }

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
    const questArgs: Requirements = {
      battleStadiumRecord: user.battleStadiumRecord,
      currentBadges: user.currentBadges as BadgeId[],
      hiddenItemsFound: user.hiddenItemsFound,
      id: '', // Don't need this
      items: user.items,
      location,
      raidRecord: user.raidRecord,
      researchCompleted: user.researchCompleted!,
      userJoinedDate: userJoin,
      berryGrown: user.berryGrown!,
      totalTrades: user.gtsTraded! + user.trainersTraded!,
      pokedex: user.pokedex!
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

  const raidPrice = raidBattleSettings[raid.rating].cost
  if (species === 'null' && raid.players![userId]) {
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
        delete raid.players![userId]
        const playerList = Object.keys(raid.players!)

        const {items} = userDoc.data()!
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

  if (userId !== raid.host && !(userId in raid.players!)) {
    const {items} = user
    if ('raidpass' in items && items.raidpass! < raidPrice) {
      throw new functions.https.HttpsError('failed-precondition',
        `Precheck - You do not have the necessary ${raidPrice} number of raid passes`)
    }
    // b/170878488
    // if (raid.isPublic &&
    //     Date.now() - timestamp.toMillis() < 1000 * 60 * 5 &&
    //     calculateNetWorth(user) > 1_000_000) {
    //   throw new functions.https.HttpsError('out-of-range',
    //     'Let someone else have a chance to join this raid first. You can join ' +
    //     '5 minutes after the raid was created.')
    // }
  }

  try {
    await db.runTransaction(async transaction => {
      // Do this in a transaction to avoid race conditions
      const raidDoc = await transaction.get(db.collection('raids').doc(raidId))
      const raid = raidDoc.data() as DbRaid

      // Check room size in transaction
      const playerList = Object.keys(raid.players!)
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
          let filterBadges = currentBadges
          if (raid.rating === 7) {
            filterBadges = filterBadges.filter(
              b => BATTLE_TIERS['Tiny Cup'].eligible.includes(Badge.toSimpleString(b)))
          }
          if (!filterBadges.length) {
            throw new functions.https.HttpsError('not-found',
              'You have no smol Pokémon.')
          }
          // Join raid quickly
          return filterBadges[0]
        } else {
          // User selected a real Pokémon, do checks
          if (!currentBadges.includes(species)) {
            throw new functions.https.HttpsError('not-found',
              `You do not have that Pokémon ${species}`)
          }

          if (raid.rating === 7 &&
              !BATTLE_TIERS['Tiny Cup'].eligible.includes(Badge.toSimpleString(species))) {
            throw new functions.https.HttpsError('failed-precondition',
              `You cannot use ${species}. It is not smol.`)
          }

          if (violatesSpeciesClause(raid, userId, species)) {
            throw new functions.https.HttpsError('failed-precondition',
              `You cannot select species ${species} for this raid (Species Clause)`)
          }
          return species
        }
      })()

      if (userId !== raid.host && !(userId in raid.players!)) {
        if (!hasItem(user, 'raidpass')) {
          // This player has not even conceived of raid passes yet
          // Allow them to participate with backwards compat
          items['raidpass'] = 5 - raidPrice // Give them some to start with
        } else if (items.raidpass! >= raidPrice) {
          items.raidpass! -= raidPrice
        } else {
          throw new functions.https.HttpsError('failed-precondition',
            `You do not have the necessary ${raidPrice} number of raid passes`)
        }
      }

      // Join the room!
      if (item) {
        raid.players![userId] = {
          species: speciesToJoin,
          item, ready, ldap,
        }
      } else {
        raid.players![userId] = {
          species: speciesToJoin,
          ready, ldap,
        }
      }

      let {raidActive} = user
      if (!raidActive) {
        raidActive = {}
      }
      raidActive[raidId] = {
        boss: raid.boss as BadgeId,
        rating: raid.rating,
        reason: 'Joined this raid',
      }

      await transaction.update(userDoc.ref, {items, raidActive})
      await transaction.update(raidDoc.ref, {
        'players': raid.players,
        playerList: Object.keys(raid.players!),
        timestampLastUpdated: FieldValue.serverTimestamp()
      })
    })
  } catch (e) {
    throw new functions.https.HttpsError('deadline-exceeded',
      `Too many people are doing this right now. Please give it a second: ${e}`)
  }

  return raid.players![userId]
})

function buffRaidBoss(opponentPokemon, rating) {
  raidBattleSettings[rating].buff(opponentPokemon)
}

// There is no Mega Evolution exception here.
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
        accuracy: 0, evasiveness: 0,
      },
    }
    return pkmn
  })

  const data = {...Pkmn.get(opponent)} as PokemonDoc
  const opponentPokemon: Pokemon = {
    ...Pkmn.get(opponent)!,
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
      accuracy: 0, evasiveness: 0,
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

function prizesPromise(raidId: string, raid: DbRaid, prizesMap: Record<any, any>, userId: string) {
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
    const amuletMult = raid.players![userId].item === 'amuletcoin' ? 2 : 1
    const netWorth = calculateNetWorth(user as Users.Doc)
    const netMult = (() => {
      if (netWorth < 100) return 3
      if (netWorth < 1000) return 2
      return 1
    })()
    const numPrizes = Math.max(raid.rating - 3, 1) * amuletMult * netMult

    prizesMap[userId] = []
    for (let i = 0; i < numPrizes; i++) {
      const prizesArr = [...raidBattleSettings[raid.rating].prizes]
      if (bossPrizes[Badge.toSimpleString(raid.boss)]) {
        prizesArr.push(...bossPrizes[Badge.toSimpleString(raid.boss)])
      }
      const prize = randomItem(prizesArr) || 'pokeball'
      prizesMap[userId].push(prize)
      awardItem(user as Users.Doc, prize)
    }
    if (raidRecord) {
      raidRecord[1]++
    } else {
      raidRecord = [0, 1, 0, 0]
    }
    console.log('Player', userId, 'gets', prizesMap[userId], raidId, raid.rating)
    // Player then captures the Pokémon
    currentBadges.push(raid.boss)
    if (!raidBattleSettings[raid.rating].mandateClaim) {
      await transaction.update(userDoc.ref, { currentBadges, items, raidRecord })
    } else {
      console.log('Cannot update database right now')
    }
    return userDoc.id
  })
}

const raidStartRuntime = {
  timeoutSeconds: 120,
} as RuntimeOptions
exports.raid_start = functions.runWith(raidStartRuntime).https.onCall(async (data, context) => {
  const userId = context.auth!.uid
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
  const timestampUpdated = raid.timestampLastUpdated as FirebaseFirestore.Timestamp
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

  Object.values(raid.players!).forEach(player => {
    if (!player.ready && !override) {
      throw new functions.https.HttpsError('failed-precondition',
        'Not everyone is ready yet. Do you want to start anyway?')
    }
  })

  if (Object.values(raid.players!).length === 0) {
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
      // Wait >15 sec after creation
      if (timestamp.toMillis() > Date.now() - 1000 * 15) {
        throw new functions.https.HttpsError('failed-precondition',
          'This raid is still forming. Give it some time.')
      }
      // Wait >15s after last update
      if (timestampUpdated.toMillis() > Date.now() - 1000 * 15) {
        throw new functions.https.HttpsError('failed-precondition',
          'Players are still preparing. Give them a second.')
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
    ...Object.keys(raid.players!).sort()
      .filter(key => raid.players![key].tank)
      .map(key => raid.players![key].species),
    ...Object.keys(raid.players!).sort()
      .filter(key => !raid.players![key].tank)
      .map(key => raid.players![key].species),
  ]

  const playerItems: string[] = [
    ...Object.keys(raid.players!).sort()
      .filter(key => raid.players![key].tank)
      .map(key => raid.players![key].item!),
    ...Object.keys(raid.players!).sort()
      .filter(key => !raid.players![key].tank)
      .map(key => raid.players![key].item!),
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
    ...Object.keys(raid.players!).sort()
      .filter(key => raid.players![key].tank),
    ...Object.keys(raid.players!).sort()
      .filter(key => !raid.players![key].tank),
  ]
  // If this runs multiple times we can lose too many items
  const itemConsumePromises: any[] = []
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
        msg: `${Badge.toLabel(raid.boss)} completed - ${resultLabels[result.result]}`,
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
    //       boss: raid.boss as BadgeId,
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
  const claimUsers: string[] = []
  console.log('Raid result:', result.result)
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
      if (raidBattleSettings[raid.rating].mandateClaim) {
        prizesMap[userId].unshift(
          'Prize allocation failed: Must get manually.'
        )
        claimUsers.push(userId)
      }
    }
    console.log(`${raidId} - Prizes Map: ${JSON.stringify(prizesMap)}`)
  } else {
    // Here we should update the record result (not a win) for every user.
    try {
      for (const userId of playerIds) {
        await db.runTransaction(async transaction => {
          const userDoc = await transaction.get(db.collection('users').doc(userId))
          if (!userDoc.exists) return Promise.resolve()
          const user = userDoc.data() as Users.Doc

          let {raidRecord} = user
          if (raidRecord) {
            raidRecord[result.result]++
          } else {
            raidRecord = [0, 0, 0, 0]
            raidRecord[result.result]++
          }
          console.log(`${raidId} - Update loss raid record for ${userId}`)
          await transaction.update(userDoc.ref, { raidRecord })
          return userDoc.id
        })
      }
    } catch (e) {
      console.error(`${raidId} - Cannot update raid record for user`)
    }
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
  const userId = context.auth!.uid
  const {raidId} = data
  const prizes = await db.runTransaction(async transaction => {
    const raidDoc = await transaction.get(db.collection('raids').doc(raidId))
    const {boss, prizes, playerList, claimUsers} = raidDoc.data() as DbRaid
    if (!playerList.includes(userId)) {
      throw new functions.https.HttpsError('not-found',
        'You cannot claim prizes')
    }
    if (!prizes![userId]) {
      throw new functions.https.HttpsError('failed-precondition',
        'Prize cannot be allocated')
    }
    if (!prizes![userId][0].includes('Prize allocation failed')) {
      throw new functions.https.HttpsError('failed-precondition',
        'Prize already allocated')
    }
    const prizesToAllocate = prizes![userId].slice(1) as ItemId[]

    const userRef = await transaction.get(db.collection('users').doc(userId))
    if (!userRef.exists) return Promise.resolve()
    const user = userRef.data() as Users.Doc
    const {currentBadges, items} = user
    let {raidRecord} = user
    // Get prizes
    prizesToAllocate.forEach(prize => {
      const item: ItemId = prize as ItemId
      awardItem(user, item)
    })
    if (raidRecord) {
      raidRecord[1]++
    } else {
      raidRecord = [0, 1, 0, 0]
    }
    console.log('Player', userId, 'claims', prizesToAllocate, raidId)
    // Player then captures the Pokémon
    currentBadges.push(boss as BadgeId)
    let {raidActive} = user
    if (!raidActive) {
      raidActive = {}
    } else {
      delete raidActive[raidId]
    }
    await transaction.update(userRef.ref, { currentBadges, items, raidRecord, raidActive })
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
  const userId = context.auth!.uid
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
  const userId = context.auth!.uid
  // Do a list query with the smallest number of document reads
  const raids: any[] = []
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

  let dispenses = 0
  await forEveryUser(['items.raidpass', '<', 25], async (user, ref) => {
    const max = (() => {
      const wealth = calculateNetWorth(user)
      if (wealth > 1_000_000) return 10
      if (wealth > 1_000) return 15
      return 25
    })()
    try {
      await db.runTransaction(async transaction => {
        const {items} = user

        if (items.raidpass && items.raidpass > max) {
          // Do not change, allowing one to theoretically have many
        } else if (items.raidpass) {
          // Do not let players get more than 10 in total
          items.raidpass = Math.min(items.raidpass + 5, max)
        } else {
          items.raidpass = 5
        }

        if (items.wishingpiece && items.wishingpiece > max) {
          // Do not change, allowing one to theoretically have many
        } else if (items.wishingpiece) {
          // Do not let players get more than 5 in total
          items.wishingpiece = Math.min(items.wishingpiece + 2, max)
        } else {
          items.wishingpiece = 2
        }
        transaction.update(ref._raw, {items})
      })
    } catch (e) {
      console.info(`User ${ref.id} dispense error -- ${e}`)
    }
    dispenses++
    // itemUpdatePromises.push(transaction)
    // await allSettled(itemUpdatePromises)
  })
  console.log(`Dispensed Raid Passes and Wishing Pieces for ${dispenses} accounts`)
  return `Dispensed Raid Passes and Wishing Pieces for ${dispenses} accounts`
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
          boss: doc.boss as BadgeId,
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
  const userId = context.auth!.uid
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
const raidPublicRemoveCron = {
  timeoutSeconds: 360,
  memory: '256MB'
} as RuntimeOptions
export const raid_public_remove = functions.runWith(raidPublicRemoveCron)
    .pubsub.schedule('0 1 */1 * *').onRun(async _ => {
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
        const raidPrice = raidBattleSettings[raid.rating].cost
        items.raidpass! += raidPrice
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
    console.info(`Reset stalled raid ${doc.id}`)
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
  const staleRaids: string[] = []
  const listedRaids = list.map(raid => db.collection('raids').doc(raid.id).get())
  const raidDocs = await Promise.all(listedRaids)
  raidDocs.forEach(raidDoc => {
    if (!raidDoc.data()) {
      staleRaids.push(raidDoc!.id)
      return // Broken raid
    }
    const {timestamp, state} = raidDoc.data() as DbRaid
    const timestampStamp = timestamp as FirebaseFirestore.Timestamp
    if (timestampStamp.toMillis) {
      if (timestampStamp.toMillis() < Date.now() - EXPIRY_TIME) {
        staleRaids.push(raidDoc.id)
      }
    } else {
      console.error(`Unknown timestamp for ${raidDoc.id}`)
    }
    if (state === COMPLETED || state === EXPIRED) {
      staleRaids.push(raidDoc.id)
    }
  })

  try {
    await db.runTransaction(async transaction => {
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
  } catch (e) {
    console.error('cannot prune public raid list', e)
  }
  console.info(`Removed ${staleRaids.length} raids from the public list`)
})

interface RaidActiveClearParams {
  /**
   * If a raid ID is provided, only clear that entry.
   */
  id?: string
}

/**
 * Function that clears the 'raidActive' field of the UserDoc.
 */
export const raid_active_clear = functions.https.onCall(async (data: RaidActiveClearParams, context) => {
  const userId = context.auth!.uid
  const {id} = data || {}
  if (id) {
    await db.runTransaction(async t => {
      const userRef = db.collection('users').doc(userId)
      const userDoc = await t.get(userRef)
      const {raidActive} = userDoc.data()!
      delete raidActive[id]
      t.update(userRef, {
        raidActive,
      })
    })
  } else {
    await db.runTransaction(async t => {
      // const userDoc = await t.get(db.collection('users').doc(userId))
      const userRef = db.collection('users').doc(userId)
      t.update(userRef, {
        raidActive: {}
      })
    })
  }
})
