import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { salamander } from './salamander'
import { BadgeId } from '../../shared/src/pokemon/types';
import * as B2 from '../../shared/src/badge2'
import * as B3 from '../../shared/src/badge3'
import { Users } from './db-types';
import { hasPokemon } from './users.utils';
import { get } from '../../shared/src/pokemon';

const db = salamander(admin.firestore())
const FieldValue = admin.firestore.FieldValue;

interface BankListParams {
  /**
   * Specifies a particular filter for the response. Right now this is not
   * implemented.
   */
  tag?: string
  /**
   * A temporary flag to indicate whether to show the old or new badge strings.
   * This is only a field for output, not internal representation.
   */
  tmp_display_fmt: 'V1' | 'V2'
}

type BankStructure = {
  [badge in BadgeId]?: number;
};
type BankOperation = [BadgeId, number]

function isV1Format(badgeId: string) {
  if (badgeId.startsWith('potw')) {
    // Need to convert
    return true
  }
  return false
}

function badge2To3(badge: B2.Badge): B3.Badge {
  return new B3.Badge(B3.Pokemon(badge.id, {
    affectionate: false,
    gender: badge.gender,
    location: 'US-MTV', // Shrug for now
    pokeball: 'pokeball',
    shiny: badge.shiny,
    form: badge.form,
    variant: badge.variant,
  }))
}

/**
 * Basic LIST/GET operation for system cold storage.
 */
export const bank_list = functions.https.onCall(async (data: BankListParams, context) => {
  const userId = context.auth!.uid
  // Go to /users/<user-id>/archive/pokemon
  const playerCollection = await db.collection('users')
    .doc(userId)
    .collection('archive')
    .doc('pokemon')
    .get<BankStructure>()
  if (!playerCollection.exists) {
    return {
      pokemon: {},
      notices: ['Your collection is empty.']
    }
  }
  const pokemon = playerCollection.data()
  const output = (() => {
    if (data?.tmp_display_fmt === 'V1') {
      // Convert everything
      const legacyArr: string[] = []
      Object.entries(pokemon).forEach(([key, count]) => {
        const legacyBadge = new B3.Badge(key).toLegacyString()
        for (let i = 0; i < count; i++) {
          legacyArr.push(legacyBadge)
        }
      })
      return {
        legacy: legacyArr,
      }
    } else {
      return pokemon
    }
  })()

  return {
    pokemon: output,
    notices: ['This function is still in-progress.']
  }
})

interface BankIOParams {
  operations: BankOperation[]
}

/**
 * Write Pokemon into cold storage.
 */
export const bank_deposit = functions.https.onCall(async (data: BankIOParams, context) => {
  const userId = context.auth!.uid
  const notices: string[] = []
  await db.runTransaction(async t => {
    const userDb = db.collection('users').doc(userId)
    const archiveDb = db.collection('users')
      .doc(userId)
      .collection('archive')
      .doc('pokemon')
    const userDoc = await t.get<Users.Doc>(userDb._raw)
    const archiveDoc = await t.get<BankStructure>(archiveDb._raw)
    const user = userDoc.data()
    const archive = archiveDoc.data() || {}
    if (!Array.isArray(data.operations)) {
      throw new functions.https.HttpsError('failed-precondition',
        'data.operations needs to be an arrray')
    }
    for (const [badge, count] of data.operations) {
      const checkArr = Array(count).fill(badge)
      if (get(badge) === undefined) {
        notices.push(`${badge} is not a valid badge`)
        continue;
      }
      try {
        hasPokemon(user, checkArr)
      } catch (e) {
        notices.push(`User does not have ${count} ${badge}`)
        continue;
      }
      if (count <= 0) {
        notices.push(`Cannot deposit ${count} ${badge}`)
        continue;
      }
      const badge3 = badge2To3(new B2.Badge(badge))
      const bstr = badge3.toString()
      if (bstr in archive) {
        archive[bstr]! += count
      } else {
        archive[bstr] = count
      }
      notices.push(`Deposited ${badge} as ${bstr}`)
    }
    if (!archiveDoc.exists) {
      archiveDoc.ref.set(archive)
    } else {
      archiveDoc.ref.update(archive)
    }
    // TODO: Update currentBadges too
    // Right now we are intentionally not updating the Pokemon locally
    // This will happen later, but we want to be very sure things do not
    // break.
    // These docs will be wiped out before the rest of the implementation.
  })
  return {
    notices,
  }
})

/**
 * Remove Pokemon into cold storage.
 */
 export const bank_withdraw = functions.https.onCall(async (data: BankIOParams, context) => {
  const userId = context.auth!.uid
  const notices: string[] = []
  await db.runTransaction(async t => {
    const userDb = db.collection('users').doc(userId)
    const archiveDb = db.collection('users')
      .doc(userId)
      .collection('archive')
      .doc('pokemon')
    const userDoc = await t.get<Users.Doc>(userDb._raw)
    const archiveDoc = await t.get<BankStructure>(archiveDb._raw)
    const user = userDoc.data()
    if (!archiveDoc.exists) {
      throw new functions.https.HttpsError('failed-precondition',
        'You cannot withdraw from a non-existent archive')
    }
    const archive = archiveDoc.data()
    if (!Array.isArray(data.operations)) {
      throw new functions.https.HttpsError('failed-precondition',
        'data.operations needs to be an arrray')
    }
    for (const [badge, count] of data.operations) {
      const lookup = new B3.Badge(badge).toLegacyString()
      if (get(lookup) === undefined) {
        notices.push(`${badge}/${lookup} is not a valid badge`)
        continue;
      }
      if (archive[badge] === undefined || archive[badge]! < count) {
        notices.push(`User does not have ${count} ${badge}`)
        continue;
      }
      if (count <= 0) {
        notices.push(`Cannot withdraw ${count} ${badge}`)
        continue;
      }
      archive[badge]! -= count
      // const badge3 = badge2To3(new B2.Badge(badge))
      notices.push(`Withdrew ${badge} as ${badge}`)
    }
    archiveDoc.ref.update(archive)
    // TODO: Update currentBadges too
    // Right now we are intentionally not updating the Pokemon locally
    // This will happen later, but we want to be very sure things do not
    // break.
  })
  return {
    notices,
  }
})
