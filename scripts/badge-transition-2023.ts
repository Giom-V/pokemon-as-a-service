import { Badge } from "../shared/src/badge3";

const admin = require('firebase-admin');

const FieldValue = require('firebase-admin').firestore.FieldValue;

admin.initializeApp({
  storageBucket: 'pokemon-of-the-week.appspot.com',
  credential: admin.credential.cert(require('../functions/src/fb-credentials.json'))
});
const db = admin.firestore()
const settings = {timestampsInSnapshots: true};
db.settings(settings);

async function forEveryUser(cb, lastDoc?: string) {
  const LIMIT = 300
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
    console.log('ld', lastDoc)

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
        // 1. DB REF, 2. USER DATA, 3. USERID, 4. TXN
        await cb(ref, user, doc.id, transaction)
      })
      // console.log(doc.id)
    }

    if (querySnapshot.docs.length < LIMIT) {
      break // Exit loop once we've iterated through everyone
    }
  }
}

async function getData(ldap) {
  const recipients = await db.collection('users')
    .where('ldap', '==', ldap)
    .get()
  console.log(`Found ${recipients.docs.length}`)
  if (!recipients.docs.length) {
    return
  }
  const recipient = recipients.docs[0]
  console.log(recipient.id)
  const data = recipient.data()
  const ds = JSON.stringify(data)
  return data
}

async function updateData(ldap, data) {
  const recipients = await db.collection('users')
    .where('ldap', '==', ldap)
    .get()
  console.log(`Found ${recipients.docs.length}`)
  if (!recipients.docs.length) {
    return
  }
  await recipients.docs[0].ref.update(data)
  return data
}

type NewPokemonMap = Record<string, Record<string, number>>

export const addPokemon = (user: NewPokemonMap, pkmn: Badge, count = 1) => {
  if (user === undefined) {
    console.info('Creating user.pokemon map')
    user = {}
  }
  const [id, personality] = pkmn.fragments
  if (user[id]) {
    if (user[id][personality] !== undefined && user[id][personality]! > 0) {
      user[id][personality]! += count
    } else {
      user[id][personality]! = count
    }
  } else {
    user[id] = {
      [personality]: count
    }
  }
}

async function migrateUserDataInOneGo() {
  await forEveryUser(async (ref, user, uid, txn) => {
    // const ldap = 'fleker'
    // const user = await getData(ldap)
    console.log(uid)
    if (!user) throw new Error('No data for user exists. How did that happen?')
    const {pokemon, settings} = user
    if (!pokemon) return console.error(`User ${uid} has no Pokemon`)
    if (settings && !settings.union) {
      return console.info(`User ${uid} has no mystery gift`)
    }
    if (uid==='6MjOEyK0V7Z4r7Lq0C7SzFvzyPU2') return
    if (uid==='dShL7GAG6tczjYzBBCZAcx7nHW13') return
    if (uid==='M3dmf4MbbteUi7rw7rtEIqEXcOn1') return
    if (uid==='wLhPkx9mDAf6e9VDHBRiXVFmmeP2') return
    if (uid==='qCZ5pFS7DYYPiCxtqxMUYeJjcj43') return
    if (uid==='FrqT1kXxAwRzrYCuyXaF1PChqPu2') return
    if (uid==='SQCAt4dKZoWbxTaw6luSU6uHYwN2') return
    if (uid==='6py6qZaDB1YiyhWKcqsKoV78KRC3') return
    if (uid==='9cUMHsVna9cs34nDdBqOBVcKtFI2') return
    if (uid==='GKtcQfWaVbcfK1imgImAvmBzPGJ3') return
    if (typeof Object.values(pokemon)[0] !== 'number') {
      return console.info(`User ${uid} already double-mapped`)
    }
    console.log(`User ${uid} has ${Object.keys(pokemon).length} distinct pkmn`)
    const newPokemonMap: NewPokemonMap = {}
    for (const [key, value] of Object.entries(pokemon)) {
      addPokemon(newPokemonMap, Badge.from2023(key), value as number)
    }
    // console.log(newPokemonMap)
    // console.log(`    Estimated size of Pokemon Map: ${JSON.stringify(pokemon).length} bytes`)
    // console.log(`    Estimated size of new map:     ${JSON.stringify(newPokemonMap).length} bytes`)
    // 80568/83786 = 0.961592
    // await updateData(ldap, { pokemon: newPokemonMap })
    txn.update(ref, { pokemon: newPokemonMap })
    // await ref.update({ pokemon: newPokemonMap })
  })
}

async function whoHasCorruptedData() {
  const corruptedSet = new Set()
  await forEveryUser(async (ref, user, uid, txn) => {
    // const ldap = 'fleker'
    // const user = await getData(ldap)
    console.log(uid)
    if (!user) throw new Error('No data for user exists. How did that happen?')
    const {pokemon, ldap, settings} = user
    if (!pokemon) return console.error(`User ${uid} has no Pokemon`)

    for (const [key, value] of Object.entries(pokemon)) {
      if (typeof value === 'number') {
        corruptedSet.add(ldap)
        console.log(`${ldap}: > ${key}: ${value}`)
      }
    }
  })
  console.log([...corruptedSet])
  console.log([...corruptedSet].length)
}

async function main() {
  await forEveryUser(async (ref, user, uid, txn) => {
    // const ldap = 'fleker'
    // const user = await getData(ldap)
    console.log(uid)
    if (!user) throw new Error('No data for user exists. How did that happen?')
    const {pokemon, settings} = user
    if (!pokemon) return console.error(`User ${uid} has no Pokemon`)
    if (settings && !settings.union) {
      return console.info(`User ${uid} has no mystery gift`)
    }
    if (uid==='6MjOEyK0V7Z4r7Lq0C7SzFvzyPU2') return
    if (uid==='dShL7GAG6tczjYzBBCZAcx7nHW13') return
    if (uid==='M3dmf4MbbteUi7rw7rtEIqEXcOn1') return
    if (uid==='wLhPkx9mDAf6e9VDHBRiXVFmmeP2') return
    if (uid==='qCZ5pFS7DYYPiCxtqxMUYeJjcj43') return //5
    if (uid==='FrqT1kXxAwRzrYCuyXaF1PChqPu2') return
    if (uid==='SQCAt4dKZoWbxTaw6luSU6uHYwN2') return
    if (uid==='6py6qZaDB1YiyhWKcqsKoV78KRC3') return
    if (uid==='9cUMHsVna9cs34nDdBqOBVcKtFI2') return
    if (uid==='GKtcQfWaVbcfK1imgImAvmBzPGJ3') return
    if (uid==='NX6dK17HvWUv0uDtlEWdPPmmIHG3') return // 10
    if (uid==='m2KAovHKhkQKOPbW3D3pwFOMB6A3') return
    if (uid==='mlUwnCiDEcZTNvbfdaZuljJX56m2') return
    if (uid==='bIJbcMvEX1UfWT5SZV33ONsLCTz2') return
    if (uid==='xNRH8fkmSmfE4vgSHoIzlbzCyKh1') return
    if (uid==='nB0BgDVYOYMZC4n1l72BJw3qRLM2') return // 15
    if (uid==='Isp0R9NkD6Qrrd72TKqNnjd6cUn2') return
    if (uid==='ZKAjQ8y0isTMqEFA64zmEiNuRw42') return
    if (uid==='d9MnVsboIQe7LiNKDNQVc6SMTn02') return
    if (uid==='5OeRo9EGBqaTt9gd32tGw225ZgI2') return
    if (uid==='Z0y68LEGQJhm4q9DixwfRkRp4243') return
    if (uid==='XCGQngMoDNbodP19EmDvyI42VjB3') return
    if (uid==='4wkhqcxfAhdJvPxcf5vwvAZKW2v2') return
    if (uid==='OEPlhBWfyHcc5VhLq8f8M1vXXpB3') return
    if (uid==='hX0stdDyg9cObDgO7pIgYBBDJy22') return
    if (uid==='m6Ke9GlJWOdR65k5e7T1TrxVg4d2') return
    if (uid==='oH6DZlhQrVgOpQMiTP8pThQUrIv2') return
    if (uid==='zOtc4jrv9CdoHV0JqwGinDSKKo73') return
    if (typeof Object.values(pokemon)[0] !== 'number') {
      return console.info(`User ${uid} already double-mapped`)
    }
    console.log(`User ${uid} has ${Object.keys(pokemon).length} distinct pkmn`)
    const newPokemonMap: NewPokemonMap = {}
    for (const [key, value] of Object.entries(pokemon)) {
      addPokemon(newPokemonMap, Badge.from2023(key), value as number)
    }
    // console.log(newPokemonMap)
    // console.log(`    Estimated size of Pokemon Map: ${JSON.stringify(pokemon).length} bytes`)
    // console.log(`    Estimated size of new map:     ${JSON.stringify(newPokemonMap).length} bytes`)
    // 80568/83786 = 0.961592
    // await updateData(ldap, { pokemon: newPokemonMap })
    txn.update(ref, { pokemon: newPokemonMap })
    // await ref.update({ pokemon: newPokemonMap })
  })
}

main()
