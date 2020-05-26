import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { ItemEntry } from './items'
import { Badge } from './badge'
import { UserDoc } from './db-types';
import { randomItem } from './utils';
import * as Pkmn from './pokemon'

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;
const Utils = require('./utils')

const MAX_USER_TRADES = 4

type ItemBasedFunction = (item: string) => string

interface TradeEvolution {
  badge: string | ItemBasedFunction,
  name1: string,
  name2: string | ItemBasedFunction,
  consumesItem?: boolean,
  valid: (item: string, time?: number) => boolean
}

interface TradeEvolutionMap {
  [key: string]: TradeEvolution
}

interface GtsQueryEntry {
  lookingForId: string
  speciesId: string
  id: string
  heldItem?: string
  user: string
}

interface GtsEntry {
  lookingForId: string,
  speciesId: string,
  heldItem?: string,
  timestampInitiated: FirebaseFirestore.Timestamp | FirebaseFirestore.FieldValue | number,
  timestampCompleted?: FirebaseFirestore.Timestamp | FirebaseFirestore.FieldValue | number,
  user: string,
  user2?: string,
  completed: boolean,
  stale: boolean,
}

const tradeEvolutionsMap: TradeEvolutionMap = {
  'potw-061': {
    badge: 'potw-186',
    name1: 'Poliwhirl',
    name2: 'Politoed',
    consumesItem: true,
    valid: (item) => {return item === 'kingsrock'}
  },
  'potw-064': {
    badge: 'potw-065',
    name1: 'Kadabra',
    name2: 'Alakazam',
    valid: (item) => {return item !== 'everstone'}
  },
  'potw-067': {
    badge: 'potw-068',
    name1: 'Machoke',
    name2: 'Machamp',
    valid: (item) => {return item !== 'everstone'}
  },
  'potw-075': {
    badge: 'potw-076',
    name1: 'Graveler',
    name2: 'Golem',
    valid: (item) => {return item !== 'everstone'}
  },
  'potw-079': {
    badge: 'potw-199',
    name1: 'Slowpoke',
    name2: 'Slowking',
    consumesItem: true,
    valid: (item) => {return item === 'kingsrock'}
  },
  'potw-093': {
    badge: 'potw-094',
    name1: 'Haunter',
    name2: 'Gengar',
    valid: (item) => {return item !== 'everstone'}
  },
  'potw-095': {
    badge: 'potw-208',
    name1: 'Onix',
    name2: 'Steelix',
    consumesItem: true,
    valid: (item) => {return item === 'metalcoat'}
  },
  'potw-117': {
    badge: 'potw-230',
    name1: 'Seadra',
    name2: 'Kingdra',
    consumesItem: true,
    valid: (item) => {return item === 'dragonscale'}
  },
  'potw-123': {
    badge: 'potw-212',
    name1: 'Scyther',
    name2: 'Scizor',
    consumesItem: true,
    valid: (item) => {return item === 'metalcoat'}
  },
  'potw-137': {
    badge: 'potw-233',
    name1: 'Porygon',
    name2: 'Porygon2',
    consumesItem: true,
    valid: (item) => {return item === 'upgrade'}
  },
  'potw-366': {
    badge: (item) => {
      if (item === 'deepseatooth') {
        return 'potw-367'
      }
      return 'potw-368'
    },
    name1: 'Clampearl',
    name2: (item) => {
      if (item === 'deepseatooth') {
        return 'Huntail'
      }
      return 'Gorebyss'
    },
    consumesItem: true,
    valid: (item) => {
      return item === 'deepseatooth' || item === 'deepseascale'
    }
  },
}

const rebuildCache = async () => {
  try {
    const querySnapshot = await db.collection('gts')
      .where('completed', '==', false)
      .where('stale', '==', false)
      .orderBy('timestampInitiated')
      .get()
    const entries = querySnapshot.docs.map(doc => {
      const {speciesId, lookingForId, heldItem, user} = doc.data() as GtsEntry
      const entry = {
        id: doc.id,
        speciesId,
        lookingForId,
        user
      } as GtsQueryEntry
      if (heldItem) {
        entry.heldItem = heldItem
      }
      return entry
    })
    console.log('cache', JSON.stringify(entries).length, 'bytes')
    await db.collection('gts').doc('_cache').set({ entries })
  } catch (e) {
    console.error(e)
    throw new Error(e)
  }
}

exports.gts_query = functions.https.onCall(async (data, context) => {
  console.log('gts_query requested')
  const userId = context.auth.uid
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

  const {entries} = querySnapshot.data()

  for (let i = 0; i < entries.length; i++) {
    const data = entries[i] as GtsQueryEntry
    const badgeString = Badge.toSimpleString(data.speciesId)
    try {
      queryEntries.push({
        id: data.id,
        species: Badge.toLabel(data.speciesId),
        speciesId: data.speciesId,
        lookingFor: Badge.toLabel(data.lookingForId),
        lookingForId: data.lookingForId,
        heldItem: data.heldItem,
        noteworthy: tradeEvolutionsMap[badgeString] ?
          tradeEvolutionsMap[badgeString].valid(data.heldItem) ?
            tradeEvolutionsMap[badgeString].name2 : false
          : false,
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
  const {speciesId, lookingForId, heldItem} = data
  if (!speciesId) {
    throw new functions.https.HttpsError('invalid-argument', `Pokemon requires a speciesId`)
  }

  if (!Pkmn.get(lookingForId)) {
    console.error('Looking for error')
    throw new functions.https.HttpsError('invalid-argument', `Pokemon ${lookingForId} does not exist`)
  }

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist')
  }

  const {currentBadges, items} = doc.data();
  console.log(userId, currentBadges, lookingForId)

  if (!Pkmn.get(speciesId)) {
    console.error('Offering error')
    throw new functions.https.HttpsError('invalid-argument', `Pokemon ${speciesId} does not exist`)
  }

  if (!currentBadges.includes(speciesId)) {
    console.error('User does not have mon')
    throw new functions.https.HttpsError('invalid-argument', `User does not have Pokemon ${speciesId}`)
  }

  if (heldItem && (items[heldItem] <= 0 || isNaN(items[heldItem]))) {
    throw new functions.https.HttpsError('invalid-argument', `User does not have item ${heldItem}`)
  }

  const activeTrades = await db.collection('gts')
    .where('completed', '==', false)
    .where('stale', '==', false)
    .where('user', '==', userId)
    .where('timestampInitiated', '>', new Date('2019-08-01'))
    .limit(MAX_USER_TRADES)
    .get()
  if (activeTrades.docs.length >= MAX_USER_TRADES) {
    throw new functions.https.HttpsError('failed-precondition',
      `User already has ${MAX_USER_TRADES} open trades`)
  }

  // Check no-op
  const validNoOps = [
    'potw-201', // Unown
    'potw-067', // Machoke
    'potw-093', // Haunter
    'potw-075', // Graveler
    'potw-064', // Kadabra
    'potw-061', // Poliwhirl
    'potw-079', // Slowpoke
    'potw-123', // Scyther
    'potw-095', // Onix
    'potw-117', // Seadra
    'potw-137', // Porygon
    'potw-366', // Clampearl
  ]

  if (!validNoOps.includes(Badge.toSimpleString(speciesId)) &&
      Badge.toSimpleString(speciesId) === Badge.toSimpleString(lookingForId)) {
    // No-op trade
    console.warn(`No-op trade ${speciesId} and ${lookingForId}`)
    if (activeTrades.docs.length > 0) {
      // Block multiple active trades if they'll all just be no-ops
      throw new functions.https.HttpsError('failed-precondition',
        'Try looking for a different Pokemon instead of the same one')
    }
  }

  // Create listing
  const gtsEntry: GtsEntry = {
    user: userId,
    speciesId,
    lookingForId,
    completed: false,
    stale: false,
    timestampInitiated: FieldValue.serverTimestamp(),
  }
  if (heldItem) {
    gtsEntry.heldItem = heldItem
  }
  const docRef = await db.collection('gts').add(gtsEntry)
  if (heldItem) {
    await db.runTransaction(async transaction => {
      const user = await transaction.get(db.collection('users').doc(userId))
      const {items} = user.data()
      // Remove item from user list
      items[heldItem]--
      await transaction.update(user.ref, { items })
    })
  }

  await rebuildCache()

  return {
    html: `OK ${docRef.id}`
  }
});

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
    const merchantCurrentBadges = merchantDoc.data().currentBadges
    const merchantItems = merchantDoc.data().items

    const gtsRef = db.collection('gts').doc(tradeId)
    const gtsDoc = await transaction.get(gtsRef)
    if (!gtsDoc.exists) {
      throw new functions.https.HttpsError('not-found', 'Trade does not exist');
    }
    const {species, speciesId, lookingFor, completed, stale, user2, heldItem} = gtsDoc.data();
    let {lookingForId} = gtsDoc.data()
    if (completed) {
      throw new functions.https.HttpsError('failed-precondition', 'Trade has already been done');
    }
    if (stale) {
      throw new functions.https.HttpsError('failed-precondition', 'Trade has expired');
    }
    if (tradeSpeciesId && Badge.containsExactSpecies([tradeSpeciesId], lookingForId)) {
      lookingForId = tradeSpeciesId // User disambiguates with an exact Pokemon
    } else if (tradeSpeciesId) {
      throw new functions.https.HttpsError('failed-precondition',
        `${tradeSpeciesId} does not match trade precondition for ${lookingForId}`);
    }
    let {user} = gtsDoc.data()
    if (!user) {
      user = gtsDoc.data().userId // Compat
    }

    if (user === user2 || user === userId) {
      // Update database
      await transaction.update(gtsRef, {
        stale: true,
        timestampStale: FieldValue.serverTimestamp()
      })
      throw new functions.https.HttpsError('failed-precondition', 'You cannot trade with yourself!');
    }

    const speciesSearch = Pkmn.get(speciesId)
    if (!speciesSearch) {
      throw new functions.https.HttpsError('not-found', 'Offered species does not exist');
    }

    // Grant you a badge, remove the previous one
    const seekingPkmn = lookingForId
    const offeredPkmn = speciesId || speciesSearch[0][0] // Get `key` from first entry
    console.log(tradeId, seekingPkmn, offeredPkmn)
    if (!Badge.containsExactSpecies(merchantCurrentBadges, seekingPkmn)) {
      console.log(tradeId, seekingPkmn, merchantCurrentBadges)
      throw new functions.https.HttpsError('unavailable',
        `Buyer does not have this exact Pokemon ${seekingPkmn}`);
    }

    const sellerRef = db.collection('users').doc(user)
    const sellerDoc = await transaction.get(sellerRef)
    const sellerCurrentBadges = sellerDoc.data().currentBadges
    if (!sellerCurrentBadges.includes(offeredPkmn)) {
      // Update database
      await transaction.update(gtsRef, {
        stale: true,
        timestampStale: FieldValue.serverTimestamp()
      })
      await rebuildCache()
      throw new functions.https.HttpsError('unavailable',
        'Seller does not have this Pokemon');
    }

    // Get adventure logs
    const merchantAdventureLog = await transaction.get(merchantRef.collection('adventureLog').doc('gts'))
    const sellerAdventureLog = await transaction.get(sellerRef.collection('adventureLog').doc('gts'))

    let merchantItemToAdd = heldItem
    const merchantIndex = Badge.indexOfExactSpecies(merchantCurrentBadges, seekingPkmn)
    if (merchantIndex <= -1) {
      console.log(tradeId, seekingPkmn, merchantCurrentBadges)
      throw new functions.https.HttpsError('unavailable', `Buyer does not have this Pokemon ${seekingPkmn}, -1`);
    }
    const [merchantBadgeId] = merchantCurrentBadges.splice(merchantIndex, 1)
    if (tradeEvolutionsMap[Badge.toSimpleString(offeredPkmn)] &&
        tradeEvolutionsMap[Badge.toSimpleString(offeredPkmn)].valid(heldItem)) {
      // Evolve Pokemon first
      const tradeEvoDetails = tradeEvolutionsMap[Badge.toSimpleString(offeredPkmn)]
      const merchantBadge = (() => {
        if (typeof tradeEvoDetails.badge === 'string') {
          return Badge.toBadge(tradeEvoDetails.badge)
        }
        return Badge.toBadge(tradeEvoDetails.badge(heldItem))
      })()
      const merchantBadgeName = (() => {
        if (typeof tradeEvoDetails.name2 === 'string') {
          return Badge.toBadge(tradeEvoDetails.name2)
        }
        return Badge.toBadge(tradeEvoDetails.name2(heldItem))
      })()
      const offeredBadge = Badge.toBadge(offeredPkmn)
      offeredBadge.id = merchantBadge.id
      merchantCurrentBadges.push(Badge.toString(offeredBadge))
      html += `Instead of receiving ${tradeEvoDetails.name1}, a ${merchantBadgeName} arrived.<br>`
      if (tradeEvoDetails.consumesItem) {
        merchantItemToAdd = undefined
      }
      console.log(`${tradeId} - Evolving other Pokemon as it arrives`)
      // Push to items database
      const itemEntry: ItemEntry = {
        item: tradeEvoDetails.consumesItem ? heldItem : 'Link Cable',
        userId,
        offeredPkmn,
        timestamp: FieldValue.serverTimestamp(),
      }
      await db.collection('items-history').add(itemEntry)
      // As a temporary measure, invalidate the adventureLog
      try {
        itemEntry.timestamp = new Date().getTime()
        await transaction.update(merchantRef.collection('adventureLog').doc('itemHistory'), {
          upToDate: true,
          items: FieldValue.arrayUnion(itemEntry)
        })
      } catch (e) {
        console.warn('User does not have an adventure log')
      }
    } else if (tradeEvolutionsMap[Badge.toSimpleString(offeredPkmn)]) {
      console.log(`${tradeId} - ${offeredPkmn} is in the evolution map, ` +
        `but is not a candidate to evolve. (${heldItem})`)
      merchantCurrentBadges.push(offeredPkmn)
    } else {
      merchantCurrentBadges.push(offeredPkmn)
    }

    // Perform transactions to update the database
    console.log(`${tradeId} - Updating buyer badges with ${offeredPkmn}`)
    if (merchantItemToAdd) {
      console.log(`${tradeId} - You have received an item ${merchantItemToAdd}`)
      html += `You receive a ${merchantItemToAdd} as an extra gift.<br>`
      if (merchantItems[merchantItemToAdd]) {
        merchantItems[merchantItemToAdd]++
      } else {
        merchantItems[merchantItemToAdd] = 1
      }
    }
    await transaction.update(merchantRef, {
      currentBadges: merchantCurrentBadges,
      items: merchantItems
    })

    // Grant the other user a badge
    sellerCurrentBadges.splice(sellerCurrentBadges.indexOf(offeredPkmn), 1)

    if (tradeEvolutionsMap[Badge.toSimpleString(seekingPkmn)] &&
        tradeEvolutionsMap[Badge.toSimpleString(seekingPkmn)].valid(undefined)) {
      // Evolve Pokemon first
      const tradeEvoDetails = tradeEvolutionsMap[Badge.toSimpleString(seekingPkmn)]
      const sellerBadge = (() => {
        if (typeof tradeEvoDetails.badge === 'string') {
          return Badge.toBadge(tradeEvoDetails.badge)
        }
        return Badge.toBadge(tradeEvoDetails.badge(heldItem))
      })()
      const sellerBadgeName = (() => {
        if (typeof tradeEvoDetails.name2 === 'string') {
          return Badge.toBadge(tradeEvoDetails.name2)
        }
        return Badge.toBadge(tradeEvoDetails.name2(heldItem))
      })()
      const seekingBadge = Badge.toBadge(seekingPkmn)
      seekingBadge.id = sellerBadge.id
      sellerCurrentBadges.push(Badge.toString(seekingBadge))
      html += `While you sent a ${tradeEvoDetails.name1}, ${sellerBadgeName} arrived instead.<br>`
      console.log(`${tradeId} Evolving your Pokemon as it leaves`)
      // Push to items database
      const itemEntry: ItemEntry = {
        item: 'Link Cable',
        userId: user,
        seekingPkmn,
        timestamp: FieldValue.serverTimestamp(),
      }
      await db.collection('items-history').add(itemEntry)
      // As a temporary measure, invalidate the adventureLog
      try {
        itemEntry.timestamp = new Date().getTime()
        await transaction.update(merchantRef.collection('adventureLog').doc('itemHistory'), {
          upToDate: true,
          items: FieldValue.arrayUnion(itemEntry)
        })
      } catch (e) {
        console.warn('GTS/itemHistory - User does not have an adventure log', e)
      }
    } else {
      sellerCurrentBadges.push(merchantBadgeId)
    }

    // Perform transactions to update the database
    console.log(`${tradeId} - Updating seller badges with ${merchantBadgeId}`)
    await transaction.update(sellerRef, {
      currentBadges: sellerCurrentBadges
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

    if (merchantAdventureLog.exists) {
      console.log(`${tradeId} - Updating merchant adventure log`)
      await transaction.update(merchantRef.collection('adventureLog').doc('gts'), {
        upToDate: true,
        entriesCompleted: FieldValue.arrayUnion(Object.assign(gtsDoc.data(), {
          timestampCompleted: new Date().getTime(),
          completed: true,
          user2: userId,
        }))
      })
    } else {
      await transaction.set(merchantRef.collection('adventureLog').doc('gts'), {
        upToDate: true,
        entriesCompleted: FieldValue.arrayUnion(Object.assign(gtsDoc.data(), {
          timestampCompleted: new Date().getTime(),
          completed: true,
          user2: userId,
        }))
      })
    }

    if (sellerAdventureLog.exists) {
      console.log(`${tradeId} - Updating seller adventure log`)
      // Check size and make amends
      const {entriesCreated} = sellerAdventureLog.data()
      if (entriesCreated && entriesCreated.length > 2500) {
        console.log(`${tradeId} - Amend ${sellerDoc.id} GTS for ${entriesCreated.length} created items`)
        // Amend this
        const speciesIds = []
        const simpleLog = entriesCreated.filter(entry => {
          if (speciesIds.includes(entry.speciesId)) {
            return false
          }
          speciesIds.push(entry.speciesId)
          return true
        })
        simpleLog.push(Object.assign(gtsDoc.data(), {
          timestampCompleted: new Date().getTime(),
          completed: true,
          user2: userId,
        }))
        await transaction.update(sellerRef.collection('adventureLog').doc('gts'), {
          upToDate: true,
          entriesCreated: simpleLog
        })
      } else {
        await transaction.update(sellerRef.collection('adventureLog').doc('gts'), {
          upToDate: true,
          entriesCreated: FieldValue.arrayUnion(Object.assign(gtsDoc.data(), {
            timestampCompleted: new Date().getTime(),
            completed: true,
            user2: userId,
          }))
        })
      }

    } else {
      await transaction.set(sellerRef.collection('adventureLog').doc('gts'), {
        upToDate: true,
        entriesCreated: FieldValue.arrayUnion(Object.assign(gtsDoc.data(), {
          timestampCompleted: new Date().getTime(),
          completed: true,
          user2: userId,
        }))
      })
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
    const species = `${Pkmn.get(e.speciesId).species} ${Badge.toExtraLabel(e.speciesId)}`
    const lookingFor = `${Pkmn.get(e.lookingForId).species} ${Badge.toExtraLabel(e.lookingForId)}`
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
      console.log(`${tradeId} - Sending email`)
      const info = await transporter.sendMail(mailOptions)
      console.log(`Message sent ${info.messageId}`)
    } catch (e) {
      console.error(`Could not send email: ${e}`)
    }

    console.log(`${tradeId} - Rebuilding cache`)
    await rebuildCache()
    console.log(`${tradeId} - Cache rebuild complete`)

    return {
      html: `${html} Trade completed`
    }
  } catch (err) {
    throw err
  }
});

exports.gts_prune_stale_cron = functions.pubsub.schedule('0 0 */1 * *').onRun(async (_) => {
  const now = new Date()
  const pruneDate = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 7 * 1.5) // 1.5 weeks
  const pruneDateFar = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 7 * 4) // 4 weeks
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

    if (heldItem) {
      // Recover held item
      const { items } = userDoc.data()
      if (items[heldItem]) {
        items[heldItem]++
      } else {
        items[heldItem] = 1
      }
      await userDoc.ref.update({ items })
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
      const info = await transporter.sendMail(mailOptions)
      console.log(`Message sent ${info.messageId}`)
    } catch (e) {
      console.error(`Could not send email: ${e}`)
    }
  }
  await rebuildCache()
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

  if (heldItem) {
    await db.runTransaction(async transaction => {
      const user = await transaction.get(db.collection('users').doc(userId))
      const {items} = user.data()
      // Recover held item
      if (items[heldItem]) {
        items[heldItem]++
      } else {
        items[heldItem] = 1
      }
      await transaction.update(user.ref, { items })
    })
  }

  const tradeIdRef = db.collection('gts').doc(tradeId)
  await db.runTransaction(async (transaction) => {
    return transaction.delete(tradeIdRef)
  })
  await rebuildCache()
  return {
    html: 'Trade removed'
  }
});

// Create one virtual trade everyday, then evaluate later
exports.gts_virtual_cron = functions.pubsub.schedule('0 0 */1 * *').onRun(async (_) => {
  const userDoc = await db.collection('users').doc('npc-joey').get()
  const user = userDoc.data() as UserDoc
  const potentialTrades = [{
    speciesId: 'potw-067',
    lookingForId: 'potw-064'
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
  await db.collection('gts').add(gtsEntry)
  await rebuildCache()
  return `Created virtual trade - ${gtsEntry.speciesId} for ${gtsEntry.lookingForId}`
})
