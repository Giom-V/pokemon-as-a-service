import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;
const Utils = require('./utils')

// All of thse are items
const lotteryPrizesMap = {
  2: [
    'greatball'
  ],
  3: [
    // 'safariball',
    'ultraball'
  ],
  4: [
    'thunderstone',
    'firestone',
    'waterstone',
    'moonstone',
    'leafstone',
    'sunstone',
  ],
  5: [
    'kingsrock',
    'metalcoat',
    'dragonscale',
    'upgrade',
  ],
  6: [
    'masterball',
  ]
}

const LOTTO_SIZE = 5 // Draw LOTTO_SIZE numbers
const LOTTO_MAX = 9 // Numbers 1 - LOTTO_MAX

function match(input, lotto) {
  // Match right-to-left
  // console.log(input, lotto)
  const inputArr = input.split(' ')
  const lottoArr = lotto.split(' ')
  let matches = 0
  for (let i = LOTTO_SIZE - 1; i >= 0; i--) {
    if (inputArr[i] === lottoArr[i]) {
      matches++
    }
  }
  return matches
}

function getUserLotto(user) {
  let ticket = ''
  for (let i = 0; i < LOTTO_SIZE; i++) {
    ticket += `${Math.floor(Math.random() * LOTTO_MAX + 1)} `
  }
  return ticket
}

exports.draw_lotto = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  // Check that the user hasn't down this today already
  const lottoDbId = new Date().toISOString().substr(0, 10)
  const lottoDoc = await db.collection('lottery').doc(lottoDbId).get()
  let ticket = getUserLotto(new Date().toDateString())
  let grandPrizes = 0
  if (lottoDoc.exists) {
    const {draws} = lottoDoc.data()
    ticket = lottoDoc.data().ticket
    grandPrizes = lottoDoc.data().grandPrizes
    if (draws.includes(userId)) {
      throw new functions.https.HttpsError('permission-denied', 'You already drew a ticket today')
    }
  }

  const userLotto = getUserLotto(userId)
  const matchCount = match(userLotto, ticket)
  let html = `
    <p>Your lotto ticket number is <b>${userLotto}</b>. Let's see if you have a match.</p>
    <p>Today's lucky numbers are <b>${ticket}</b>.</p>
    <p>
  `
  let item
  switch (matchCount) {
    case 0:
      html += `Hmm. None of your numbers match.`
      break;
    case 1:
      html += `Only one of your numbers match. I'm sorry.`
      break;
    case 2:
      item = Utils.randomItem(lotteryPrizesMap['2'])
      html += `Congratulations! Two digits matched, so you've won a ${item}.`
      break;
    case 3:
      item = Utils.randomItem(lotteryPrizesMap['3'])
      html += `Wow! Three digits matched, so you've won a ${item}.`
      break;
    case 4:
      item = Utils.randomItem(lotteryPrizesMap['4'])
      html += `Incredible! Four digits matched, so you've won a ${item}.`
      break;
    case 5:
      item = Utils.randomItem(lotteryPrizesMap['5'])
      html += `Amazing! Five digits matched, so you've won a ${item}.`
      break;
    case 6:
      item = Utils.randomItem(lotteryPrizesMap['6'])
      grandPrizes++
      html += `Oh my goodness, all six digits matched! You've won the jackpot prize! You've won the ${item}!`
      break;
  }
  html += `</p>`

  await db.runTransaction(async (_) => {
    let draws = []
    let matches = (matchCount >= 2) ? 1 : 0
    let sum = matchCount
    if (lottoDoc.exists) {
      draws = lottoDoc.data().draws
      draws.push(userId)
      matches += lottoDoc.data().matches
      sum += lottoDoc.data().sum
      await db.collection('lottery').doc(lottoDbId).update({
        ticket,
        draws,
        matches,
        grandPrizes,
        sum
      })
    } else {
      draws.push(userId)
      await db.collection('lottery').doc(lottoDbId).set({
        ticket,
        draws,
        matches,
        grandPrizes,
        sum
      })
    }

    if (item) {
      const userDoc = await db.collection('users').doc(userId).get()
      const {items} = userDoc.data()
      if (items[item]) {
        items[item]++
      } else {
        items[item] = 1
      }
      await db.collection('users').doc(userId).update({ items })
    }
  })

  return {
    userLotto,
    ticket,
    html
  }
})