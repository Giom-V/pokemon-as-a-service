// node mysteryGift.js [dry]
///
import {Badge, Pokemon} from '../shared/src/badge3'
import {Users} from '../shared/src/server-types'
import { TeamsBadge, MATCH_REQS } from '../shared/src/badge2'
import { getAllPokemon } from '../shared/src/badge-inflate';
import { KEY_ITEM_QUESTS, LEGENDARY_ITEM_QUESTS } from '../shared/src/quests'
import { ItemId } from '../shared/src/items-list'
import { BadgeId } from '../shared/src/pokemon/types'
import * as admin from 'firebase-admin'

const isDryRun = process.argv[2] === 'dry'
if (isDryRun) {
  console.info('This is a dry run')
}

admin.initializeApp({
  credential: admin.credential.cert(require('../service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

type SalamanderRef = FirebaseFirestore.DocumentReference<FirebaseFirestore.DocumentData>

type IterativeCallback = (user: Users.Doc, ref: SalamanderRef) => void


const legendarySpeciesKeyMap: {[key in BadgeId]?: string} = {}
const keyItemKeyMap: {[key in BadgeId]?: string} = {}

for (const q of LEGENDARY_ITEM_QUESTS) {
  if (q.recyclable && q.encounter) {
    legendarySpeciesKeyMap[q.encounter!] = q.docId
  }
  if (q.recyclable && q.item) {
    keyItemKeyMap[q.item!] = q.docId
  }
}

for (const q of KEY_ITEM_QUESTS) {
  if (q.recyclable) {
    keyItemKeyMap[q.item!] = q.docId
  }
}

async function forEveryUser(callback: IterativeCallback | any[], altCallback?: IterativeCallback, LIMIT = 450) {
  const rdb = db
  let lastDoc: FirebaseFirestore.QueryDocumentSnapshot<FirebaseFirestore.DocumentData>
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const query = (() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let q = rdb.collection('users') as any
      if (Array.isArray(callback)) {
        // Limit our query before advancing
        q = q.where(callback[0], callback[1], callback[2])
      }
      if (lastDoc!) {
        console.log('New iteration: start after', lastDoc!.id)
        return q
          // .orderBy('ldap')

          .startAfter(lastDoc!)
          .limit(LIMIT)
      } else {
        return q
        .limit(LIMIT)
      }
    })()

    const querySnapshot = await query.get()
    // Update token
    lastDoc = querySnapshot.docs[querySnapshot.docs.length-1];

    for (let i = 0; i < querySnapshot.size; i++) {
      const doc = querySnapshot.docs[i]
      // console.log(doc.id);
      if (doc.id.indexOf('npc') > -1) {
          // This is a virtual user, mostly used for testing and GTS
          continue;
      }
      if (Array.isArray(callback)) {
        await altCallback!(doc.data() as Users.Doc, doc.ref)
      } else {
        await callback(doc.data() as Users.Doc, doc.ref)
      }
    }

    if (querySnapshot.docs.length < LIMIT) {
      break // Exit loop once we've iterated through everyone
    }
  }
}

function optionallyRecycle(hiddenItemsFound: string[], badges: BadgeId[], items: Partial<Record<ItemId, number>>) {
  let needsUpdate = false
  for (const [badgeId, questId] of Object.entries(legendarySpeciesKeyMap)) {
    // Force Shaymin-Sky to 'Shaymin' so that people can't just convert their
    // Shaymin and keep getting them for free.
    const simple = new TeamsBadge(badgeId).toSimple()
    const hasPokemon = TeamsBadge.match(simple, badges, MATCH_REQS).match
    if (!hasPokemon && hiddenItemsFound.includes(questId!)) {
      needsUpdate = true
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(questId!), 1)
    }
  }
  for (const [itemId, questId] of Object.entries(keyItemKeyMap)) {
    if (!hiddenItemsFound.includes(questId!)) continue;
    if (items[itemId] === undefined || items[itemId] <= 0) {
      needsUpdate = true
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(questId!), 1)
    }
  }
  return {
    needsUpdate,
    hiddenItemsFound,
  }
}

(async () => {
  let recycles = 0

  await forEveryUser(async (user, ref) => {
    const {ldap} = user
    let {hiddenItemsFound} = user
    const {items} = user
    if (!hiddenItemsFound) return;
    const recycleRes = optionallyRecycle(hiddenItemsFound, getAllPokemon(user), items)
    hiddenItemsFound = recycleRes.hiddenItemsFound
    const needsUpdate = recycleRes.needsUpdate

    // FIXME: It makes little sense to run this query twice,
    // but it allow for data consistency
    if (needsUpdate) {
      try {
        // console.info(`Ref ${ref.id} (${ldap}) needs update`)
        // console.log('    - fetch')
        const userDoc = await ref.get()
        const userData = userDoc.data() as Users.Doc
        const recycleRes = optionallyRecycle(hiddenItemsFound, getAllPokemon(userData), items)
        // console.log('    - get hif')
        if (!isDryRun) {
          await ref.update({
            hiddenItemsFound: recycleRes.hiddenItemsFound
          })
        }
        // console.log('    - complete update')
        // await db.runTransaction(async t => {
        //   console.log('    - fetch')
        //   const userDoc = await t.get<Users.Doc>(ref)
        //   const recycleRes = optionallyRecycle(hiddenItemsFound, getAllPokemon(userDoc.data()), items)
        //   console.log('    - get hif')
        //   await ref.update<Users.Doc>({
        //     hiddenItemsFound: recycleRes.hiddenItemsFound
        //   })
        //   console.log('    - complete update')
        // })
      } catch (e) {
        console.error(`Cannot recycle for ${ldap}: ${e}`)
      }
      // console.info(`Ref ${ref.id} (${ldap}) updated`)
      recycles++
    }
  })

  if (!isDryRun) {
    await db.collection('admin').doc('cron').update({
      adminRecycleLegendariesCron: Date.now()
    })
  }
  console.log(`OK, recycled for ${recycles} users`)
})()
