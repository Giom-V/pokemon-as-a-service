export interface DbRaid {
  host: string
  players?: {
    [userId: string]: {
      ldap: string
      species: string
      ready: boolean
      item?: string
      tank?: boolean
    }
  },
  playerList: string[],
  timestamp: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp
  timestampLastUpdated: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp
  boss: string
  rating: number
  result?: number
  location: string
  locationLabel: string
  locationWeather: WeatherType
  isPublic: boolean
  log?: string
  state: number
  shinyCharm?: boolean
  prizes?: {
    [userId: string]: string[]
  }
  claimUsers?: string[]
  matchState?: {
    playerHps: number[]
    opponentHps: number[]
  }
}

import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { randomItem } from './utils'
import { Badge } from './badge';
import {PokemonDoc} from './pokemon'
import * as Pkmn from './pokemon'
import * as P from './type-pokemon'
import { UserDoc } from './db-types';
import { Location, WeatherType, RegionType, TerrainType } from './locations-list'
import {
  SHINY_CHARM, POKEDOLL, CATCH_CHARM_RBY, CATCH_CHARM_GSC, RED_ORB, BLUE_ORB, GLOBAL_QUEST_DATE,
} from './quests';
import { isAdmin } from './game-config'
import { Movepool } from './battle/movepool';
import { Inventory } from './battle/inventory';
import {Pokemon} from './battle/types'
import {execute, ExecuteLog,
  PRIZES_BALLS_C, PRIZES_TYPE_GSC_BERRY, PRIZES_TYPE_GSC_BERRY_B,
  PRIZES_TYPE_ITEMS_A,PRIZES_TYPE_ITEMS_B, PRIZES_TYPE_GSC_HOLD,
  BattleOptions, PRIZES_TRS_RB, PRIZES_TRS_GS, PRIZES_TRS_RSE,
  PRIZES_TREASURE, PRIZES_RAIDS_1, PRIZES_RAIDS_2, PRIZES_TYPE_RSE_BERRY,
} from './battle-frontier-2'
import { RuntimeOptions } from 'firebase-functions';
import {PokemonQuestArgs} from './dowsing-machine.utils'
import { violatesSpeciesClause, violatesRoomSize } from './battle-raid.utils';
import { ITEMS } from './items-list';
import { captureDeoxys } from './secret-quests';
import { getLocation } from './location';
const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue
const allSettled = require('promise.allsettled');

interface RaidBoss {
  species: string
}

const bosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: `${P.Treecko}-var1`,
  }, {
    species: `${P.Torchic}-var1`
  }, {
    species: `${P.Mudkip}-var1`
  }, {
    species: `${P.Lileep}-var2`
  }, {
    species: `${P.Anorith}-var2`
  }, {
    species: `${P.Plusle}-var1`
  }, {
    species: `${P.Minun}-var1`
  }],
  /* 2-Star */
  [{
    species: `${P.Grovyle}-var1`,
  }, {
    species: `${P.Combusken}-var1`,
  }, {
    species: `${P.Marshtomp}-var1`,
  }, {
    species: `${P.Lileep}-var2`
  }, {
    species: `${P.Anorith}-var2`
  }, {
    species: `${P.Spinda}-c-var1`
  }, {
    species: `${P.Plusle}-var1`
  }, {
    species: `${P.Minun}-var1`
  }],
  /* 3-Star */
  [{
    species: `${P.Sceptile}-var1`,
  }, {
    species: `${P.Blaziken}-var1`,
  }, {
    species: `${P.Swampert}-var1`,
  }, {
    species: `${P.Cradily}-var2`,
  }, {
    species: `${P.Armaldo}-var2`,
  }, {
    species: `${P.Spinda}-c-var1`
  }, {
    species: `${P.Porygon}-var1`
  }, {
    species: `${P.Clefable}-var2`
  }],
  /* 4-Star */
  [{
    species: `${P.Dragonite}-var2`
  }, {
    species: `${P.Tyranitar}-var2`
  }, {
    species: `${P.Salamence}-var2`
  }, {
    species: `${P.Porygon2}-var2`
  }, {
    species: `${P.Clefable}-var2`
  }],
  /* 5-Star */
  [{
    species: `${P.Raikou}-var1`
  }, {
    species: `${P.Entei}-var1`
  }, {
    species: `${P.Suicune}-var1`
  }],
  /* 6-Star */
  [{
    species: `${P.Lugia}-shiny-var1`
  }]
]

const regionBoss: {[key in RegionType]: RaidBoss[]} = {
  'North America': [{
    species: `${P.Masquerain}-var1`,
  }, {
    species: `${P.Ninjask}-var1`
  }],
  'South America': [{
    species: `${P.Tentacruel}-var2`
  }, {
    species: `${P.Ariados}-var2`
  }],
  'North Europe': [{
    species: `${P.Tangela}-var2`,
  }, {
    species: `${P.Vileplume}-var2`
  }],
  'Mediterranean': [{
    species: `${P.Corsola}-var2`
  }, {
    species: `${P.Azumarill}-var1`
  }],
  'Africa / Middle East': [{
    species: `${P.Houndoom}-var1`
  }, {
    species: `${P.Raticate}-var1`
  }],
  'Asia': [{
    species: `${P.Hitmonlee}-var1`,
  }, {
    species: `${P.Hitmonchan}-var1`
  }],
  'Pacific Islands': [{
    species: `${P.Quagsire}-var1`,
  }, {
    species: `${P.Nosepass}-var1`
  }],
  'Australia / New Zealand': [{
    species: `${P.Gligar}-var2`
  }, {
    species: `${P.Qwilfish}-var2`
  }],
}

const forecastBoss: {[key in WeatherType]: RaidBoss[]} = {
  Cloudy: [{
    species: `${P.Castform}-var1`,
  }, {
    species: `${P.Altaria}-var1`
  }],
  'Diamond Dust': [{
    species: `${P.Castform_Snowy}-var1`,
  }, {
    species: `${P.Delibird}-var1`
  }],
  Fog: [{
    species: `${P.Grumpig}-var1`
  }, {
    species: `${P.Alakazam}-var1`
  }],
  'Heat Wave': [{
    species: `${P.Castform_Sunny}-var1`,
  }, {
    species: `${P.Torkoal}-var1`
  }],
  Rain: [{
    species: `${P.Castform_Rainy}-var1`
  }, {
    species: `${P.Starmie}-var1`
  }],
  Sandstorm: [{
    species: `${P.Golem}-var1`,
  }, {
    species: `${P.Whiscash}-var2`
  }],
  Snow: [{
    species: `${P.Castform_Snowy}-var1`,
  }, {
    species: `${P.Delibird}-var1`
  }],
  Thunderstorm: [{
    species: `${P.Electrode}-var1`,
  }, {
    species: `${P.Ampharos}-var2`
  }],
  Sunny: [{
    species: `${P.Delcatty}-var1`,
  }, {
    species: `${P.Sunflora}-var1`
  }]
}

const terrainBoss: {[key in TerrainType]: RaidBoss[]} = {
  Bay: [{
    species: `${P.Luvdisc}-var1`
  }, {
    species: `${P.Cloyster}-var1`
  }],
  Beach: [{
    species: `${P.Lapras}-var1`
  }, {
    species: `${P.Rhydon}-var2`
  }],
  Mountain: [{
    species: `${P.Aggron}-var1`
  }, {
    species: `${P.Lunatone}-var1`
  }, {
    species: `${P.Solrock}-var1`
  }],
  Tropical: [{
    species: `${P.Bellossom}-var1`
  }, {
    species: `${P.Ninetales}-var2`
  }],
  Rural: [{
    species: `${P.Absol}-var1`
  }, {
    species: `${P.Kecleon}-var1`
  }],
  Desert: [{
    species: `${P.Claydol}-var1`
  }, {
    species: `${P.Cacturne}-var1`
  }],
  Grasslands: [{
    species: `${P.Lickitung}-var1`
  }, {
    species: `${P.Dunsparce}-var1`
  }],
  Gardens: [{
    species: `${P.Granbull}-var1`
  }, {
    species: `${P.Roselia}-var1`
  }],
  Forest: [{
    species: `${P.Aipom}-var1`
  }, {
    species: `${P.Parasect}-var1`
  }],
  Urban: [{
    species: `${P.Gengar}-var1`
  }, {
    species: `${P.Chimecho}-var1`
  }],
  Rainforest: [{
    species: `${P.Scizor}-var1`
  }, {
    species: `${P.Exeggutor}-var2`
  }],
  Oceanic: [{
    species: `${P.Relicanth}-var1`
  }, {
    species: `${P.Seaking}-var1`
  }]
}

// Additional T5 raids
const bossConstraints = {
  // [`${P.Deoxys_Attack}-var1`]: captureDeoxys,
  // [`${P.Deoxys_Defense}-var1`]: captureDeoxys,
  // [`${P.Deoxys_Speed}-var1`]: captureDeoxys,
  [`${P.Latias}-var1`]: captureLatias,
  [`${P.Latios}-var1`]: captureLatios,
}

function captureLatias(args: PokemonQuestArgs) {
  if (!args.hiddenItemsFound.includes(RED_ORB)) {
    return {
      html: 'Missing something of a ruby hue'
    }
  }
  return undefined
}

function captureLatios(args: PokemonQuestArgs) {
  if (!args.hiddenItemsFound.includes(BLUE_ORB)) {
    return {
      html: 'Missing something of a sapphire tint'
    }
  }
  return undefined
}

const getRaidBoss = (rating: number, location: Location, charms: string[], questArgs: PokemonQuestArgs): RaidBoss => {
  const allBosses = [...bosses[rating]]
  const johto = charms.includes(CATCH_CHARM_RBY)
  const hoenn = charms.includes(CATCH_CHARM_GSC)
  if (rating >= 1 && rating <= 3 && johto) {
    allBosses.push(...regionBoss[location.region])
  }
  if (rating === 3 || rating === 4) {
    allBosses.push(...forecastBoss[location.forecast])
  }
  if (rating >= 3 && rating <= 4 && hoenn) {
    allBosses.push(...terrainBoss[location.terrain])
  }
  if (rating === 5) {
    for (const [species, checker] of Object.entries(bossConstraints)) {
      if (!checker(questArgs)) {
        allBosses.push({
          species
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

  // Check the last time for the host
  const cooldown = 1000 * 60 * 60 * 24 * rating // Once per (day * rating)

  const hostDoc = await db.collection('users').doc(host).get()
  const hostData = hostDoc.data() as UserDoc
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

  // Give raid pass
  await db.runTransaction(async transaction => {
    // Raid pass
    const ref = db.collection('users').doc(host)
    const user = await transaction.get(ref)

    const {items} = user.data()
    const hasWishingPieces = Number.isInteger(items.wishingpiece) && items.wishingpiece >= rating
    // Check against a `lastRaidDate` field to prevent someone from
    // creating too many raids at the same time
    if (user.data().lastRaidDate) {
      const timeDiff = Date.now() - user.data().lastRaidDate
      const minutes = Math.ceil((cooldown - timeDiff) / 1000 / 60) // Seconds -> minutes
      const minCooldown = 1000 * 60 * 60 * 2 // 2 hours
      const minMinutes = Math.ceil((minCooldown - timeDiff) / 1000 / 60) // Seconds -> minutes
      if (timeDiff < cooldown && !hasWishingPieces) {
        throw new functions.https.HttpsError('failed-precondition', 
          `You've been raiding too much. Try again later: ${minutes} minutes difference.`)
      } else if (timeDiff < minCooldown) {
        throw new functions.https.HttpsError('failed-precondition', 
          `You've been raiding far too much. Try again later: ${minMinutes} minutes difference.`)
      } else if (timeDiff < cooldown && hasWishingPieces) {
        // Wishing piece deduction behavior
        items.wishingpiece -= rating
      } // Else we are in the cooldown period
    }

    // if (items.raidpass && items.raidpass > 10) {
    //   items.raidpass++
    // } else if (items.raidpass) {
    //   items.raidpass = Math.min(items.raidpass + 1, 10)
    // } else {
    //   items.raidpass = 1
    // }
    const lastRaidDate = Date.now()
    await transaction.update(ref, {items, lastRaidDate})
  })

  const raidId = await db.collection('raids').add(entry)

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
  const doc = await db.collection('raids').doc(raidId).get()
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

  const ref = db.collection('users').doc(userId)
  let user
  // Check user wishing pieces and update
  await db.runTransaction(async transaction => {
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
  })

  // Reselect boss
  const {boss, locationWeather} = raid
  // Get player current location
  const hostData = user.data() as UserDoc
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
  }

  const newboss = (() => {
    let nextBoss: RaidBoss = {
      species: boss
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
  await db.collection('raids').doc(raidId).update({
    boss: newboss.species,
    players: raid.players,
    timestampLastUpdated: FieldValue.serverTimestamp()
  })

  if (raid.isPublic) {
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
  const user = userDoc.data() as UserDoc

  if (bossConstraints[raid.boss]) {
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
    }
    const notEligible = bossConstraints[raid.boss](questArgs)
    if (notEligible) {
      throw new functions.https.HttpsError('failed-precondition',
        `Not eligible to join this raid: ${notEligible.html}`)
    }
  }

  const raidPrice = Math.ceil(raid.rating / 2)
  if (species === 'null' && raid.players[userId]) {
    // Leave room
    delete raid.players[userId]
    const playerList = Object.keys(raid.players)
    if (userId !== raid.host) {
      // Return raid passes if you are not hosting
      await db.runTransaction(async transaction => {
        // Raid pass
        const ref = db.collection('users').doc(userId)
        const user = await transaction.get(ref)
        const {items} = user.data()
        if (items.raidpass) {
          items.raidpass += raidPrice
        } else {
          items.raidpass = raidPrice
        }
        await transaction.update(ref, {items})
      })
    }
    await db.collection('raids').doc(raidId).update({
      'players': raid.players,
      playerList,
      timestampLastUpdated: FieldValue.serverTimestamp()
    })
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
      const {items, ldap, currentBadges} = userDoc.data()

      // Check items
      if (item) {
        if (!items[item] || !ITEMS[item] || items[item] <= 0)
        throw new functions.https.HttpsError('failed-precondition',
          `You don't have the item ${item}`)
      }

      const speciesToJoin = (() => {
        if (species === 'first') {
          // Join raid quickly
          return currentBadges[0]
        } else {
          // User selected a real Pokemon, do checks
          if (!currentBadges.includes(species)) {
            throw new functions.https.HttpsError('not-found',
              `You do not have that Pokemon ${species}`)
          }

          if (violatesSpeciesClause(raid, userId, species)) {
            throw new functions.https.HttpsError('failed-precondition',
              `You cannot select species ${species} for this raid (Species Clause)`)
          }
          return species
        }
      })()

      if (userId !== raid.host && !(userId in raid.players)) {
        if (!('raidpass' in items)) {
          // This player has not even conceived of raid passes yet
          // Allow them to participate with backwards compat
          items.raidpass = 5 - raidPrice // Give them some to start with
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

      await transaction.update(userDoc.ref, {items})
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

async function matchup(players: string[], heldItems: string[], opponent: string, rating: number, weather: WeatherType): Promise<ExecuteLog> {

  const playerPokemon = players.map((id, index) => {
    const data = {...Pkmn.get(id)} as PokemonDoc
    const pkmn: Pokemon = {...data,
      badge: id,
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
      moveSecondary: (data.moveSupport ? data.moveSupport.map(m => Movepool[m]) : undefined),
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
  const opponentPokemon = {
    ...Pkmn.get(opponent),
    badge: opponent,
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
    moveSecondary: (data.moveSupport ? data.moveSupport.map(m => Movepool[m]) : undefined),
    heldItem: Inventory.lum, // Hold Lum Berry
    heldItemKey: 'lum',
    heldItemConsumed: false,
    heldItemTotallyConsumed: false,
    moves: {lastMove: ''},
    statBuffs: {
      attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
    },
  }

  // Buff Raid Boss
  switch (rating) {
    case 1: {
      opponentPokemon.totalHp *= 6.5
      opponentPokemon.currentHp *= 6.5
      opponentPokemon.attack *= 3.25
      opponentPokemon.spAttack *= 3.25
      opponentPokemon.defense *= 3.5
      opponentPokemon.spDefense *= 3.5
      opponentPokemon.speed *= 2
      break;
    }
    case 2: {
      opponentPokemon.totalHp *= 10
      opponentPokemon.currentHp *= 10
      opponentPokemon.attack *= 3.75
      opponentPokemon.spAttack *= 3.75
      opponentPokemon.defense *= 4.25
      opponentPokemon.spDefense *= 4.25
      opponentPokemon.speed *= 2.25
      break;
    }
    case 3: {
      opponentPokemon.totalHp *= 13
      opponentPokemon.currentHp *= 13
      opponentPokemon.attack *= 3.75
      opponentPokemon.spAttack *= 3.75
      opponentPokemon.defense *= 4.25
      opponentPokemon.spDefense *= 4.25
      opponentPokemon.speed *= 2.5
      break;
    }
    case 4: {
      opponentPokemon.totalHp *= 16
      opponentPokemon.currentHp *= 16
      opponentPokemon.attack *= 4
      opponentPokemon.spAttack *= 4
      opponentPokemon.defense *= 4.75
      opponentPokemon.spDefense *= 4.75
      opponentPokemon.speed *= 2.75
      break;
    }
    case 5: {
      opponentPokemon.totalHp *= 19
      opponentPokemon.currentHp *= 19
      opponentPokemon.attack *= 4
      opponentPokemon.spAttack *= 4
      opponentPokemon.defense *= 5.5
      opponentPokemon.spDefense *= 5.5
      opponentPokemon.speed *= 3
      break;
    }
    case 6: {
      opponentPokemon.totalHp *= 22.5
      opponentPokemon.currentHp *= 22.5
      opponentPokemon.attack *= 4
      opponentPokemon.spAttack *= 4
      opponentPokemon.defense *= 6
      opponentPokemon.spDefense *= 6
      opponentPokemon.speed *= 3
      break;
    }
  }

  const options: BattleOptions = {
    opponentMoves: (() => {
      if (rating <= 2) return 2
      if (rating <= 4) return 2
      if (rating === 5) return 3
      return 4
    })(),
    victoryMsg: `The ${opponentPokemon.species} was defeated! It reverted to normal size!`,
    moveLogic: (turn, inTurn) => {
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
    targetingLogic: (turn, targets) => {
      if (turn === 0) {
        // Default on first turn
        return targets[0]
      }
      // Otherwise choose a random target
      return randomItem(targets)
    }
  }
  return execute(playerPokemon, [opponentPokemon], options, weather)
}

// [star count]: ['prize 1', 'prize 2']
const potentialPrizes = [
  ['pokeball'],
  /* 1-Star */
  [...PRIZES_BALLS_C, ...PRIZES_TREASURE, ...PRIZES_RAIDS_1],
  /* 2-Star */
  [...PRIZES_TYPE_ITEMS_A, ...PRIZES_TYPE_ITEMS_B, ...PRIZES_TREASURE, ...PRIZES_RAIDS_1],
  /* 3-Star */
  [...PRIZES_TYPE_GSC_BERRY, ...PRIZES_TYPE_GSC_BERRY_B, ...PRIZES_TREASURE,
    ...PRIZES_TRS_RB, ...PRIZES_RAIDS_2],
  /* 4-Star */
  [...PRIZES_TYPE_GSC_HOLD, ...PRIZES_TYPE_GSC_BERRY_B,
    ...PRIZES_TRS_RB, ...PRIZES_TRS_GS,
    ...PRIZES_RAIDS_2],
  /* 5-Star */
  [...PRIZES_TYPE_RSE_BERRY,
    ...PRIZES_TRS_RB, ...PRIZES_TRS_GS, ...PRIZES_TRS_RSE,
    ...PRIZES_RAIDS_2
  ],
  /* 6-Star */
  [...PRIZES_TYPE_GSC_BERRY_B,
    ...PRIZES_TRS_RB, ...PRIZES_TRS_GS, ...PRIZES_TRS_RSE,
    ...PRIZES_RAIDS_2
  ],
]

function prizesPromise(raidId: string, raid: DbRaid, prizesMap: any, userId: string) {
  // Do we do one prize per person? Do we add more based on difficulty?
  // Make prizes change for each person
  return db.runTransaction(async transaction => {
    const user = await transaction.get(db.collection('users').doc(userId))
    if (!user.exists) return Promise.resolve()
    const {currentBadges, items} = user.data() as UserDoc
    let {raidRecord} = user.data() as UserDoc
    // Get prizes
    const amuletMult = raid.players[userId].item === 'amuletcoin' ? 2 : 1
    const numPrizes = Math.max(raid.rating - 3, 1) * amuletMult
    prizesMap[userId] = []
    for (let i = 0; i < numPrizes; i++) {
      const prize = randomItem(potentialPrizes[raid.rating]) || 'pokeball'
      prizesMap[userId].push(prize)
      if (items[prize] && items[prize] > 0) {
        items[prize]++
      } else {
        items[prize] = 1
      }
    }
    if (raidRecord) {
      raidRecord[1]++
    } else {
      raidRecord = [0, 1, 0, 0]
    }
    console.log('Player', userId, 'gets', prizesMap[userId], raidId, raid.rating)
    // Player then captures the Pokemon
    currentBadges.push(raid.boss)
    await transaction.update(user.ref, { currentBadges, items, raidRecord })
    return user.id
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
    await allSettled(raid.playerList.map(async (userId) => {
      return await db.runTransaction(async transaction => {
        const doc = await transaction.get(db.collection('users').doc(userId))
        const {items} = doc.data() as UserDoc
        const raidPrice = Math.ceil(raid.rating / 2)
        items.raidpass += raidPrice
        await transaction.update(doc.ref, {items})
      })
    }))
    throw new functions.https.HttpsError('failed-precondition',
      'This raid has expired')
  }

  // Wait >15 sec after creation
  if (timestamp.toMillis() > Date.now() - 1000 * 15) {
    throw new functions.https.HttpsError('failed-precondition',
      'This raid is still forming. Give it some time.')
  }

  // Wait >5s after last update
  if (timestampUpdated.toMillis() > Date.now() - 1000 * 5) {
    throw new functions.https.HttpsError('failed-precondition',
      'Players are still preparing. Give them a second.')
  }

  Object.values(raid.players).forEach(player => {
    if (!player.ready && !override) {
      throw new functions.https.HttpsError('failed-precondition',
        'Not everyone is ready yet. Do you want to start anyway?')
    }
  })

  if (Object.values(raid.players).length === 0) {
    throw new functions.https.HttpsError('not-found',
      'You cannot start a raid without any Pokemon!')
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
      await transaction.update(doc.ref, {state: IN_PROGRESS})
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

  const weather = raid.locationWeather

  // Run the battle
  console.log(`${raidId} - Preconditions complete`)
  const result = await matchup(players, playerItems, raid.boss, raid.rating, weather)
  console.log(`${raidId} - Match complete`)

  // Mark as completed to prevent repeatedly running raid past this point
  try {
    await db.runTransaction(async transaction => {
      const doc = await transaction.get(db.collection('raids').doc(raidId))
      const raid = doc.data() as DbRaid
      if (raid.state === COMPLETED) {
        throw new functions.https.HttpsError('invalid-argument',
          'This raid already completed. It cannot be completed again')
      }
      if (raid.state !== IN_PROGRESS) {
        throw new functions.https.HttpsError('invalid-argument',
          'How did you get to this point? I am very confused.')
      }
      await transaction.update(doc.ref, {state: COMPLETED})
    })
  } catch (e) {
    await doc.ref.update({ state: CREATED })
    throw new functions.https.HttpsError('unavailable',
      'Cannot mark raid as nearly completed for some reason. ' +
        'You can start the battle from the start: ' + e)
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
        const user = await transaction.get(db.collection('users').doc(userId))
        if (!user.exists) return Promise.resolve()
        const {items} = user.data()
        items[item]--
        await transaction.update(user.ref, { items })
      }))
    })
  }
  try {
    await Promise.all(itemConsumePromises)
  } catch (e) {
    await doc.ref.update({ state: CREATED })
    throw new functions.https.HttpsError('data-loss',
      'Player documents are unavailable to manage item removal. ' +
      'You can start the battle from the beginning: ' + e)
  }
  console.log(`${raidId} - Item consumption complete`)

  // Update adventure logs
  const adventureLogUpdates = playerIds.map(async (userId) => {
    const adventureLog = await db.collection('users').doc(userId)
      .collection('adventureLog')
      .doc('raids')
      .get()
    if (adventureLog.exists) {
      const loggedRaid = {
        id: doc.id,
        time: raid.timestampLastUpdated,
        boss: raid.boss,
        rating: raid.rating,
        result: raid.result,
        host: raid.host
      }
      const {raids} = adventureLog.data()
      raids.push(loggedRaid)
      console.info('Pushing raid to userId', raids)
      await adventureLog.ref.update({raids})
    } else {
      const loggedRaid = {
        id: doc.id,
        time: raid.timestampLastUpdated,
        boss: raid.boss,
        rating: raid.rating,
        result: raid.result,
        host: raid.host
      }
      await adventureLog.ref.set({
        raids: [loggedRaid]
      })
    }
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

    const user = await transaction.get(db.collection('users').doc(userId))
    if (!user.exists) return Promise.resolve()
    const {currentBadges, items} = user.data() as UserDoc
    let {raidRecord} = user.data() as UserDoc
    // Get prizes
    prizesToAllocate.forEach(prize => {
      if (items[prize] && items[prize] > 0) {
        items[prize]++
      } else {
        items[prize] = 1
      }
    })
    if (raidRecord) {
      raidRecord[1]++
    } else {
      raidRecord = [0, 1, 0, 0]
    }
    console.log('Player', userId, 'claims', prizesToAllocate, raidId)
    // Player then captures the Pokemon
    currentBadges.push(boss)
    await transaction.update(user.ref, { currentBadges, items })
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

exports.raid_list = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  // Do a list query with the smallest number of document reads
  const raids = []
  // A list of raids that have not finished
  const unfinishedDocs = await db.collection('raids')
    .where('state', '==', CREATED)
    .where('playerList', 'array-contains', userId)
    .where('timestamp', '>', new Date(Date.now() - EXPIRY_TIME))
    .limit(5)
    .get()
  unfinishedDocs.docs.forEach(doc => {
    const {boss, rating} = doc.data() as DbRaid
    raids.push({
      id: doc.id,
      boss,
      rating,
      reason: 'Not started'
    })
  })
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
  const adventureLog = await db.collection('users')
    .doc(userId)
    .collection('adventureLog')
    .doc('raids')
    .get()

  if (adventureLog.exists) {
    return adventureLog.data().raids
  }

  const raids = []
  const userParticipant = await db.collection('raids')
    .where('playerList', 'array-contains', userId)
    .where('state', '==', COMPLETED)
    .get()
  userParticipant.docs.forEach(doc => {
    const raid = doc.data() as DbRaid
    raids.push({
      id: doc.id,
      time: raid.timestampLastUpdated,
      boss: raid.boss,
      rating: raid.rating,
      result: raid.result,
      host: raid.host
    })
  })

  await adventureLog.ref.set({raids})
  return raids
}

exports.raid_history = functions.https.onCall(async (_, context) => {
  const userId = context.auth.uid
  const raids = await getAdventureLog(userId)
  const raidsWon = raids.filter(raid => raid.result === 1).length
  const raidsLost = raids.filter(raid => raid.result === 2).length
  const raidsTie = raids.filter(raid => raid.result === 3).length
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
export const raid_public_remove = functions.pubsub.schedule('0 1 */7 * *').onRun(async _ => {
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
