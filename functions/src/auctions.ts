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
    if (user.items[item] === undefined || user.items[item]! < count) {
      throw new functions.https.HttpsError('failed-precondition',
        `You do not have enough ${item} to sell`)
    }
    // TODO: Cannot auction key items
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

  // Verify user is eligible to do this
  // - Is bid higher
  // - Is auction still active
  // - Cannot bid on your own items
  // - Does user have enough pokeballs
  // Update bid

  // Update public doc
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

const auction_cron = async () {}

