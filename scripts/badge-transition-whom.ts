import { Badge } from "../shared/src/badge3";

const admin = require('firebase-admin');
import * as admints from 'firebase-admin'

import {FieldValue} from '@google-cloud/firestore'
import { myPokemon } from "../shared/src/badge-inflate";

// const FieldValue = admin.firestore.FieldValue;

admin.initializeApp({
  storageBucket: 'pokemon-of-the-week.appspot.com',
  credential: admin.credential.cert(require('../functions/src/fb-credentials.json'))
});
const db = admin.firestore()
const settings = {timestampsInSnapshots: true};
db.settings(settings);

async function forEveryUser(cb, lastDoc?: any) {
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
    console.log('ld...', lastDoc.id)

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

type NewPokemonMap = Record<string, number | FirebaseFirestore.FieldValue | undefined>

export const addPokemon = (user: NewPokemonMap, pkmn: Badge, count = 1) => {
  if (user === undefined) {
    console.info('Creating user.pokemon map')
    user = {}
  }
  const [id, personality] = pkmn.fragments
  const key = `pokemon.${id}.${personality}`
  if (user[key] && typeof user[key] === 'number') {
      (user[key]! as number) += count
  } else {
    user[key]! = count
  }
}

export const addRawPokemon = (user: NewPokemonMap, pkmn: Badge, count = 1) => {
  if (user === undefined) {
    console.info('Creating user.pokemon map')
    user = {}
  }
  const [id, personality] = pkmn.fragments
  const key = `${id}.${personality}`
  if (user[key] && typeof user[key] === 'number') {
      (user[key]! as number) += count
  } else {
    user[key]! = count
  }
}

async function whoHasCorruptedData() {
  const corruptedSet = new Set()
  await forEveryUser(async (ref, user, uid, txn) => {
    // const ldap = 'fleker'
    // const user = await getData(ldap)
    console.log(uid)
    if (!user) throw new Error('No data for user exists. How did that happen?')
    const {pokemon, ldap} = user
    if (!pokemon) return console.error(`User ${uid} has no Pokemon`)

    for (const [key, value] of Object.entries(pokemon)) {
      if (typeof value === 'number') {
        corruptedSet.add(ldap)
        console.log(`${ldap}: > ${key}: ${value}`)
        break
      }
    }
  })
  console.log([...corruptedSet])
  console.log([...corruptedSet].length)
}

async function fixCorruptedData() {
  const corruptedSet = new Set()
  await forEveryUser(async (ref, user, uid, txn) => {
    // const ldap = 'fleker'
    // const user = await getData(ldap)
    console.log(uid)
    if (!user) throw new Error('No data for user exists. How did that happen?')
    const {pokemon, ldap} = user
    if (!pokemon) return console.error(`User ${uid} has no Pokemon`)
    const newPokemonMap: NewPokemonMap = {}
    let needsUpdate = false

    for (const [key, value] of Object.entries(pokemon)) {
      if (typeof value === 'number') {
        corruptedSet.add(ldap)
        needsUpdate = true
        addPokemon(newPokemonMap, Badge.from2023(key), value as number)
        newPokemonMap[`pokemon.${key}`] = admin.firestore.FieldValue.delete()
        // newPokemonMap[key] = undefined
      }
    }
    if (needsUpdate) {
      console.log(newPokemonMap)
      txn.update(ref, newPokemonMap)
    }
  })
  console.log([...corruptedSet])
  console.log([...corruptedSet].length)
}

async function fixUserCorruptedData(uid: string) {
  // const ldap = 'fleker'
  const userRef = await db.collection('users').doc(uid)
  const userDoc = await userRef.get()
  const user = userDoc.data()
  if (!user) throw new Error('No data for user exists. How did that happen?')
  const {pokemon, ldap} = user
  if (!pokemon) return console.error(`User ${uid} has no Pokemon`)
  const newPokemonMap: NewPokemonMap = {}
  let needsUpdate = false

  for (const [key, value] of Object.entries(pokemon)) {
    if (typeof value === 'number') {
      needsUpdate = true
      addPokemon(newPokemonMap, Badge.from2023(key), value as number)
      newPokemonMap[`pokemon.${key}`] = admin.firestore.FieldValue.delete()
      // newPokemonMap[key] = undefined
    }
  }
  if (needsUpdate) {
    console.log(newPokemonMap)
    userRef.update(newPokemonMap)
  }
}

async function fixTrailingDollarPkmn() {
  const corruptedSet = new Set()
  await forEveryUser(async (ref, user, uid, txn) => {
    // const ldap = 'fleker'
    // const user = await getData(ldap)
    console.log(uid)
    if (!user) throw new Error('No data for user exists. How did that happen?')
    const {pokemon, ldap} = user
    if (!pokemon) return console.error(`User ${uid} has no Pokemon`)
    const newPokemonMap: NewPokemonMap = {}
    let needsUpdate = false

    for (const [key, value] of [...myPokemon(pokemon)]) {
      if (key.endsWith('$')) {
        corruptedSet.add(ldap)
        needsUpdate = true
        const badge = new Badge(key)
        addPokemon(newPokemonMap, badge, value as number)
        const f = badge.fragments
        newPokemonMap[`pokemon.${f[0]}.${f[1]}$`] = admin.firestore.FieldValue.delete()
        // newPokemonMap[key] = undefined
      }
    }
    if (needsUpdate) {
      console.log(newPokemonMap)
      txn.update(ref, newPokemonMap)
    }
  })
  console.log([...corruptedSet])
  console.log([...corruptedSet].length)
}

async function fixBanks(doc = 'pokemon') {
  await forEveryUser(async (ref: admints.firestore.DocumentReference<admints.firestore.DocumentData>, _, uid, txn) => {
    // if (uid !== 'veXJXuNwZ7RsUXV6tQqWjboQOy03') return
    const userBank = ref.collection('archive').doc(doc)
    const bank = await userBank.get()
    // const ldap = 'fleker'
    // const user = await getData(ldap)
    console.log(uid)
    if (!bank) throw new Error('No data for user exists. How did that happen?')
    const pokemon = bank.data()
    // if (!pokemon) return console.error(`User ${uid} has no Pokemon`)
    if (!pokemon) return
    const newPokemonMap: NewPokemonMap = {}
    let needsUpdate = false

    for (const [key, value] of Object.entries(pokemon)) {
      if (typeof value === 'number') {
        needsUpdate = true
        console.log(key, value)
        addRawPokemon(newPokemonMap, Badge.from2023(key), value as number)
        newPokemonMap[`${key}`] = admin.firestore.FieldValue.delete()
        // newPokemonMap[key] = undefined
      }
    }
    if (needsUpdate) {
      console.log(newPokemonMap)
      txn.update(userBank, newPokemonMap)
    }
  })
}

async function main() {
  await fixBanks('pokemon1')
}

main()
