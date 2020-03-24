interface DbRaid {
  host: string
  players?: {
    [userId: string]: {
      ldap: string,
      species: string,
      item?: string
    }
  },
  timestamp: FirebaseFirestore.FieldValue
  boss: string
  rating: number
  result?: number
  location: string
  locationLabel: string
  log?: string
  state: number,
  matchState?: {
    playerHps: number[],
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
  PRIZES_TYPE_ITEMS_A,PRIZES_TYPE_ITEMS_B, PRIZES_TYPE_GSC_HOLD, BattleOptions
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
    species: 'potw-152', // Chikorita
    novelMoves: ['Earthquake']
  }, {
    species: 'potw-155', // Cyndaquil
    novelMoves: ['Rollout']
  }, {
    species: 'potw-158', // Totodile
    novelMoves: ['Ice Fang']
  }],
  /* 2-Star */
  [{
    species: 'potw-153', // Bayleef
    novelMoves: ['Earthquake']
  }, {
    species: 'potw-156', // Quilava
    novelMoves: ['Rollout']
  }, {
    species: 'potw-159', // Crocnaw
    novelMoves: ['Ice Fang']
  }],
  /* 3-Star */
  [{
    species: 'potw-154', // Meganium
    novelMoves: ['Earthquake']
  }, {
    species: 'potw-157', // Typhlosion
    novelMoves: ['Brick Break']
  }, {
    species: 'potw-160', // Feraligatr
    novelMoves: ['Ice Fang']
  }],
  /* 4-Star */
  [{
    species: 'potw-149', // Dragonite
    novelMoves: ['Flamethrower', 'Thunder']
  }, {
    species: 'potw-248', // Tyranitar
    novelMoves: ['Earthquake', 'Ice Fang']
  }],
  /* 5-Star */
  [{
    species: 'potw-144', // Articuno
    novelMoves: ['Hyper Beam', 'Steel Wing']
  }, {
    species: 'potw-145', // Zapdos
    novelMoves: ['Hyper Beam', 'Steel Wing']
  }, {
    species: 'potw-146', // Moltres
    novelMoves: ['Hyper Beam', 'Ancient Power']
  }, {
    species: 'potw-243', // Raikou
    novelMoves: ['Shadow Ball', 'Snarl']
  }, {
    species: 'potw-244', // Entei
    novelMoves: ['Shadow Ball', 'Extrasensory']
  }, {
    species: 'potw-245', // Suicune
    novelMoves: ['Shadow Ball', 'Aurora Beam']
  },/* {
    species: 'potw-010-shiny', // Caterpie
    novelMoves: ['Electroweb']
  } */]
]

const getRaidBoss = (rating: number, location: LocationDoc, shiny: number): RaidBoss => {
  const allBosses = bosses[rating]
  // TODO some location-based filtering
  const boss = randomItem(allBosses)
  if (Math.random() < shiny) {
    const badge = Badge.toBadge(boss.species)
    badge.shiny = true
    boss.species = Badge.toString(badge)
  }
  return boss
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
  const shiny = (() => {
    if (hostData.hiddenItemsFound.includes(SHINY_CHARM)) {
      // return 3/128
    }
    // return 1/128
    return 0 // During balance tests
  })()

  const locationDoc = await db.collection('locations').doc(hostData.location).get()
  const location = locationDoc.data() as LocationDoc
  const boss = getRaidBoss(rating, location, shiny)
  const entry: DbRaid = {
    host,
    players: {},
    timestamp: FieldValue.serverTimestamp(),
    rating,
    boss: boss.species,
    location: hostData.location,
    locationLabel: location.label,
    state: CREATED
  }
  const raidId = await db.collection('raids').add(entry)
  return {
    raidId: raidId.id,
    boss
  }
})

exports.raid_select = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {species, item, raidId} = data
  const doc = await db.collection('raids').doc(raidId).get()
  const raid = doc.data() as DbRaid
  if (raid.state != CREATED) {
    throw new functions.https.HttpsError('failed-precondition',
      'Cannot join this raid')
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

  const activatedSpeciesClause = Object.values(raid.players)
    .filter(plyr => plyr.species === species)
  if (activatedSpeciesClause.length) {
    throw new functions.https.HttpsError('failed-precondition',
      `You cannot select species ${species} for this raid`)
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
      opponentPokemon.attack *= 3
      opponentPokemon.spAttack *= 3
      opponentPokemon.defense *= 3
      opponentPokemon.spDefense *= 3
      opponentPokemon.speed *= 2
      break;
    }
    case 2: {
      opponentPokemon.totalHp *= 4.5
      opponentPokemon.currentHp *= 4.5
      opponentPokemon.attack *= 3.5
      opponentPokemon.spAttack *= 3.5
      opponentPokemon.defense *= 3.5
      opponentPokemon.spDefense *= 3.5
      opponentPokemon.speed *= 2.25
      break;
    }
    case 3: {
      opponentPokemon.totalHp *= 4.5
      opponentPokemon.currentHp *= 4.5
      opponentPokemon.attack *= 3.5
      opponentPokemon.spAttack *= 3.5
      opponentPokemon.defense *= 3.5
      opponentPokemon.spDefense *= 3.5
      opponentPokemon.speed *= 2.5
      break;
    }
    case 4: {
      opponentPokemon.totalHp *= 7.5
      opponentPokemon.currentHp *= 7.5
      opponentPokemon.attack *= 3.75
      opponentPokemon.spAttack *= 3.75
      opponentPokemon.defense *= 3.75
      opponentPokemon.spDefense *= 3.75
      opponentPokemon.speed *= 2.75
      break;
    }
    case 5: {
      opponentPokemon.totalHp *= 10
      opponentPokemon.currentHp *= 10
      opponentPokemon.attack *= 3.75
      opponentPokemon.spAttack *= 3.75
      opponentPokemon.defense *= 3.75
      opponentPokemon.spDefense *= 3.75
      opponentPokemon.speed *= 2.75
      break;
    }
  }

  const options: BattleOptions = {
    opponentMoves: Math.max(rating - 2, 1)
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
  ['tm-Hyper Beam', 'tr-String Shot', ...PRIZES_TYPE_GSC_BERRY_B],
]

exports.raid_start = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {raidId} = data
  const doc = await db.collection('raids').doc(raidId).get()
  const raid = doc.data() as DbRaid
  if (raid.state !== CREATED) {
    throw new functions.https.HttpsError('failed-precondition',
      'Cannot start this raid')
  }
  if (userId !== raid.host) {
    throw new functions.https.HttpsError('failed-precondition',
      'Cannot start this raid')
  }
  /// Look at battle-frontier-2.ts
  const players = Object.values(raid.players).map(player => player.species)
  const playerItems = Object.values(raid.players).map(player => player.item)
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
        const prize = randomItem(potentialPrizes[raid.rating])
        prizesMap[userId] = [prize]
        if (items[prize] && items[prize] > 0) {
          items[prize]++
        } else {
          items[prize] = 1
        }
        if (raid.rating >= 4) {
          // One more prize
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
