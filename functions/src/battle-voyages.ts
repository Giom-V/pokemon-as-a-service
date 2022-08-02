import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { salamander } from './salamander'
import { Users } from './db-types'
import { F } from '../../shared/src/server-types'
import { Doc, Voyages, State, Leg } from '../../shared/src/voyages'
import { toRequirements } from './users'
import { getLocation } from './location'
import { SHINY_CHARM } from '../../shared/src/quests'
import { getAllPokemon, inflate } from '../../shared/src/badge-inflate'
import { isAdmin } from './game-config'
import { hasItem, hasPokemonFuzzy } from './users.utils'
import { PokemonId } from '../../shared/src/pokemon/types'
import { Badge } from '../../shared/src/badge3'
import { ItemId } from '../../shared/src/type-item'
import { ITEMS } from '../../shared/src/items-list'

const db = salamander(admin.firestore())

export const voyage_create = functions.https.onCall(async (data: F.VoyageCreate.Req, context): Promise<F.VoyageCreate.Res> => {
  const {uid} = context.auth!
  if (!isAdmin(uid)) {
    throw new functions.https.HttpsError('permission-denied', 'Not ready yet.')
  }
  return await db.runTransaction(async t => {
    const userRef = db.collection('users').doc(uid)
    const userDoc = await t.get<Users.Doc>(userRef._raw)
    const user = userDoc.data()
    // 1. Verify the user can create this voyage.
    const selectedVoyage = Voyages[data.voyage]
    const location = await getLocation(user.location)
    const requirements = await toRequirements(user, location)
    // First verify primary condition
    if (!user.items['voyagepass']) {
      throw new functions.https.HttpsError('failed-precondition', 'Player requires the Voyage Pass')
    }

    // Now verify specific hints
    for (const hint of selectedVoyage.unlocked.hints) {
      if (!hint.completed(requirements)) {
        throw new functions.https.HttpsError('failed-precondition', hint.msg)
      }
    }

    // 2. Construct voyage object.
    let filterBadges = inflate(user.pokemon)!
    const voyage: Doc = {
      vid: data.voyage,
      host: uid,
      shinyCharm: user.hiddenItemsFound.includes(SHINY_CHARM),
      weather: location.forecast ?? 'Sunny',
      players: {
        [uid]: {
          ldap: user.ldap,
          species: filterBadges[0],
          ready: false,
        }
      },
      playerList: [uid],
      legs: [Leg.ITEM, Leg.ITEM, Leg.ITEM], // Host must select legs
      created: Date.now(),
      state: State.CREATED,
      prizes: [], // None yet
    }

    const doc = await db.collection('voyages').add<Doc>(voyage)

    return {
      voyage: data.voyage,
      docId: doc.id,
    }
  })
})

/**
 * Asserts all properties of a raid within a DB transaction or throws
 * @param raid The raid the user is trying to join
 * @param user The user who is trying to join the raid
 */
export async function voyageSelectPreconditionCheck(voyage: Doc, user: Users.Doc, userId: string, species: PokemonId | 'null' | 'first') {
  if (voyage.state != State.CREATED) {
    throw new Error('Cannot join this voyage')
  }

  if (species === 'null' && userId !== voyage.host) {
    if (voyage.players![userId] === undefined || !voyage.playerList.includes(userId)) {
      throw new Error('You are not in this raid. Sorry.')
    }
  }

  if (species === 'null') {
    return {state: 'LEAVE'}
  }

  // TODO
  // if (violatesRoomSize(raid, userId)) {
  //   throw new Error(`Precheck: The raid cannot handle any more players`)
  // }

  const speciesToJoin: PokemonId = (() => {
    if (species === 'first') {
      let filterBadges = Object.keys(user.pokemon) as PokemonId[]
      // Join raid quickly
      const buddy = (() => {
        for (const b of filterBadges) {
          const badge = new Badge(b)
          if (badge.defaultTags?.includes('BUDDY')) {
            return b
          }
        }
        return undefined
      })()
      if (buddy && filterBadges.includes(buddy)) return buddy
      return filterBadges[0]
    } else {
      // User selected a real Pokémon, do checks
      if (!hasPokemonFuzzy(user, species)) {
        throw new Error(`You do not have that Pokémon ${species}`)
      }

      // TODO
      // if (violatesSpeciesClause(voyage, userId, species)) {
      //   throw new Error(`You cannot select species ${species} for this raid (Species Clause)`)
      // }
      return species
    }
  })()

  return {state: 'JOIN', speciesToJoin}
}

export const voyage_select = functions.https.onCall(async (data: F.VoyageSelect.Req, context): Promise<F.VoyageSelect.Res> => {
  const {uid} = context.auth!
  if (!isAdmin(uid)) {
    throw new functions.https.HttpsError('permission-denied', 'Not ready yet.')
  }

  return await db.runTransaction(async t => {
    const ref = db.collection('users').doc(uid)
    const userDoc = await t.get<Users.Doc>(ref._raw)
    const user = userDoc.data()

    const species: PokemonId | 'null' | 'first' = (() => {
      if (data.species === 'null' || data.species === 'first') {
        return data.species
      }
      return new Badge(data.species).toString()
    })()
    
    const voyageDoc = await t.get<Doc>(db.collection('voyages').doc(data.voyageId)._raw)
    const voyage = voyageDoc.data()
    // Verify user can join this voyage.
    // 1. Verify the user can create this voyage.
    const selectedVoyage = Voyages[voyage.vid]
    const location = await getLocation(user.location)
    const requirements = await toRequirements(user, location)
    // First verify primary condition
    if (!user.items['voyagepass']) {
      throw new functions.https.HttpsError('failed-precondition', 'Player requires the Voyage Pass')
    }

    // Now verify specific hints
    for (const hint of selectedVoyage.unlocked.hints) {
      if (!hint.completed(requirements)) {
        throw new functions.https.HttpsError('failed-precondition', hint.msg)
      }
    }

    try {
      const res = await voyageSelectPreconditionCheck(voyage, user, uid, species)
      if (res.state === 'LEAVE') {
        // Leave room
        delete voyage.players![uid]
        const playerList = Object.keys(voyage.players!)

        t.update(voyageDoc.ref, {
          'players': voyage.players,
          playerList,
          timestampLastUpdated: Date.now()
        })

        if (voyage.players![uid]) {
          return 'ok'
        } else {
          return 'you are not in this raid but ok'
        }
      } else if (res.state === 'JOIN') {
        // Check room size in transaction
        const playerList = Object.keys(voyage.players!)
        voyage.playerList = playerList

        // if (violatesRoomSize(raid, userId)) {
          // if (raid.isPublic) {
            // At this point we should remove from the public list
            // await closeRaid(raidId)
          // }
          // throw new functions.https.HttpsError('failed-precondition',
            // `The raid cannot handle any more players`)
        // }
        voyage.players![uid] = {
          species: res.speciesToJoin!,
          ready: data.ready, ldap: user.ldap,
        }

        let {raidActive} = user
        if (!raidActive) {
          raidActive = {}
        }
        // raidActive[raidId] = {
        //   boss: raid.boss as BadgeId,
        //   rating: raid.rating,
        //   reason: 'Joined this raid',
        // }

        t.update(userDoc.ref, {items: user.items, raidActive})
        t.update(voyageDoc.ref, {
          'players': voyage.players,
          playerList: Object.keys(voyage.players!),
          timestampLastUpdated: Date.now(),
        })

        return voyage.players![uid]
      }
      throw new functions.https.HttpsError('not-found', `Got invalid state ${res.state}`)
    } catch (e) {
      throw new functions.https.HttpsError('failed-precondition', e)
    }
  })
})

export const voyage_path = functions.https.onCall(async (data: F.VoyagePath.Req, context): Promise<F.VoyagePath.Res> => {
  const {uid} = context.auth!
  if (!isAdmin(uid)) {
    throw new functions.https.HttpsError('permission-denied', 'Not ready yet.')
  }

  return await db.runTransaction(async t => { 
    const voyageDoc = await t.get<Doc>(db.collection('voyages').doc(data.voyageId)._raw)
    const voyage = voyageDoc.data()

    if (voyage.host !== uid) {
      throw new functions.https.HttpsError('permission-denied', 'You cannot do this.')
    }

    if (data.legs.length !== 3) {
      throw new functions.https.HttpsError('out-of-range', `Incorrect legs: ${data.legs.length}`)
    }

    t.update(voyageDoc.ref, {
      legs: data.legs
    })

    return {
      legs: data.legs
    }
  })
})

export const voyage_start = functions.https.onCall(async (data, context) => {})
export const voyage_claim = functions.https.onCall(async (data, context) => {})
export const voyage_clear = functions.https.onCall(async (data, context) => {})