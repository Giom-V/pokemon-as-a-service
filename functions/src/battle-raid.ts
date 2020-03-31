interface DbRaid {
  host: string
  players?: {
    [userId: string]: {
      ldap: string
      species: string
      item?: string
    }
  },
  timestamp: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp
  boss: string
  rating: number
  result?: number
  location: string
  locationLabel: string
  log?: string
  state: number
  shinyCharm?: boolean
  matchState?: {
    playerHps: number[]
    opponentHps: number[]
  }
}

import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { randomItem } from './utils'
import { Badge } from './badge';
import * as Pkmn from './pokemon'
import { UserDoc, LocationDoc, PokemonDoc } from './db-types';
import { MAGNETTRAIN_PASS, SHINY_CHARM, POKEDOLL } from './game-config';
import { Movepool } from './battle/movepool';
import { Inventory } from './battle/inventory';
import {execute, ExecuteLog, Pokemon,
  PRIZES_BALLS_C, PRIZES_TYPE_GSC_BERRY, PRIZES_TYPE_GSC_BERRY_B,
  PRIZES_TYPE_ITEMS_A,PRIZES_TYPE_ITEMS_B, PRIZES_TYPE_GSC_HOLD, BattleOptions, PRIZES_TMS_RB, PRIZES_TMS_GS
} from './battle-frontier-2'
const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue

interface RaidBoss {
  species: string
  novelMoves: string[]
}

const bosses = [
  [],
  /* 1-Star */
  [{
    species: 'potw-152-var1', // Chikorita
    novelMoves: ['Earthquake']
  }, {
    species: 'potw-155-var1', // Cyndaquil
    novelMoves: ['Rollout']
  }, {
    species: 'potw-158-var1', // Totodile
    novelMoves: ['Ice Fang']
  }],
  /* 2-Star */
  [{
    species: 'potw-153-var1', // Bayleef
    novelMoves: ['Earthquake']
  }, {
    species: 'potw-156-var1', // Quilava
    novelMoves: ['Rollout']
  }, {
    species: 'potw-159-var1', // Crocnaw
    novelMoves: ['Ice Fang']
  }],
  /* 3-Star */
  [{
    species: 'potw-154-var1', // Meganium
    novelMoves: ['Earthquake']
  }, {
    species: 'potw-157-var1', // Typhlosion
    novelMoves: ['Brick Break']
  }, {
    species: 'potw-160-var1', // Feraligatr
    novelMoves: ['Ice Fang']
  }],
  /* 4-Star */
  [{
    species: 'potw-149-var1', // Dragonite
    novelMoves: ['Flamethrower', 'Thunder']
  }, {
    species: 'potw-248-var1', // Tyranitar
    novelMoves: ['Earthquake', 'Ice Fang']
  }],
  /* 5-Star */
  [{
    species: 'potw-144-var1', // Articuno
    novelMoves: ['Hyper Beam', 'Steel Wing']
  }, {
    species: 'potw-145-var1', // Zapdos
    novelMoves: ['Hyper Beam', 'Steel Wing']
  }, {
    species: 'potw-146-var1', // Moltres
    novelMoves: ['Hyper Beam', 'Ancient Power']
  }, {
    species: 'potw-243-var1', // Raikou
    novelMoves: ['Shadow Ball', 'Snarl']
  }, {
    species: 'potw-244-var1', // Entei
    novelMoves: ['Shadow Ball', 'Extrasensory']
  }, {
    species: 'potw-245-var1', // Suicune
    novelMoves: ['Shadow Ball', 'Aurora Beam']
  },/* {
    species: 'potw-010', // Caterpie
    novelMoves: ['Electroweb']
  } */]
]

const getRaidBoss = (rating: number, location: LocationDoc): RaidBoss => {
  const allBosses = bosses[rating]
  // TODO some location-based filtering
  return randomItem(allBosses)
}

const checkShiny = (raid) => {
  if (raid.shinyCharm) {
    return 3/256
  }
  return 1/256
}

// STATES
const CREATED = 0
const COMPLETED = 1

exports.raid_create = functions.https.onCall(async (data, context) => {
  const host = context.auth.uid
  const {rating} = data

  // Check the last time for the host
  const cooldown = 60 * 60 * 24 * rating // Once per (day * rating)
  const userLastSnapshot = await db.collection('raids')
      .where('host', '==', host)
      .orderBy('timestamp', 'desc')
      .limit(1)
      .get()
  if (userLastSnapshot.docs && userLastSnapshot.docs[0]) {
    const userLastTimestamp = userLastSnapshot.docs[0].data().timestamp.seconds
    const timeDiff = new Date().getTime()/1000 - userLastTimestamp
    const minutes = Math.ceil((cooldown - timeDiff) / 60) // Seconds -> minutes
    if (timeDiff < cooldown) {
      throw new functions.https.HttpsError('failed-precondition', 
        `You've been playing too much. Try again later: ${minutes} minutes difference.`)
    }
  }

  const hostDoc = await db.collection('users').doc(host).get()
  const hostData = hostDoc.data() as UserDoc
  if (!hostData.hiddenItemsFound.includes(POKEDOLL)) {
    throw new functions.https.HttpsError('failed-precondition',
      'To host raids you must first have a transit pass')
  }

  // Get player current location
  const hostLocation = hostData.location || 'US-MTV'
  const locationDoc = await db.collection('locations').doc(hostLocation).get()
  const location = locationDoc.data() as LocationDoc
  const boss = getRaidBoss(rating, location)
  const entry: DbRaid = {
    host,
    players: {},
    timestamp: FieldValue.serverTimestamp(),
    rating,
    boss: boss.species,
    location: hostLocation,
    locationLabel: location.label,
    shinyCharm: hostData.hiddenItemsFound.includes(SHINY_CHARM),
    state: CREATED
  }
  const raidId = await db.collection('raids').add(entry)
  return {
    raidId: raidId.id,
    boss
  }
})

const EXPIRY_DAY = 1000 * 60 * 60 * 24
exports.raid_select = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {species, item, raidId} = data
  const doc = await db.collection('raids').doc(raidId).get()
  const raid = doc.data() as DbRaid
  if (raid.state != CREATED) {
    throw new functions.https.HttpsError('failed-precondition',
      'Cannot join this raid')
  }
  const timestamp = raid.timestamp as FirebaseFirestore.Timestamp
  if (timestamp.seconds < (Date.now() / 1000) - EXPIRY_DAY) {
    throw new functions.https.HttpsError('failed-precondition',
      'This raid has expired')
  } 
  const userDoc = await db.collection('users').doc(userId).get()
  const user = userDoc.data() as UserDoc

  if (!user.currentBadges.includes(species)) {
    throw new functions.https.HttpsError('not-found',
      `You do not have that Pokemon ${species}`)
  }
  // Check items
  if (item && (!user.items[item] || user.items[item] <= 0)) {
    throw new functions.https.HttpsError('failed-precondition',
      `You don't have the item ${item}`)
  }

  const activatedSpeciesClause = Object.entries(raid.players)
    .filter(([key, plyr]) =>
      Badge.toSprite(plyr.species) === Badge.toSprite(species) && key !== userId)
  if (activatedSpeciesClause.length) {
    throw new functions.https.HttpsError('failed-precondition',
      `You cannot select species ${species} for this raid (Species Clause)`)
  }

  /**
   * Set the room size as a function of rating
   *   size = rating * 4
   *  _______________
   * | RATING | MAX |
   * |    1   |   4 |
   * |    2   |   8 |
   * |    3   |  12 |
   * |    4   |  16 |
   * |    5   |  20 |
   * |________|_____|
   */
  if (Object.values(raid.players).length > raid.rating * 4) {
    throw new functions.https.HttpsError('failed-precondition',
      `The raid cannot handle any more players`)
  }

  raid.players[userId] = {
    species, item, ldap: user.ldap
  }
  await db.collection('raids').doc(raidId).update({
    'players': raid.players
  })
  return raid.players[userId]
})

async function matchup(players: string[], heldItems: string[], opponent: string, rating: number): Promise<ExecuteLog> {

  const playerPokemon = players.map((id, index) => {
    const data = {...Pkmn.get(id)} as PokemonDoc
    const pkmn: Pokemon = {...data,
      fainted: false,
      totalHp: (data.hp || 50) * 4,
      currentHp: (data.hp || 50) * 4,
      movePrimary: (() => {
        if (Array.isArray(data.move)) {
          return data.move.map(move => Movepool[move] || Movepool.Tackle)
        } else {
          return Movepool[data.move] || Movepool.Tackle
        }
      })(),
      moveSecondary: Movepool[data.moveSupport] || Movepool.Splash,
      heldItem: Inventory[heldItems[index]],
      heldItemKey: heldItems[index],
      heldItemConsumed: false,
      heldItemTotallyConsumed: false,
    }
    return pkmn
  })

  // FIXME for shinies
  const boss = randomItem(
    bosses[rating].filter(boss => boss.species === opponent)
  )
  const data = {...Pkmn.get(opponent)} as PokemonDoc
  if (Array.isArray(data.move)) {
    data.move.push(...boss.novelMoves)
  } else {
    data.move = [data.move, ...boss.novelMoves]
  }
  const opponentPokemon = {
    ...Pkmn.get(opponent),
    fainted: false,
    totalHp: (data.hp || 50) * 4,
    currentHp: (data.hp || 50) * 4,
    movePrimary: (() => {
      if (Array.isArray(data.move)) {
        return data.move.map(move => Movepool[move] || Movepool.Tackle )
      } else {
        return Movepool[data.move] || Movepool.Tackle
      }
    })(),
    moveSecondary: Movepool[data.moveSupport] || Movepool.Splash,
    heldItemConsumed: false,
    heldItemTotallyConsumed: false,
  }

  // Buff Raid Boss
  switch (rating) {
    case 1: {
      opponentPokemon.totalHp *= 3
      opponentPokemon.currentHp *= 3
      opponentPokemon.attack *= 3.25
      opponentPokemon.spAttack *= 3.25
      opponentPokemon.defense *= 3.25
      opponentPokemon.spDefense *= 3.25
      opponentPokemon.speed *= 2
      break;
    }
    case 2: {
      opponentPokemon.totalHp *= 4.5
      opponentPokemon.currentHp *= 4.5
      opponentPokemon.attack *= 3.75
      opponentPokemon.spAttack *= 3.75
      opponentPokemon.defense *= 3.75
      opponentPokemon.spDefense *= 3.75
      opponentPokemon.speed *= 2.25
      break;
    }
    case 3: {
      opponentPokemon.totalHp *= 6
      opponentPokemon.currentHp *= 6
      opponentPokemon.attack *= 3.75
      opponentPokemon.spAttack *= 3.75
      opponentPokemon.defense *= 3.75
      opponentPokemon.spDefense *= 3.75
      opponentPokemon.speed *= 2.5
      break;
    }
    case 4: {
      opponentPokemon.totalHp *= 7.5
      opponentPokemon.currentHp *= 7.5
      opponentPokemon.attack *= 4
      opponentPokemon.spAttack *= 4
      opponentPokemon.defense *= 4
      opponentPokemon.spDefense *= 4
      opponentPokemon.speed *= 2.75
      break;
    }
    case 5: {
      opponentPokemon.totalHp *= 12
      opponentPokemon.currentHp *= 12
      opponentPokemon.attack *= 4
      opponentPokemon.spAttack *= 4
      opponentPokemon.defense *= 4.25
      opponentPokemon.spDefense *= 4.25
      opponentPokemon.speed *= 2.75
      break;
    }
  }

  const options: BattleOptions = {
    opponentMoves: (() => {
      if (rating <= 2) return 1
      if (rating <= 4) return 2
      if (rating === 5) return 3
      return 4
    })()
  }
  return execute(playerPokemon, [opponentPokemon], options)
}

// [star count]: ['prize 1', 'prize 2']
const potentialPrizes = [
  [],
  /* 1-Star */
  [...PRIZES_BALLS_C],
  /* 2-Star */
  [...PRIZES_TYPE_ITEMS_A, ...PRIZES_TYPE_ITEMS_B],
  /* 3-Star */
  [...PRIZES_TYPE_GSC_BERRY, ...PRIZES_TYPE_GSC_BERRY_B],
  /* 4-Star */
  [...PRIZES_TYPE_GSC_HOLD],
  /* 5-Star */
  [...PRIZES_TYPE_GSC_BERRY_B, ...PRIZES_TMS_RB, ...PRIZES_TMS_GS],
]

exports.raid_start = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {raidId} = data
  const doc = await db.collection('raids').doc(raidId).get()
  const raid = doc.data() as DbRaid
  if (raid.state !== CREATED) {
    throw new functions.https.HttpsError('failed-precondition',
      'Cannot start this raid, already started')
  }
  if (userId !== raid.host) {
    throw new functions.https.HttpsError('failed-precondition',
      'You cannot start this raid')
  }
  const timestamp = raid.timestamp as FirebaseFirestore.Timestamp
  if (timestamp.seconds < (Date.now() / 1000) - EXPIRY_DAY) {
    // TODO add canonical raid db update
    throw new functions.https.HttpsError('failed-precondition',
      'This raid has expired')
  } 
  /// Look at battle-frontier-2.ts
  const players = Object.keys(raid.players).sort()
    .map(key => raid.players[key].species)
  const playerItems = Object.keys(raid.players).sort()
    .map(key => raid.players[key].item)
  const result = await matchup(players, playerItems, raid.boss, raid.rating)

  // Consume items
  const playerIds = Object.keys(raid.players)
  const itemConsumePromises = []
  if (result.playerHeldItemsConsumed.length) {
    // Remove these items from the player's bag
    playerIds.forEach((userId, i) => {
      itemConsumePromises.push(db.runTransaction(async transaction => {
        const user = await transaction.get(db.collection('users').doc(userId))
        if (!user.exists) return Promise.resolve()
        const {items} = user.data()
        const item = result.playerHeldItemsConsumed[i]
        if (item === undefined) return;
        items[item]--
        await transaction.update(user.ref, { items })
      }))
    })
  }
  await Promise.all(itemConsumePromises)

  // Determine shinyness for raid boss
  let boss = raid.boss
  if ((Math.random() / raid.rating) < checkShiny(raid)) {
    const badge = Badge.toBadge(boss)
    badge.shiny = true
    boss = Badge.toString(badge)
  }

  const prizesMap = {}
  if (result.result === 1) {
    // Award Prizes
    // Do we do one prize per person? Do we add more based on difficulty?
    // Make prizes change for each person
    const prizesPromises = []
    playerIds.forEach(userId => {
      prizesPromises.push(db.runTransaction(async transaction => {
        const user = await transaction.get(db.collection('users').doc(userId))
        if (!user.exists) return Promise.resolve()
        const {currentBadges, items} = user.data()
        // Get prizes
        const amuletMult = raid.players[userId].item === 'amuletcoin' ? 2 : 1
        const numPrizes = Math.max(raid.rating - 2, 1) * amuletMult
        prizesMap[userId] = []
        for (let i = 0; i < numPrizes; i++) {
          const prize = randomItem(potentialPrizes[raid.rating])
          prizesMap[userId].push(prize)
          if (items[prize] && items[prize] > 0) {
            items[prize]++
          } else {
            items[prize] = 1
          }
        }
        // Player then captures the Pokemon
        currentBadges.push(raid.boss)
        await transaction.update(user.ref, { currentBadges, items })
      }))
    })
    await Promise.all(prizesPromises)
  }

  // Post log for everyone
  console.log(prizesMap)
  await db.collection('raids').doc(raidId).update({
    boss,
    log: result.msg.join('\n'),
    matchState: {
      playerHps: result.playerHps,
      opponentHps: result.opponentHps,
    },
    prizes: prizesMap,
    state: COMPLETED,
    result: result.result,
  })

  return { result }
})
