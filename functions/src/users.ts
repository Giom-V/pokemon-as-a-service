import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;
const Utils = require('./utils')

exports.create_user = functions.https.onRequest(async(request, response) => {
  Utils.middleware(response)
  const {userId, email} = JSON.parse(request.body)

  const usersRef = db.collection('users').doc(userId);
  await usersRef.set({
    items: {
      pokeball: 3, // Start with 3 Pokeballs
      greatball: 0,
      ultraball: 0,
      masterball: 0,
    },
    ldap: email.substring(0, email.indexOf('@google.com')),
    currentBadges: [
      'potw-001',
      'potw-002',
      'potw-003',
      'potw-004',
      'potw-005',
      'potw-006',
      'potw-007',
      'potw-008',
      'potw-009',
    ],
    lastPokeball: FieldValue.serverTimestamp(),
    hiddenItemsFound: [],
    eggs: {}
  })

  response.status(200).send({
    html: 'Welcome to the world of Pokemon'
  })
});

exports.settings = functions.https.onRequest(async (request, response) => {
  Utils.middleware(response)
  const {userId, union, pokeindex} = JSON.parse(request.body)

  const usersRef = db.collection('users').doc(userId);
  if (union !== undefined) {
    const doc = await usersRef.get()
    const {currentBadges} = doc.data()
    const mailingBadges = [
      'potw-010',
      'potw-011',
      'potw-012',
      'potw-013',
      'potw-014',
      'potw-015',
      'potw-016',
      'potw-017',
      'potw-018'
    ]
    if (union) {
      mailingBadges.forEach(badge => {
        currentBadges.push(badge)
      })
    } else {
      /*mailingBadges.forEach(badge => {
        currentBadges.splice(currentBadges.lastIndexOf(badge), 1)
      })*/
    }
    await usersRef.update({
      'settings.union': union,
      currentBadges
    })

    response.status(200).send({
      html: 'ok'
    })
  }

  if (pokeindex !== undefined) {
    await usersRef.update({
      'settings.pokeindex': pokeindex
    })

    response.status(200).send({
      html: 'ok'
    })
  }
})

exports.npc = functions.https.onRequest(async (request, response) => {
  Utils.middleware(response)
  const {userId} = JSON.parse(request.body)

  const doc = await db.collection('users').doc(userId).get()
  await db.collection('users').doc(`npc-${userId}`).set(doc.data())
  await db.collection('users').doc(userId).delete()

  response.status(200).send({
    html: 'You have reset your account.'
  })
});