import * as functions from 'firebase-functions/v1'
import * as admin from 'firebase-admin'
import { salamander } from '@fleker/salamander'
import {rank} from '../../shared/src/purification'
import {Badge} from '../../shared/src/badge3'
import {get} from '../../shared/src/pokemon'
import {F, Chamber, PurificationChamber} from '../../shared/src/server-types'
import {getNextPlotCost, randomVariant} from '../../shared/src/farming'
import { hasItem, hasPokemon, addPokemon, removePokemon } from './users.utils'
import { Users } from './db-types'

const db = salamander(admin.firestore())
const FieldValue = admin.firestore.FieldValue

const rankHours = [
  120, // Rank of 0
  108,
  96,
  80,
  72,
  64,
  56,
  48,
  40,
  32,
  24, // Rank of 10 means purification in 24 hours from now
]

function calcTimestampReady(chamber: Chamber) {
  const now = Date.now()
  const chamberRank = rank(chamber)
  if (chamberRank === 0) {
    // One year
    return now + 1000 * 60 * 60 * 24 * 365
  }
  return now + (rankHours[chamberRank] * 1000 * 60 * 60)
}

export const purification_update = functions.https.onCall(async (data: F.PurificationUpdate.Req, context): Promise<F.PurificationUpdate.Req> => {
  // Check if it's a set or remove
  const userId = context.auth!.uid
  const chamberRef = db.collection('purification').doc(userId)
  const userRef = db.collection('users').doc(userId)

  const isSet = data.setOrRemove
  let purified;

  return await db.runTransaction(async t => {
    const userDoc = await t.get(userRef)
    const user = userDoc.data() as Users.Doc

    const chamberDoc = await t.get(chamberRef)
    let purification
    if (!chamberDoc.exists) {
      console.log('chamber doc does not exist. it must be created.')
      await db.collection('purification').doc(userId).set({
        chambers: [],
      })
      purification = {
        chambers: [],
      }
    }
    purification = chamberDoc.data() as PurificationChamber
    // Check you have that chamber available
    if (user.purificationChambers === undefined || user.purificationChambers === 0) {
      throw new functions.https.HttpsError('failed-precondition',
        'Cannot access chamber features'
      )
    }
    if (user.purificationChambers < data.chamberIndex || data.chamberIndex < 0) {
      throw new functions.https.HttpsError('failed-precondition',
        'Cannot access invalid chamber index'
      )
    }

    if (data.index !== undefined) {
      if (isNaN(data.index) || data.index < 0 || data.index > 5) {
        throw new functions.https.HttpsError('failed-precondition',
          'Cannot access invalid chamber index'
        )
      }
    }

    // Check you have that Pokemon available
    if (data.species !== undefined && !hasPokemon(user, data.species)) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do not have Pokémon ${data.species}`
      ) 
    }

    if (data.center !== undefined && !hasPokemon(user, data.center)) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do not have Pokémon ${data.center}`
      )
    }

    if (data.center === undefined && data.species === undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do must provide one Pokémon`
      )
    }

    if (data.center !== undefined && data.species !== undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do must provide one Pokémon`
      )
    }

    console.log('pre-checks pass')

    console.log(`isSet: ${isSet}, center: ${data.center}, species: ${data.species}, index: ${data.index}`)
    if (isSet) {
      if (data.center !== undefined) {
        // You cannot place a non-shadow in the middle
        const badge = new Badge(data.center)
        if (!badge.isShadow) {
          throw new functions.https.HttpsError('failed-precondition',
            `You cannot purify a non-shadow Pokémon`
          ) 
        }
        if (purification.chambers[data.chamberIndex] === undefined) {
          purification.chambers[data.chamberIndex] = {
            species: [],
          }
        }
        if (purification.chambers[data.chamberIndex].species === undefined) {
          purification.chambers[data.chamberIndex].species = []
        }
        purification.chambers[data.chamberIndex].center = data.center
        console.log('Place', data.center, 'in center')
        t.update(chamberRef, {
          [`chambers.${data.chamberIndex}.center`]: data.center,
        })
      } else {
        if (data.index === undefined) {
          throw new functions.https.HttpsError('failed-precondition',
            'Cannot place a Pokémon without an index'
          )
        }
        // You cannot place a shadow Pokemon in the circle
        const badge = new Badge(data.species)
        if (badge.isShadow) {
          throw new functions.https.HttpsError('failed-precondition',
            `You cannot place a shadow Pokémon in the chamber`
          )
        }
        if (purification.chambers[data.chamberIndex] === undefined) {
          purification.chambers[data.chamberIndex] = {}
        }
        if (purification.chambers[data.chamberIndex].species === undefined) {
          purification.chambers[data.chamberIndex].species = []
        }
        purification.chambers[data.chamberIndex].species![data.index!] = data.species!
        console.log('Place', data.species, 'around the circle')
        t.update(chamberRef, {
          [`chambers.${data.chamberIndex}.species`]: purification.chambers[data.chamberIndex].species,
        })
      }
      // If set, recalculate pure time
      const ready = calcTimestampReady(purification.chambers[data.chamberIndex])
      t.update(chamberRef, {
        [`chambers.${data.chamberIndex}.timestampReady`]: ready,
      })
    } else {
      if (data.center !== undefined) {
        if (purification.chambers[data.chamberIndex].center !== data.center) {
          throw new functions.https.HttpsError('failed-precondition',
            `Wrong Pokémon in the center`
          )
        }
        // If remove, check if purified
        if (purification.chambers[data.chamberIndex].timestampReady === undefined || Date.now() < purification.chambers[data.chamberIndex].timestampReady!) {
          purification.chambers[data.chamberIndex].center = undefined
          t.update(chamberRef, {
            [`chambers.${data.chamberIndex}.center`]: null,
          })
        } else {
          // Purify!
          const center = new Badge(data.center)
          if (center.ribbons === undefined || center.ribbons.length === 0) {
            throw new functions.https.HttpsError('failed-precondition',
              `Cannot purify a non-shadow`
            )
          }
          // Purify Pokemon if needed (remove shadow mark, add purification mark)
          const shadowIndex = center.ribbons!.indexOf('💔')
          if (shadowIndex === -1) {
            throw new functions.https.HttpsError('failed-precondition',
              `Cannot purify a non-shadow`
            )
          }
          center.ribbons!.splice(shadowIndex, 1)
          center.ribbons!.push('😻')
          center.personality.affectionate = true
          // Give it a random variant
          removePokemon(user, new Badge(data.center))
          const db = get(center.toLegacyString())!
          center.personality.variant = randomVariant(db)
          addPokemon(user, center)
          purified = center.toString()
          // Increment purification count
          t.update(userRef, {
            pokemon: user.pokemon,
            purified: FieldValue.increment(1)
          })
          purification.chambers[data.chamberIndex].center = undefined
          t.update(chamberRef, {
            [`chambers.${data.chamberIndex}.center`]: null,
          })
        }
      } else {
        if (data.index === undefined) {
          throw new functions.https.HttpsError('failed-precondition',
            'Cannot place a Pokémon without an index'
          )
        }
        // Remove Pokemon from chamber
        purification.chambers[data.chamberIndex].species!.splice(data.index!, 1)

        const ready = calcTimestampReady(purification.chambers[data.chamberIndex])
        t.update(chamberRef, {
          [`chambers.${data.chamberIndex}.species`]: purification.chambers[data.chamberIndex].species,
          [`chambers.${data.chamberIndex}.timestampReady`]: ready,
        })
      }
    }
    return {
      chamberIndex: data.chamberIndex,
      chamber: purification.chambers[data.chamberIndex],
      warning: undefined,
      purified,
    }
  })
})

export const purification_purchase = functions.https.onCall(async (data: unknown, context): Promise<F.PurificationPurchase.Res> => {
  // 1. Check pokeballs
  const userId = context.auth!.uid
  const userRef = db.collection('users').doc(userId)
  const dbtx = await db.runTransaction(async t => {
    const userDoc = await t.get(userRef)
    const user = userDoc.data() as Users.Doc
    // Calculate price
    const cost = getNextPlotCost(user.purificationChambers)
    if (!hasItem(user, 'pokeball', cost)) {
      throw new functions.https.HttpsError('failed-precondition',
        `You need ${cost} Poké Balls`)
    }
    // 2. Make purchase
    const {items} = user
    let {purificationChambers} = user
    if (!purificationChambers) {
      purificationChambers = 0
    }
    // 3. Update data
    purificationChambers++
    items.pokeball! -= cost
    await t.update(userRef, { items, purificationChambers })
    return {purificationChambers, pokeballs: items.pokeball}
  })

  // Initialize the purification doc if appropriate
  const chamberRef = db.collection('purification').doc(userId)
  const chamberDoc = await chamberRef.get()
  if (!chamberDoc.exists) {
    await chamberRef.set({
      chambers: []
    })
  }

  return {
    pokeballs: dbtx.pokeballs,
    totalChambers: dbtx.purificationChambers
  }
})
