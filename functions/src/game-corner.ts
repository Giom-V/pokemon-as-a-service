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
    'ultraball'
  ],
  4: [
    'thunderstone',
    'firestone',
    'waterstone',
    'moonstone',
    'leafstone'
  ],
  5: [
    // Placeholder for evolutionary hold item
    'ultraball',
  ],
  6: [
    'masterball',
  ]
}

const LOTTO_SIZE = 6 // Draw LOTTO_SIZE numbers
const LOTTO_MAX = 25 // Numbers 0 - LOTTO_MAX

function stringToLotto(input) {
  let lotto = ''
  for (let i = 0; i < LOTTO_SIZE; i++) {
    lotto += (input.charCodeAt(i) % LOTTO_MAX) + ' '
  }
  return lotto
}

function match(input, lotto) {
  // Match right-to-left
  // console.log(input, lotto)
  const inputArr = input.split(' ')
  const lottoArr = lotto.split(' ')
  let matches = 0
  for (let i = LOTTO_SIZE - 1; i >= 0; i--) {
    for (let j = LOTTO_SIZE - 1; j >= 0; j--) {
      if (inputArr[i] === lottoArr[j]) {
        matches++
        i--
      }
    }
  }
  return matches
}

function getUserLotto(user) {
  const date = new Date()
  let charSum = 0
  user = user + date.toDateString()
  user.split('').map(k => charSum = charSum + k.charCodeAt(0))
  let charString = ''
  for (let k = 0; k < LOTTO_SIZE; k++) {
    const charCode = charSum / (LOTTO_SIZE + charSum) * (k + 12) +
    date.getDate() * charSum * (k + 12) -
    date.getDay() * charSum * (k + 12)
    charString += String.fromCharCode(charCode)
  }
  return stringToLotto(charString)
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
    let {ticket, grandPrizes} = lottoDoc.data()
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