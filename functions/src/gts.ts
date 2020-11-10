import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { ItemEntry } from './items'
import { Badge, pokemonForms } from './badge'
import { UserDoc } from './db-types';
import { randomItem } from './utils';
import * as Pkmn from './pokemon'
import { tradeEvolutionsMap, ItemBasedFunction, trainerVerify, swap } from './gts.utils';
import { ITEMS } from './items-list';
import { ItemId, pokeball } from './type-item';
import { BadgeId } from './type-pokemon';
import * as P from './type-pokemon'
import { hasItem } from './users.utils';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;

interface GtsQueryEntry {
  id?: string
  lookingForId: string
  speciesId: string
  heldItem?: string
  lookingForItem?: string
  user: string
}

export interface GtsEntry {
  speciesId: BadgeId,
  heldItem?: ItemId,
  lookingForId: BadgeId,
  lookingForItem?: ItemId,
  timestampInitiated: FirebaseFirestore.Timestamp | FirebaseFirestore.FieldValue | number,
  timestampCompleted?: FirebaseFirestore.Timestamp | FirebaseFirestore.FieldValue | number,
  user: string,
  user2?: string,
  completed: boolean,
  stale: boolean,
  private: boolean
}

type GtsCache = {[id: string]: GtsQueryEntry}

const MAX_USER_TRADES = 4

const cacheRebuild = async () => {
  try {
    const querySnapshot = await db.collection('gts')
      .where('completed', '==', false)
      .where('stale', '==', false)
      .orderBy('timestampInitiated')
      .get()
    const entries: GtsCache = {}
    querySnapshot.docs.forEach(doc => {
      const {speciesId, lookingForId, heldItem, lookingForItem, user} = doc.data() as GtsEntry
      const entry = {
        speciesId,
        lookingForId,
        user
      } as GtsQueryEntry
      if (heldItem) {
        entry.heldItem = heldItem
      }
      if (lookingForItem) {
        entry.lookingForItem = lookingForItem
      }
      entries[doc.id] = entry
    })
    console.log('GTS cache rebuild')
    console.log('cache', JSON.stringify(entries).length, 'bytes')
    await db.collection('gts').doc('_cache').set(entries)
  } catch (e) {
    console.error(e)
    throw new Error(e)
  }
}

const cacheAdd = async (tradeId: string, entry: GtsQueryEntry) => {
  const cacheRef = db.collection('gts').doc('_cache')
  console.log(`GTS cache add ${tradeId}`)
  await cacheRef.update({
    [tradeId]: entry
  })
}

const cacheRemove = async (tradeId: string) => {
  const cacheRef = db.collection('gts').doc('_cache')
  console.log(`GTS cache remove ${tradeId}`)
  await cacheRef.update({
    [tradeId]: FieldValue.delete()
  })
}

exports.gts_query = functions.https.onCall(async (data, context) => {
  console.log('gts_query requested')
  const userId = context.auth.uid

  if (!userId) {
    throw new functions.https.HttpsError('not-found', 'Not found')
  }

  const queryEntries = []

  let querySnapshot

  console.log('db.collection requested')
  try {
    querySnapshot = await db.collection('gts').doc('_cache')
      .get()
    if (querySnapshot.empty) {
      throw new functions.https.HttpsError('not-found',
        'No GTS documents found')
    }
  } catch (e) {
    console.error(`Cannot complete Firebase query: ${e}`)
    throw new functions.https.HttpsError('unavailable',
      `Cannot complete Firebase query: ${e}`)
  }
  console.log('db.collection obtained')

  const entryMap = querySnapshot.data()
  // Convert map to array
  const entries = Object.entries(entryMap).map(([id, entry]) => {
    return {
      ...(entry as object),
      id,
    }
  }) as unknown as GtsQueryEntry[]

  for (let i = 0; i < entries.length; i++) {
    const data = entries[i] as GtsQueryEntry
    const badgeString = Badge.toSimpleString(data.speciesId)
    try {
      const noteworthy = (() => {
        if (tradeEvolutionsMap[badgeString]) {
          if (tradeEvolutionsMap[badgeString].valid(data.heldItem)) {
            if (typeof tradeEvolutionsMap[badgeString].name2 === 'string') {
              return tradeEvolutionsMap[badgeString].name2
            } else {
              return (tradeEvolutionsMap[badgeString].name2 as ItemBasedFunction)(data.heldItem)
            }
          }
          return false
        }
        return false
      })()
      queryEntries.push({
        id: data.id,
        species: Badge.toLabel(data.speciesId),
        speciesId: data.speciesId,
        lookingFor: Badge.toLabel(data.lookingForId),
        lookingForId: data.lookingForId,
        heldItem: data.heldItem,
        lookingForItem: data.lookingForItem,
        noteworthy,
        user: userId == data.user ? userId : undefined
      })
    } catch (e) {
      console.error(`Error generating datum: ${data.id} ${e}`)
      throw new functions.https.HttpsError('unavailable',
        `Error generating datum: ${data.id} ${e}`)
    }
  }
  return queryEntries
})

export async function getTradeHistory(userId) {
  // Either get from adventure log or populate from collection
  const userCollectionTrades = await db.collection('users')
    .doc(userId)
    .collection('adventureLog')
    .doc('gts')
    .get()

  if (userCollectionTrades.exists && userCollectionTrades.data().upToDate) {
    return {
      entriesCreated: userCollectionTrades.data().entriesCreated,
      entriesCompleted: userCollectionTrades.data().entriesCompleted,
    }
  }

  const entriesCreated = []
  const entriesCompleted = []

  const userCreated = await db.collection('gts')
    .where('user', '==', userId)
    .where('completed', '==', true)
    .orderBy('timestampInitiated')
    .limit(1000)
    .get()

  userCreated.forEach(doc => {
    const {species, speciesId, lookingFor, lookingForId, timestampInitiated, user2} = doc.data()
    entriesCreated.push({
      species: species ? species : '',
      speciesId: speciesId ? speciesId : '',
      lookingFor: lookingFor ? lookingFor : '',
      lookingForId: lookingForId ? lookingForId : '',
      timestampInitiated,
      user2,
      tradeId: doc.id
    })
  })

  // For compat
  const userIdCreated = await db.collection('gts')
  .where('userId', '==', userId)
  .where('completed', '==', true)
  .orderBy('timestampInitiated')
  .limit(1000)
  .get()

  userIdCreated.forEach(doc => {
    const {species, speciesId, lookingFor, lookingForId, timestampInitiated, user2} = doc.data()
    entriesCreated.push({
      species: species ? species : '',
      speciesId: speciesId ? speciesId : '',
      lookingFor: lookingFor ? lookingFor : '',
      lookingForId: lookingForId ? lookingForId : '',
      timestampInitiated,
      user2,
      tradeId: doc.id
    })
  })

  // Now do it for the set of users
  const userCompleted = await db.collection('gts')
    .where('user2', '==', userId)
    .where('completed', '==', true)
    .orderBy('timestampCompleted')
    .limit(1000)
    .get()

  userCompleted.forEach(doc => {
    const {species, speciesId, lookingFor, lookingForId, timestampCompleted, user, userId} = doc.data()
    entriesCompleted.push({
      species: species ? species : '',
      speciesId: speciesId ? speciesId : '',
      lookingFor: lookingFor ? lookingFor : '',
      lookingForId: lookingForId ? lookingForId : '',
      timestampCompleted,
      user: user || userId,
      tradeId: doc.id
    })
  })

  try {
    await db.collection('users').doc(userId).collection('adventureLog').doc('gts').set({
      entriesCreated,
      entriesCompleted,
      upToDate: true
    })
  } catch (e) {
    console.error(e)
    console.error(`For user ${userId} we cannot write ${entriesCompleted.length}` +
      ` and ${entriesCreated.length} data`)
    console.log(JSON.stringify(entriesCreated[60]))
    if (entriesCompleted.length > 100) {
      // Splice this data
      await db.collection('users').doc(userId).collection('adventureLog').doc('gts').set({
        entriesCreated,
        entriesCompleted: entriesCompleted.splice(0, 100),
        upToDate: true
      })
    }
  }

  return {
    entriesCreated,
    entriesCompleted
  }
}

exports.gts_history = functions.https.onCall(async (_, context) => {
  const userId = context.auth.uid
  return await getTradeHistory(userId)
})

exports.gts_upload = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {speciesId, heldItem, lookingForId, lookingForItem} = data
  if (!speciesId) {
    throw new functions.https.HttpsError('invalid-argument', `Pokemon requires a speciesId`)
  }

  if (!Pkmn.get(speciesId)) {
    throw new functions.https.HttpsError('invalid-argument', `Pokemon ${speciesId} does not exist`)
  }

  if (!Pkmn.get(lookingForId)) {
    console.error('Looking for error')
    throw new functions.https.HttpsError('invalid-argument', `Pokemon ${lookingForId} does not exist`)
  }

  if (!pokemonForms.includes(Badge.toBadge(speciesId).form)) {
    throw new functions.https.HttpsError('invalid-argument', `Pokemon ${speciesId} cannot exist`)
  }

  if (!pokemonForms.includes(Badge.toBadge(lookingForId).form)) {
    throw new functions.https.HttpsError('invalid-argument', `Pokemon ${lookingForId} cannot exist`)
  }

  if (heldItem && !ITEMS[heldItem]) {
    throw new functions.https.HttpsError('invalid-argument', `You cannot include a non-item ${heldItem}`)
  }

  if (lookingForItem && !ITEMS[lookingForItem]) {
    throw new functions.https.HttpsError('invalid-argument', `You cannot include a non-item ${lookingForItem}`)
  }

  const activeTrades = await db.collection('gts')
    .where('completed', '==', false)
    .where('stale', '==', false)
    .where('user', '==', userId)
    .where('timestampInitiated', '>', new Date('2019-08-01'))
    .limit(MAX_USER_TRADES)
    .get()
  if (activeTrades.docs.length >= MAX_USER_TRADES) {
    console.error(`User already has ${MAX_USER_TRADES} - ${activeTrades.docs.map(doc => doc.id).join(',')}`)
    throw new functions.https.HttpsError('failed-precondition',
      `User already has ${MAX_USER_TRADES} open trades`)
  }

  try {
    await db.runTransaction(async transaction => {
      const userRef = await transaction.get(db.collection('users').doc(userId))
      if (!userRef.exists) {
        throw new functions.https.HttpsError('invalid-argument', 'User does not exist')
      }

      const user = userRef.data() as UserDoc
      const {currentBadges} = user
      console.debug(userId, lookingForId)

      if (!Pkmn.get(speciesId)) {
        console.error('Offering error')
        throw new functions.https.HttpsError('invalid-argument', `Pokemon ${speciesId} does not exist`)
      }

      if (!currentBadges.includes(speciesId)) {
        console.error('User does not have mon')
        throw new functions.https.HttpsError('invalid-argument', `User does not have Pokemon ${speciesId}`)
      }

      if (heldItem) {
        if (!hasItem(user, heldItem)) {
          throw new functions.https.HttpsError('invalid-argument', `User does not have item ${heldItem}`)
        }
      }
    })
  } catch (e) {
    throw new functions.https.HttpsError('data-loss', `Cannot process upload validation: ${e}`)
  }

  // Create listing
  const gtsEntry: GtsEntry = {
    user: userId,
    speciesId,
    lookingForId,
    completed: false,
    stale: false,
    timestampInitiated: FieldValue.serverTimestamp(),
    private: false,
  }

  if (heldItem) {
    gtsEntry.heldItem = heldItem
  }
  if (lookingForItem) {
    gtsEntry.lookingForItem = lookingForItem
  }
  console.debug('gtsEntry created!')
  const docRef = await db.collection('gts').add(gtsEntry)

  await cacheAdd(docRef.id, gtsEntry)

  return {
    html: `OK ${docRef.id}`,
    gtsDoc: docRef.id,
  }
})

async function updateAdventureLog(
    transaction: FirebaseFirestore.Transaction, tradeId: string, userId: string,
    adventureLog: FirebaseFirestore.DocumentSnapshot,
    gtsDoc: FirebaseFirestore.DocumentSnapshot,
    created: boolean) {

  const tag = (() => {
    if (created) {
      return 'entriesCreated'
    }
    return 'entriesCompleted'
  })()

  if (adventureLog.exists) {
    console.log(`${tradeId} - Updating seller adventure log`)
    // Check size and make amends
    const entries = adventureLog.data()[tag]
    if (entries && entries.length > 2500) {
      console.log(`${tradeId} - Amend GTS for ${entries.length} created(${created}) items`)
      // Amend this
      const speciesIds = []
      const simpleLog = entries.filter(entry => {
        if (speciesIds.includes(entry.speciesId)) {
          return false
        }
        speciesIds.push(entry.speciesId)
        return true
      })
      simpleLog.push(Object.assign(gtsDoc.data(), {
        timestampCompleted: new Date().getTime(),
        completed: true,
        tradeId,
      }))
      await transaction.update(adventureLog.ref, {
        upToDate: true,
        [tag]: simpleLog
      })
    } else {
      await transaction.update(adventureLog.ref, {
        upToDate: true,
        [tag]: FieldValue.arrayUnion(Object.assign(gtsDoc.data(), {
          timestampCompleted: new Date().getTime(),
          completed: true,
          user2: userId,
        }))
      })
    }
  } else {
    await transaction.set(adventureLog.ref, {
      upToDate: true,
      [tag]: FieldValue.arrayUnion(Object.assign(gtsDoc.data(), {
        timestampCompleted: new Date().getTime(),
        completed: true,
        user2: userId,
      }))
    })
  }
}

exports.gts_trade = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {tradeId, tradeSpeciesId} = data
  console.log(tradeId, userId);
  let html = ''
  // throw new functions.https.HttpsError('invalid-argument', 'GTS is borked right now :\\');

  // Wrap the entire operation in a single transaction
  // The MERCHANT actively trades the SEEKING pokemon
  // with the SELLER, who has the OFFERED pokemon
  try {
    const e = await db.runTransaction(async (transaction) => {
      // Reset HTML output so that multiple transaction attempts
      // do not duplicate output
      html = ''
      const merchantRef = db.collection('users').doc(userId)
      const merchantDoc = await transaction.get(merchantRef)
      if (!merchantDoc.exists) {
        throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
      }
      const merchant = merchantDoc.data() as UserDoc

      const gtsRef = db.collection('gts').doc(tradeId)
      const gtsDoc = await transaction.get(gtsRef)
      if (!gtsDoc.exists) {
        throw new functions.https.HttpsError('not-found', 'Trade does not exist');
      }
      const {speciesId, completed, stale, user2, heldItem, lookingForItem} = gtsDoc.data();
      if (completed) {
        throw new functions.https.HttpsError('failed-precondition', 'Trade has already been done');
      }
      if (stale) {
        throw new functions.https.HttpsError('failed-precondition', 'Trade has expired');
      }

      const lookingForId = (() => {
        const lookingForOriginal = gtsDoc.data().lookingForId
        if (tradeSpeciesId && Badge.containsExactSpecies([tradeSpeciesId], lookingForOriginal)) {
          return tradeSpeciesId
        } else if (!tradeSpeciesId) {
          return lookingForOriginal
        } else {
          throw new functions.https.HttpsError('failed-precondition',
          `${tradeSpeciesId} does not match trade precondition for ${lookingForId}`)
        }
      })()

      const user = (() => {
        if (gtsDoc.data().user) {
          return gtsDoc.data().user
        }
        return gtsDoc.data().userId // Compat with original data format
      })()

      if (user === user2 || user === userId) {
        // Update database
        await transaction.update(gtsRef, {
          stale: true,
          timestampStale: FieldValue.serverTimestamp()
        })
        throw new functions.https.HttpsError('failed-precondition', 'You cannot trade with yourself!');
      }

      if (!Pkmn.get(speciesId)) {
        throw new functions.https.HttpsError('not-found', 'Offered species does not exist');
      }
      if (!Pkmn.get(lookingForId)) {
        throw new functions.https.HttpsError('not-found', 'Seeking species does not exist');
      }

      // Grant you a badge, remove the previous one
      try {
        trainerVerify(merchant, lookingForId, lookingForItem) // May throw if not valid
      } catch (e) {
        throw new functions.https.HttpsError('failed-precondition',
          'Merchant does not have this Pokemon')
      }

      const sellerRef = db.collection('users').doc(user)
      const sellerDoc = await transaction.get(sellerRef)
      const seller = sellerDoc.data() as UserDoc
      try {
        trainerVerify(seller, speciesId, heldItem)
      } catch(e) {
        // Update database
        await transaction.update(gtsRef, {
          stale: true,
          timestampStale: FieldValue.serverTimestamp()
        })
        await cacheRemove(gtsRef.id)
        throw new functions.https.HttpsError('unavailable',
          'Seller does not have this Pokemon')
      }

      // Get adventure logs
      const merchantAdventureLog = await transaction.get(merchantRef.collection('adventureLog').doc('gts'))
      const sellerAdventureLog = await transaction.get(sellerRef.collection('adventureLog').doc('gts'))

      let merchantTradeNotes, sellerTradeNotes
      try {
        merchantTradeNotes = swap(seller, merchant, merchantDoc.id, speciesId, heldItem)
        sellerTradeNotes = swap(merchant, seller, sellerDoc.id, lookingForId, lookingForItem)
      } catch (e) {
        throw new functions.https.HttpsError('failed-precondition', `Swap error ${e}`)
      }

      if (merchantTradeNotes.html) {
        html += merchantTradeNotes.html
      }
      if (merchantTradeNotes.itemEntry) {
        await db.collection('items-history').add(merchantTradeNotes.itemEntry)
        // As a temporary measure, invalidate the adventureLog
        try {
          await transaction.update(merchantRef.collection('adventureLog').doc('itemHistory'), {
            upToDate: true,
            items: FieldValue.arrayUnion(merchantTradeNotes.itemEntry)
          })
        } catch (e) {
          console.warn('User does not have an adventure log')
        }
      }
      if (sellerTradeNotes.html) {
        await sellerRef.update({
          notifications: FieldValue.arrayUnion(sellerTradeNotes.html)
        })
      }
      if (sellerTradeNotes.itemEntry) {
        await db.collection('items-history').add(sellerTradeNotes.itemEntry)
        // As a temporary measure, invalidate the adventureLog
        try {
          await transaction.update(merchantRef.collection('adventureLog').doc('itemHistory'), {
            upToDate: true,
            items: FieldValue.arrayUnion(sellerTradeNotes.itemEntry)
          })
        } catch (e) {
          console.warn('User does not have an adventure log')
        }
      }

      console.log(`${tradeId} - Updating merchant badges with ${speciesId}`)
      await transaction.update(merchantRef, {
        currentBadges: merchant.currentBadges,
        items: merchant.items,
      })

      // Perform transactions to update the database
      console.log(`${tradeId} - Updating seller badges with ${lookingForId}`)
      await transaction.update(sellerRef, {
        currentBadges: seller.currentBadges,
        items: seller.items,
      })

      // Update the GTS entry to mark as completed
      const tradeIdRef = db.collection('gts').doc(tradeId)
      console.log(`${tradeId} - Marking GTS entry as completed`)
      await transaction.update(tradeIdRef, {
        // Log this trade for posterity
        timestampCompleted: FieldValue.serverTimestamp(),
        completed: true,
        user2: userId,
      })

      try {
        await updateAdventureLog(transaction, tradeId, sellerDoc.id, merchantAdventureLog, gtsDoc, true)
      } catch (e) {
        console.error(`${tradeId} - Adventure log merchant: ${e}`)
      }

      try {
        await updateAdventureLog(transaction, tradeId, merchantDoc.id, sellerAdventureLog, gtsDoc, false)
      } catch (e) {
        console.error(`${tradeId} - Adventure log seller: ${e}`)
      }

      // Lookup ldap
      const merchantLdap = merchantDoc.data().ldap
      const sellerLdap = sellerDoc.data().ldap
      console.log(`${tradeId} - Return LDAPs ${merchantDoc.id} & ${sellerDoc.id}`)
      return { merchantLdap, sellerLdap, lookingForId, speciesId }
    })

    // Setup email
    // Email both users to inform them of the trade's completion
    const nodemailer = require('nodemailer')
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: require('./mail-credentials.json')
    })

    // Email the merchant, cc the seller
    const subject = `Pokemon Let's Google: GTS trade succeeded`
    const species = Badge.toLabel(e.speciesId)
    const lookingFor = Badge.toLabel(e.lookingForId)
    const mailOptions = {
      from: 'gts-bot@pokemon-of-the-week.firebaseapp.com',
      to: `${e.sellerLdap}@google.com`,
      cc: `${e.merchantLdap}@google.com`,
      html: `Your GTS trade, offering <b>${species}</b> and seeking <b>${lookingFor}</b>, has completed successfully.<br>` +
        `${html}` +
        `To trade more Pokemon, you can visit <a href="http://pokemon-of-the-week.firebaseapp.com/gts">the Global Trade System</a> to create a new trade.<br><br>` +
        `-GTS Bot` +
        `<br><br>` +
        `<small>Reference trade ID ${tradeId}</small>`,
      subject,
    }
    try {
      console.log(`${tradeId} - Sending email*`)
      // const info = await transporter.sendMail(mailOptions)
      // console.log(`Message sent ${info.messageId}`)
    } catch (e) {
      console.error(`Could not send email: ${e}`)
    }

    console.log(`${tradeId} - Rebuilding cache`)
    await cacheRemove(tradeId)
    console.log(`${tradeId} - Cache rebuild complete`)

    return {
      html: `${html} Trade completed`
    }
  } catch (err) {
    throw err
  }
});

exports.gts_prune_stale_cron = functions.pubsub.schedule('0 */6 * * *').onRun(async (_) => {
  const now = Date.now()
  const pruneDate = new Date(now - 1000 * 60 * 60 * 24 * 10.5) // 10.5 days
  const pruneDateFar = new Date(now - 1000 * 60 * 60 * 24 * 12) // 12 days
  const staleGtsDocs = await db.collection('gts')
    .where('timestampInitiated', '<', pruneDate)
    .where('timestampInitiated', '>', pruneDateFar)
    .where('completed', '==', false)
    .get()

  const docs = staleGtsDocs.docs.filter(doc => !doc.data().stale)
  for (const doc of docs) {
    // Mark as completed and as stale
    console.log(doc.id)
    const {speciesId, lookingForId, user, heldItem} = doc.data() as GtsEntry
    const species = Pkmn.get(speciesId).species
    const lookingFor = Pkmn.get(lookingForId).species

    // Update database
    await db.runTransaction(async (transaction) => {
      return transaction.update(doc.ref, {
        stale: true,
        timestampStale: FieldValue.serverTimestamp()
      })
    })

    // Lookup ldap
    const userDoc = await db.collection('users').doc(user).get()
    if (!userDoc.exists) {
      console.warn('User', user, 'does not exist anymore')
      continue // User deleted account?
    }
    const {ldap} = userDoc.data()
    if (!ldap) {
      console.warn('User', user, 'does not have an LDAP')
      continue // User has no email address?
    }

    // Email the user
    const nodemailer = require('nodemailer')
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: require('./mail-credentials.json')
    })
    const subject = `Pokemon Let's Google: GTS trade expired`
    const mailOptions = {
      from: 'gts-bot@pokemon-of-the-week.firebaseapp.com',
      to: `${ldap}@google.com`,
      html: `Your GTS trade, offering <b>${species}</b> and seeking <b>${lookingFor}</b>, has expired.<br>` +
        `Please try again by visting <a href="http://pokemon-of-the-week.firebaseapp.com/gts">the Global Trade System</a> to create a new trade.<br><br>` +
        `-GTS Bot`,
      subject,
    }
    try {
      // const info = await transporter.sendMail(mailOptions)
      // console.log(`Message sent* ${info.messageId}`)
    } catch (e) {
      console.error(`Could not send email: ${e}`)
    }
  }
  await cacheRebuild()
  return 'Pruned old GTS entries:' + docs
})

exports.gts_cancel = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {tradeId} = data
  console.log(tradeId, userId)

  const gtsDoc = await db.collection('gts').doc(tradeId).get()
  if (!gtsDoc.exists) {
    throw new functions.https.HttpsError('not-found', 'Trade ID not found');
  }

  const {user, heldItem} = gtsDoc.data();
  if (user !== userId && gtsDoc.data().userId !== userId) {
    throw new functions.https.HttpsError('permission-denied', 'Cannot cancel this GTS listing');
  }

  const tradeIdRef = db.collection('gts').doc(tradeId)

  await db.runTransaction(async transaction => {
    await transaction.delete(tradeIdRef)
  })

  await cacheRemove(tradeId)
  return {
    html: 'Trade removed'
  }
});

// Create one virtual trade everyday, then evaluate later
exports.gts_virtual_cron = functions.pubsub.schedule('0 0 */1 * *').onRun(async (_) => {
  const userDoc = await db.collection('users').doc('npc-joey').get()
  const user = userDoc.data() as UserDoc
  const potentialTrades = [{
    speciesId: P.Machoke,
    lookingForId: P.Kadabra,
  }, {
    speciesId: P.Graveler,
    lookingForId: P.Machoke,
  }]
  const trade = randomItem(potentialTrades)
  user.currentBadges.push(trade.speciesId)
  await db.collection('users').doc('npc-joey').update({ currentBadges: user.currentBadges })
  const gtsEntry: GtsEntry = {
    ...trade,
    user: 'npc-joey',
    completed: false,
    stale: false,
    timestampInitiated: FieldValue.serverTimestamp()
  }
  const gtsRef = await db.collection('gts').add(gtsEntry)
  await cacheAdd(gtsRef.id, gtsEntry)
  return `Created virtual trade - ${gtsEntry.speciesId} for ${gtsEntry.lookingForId}`
})
