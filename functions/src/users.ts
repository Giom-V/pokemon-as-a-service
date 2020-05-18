import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { getTradeHistory } from './gts';
import { Badge } from './badge';
import { getDayCareHistory } from './day-care';
import { UserDoc } from './db-types';
import { POKEDOLL, SHINY_CHARM, CATCH_CHARM_RBY, CATCH_CHARM_GSC } from './game-config';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;

exports.create_user = functions.https.onCall(async (_, context) => {
  const userId = context.auth.uid
  const email = context.auth.token.email

  if (!email || !email.includes('@google.com')) {
    throw new functions.https.HttpsError('unauthenticated',
      `Sorry, only Googlers can do this... :'(`)
  }

  const usersRef = db.collection('users').doc(userId);
  const userDoc = await usersRef.get()
  if (userDoc.exists) {
    throw new functions.https.HttpsError('already-exists',
      'You are not allowed to do this!!! >:|')
  }
  const defaultUser = {
    items: {
      pokeball: 5,
      greatball: 5,
      ultraball: 5,
      safariball: 1,
      lureball: 1,
      moonball: 1,
      levelball: 1,
      heavyball: 1,
      friendball: 1,
      loveball: 1,
      fastball: 1,
      competitionball: 1,
      masterball: 0,
    },
    ldap: email.substring(0, email.indexOf('@google.com')),
    currentBadges: [
      'potw-001',
      'potw-004',
      'potw-007',
    ],
    lastPokeball: Date.now(),
    hiddenItemsFound: [],
    eggs: [],
    location: 'US-MTV',
    settings: {
      pokeindex: false,
      union: false,
      disableRealtime: false,
    }
  } as UserDoc
  await usersRef.set(defaultUser)

  return {
    html: 'Welcome to the world of Pokemon!'
  }
})

exports.settings = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {
    union,
    pokeindex,
    disableRealtime,
    flagMart2,
    flagPokedex2,
    flagSearch2,
  } = data

  const usersRef = db.collection('users').doc(userId);
  if (union !== undefined) {
    const doc = await usersRef.get()
    const {currentBadges, hiddenItemsFound} = doc.data()
    // const mailingBadges = [
    //   {'potw-010': 'SjJ2qGhv793FmQ9Kg97D'},
    //   {'potw-011': 'RSdXKGl6o5kaCdkiCG3N'},
    //   {'potw-012': '37nU4XwKiXb4wKmKXEgA'},
    //   {'potw-013': 'K9UPG0XVsnkLaWvwmc4y'},
    //   {'potw-014': '4jGiSTQEdXLXccIFw5jX'},
    //   {'potw-015': 'inZolT7nsMaqVVrGNCIL'},
    //   {'potw-016': '0oYVDrMheVgHRtv6CnQJ'},
    //   {'potw-017': 'aQFJCRCNvov3Jls96fWy'},
    //   {'potw-018': 'mv38OVP3ijpUDcQ3dGKV'},
    //   {'potw-019': 'Qp5dpFLePpg0i6J9R4Hs'},
    //   {'potw-020': 'zbakYuUTv1M8gNxnYXxh'},
    //   {'potw-021': 'N308QRurAKqkWb02XLny'},
    //   {'potw-022': 'JqNuY67CiTKjBNAtzZkC'},
    //   {'potw-023': 'n89XJFUPTdtnGRglU5jw'},
    //   {'potw-024': '8RIuQ1HTjCpZWt6CDu7r'},
    //   {'potw-025': 'lrxq6eKpisAlzsv9WjFo'},
    //   {'potw-026': 'HBZ3TjQ0jAG2uBI634gq'},
    //   {'potw-027': 'SyjNwlD95bCgWVeG2J9t'},
    //   {'potw-028': 'kUndfTV2YTvP3y7x2ODE'},
    //   {'potw-029': 'dSyHTlecjgFdHMjQOGpQ'},
    //   {'potw-030': 'Iq8pIjsrhS499rvzrAzR'},
    //   {'potw-031': 'ZI8VzFf08F5QF99Ia3v8'},
    //   {'potw-032': 'Picz6tJQ5JclaJ59KVY2'},
    //   {'potw-033': 'eMhCa34X0nuWfxYQYOIJ'},
    //   {'potw-034': '6MCMxER3DK07tRS9yux3'},
    //   {'potw-035': 'KvoRvFVBaeiNWzh9eh9d'},
    //   {'potw-036': 'cpPxiZ0t60eW3IKYALNm'},
    //   {'potw-037': 's3zS6mtCWf6s3dtQMcq3'},
    //   {'potw-038': 'iQCcaObmLUtIsIftPM1u'},
    //   {'potw-039': 'yt8IwHr1K4ZEQ3BzAD2z'},
    //   {'potw-040': 'T4bEhKdRWh6LY14ZDbIf'},
    //   {'potw-041': 'EB5rPKFHZHSoIhX7JKav'},
    //   {'potw-042': 'Yth8knD5gTyg3swTkgpW'},
    //   {'potw-043': 'nJal8vqZGLkeviLtOLRI'},
    //   {'potw-044': 'eL63U9db8DZ5XezG3IhA'},
    //   {'potw-045': 'xLGEF2Q8FiS1JHpITmUh'},
    //   {'potw-046': 'aRyldTWkmcBLpAuMZfAL'},
    //   {'potw-047': 'Owd0nuO1wlXCQkkWnUer'},
    //   {'potw-048': 'GVKghcrdyHlbrDs9C67w'},
    //   {'potw-049': 'B4QOruGeCaLb9jMblYgQ'},
    //   {'potw-050': 'EGmmSsusogVg3cVEEVgH'},
    //   {'potw-051': 'wIbeGsE92IFCDGQTcePx'},
    //   {'potw-052': 'QaHIjIE2OF6V7H4SmzcV'},
    //   {'potw-053': 'vnRKAXe0jvJjfo3Ptcuk'},
    //   {'potw-054': 'ZTCx58zghNtpmSnPZbU0'},
    //   {'potw-055': 'FQh2bWY6H0lzejfesAn5'},
    //   {'potw-056': 'n2XMyFIILYPDI0RkcDJz'},
    //   {'potw-057': '1lf88RdTfrETKfVYT4vK'},
    //   {'potw-058': 'ulCywHTZRbijEv8tITYT'},
    //   {'potw-059': 'Qe73RXyipdSAwkn6IUi0'},
    //   {'potw-060': 'bMlVKd28Jdp24yF3m6JX'},
    //   {'potw-062': '3HXUg6Ou0Nk8jKXomdvv'},
    //   {'potw-063': '5vm2rgahG429A7GSmQFs'},
    //   {'potw-064': 'SblZ7Mn1ZLDjBEPbc7Qv'},
    //   {'potw-065': '0zbKujRs5plcig9UDPIK'},
    //   {'potw-066': '6Vw2OVVyEBYV2lpXgufj'},
    //   {'potw-067': 'Mh7EOaGHm4iorqAHr6MV'},
    //   {'potw-068': 'u55cIQQUN1z74tfgmmsi'},
    //   {'potw-070': 'HukSr3a6E9wxuAv21EW9'},
    //   {'potw-073': 'skmhCsagjbXcNYqWE8Vx'},
    // ]
    // if (union) {
      // mailingBadges.forEach(badge => {
      //   const key = Object.keys(badge)[0] // potw-010
      //   const value = Object.values(badge)[0] // SjJ2qGhv793FmQ9Kg97D
      //   if (!hiddenItemsFound.includes(value)) {
      //     currentBadges.push(key)
      //     hiddenItemsFound.push(value)
      //   }
      // })
    // }

    await usersRef.update({
      'settings.union': union,
      hiddenItemsFound,
      currentBadges
    })

    return {
      html: 'ok'
    }
  }

  if (pokeindex !== undefined) {
    await usersRef.update({
      'settings.pokeindex': pokeindex
    })

    return {
      html: 'ok'
    }
  }

  if (disableRealtime !== undefined) {
    await usersRef.update({
      'settings.disableRealtime': disableRealtime
    })

    return {
      html: 'ok'
    }
  }

  if (flagPokedex2 !== undefined) {
    await usersRef.update({
      'settings.flagPokedex2': flagPokedex2
    })
    return { html: 'ok' }
  }

  if (flagMart2 !== undefined) {
    await usersRef.update({
      'settings.flagMart2': flagMart2
    })
    return { html: 'ok' }
  }

  if (flagSearch2 !== undefined) {
    await usersRef.update({
      'settings.flagSearch2': flagSearch2
    })
    return { html: 'ok' }
  }

  throw new functions.https.HttpsError('invalid-argument', 'That is not a valid setting');
})

exports.npc = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    // You can't delete a non-existent account
    throw new functions.https.HttpsError('failed-precondition', 'You cannot delete this account')
  }
  const userData = doc.data()
  userData.ldap = ''
  await db.collection('users').doc(`npc-${userId}`).set(userData)
  await db.collection('users').doc(userId).delete()
  await admin.auth().deleteUser(userId)

  return {
    html: 'You have reset your account.'
  }
});

exports.user_dowsing = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid 

  const doc = await db.collection('users').doc(userId).get()
  const {hiddenItemsFound} = doc.data()

  const hiddenItems = await db.collection('hiddenItems')
    .where('active', '==', true)
    .get()

  const itemsFound = []

  hiddenItems.forEach(snapshot => {
    if (hiddenItemsFound.includes(snapshot.id)) {
      itemsFound.push({
        id: snapshot.id,
        badge: snapshot.data().badge,
        keyItem: snapshot.data().keyItem,
      })
    }
  })

  return {
    data: itemsFound,
    totalItemsCount: hiddenItems.docs.length
  }
});

function getBadgeNumber(badge: string): number {
  const b = Badge.toBadge(badge)
  return b.id
}

function insertIntoSet(sets: PokedexSet, badge: string) {
  const id = getBadgeNumber(badge)
  if (id <= 151) {
    sets.kanto.add(id)
  } else if (id <= 251) {
    sets.johto.add(id)
  } else if (id <= 386) {
    sets.hoenn.add(id)
  } else if (id <= 493) {
    sets.sinnoh.add(id)
  } else if (id <= 649) {
    sets.unova.add(id)
  } else if (id <= 721) {
    sets.kalos.add(id)
  } else if (id <= 807) {
    sets.alola.add(id)
  } else if (id <= 809) {
    sets.lost.add(id)
  }
}

interface PokedexSet {
  kanto: Set<number>
  johto: Set<number>
  hoenn: Set<number>
  sinnoh: Set<number>
  unova: Set<number>
  kalos: Set<number>
  alola: Set<number>
  lost: Set<number>
}

exports.user_pokedex = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid

  const pokemonSet: PokedexSet = {
    kanto: new Set(),
    johto: new Set(),
    hoenn: new Set(),
    sinnoh: new Set(),
    unova: new Set(),
    kalos: new Set(),
    alola: new Set(),
    lost: new Set(),
  }

  const userDoc = await db.collection('users').doc(userId).get()
  if (!userDoc.exists || !userDoc.data()) {
    throw new functions.https.HttpsError('invalid-argument', 'This user does not exist')
  }
  const {currentBadges} = userDoc.data()

  if (currentBadges.length) {
    currentBadges.forEach(badge => {
      insertIntoSet(pokemonSet, badge)
    })
  }

  const releasedDoc = await db.collection('users').doc(userId)
    .collection('adventureLog')
    .doc('released')
    .get()

  if (releasedDoc.exists) {
    const releasedBadges = releasedDoc.data().releasedBadges
    releasedBadges.forEach(badge => {
      insertIntoSet(pokemonSet, badge)
    })
  }

  const {entriesCreated, entriesCompleted} = await getTradeHistory(userId)
  if (entriesCompleted) {
    for (const doc of entriesCompleted) {
      const {lookingFor} = doc
      let badgeId = doc.lookingForId
      if (!badgeId && lookingFor) {
        const pokemonLookup = await db.collection('badges')
          .where('species', '==', lookingFor.trim())
          .get()
        if (pokemonLookup.empty) {
          console.error(`Error! LF Species "${lookingFor}" DNE`)
          continue;
        }
        badgeId = pokemonLookup.docs[0].id
      }
      if (badgeId) {
        insertIntoSet(pokemonSet, badgeId)
      }
    }
  }
  if (entriesCreated) {
    for (const doc of entriesCreated) {
      const {species} = doc
      let badgeId = doc.speciesId
      if (!badgeId && species) {
        const pokemonLookup = await db.collection('badges')
          .where('species', '==', species.trim())
          .get()
        if (pokemonLookup.empty) {
          console.error(`Error! S Species "${species}" DNE`)
          continue;
        }
        badgeId = pokemonLookup.docs[0].id
      } 
      if (badgeId) {
        insertIntoSet(pokemonSet, badgeId)
      }
    }
  } else {
    console.warn('GTS trades will not be factored into the Pokedex computation')
  }

  const itemsUsed = await db.collection('users')
    .doc(userId)
    .collection('adventureLog')
    .doc('itemHistory')
    .get()

  let itemsUsedArray;
  if (itemsUsed.exists && itemsUsed.data().upToDate) {
    itemsUsedArray = itemsUsed.data().items
  } else {
    const itemsUsedSnapshots = await db.collection('items-history')
      .where('userId', '==', userId)
      .get()
    itemsUsedArray = itemsUsedSnapshots.docs.map(doc => doc.data())
    await db.collection('users')
      .doc(userId)
      .collection('adventureLog')
      .doc('itemHistory')
      .set({ items: itemsUsedArray, upToDate: true })
  }

  itemsUsedArray.forEach(data => {
    const {target, offeredPkmn, seekingPkmn} = data
    if (target) insertIntoSet(pokemonSet, target)
    if (offeredPkmn) insertIntoSet(pokemonSet, offeredPkmn)
    if (seekingPkmn) insertIntoSet(pokemonSet, seekingPkmn)
  })

  const {daycare} = await getDayCareHistory(userId)
  if (daycare && daycare.length) {
    daycare.forEach(momentcare => {
      insertIntoSet(pokemonSet, momentcare.fatherSpeciesId)
    })
  }

  console.log(pokemonSet)

  const kanto = Array.from(pokemonSet.kanto)
  const johto = Array.from(pokemonSet.johto)
  const hoenn = Array.from(pokemonSet.hoenn)
  const sinnoh = Array.from(pokemonSet.sinnoh)
  const unova = Array.from(pokemonSet.unova)
  const kalos = Array.from(pokemonSet.kalos)
  const alola = Array.from(pokemonSet.alola)
  const lost = Array.from(pokemonSet.lost)

  // Update user stats
  await db.runTransaction(async transaction => {
    const user = await transaction.get(userDoc.ref)
    const {ldap, hiddenItemsFound} = user.data()
    const getShinyCharm =
      kanto.length === 151 &&
      johto.length === 100
    // Shiny Charm Check
    if (getShinyCharm && !hiddenItemsFound.includes(SHINY_CHARM)
    ) {
      hiddenItemsFound.push(SHINY_CHARM)
      console.log(`Gave a shiny charm to ${ldap}@ ${userId}`)
    } else if (!getShinyCharm && hiddenItemsFound.includes(SHINY_CHARM)) {
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(SHINY_CHARM), 1)
      console.log(`Removed a shiny charm from ${ldap}@ ${userId}`)
    }
    // Catch Charm Check RBY -> GSC
    if (kanto.length >= 60 && !hiddenItemsFound.includes(CATCH_CHARM_RBY)) {
      hiddenItemsFound.push(CATCH_CHARM_RBY)
      console.log(`Gave a RED catch charm to ${ldap}@ ${userId}`)
    } else if (kanto.length < 60 && hiddenItemsFound.includes(CATCH_CHARM_RBY)) {
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(CATCH_CHARM_RBY), 1)
      console.log(`Removed a RED catch charm from ${ldap}@ ${userId}`)
    }
    // Catch Charm Check GSC -> RSE
    if (johto.length >= 40 && !hiddenItemsFound.includes(CATCH_CHARM_GSC)) {
      hiddenItemsFound.push(CATCH_CHARM_GSC)
      console.log(`Gave a GSC catch charm to ${ldap}@ ${userId}`)
    } else if (johto.length < 40 && hiddenItemsFound.includes(CATCH_CHARM_GSC)) {
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(CATCH_CHARM_GSC), 1)
      console.log(`Removed a GSC catch charm from ${ldap}@ ${userId}`)
    }
    // Update DB
    await transaction.update(userDoc.ref, {
      hiddenItemsFound,
      pokedex: {
        kanto: kanto.length,
        johto: johto.length,
        hoenn: hoenn.length,
        sinnoh: sinnoh.length,
        unova: unova.length,
        kalos: kalos.length,
        alola: alola.length,
        lost: lost.length
      }
    })
  })

  return {
    kanto, johto, hoenn, sinnoh, unova, kalos, alola, lost,
  }
})

exports.user_adventurelog_clear = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {field} = data
  const validFields = ['battleBox', 'gts', 'itemHistory']
  if (!validFields.includes(field)) {
    throw new functions.https.HttpsError('invalid-argument', 'What are you even doing?')
  }
  await db.collection('users').doc(userId).collection('adventureLog').doc(field).delete()
  return {}
})

exports.user_location = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {location} = data
  const user = await db.collection('users').doc(userId).get()
  const {hiddenItemsFound} = user.data() as UserDoc
  if (!hiddenItemsFound.includes(POKEDOLL)) {
    throw new functions.https.HttpsError('failed-precondition',
      'You have no way to travel! Perhaps you should find a transit pass.')
  }
  // Update DB
  return await db.collection('users').doc(userId).update({
    location
  })
})
