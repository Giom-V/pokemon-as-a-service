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
    const {currentBadges, hiddenItemsFound} = doc.data()
    const mailingBadges = [
      {'potw-010': 'SjJ2qGhv793FmQ9Kg97D'},
      {'potw-011': 'RSdXKGl6o5kaCdkiCG3N'},
      {'potw-012': '37nU4XwKiXb4wKmKXEgA'},
      {'potw-013': 'K9UPG0XVsnkLaWvwmc4y'},
      {'potw-014': '4jGiSTQEdXLXccIFw5jX'},
      {'potw-015': 'inZolT7nsMaqVVrGNCIL'},
      {'potw-016': '0oYVDrMheVgHRtv6CnQJ'},
      {'potw-017': 'aQFJCRCNvov3Jls96fWy'},
      {'potw-018': 'mv38OVP3ijpUDcQ3dGKV'},
      {'potw-019': 'Qp5dpFLePpg0i6J9R4Hs'},
      {'potw-020': 'zbakYuUTv1M8gNxnYXxh'},
      {'potw-021': 'N308QRurAKqkWb02XLny'},
      {'potw-022': 'JqNuY67CiTKjBNAtzZkC'},
      {'potw-023': 'n89XJFUPTdtnGRglU5jw'},
      {'potw-024': '8RIuQ1HTjCpZWt6CDu7r'},
    ]
    if (union) {
      mailingBadges.forEach(badge => {
        const key = Object.keys(badge)[0]
        if (!hiddenItemsFound.includes(key)) {
          currentBadges.push(badge)
        }
      })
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

exports.user_dowsing = functions.https.onRequest(async (request, response) => {
  Utils.middleware(response)
  const {userId} = JSON.parse(request.body)

  const doc = await db.collection('users').doc(userId).get()
  const {hiddenItemsFound} = doc.data()

  const hiddenItems = await db.collection('hiddenItems')
    .where('active', '==', true)
    .get()

  const itemsFound = []

  hiddenItems.forEach(snapshot => {
    if (hiddenItemsFound.includes(snapshot.id)) {
      itemsFound.push(snapshot.id)
    }
  })

  response.status(200).send({
    data: itemsFound
  })
})

exports.user_pokedex = functions.https.onRequest(async (request, response) => {
  Utils.middleware(response)
  const {userId} = JSON.parse(request.body)

  const pokemonSet = new Set()

  const userDoc = await db.collection('users').doc(userId).get()
  const {currentBadges, releasedBadges} = userDoc.data()

  currentBadges.forEach(badge => {
    pokemonSet.add(badge)
  })
  console.log(pokemonSet)

  releasedBadges.forEach(badge => {
    pokemonSet.add(badge)
  })
  console.log(pokemonSet)
  
  const gtsDoc = await db.collection('gts')
    .where('completed', '==', true)
    .where('user', '==', userId)
    .get()

  await gtsDoc.forEach(async (snapshot) => {
    const {species} = snapshot.data()
    const pokemonLookup = await db.collection('badges')
      .where('species', '==', species)
      .get()
    const badgeId = pokemonLookup.docs[0].id
    pokemonSet.add(badgeId)
  })
  console.log(pokemonSet)
  
  const itemsDoc = await db.collection('items-history')
    .where('userId', '==', userId)
    .get()

  itemsDoc.forEach(snapshot => {
    pokemonSet.add(snapshot.data().target)
  })
  console.log(pokemonSet)

  response.status(200).send({
    data: Array.from(pokemonSet)
  })
})
