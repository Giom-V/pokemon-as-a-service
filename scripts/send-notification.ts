const title = 'Terapagos is now appearing in Raids'
const body = 'You can now create a 6-Star raid'
const domain = 'https://pokemon-of-the-week.firebaseapp.com'
const link = `${domain}/raids`
const icon = `${domain}/images/sprites/quests/potw-1024-shiny.png`

import * as admin from 'firebase-admin'
import * as S from '../shared/src/server-types'

admin.initializeApp({
  storageBucket: 'pokemon-of-the-week.appspot.com',
  credential: admin.credential.cert(require('../service-key.json'))
});
const db = admin.firestore()
const settings = {timestampsInSnapshots: true};
db.settings(settings);

async function forEveryUser(cb, lastDoc = undefined) {
  const LIMIT = 900
  while (true) {
    const querySnapshot = await (async () => {
      if (lastDoc) {
        // console.log('New iteration: start after', lastDoc.id)
        return await db.collection('users')
          .orderBy('ldap')
          .startAfter(lastDoc)
          .limit(LIMIT)
          .get()
      } else {
        return await db.collection('users')
        .orderBy('ldap')
        .limit(LIMIT)
        .get()
      }
    })()
    // Update token
    lastDoc = querySnapshot.docs[querySnapshot.docs.length-1];
    // console.log('ld', lastDoc)

    for (let i = 0; i < querySnapshot.size; i++) {
      const doc = querySnapshot.docs[i]
      // console.log(doc.id);
      if (doc.id.indexOf('npc') > -1) {
          // This is a virtual user, mostly used for testing and GTS
          continue;
      }
      const user = doc.data()
      const ref = doc.ref

      ///
      await db.runTransaction(async transaction => {
        await cb(ref, user, doc.id, transaction)
      })
      // console.log(doc.id)
    }

    if (querySnapshot.docs.length < LIMIT) {
      break // Exit loop once we've iterated through everyone
    }
  }
}

(async () => {
  await forEveryUser(async (ref, user, docId, txn) => {
    const sendInAppNotification = user?.settings?.notification?.GAME_EVENT?.inapp ?? true
    const sendFcmNotification = user?.settings?.notification?.GAME_EVENT?.push ?? true

    if (!user.notifications) {
      user.notifications = []
    }
    const dbNotification: S.Notification = {
      msg: title,
      body: body,
      link: link,
      timestamp: Date.now(),
      cat: 'GAME_EVENT',
      icon,
    }

    if (sendInAppNotification !== false) {
      if (JSON.stringify(user).length < 1_000_000) {
        user.notifications.push(dbNotification)
        try {
          await txn.update(ref, { notifications: user.notifications })
        } catch (e) {
          console.error('    > error updating DB')
        }
      }
    }
    
    if (user.fcm && user.fcm.length && sendFcmNotification !== false) {
      console.info(`User ${user.ldap} has fcm x${user.fcm?.length} for notification ${title}`)
      try {
        await admin.messaging().sendToDevice(user.fcm, {
          notification: {
            title,
            tag: 'GAME_EVENT',
            icon,
            body,
          }
        })
      } catch (e) {
        console.error(`    > error sending notification`)
      }
    }
  })
})()
