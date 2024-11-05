import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import {F, Users, AuctionListing, AuctionState, PublicAuction} from '../../shared/src/server-types'
import {CATCH_CHARM_SV} from '../../shared/src/quests'
import {ITEMS} from '../../shared/src/items-list'
import {salamander} from '@fleker/salamander'

const _db = admin.firestore()
const db = salamander(_db)

export const auction_create = functions.https.onCall(async (data: F.AuctionCreate.Req, context): Promise<F.AuctionCreate.Res> => {
  const userId = context.auth!.uid

  // Verify user item
  const {item, startingBid, count} = data
  await db.runTransaction(async t => {
    const userRef = db.collection('users').doc(userId)
    const userDoc = await t.get<Users.Doc>(userRef)
    const user = userDoc.data()

    if (!item || ITEMS[item] === undefined) {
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
    // TODO: Some auctions cost a fee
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

export const auction_bid = functions.https.onCall(async (data: F.AuctionBid.Req, context): Promise<F.AuctionBid.Res> => {
  const userId = context.auth!.uid

  await db.runTransaction(async t => {
    const userRef = db.collection('users').doc(userId)
    const userDoc = await t.get<Users.Doc>(userRef)
    const user = userDoc.data()

    const auctionRef = db.collection('auctions').doc(data.auctionId)
    const auctionDoc = await t.get<AuctionListing>(auctionRef)
    const auction = auctionDoc.data()

    // Verify user is eligible to do this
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

export const auction_remove = functions.https.onCall(async (data, context) => {

})

async function rebuildAuctionCatalog(id?: string, listing?: AuctionListing) {
  if (id !== undefined && listing !== undefined) {
    return await db.runTransaction(async t => {
      const pubRef = db.collection('auctions').doc('_public')
      const pubDoc = await t.get<PublicAuction>(pubRef)
      const pub = pubDoc.data()
      pub[id] = {
        timestampEnd: listing.timestampEnd,
        currentBid: listing.finalBid ?? listing.startingBid,
        label: `${ITEMS[listing.item]} ×${listing.count}`,
        bids: listing.bids,
      }
      await t.update(pubRef, pub)
    })
  }
  // TODO: Rebuild the entire DB
}

const auction_cron = async () => {}

