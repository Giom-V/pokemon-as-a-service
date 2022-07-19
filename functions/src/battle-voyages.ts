import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { salamander } from './salamander'
import { Users } from './db-types'
import { F } from '../../shared/src/server-types'
import { Doc, Voyages, State } from '../../shared/src/voyages'
import { toRequirements } from './users'
import { getLocation } from './location'
import { SHINY_CHARM } from '../../shared/src/quests'

const db = salamander(admin.firestore())

export const voyage_create = functions.https.onCall(async (data: F.VoyageCreate.Req, context): Promise<F.VoyageCreate.Res> => {
  const {uid} = context.auth!
  return await db.runTransaction(async t => {
    const userRef = db.collection('users').doc(uid)
    const userDoc = await t.get<Users.Doc>(userRef._raw)
    const user = userDoc.data()
    // 1. Verify the user can create this voyage.
    const selectedVoyage = Voyages[data.voyage]
    const location = await getLocation(user.location)
    const requirements = await toRequirements(user, location)
    // First verify primary condition
    // TODO

    // Now verify specific hints
    for (const hint of selectedVoyage.unlocked.hints) {
      if (!hint.completed(requirements)) {
        throw new functions.https.HttpsError('failed-precondition', hint.msg)
      }
    }

    // 2. Construct voyage object.
    const voyage: Doc = {
      vid: data.voyage,
      host: uid,
      shinyCharm: user.hiddenItemsFound.includes(SHINY_CHARM),
      weather: location.forecast ?? 'Sunny',
      players: {
        [uid]: {
          ldap: user.ldap,
          species: '1#Yf_4', // TODO
          ready: false,
        }
      },
      playerList: [uid],
      legs: [], // Host must select legs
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

export const voyage_select = functions.https.onCall(async (data, context) => {})
export const voyage_start = functions.https.onCall(async (data, context) => {})
export const voyage_claim = functions.https.onCall(async (data, context) => {})
export const voyage_clear = functions.https.onCall(async (data, context) => {})