import * as functions from 'firebase-functions/v1'
import * as admin from 'firebase-admin'
import {F, Users, AuctionListing, AuctionState, PublicAuction} from '../../shared/src/server-types'
import {CATCH_CHARM_SV} from '../../shared/src/quests'
import {ITEMS} from '../../shared/src/items-list'
import {salamander} from '@fleker/salamander'
import {FieldValue} from '@google-cloud/firestore'
import { sendNotification } from './notifications'
import { item } from '../../shared/src/sprites'

const _db = admin.firestore()
const db = salamander(_db)
const auctionRuntime = {
  timeoutSeconds: 60,
  memory: '512MB'
} as functions.RuntimeOptions

export const auction_create = functions.runWith(auctionRuntime).https.onCall(async (data: F.AuctionCreate.Req, context): Promise<F.AuctionCreate.Res> => {
  const userId = context.auth!.uid

  // Verify user item
  const {item, startingBid, count} = data

  if (!Number.isInteger(count)) {
    throw new functions.https.HttpsError('failed-precondition',
      'You need to sell at least one item')
  }
  if (!Number.isInteger(startingBid)) {
    throw new functions.https.HttpsError('failed-precondition',
      'You need to sell at least one item')
  }
  if (count < 1) {
    throw new functions.https.HttpsError('failed-precondition',
      'You need to sell at least one item')
  }
  if (startingBid < 1) {
    throw new functions.https.HttpsError('failed-precondition',
      'You need a bid to be at least 1')
  }

  await db.runTransaction(async t => {
    const userRef = db.collection('users').doc(userId)
    const userDoc = await t.get<Users.Doc>(userRef)
    const user = userDoc.data()

    // if (!item || Object.hasOwn(ITEMS, item) === undefined) {
    if (!item || ITEMS[item] === undefined || ITEMS[item].category === undefined) {
      throw new functions.https.HttpsError('failed-precondition',
        `Item ${item} does not exist`)
    }
    if (ITEMS[item].category === 'key') {
      throw new functions.https.HttpsError('failed-precondition',
        `Cannot auction off key item ${item}`)
    }
    if (user.items[item] === undefined || user.items[item]! < count) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do not have enough ${item} to sell`)
    }
    // If the item has a sell value, they will be allowed to start the bid at a
    // lower value. However, they will then have to pay to post a listing of
    // (sell price + 1). Players may do this for charitable reasons, but this
    // shouldn’t be used as a way to resell items to the store for a profit.
    if (ITEMS[item].sell > startingBid) {
      const listingCost = ITEMS[item].sell * count + 1 - startingBid
      if (user.items.pokeball! < listingCost) {
        throw new functions.https.HttpsError('failed-precondition',
          `You must pay ${listingCost} to list this, which you do not have`)
      }
      user.items.pokeball! -= listingCost
    }

    if (!user.hiddenItemsFound.includes(CATCH_CHARM_SV)) {
      throw new functions.https.HttpsError('failed-precondition',
        'You have not unlocked this feature yet')
    }

    // Passed checks
    user.items[item]! -= count
    await t.update(userRef, {
      items: user.items
    })
  })

  // Create user listing
  const auctionListing: AuctionListing = {
    userId,
    timestamp: Date.now(),
    timestampEnd: Date.now() + 1000 * 60 * 60 * 24,
    state: AuctionState.CREATED,
    item,
    count,
    startingBid,
    finalBid: startingBid,
    bids: 0,
  }
  const auctionDoc = await db.collection('auctions').add(auctionListing)
  const auctionId = auctionDoc.id
  // Update public doc
  await rebuildAuctionCatalog(auctionId, auctionListing)

  return {
    auctionId,
  }
})

export const auction_bid = functions.runWith(auctionRuntime).https.onCall(async (data: F.AuctionBid.Req, context): Promise<F.AuctionBid.Res> => {
  const userId = context.auth!.uid

  await db.runTransaction(async t => {
    const userRef = db.collection('users').doc(userId)
    const userDoc = await t.get<Users.Doc>(userRef)
    const user = userDoc.data()

    const auctionRef = db.collection('auctions').doc(data.auctionId)
    const auctionDoc = await t.get<AuctionListing>(auctionRef)
    const auction = auctionDoc.data()

    // Verify user is eligible to do this
    if (!Number.isInteger(data.newBid)) {
      throw new functions.https.HttpsError('failed-precondition',
        `Your bid must be higher than ${auction.finalBid}`)
    }
    // - Is bid higher
    if (auction.finalBid > data.newBid) {
      throw new functions.https.HttpsError('failed-precondition',
        `Your bid must be higher than ${auction.finalBid}`)
    }
    // - Cannot bid on your own items
    if (auction.userId === userId) {
      throw new functions.https.HttpsError('failed-precondition',
      `You cannot place a bid on your own item`)
    }
    // - Is auction still active
    if (auction.state != AuctionState.CREATED) {
      throw new functions.https.HttpsError('failed-precondition',
        `You cannot place a bid on this listing. It is not open.`)
    }
    // - Does user have enough pokeballs
    if (user.items.pokeball === undefined || data.newBid > user.items.pokeball) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do not have enough PokéBalls for this listing ${data.newBid}`)
    }
    if (!user.hiddenItemsFound.includes(CATCH_CHARM_SV)) {
      throw new functions.https.HttpsError('failed-precondition',
        'You have not unlocked this feature yet')
    }
    if (auction.userBuyerId === userId) {
      throw new functions.https.HttpsError('failed-precondition',
        'You are already the top buyer for this item')
    }

    // Update bid
    auction.finalBid = data.newBid
    auction.userBuyerId = userId
    auction.bids++
    await t.update(auctionRef, auction)

    // Update public doc
    await rebuildAuctionCatalog(data.auctionId, auction)
  })

  return {
    auctionId: data.auctionId,
    currentBid: data.newBid,
  }
})

export const auction_remove = functions.runWith(auctionRuntime).https.onCall(async (data: F.AuctionRemove.Req, context): Promise<F.AuctionRemove.Res> => {
  const userId = context.auth!.uid

  await db.runTransaction(async t => {
    const auctionRef = db.collection('auctions').doc(data.auctionId)
    const auctionDoc = await t.get<AuctionListing>(auctionRef)
    const auction = auctionDoc.data()

    // Only the owner can delete an auction
    if (auction.userId !== userId) {
      throw new functions.https.HttpsError('failed-precondition',
        'You are not allowed to remove this auction listing')
    }
    // Only active auctions can be deleted
    if (auction.state !== AuctionState.CREATED) {
      throw new functions.https.HttpsError('failed-precondition',
        'You cannot remove a non-active listing')
    }

    auction.state = AuctionState.REMOVED
    await t.update(auctionRef, auction)

    // Update public doc
    const pubRef = db.collection('auctions').doc('_public')
    const pubDoc = await t.get<any>(pubRef)
    const pub = pubDoc.data()
    pub[data.auctionId] = FieldValue.delete()
    await t.update(pubRef, pub)
  })

  return { ok: 'ok' }
})

async function rebuildAuctionCatalog(id: string, listing: AuctionListing) {
  return await db.runTransaction(async t => {
    const pubRef = db.collection('auctions').doc('_public')
    const pubDoc = await t.get<PublicAuction>(pubRef)
    const pub = pubDoc.data()
    pub[id] = {
      timestampEnd: listing.timestampEnd,
      currentBid: listing.finalBid ?? listing.startingBid,
      item: listing.item,
      count: listing.count,
      bids: listing.bids,
    }
    await t.update(pubRef, pub)
  })
}

// Run at the 30th minute of every hour, just like voyages
export const auction_cron = functions.pubsub.schedule('30 * * * *').onRun(async () => {
  // 1. Query all valid auctions
  const auctionsToComplete = await db.collection('auctions')
    .where('state', '==', AuctionState.CREATED)
    .where('timestampEnd', '<', Date.now())
    .get<AuctionListing>()
  const auctions = auctionsToComplete.docs
  const promises: Promise<unknown>[] = []

  // 2. If auctions have buyer, do transaction
  for (const auction of auctions) {
    const auctionData = auction.data()
    if (!auctionData.userBuyerId) continue

    promises.push(db.runTransaction(async t => {
      const buyerRef = db.collection('users').doc(auctionData.userBuyerId!)
      const buyerDoc = await t.get<Users.Doc>(buyerRef)
      const buyer = buyerDoc.data()
  
      const sellerRef = db.collection('users').doc(auctionData.userId)
      const sellerDoc = await t.get<Users.Doc>(sellerRef)
      const seller = sellerDoc.data()
  
      // Move PokeBalls from _Buyer_ to _Seller_
      seller.items.pokeball! += auctionData.finalBid
      buyer.items.pokeball! -= auctionData.finalBid
      if (buyer.items[auctionData.item]) {
        buyer.items[auctionData.item]! += auctionData.count
      } else {
        buyer.items[auctionData.item] = auctionData.count
      }
      seller.auctionsSold = seller.auctionsSold ? seller.auctionsSold + 1 : 1
      buyer.auctionsBought = buyer.auctionsBought ? buyer.auctionsBought + 1 : 1
  
      // Close auction
      const auctionRef = db.collection('auctions').doc(auction.id)
      await t.update<AuctionListing>(auctionRef, { state: AuctionState.COMPLETED })

      // Send Notifications
      const label = ITEMS[auctionData.item].label
      try {
        sendNotification(buyer, {
          title: `You've won the ${label} Auction!`,
          category: 'PLAYER_EVENT',
          body: `${label} x${auctionData.count} have been placed in your bag`,
          link: `/multiplayer/auctions`,
          icon: item(auctionData.item),
        })
      } catch (e) {
        console.error(`Could not send ready notification to ${buyer.ldap}`)
      }
      t.update<Users.Doc>(buyerRef, {
        notifications: buyer.notifications,
        auctionsBought: buyer.auctionsBought,
        items: buyer.items,
      })

      try {
        sendNotification(seller, {
          title: `Your ${label} auction has completed`,
          category: 'PLAYER_EVENT',
          body: `The highest bidder was for ${auctionData.finalBid}. They've been deposited in your account.`,
          link: `/multiplayer/auctions`,
          icon: item(auctionData.item),
        })
      } catch (e) {
        console.error(`Could not send ready notification to ${buyer.ldap}`)
      }
      t.update<Users.Doc>(sellerRef, {
        notifications: seller.notifications,
        auctionsSold: seller.auctionsSold,
        items: seller.items,
      })
    }))
  }

  // 3. If auctions do not have buyer, issue refund
  for (const auction of auctions) {
    const auctionData = auction.data()
    if (auctionData.userBuyerId) continue

    promises.push(db.runTransaction(async t => { 
      const sellerRef = db.collection('users').doc(auctionData.userId)
      const sellerDoc = await t.get<Users.Doc>(sellerRef)
      const seller = sellerDoc.data()
  
      seller.items[auctionData.item]! += auctionData.count
  
      // Close auction
      const auctionRef = db.collection('auctions').doc(auction.id)
      await t.update<AuctionListing>(auctionRef, { state: AuctionState.COMPLETED })

      // Send Notification
      try {
        const label = ITEMS[auctionData.item].label
        sendNotification(seller, {
          title: `Your ${label} auction has expired`,
          category: 'PLAYER_EVENT',
          body: `Sorry, nobody placed a bid on it. As such, it's been returned to you.`,
          link: `/multiplayer/auctions`,
          icon: item(auctionData.item),
        })
      } catch (e) {
        console.error(`Could not send ready notification to ${seller.ldap}`)
      }
      t.update<Users.Doc>(sellerRef, {
        notifications: seller.notifications,
        items: seller.items,
      })
    }))
  }

  // 4. Update auction catalog
  promises.push(db.runTransaction(async t => {
    const pubRef = db.collection('auctions').doc('_public')
    const pubDoc = await t.get<any>(pubRef)
    const pub = pubDoc.data()
    for (const auction of auctions) {
      pub[auction.id] = FieldValue.delete()
    }
    await t.update(pubRef, pub)
  }))

  // 5. Settle everything
  await Promise.allSettled(promises)
})
