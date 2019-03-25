const LOTTO_SIZE = 6 // You will draw LOTTO_SIZE numbers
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

function getDailyLotto() {
  const date = new Date()
  let dateString = date.toISOString().substr(0, 10)
  return getUserLotto(dateString)
}

function getUserLotto(user, superDebug) {
  const date = new Date(new Date().getTime() + 1000 * 60 * 60 * 0)
  let charSum = 0
  user = user + date.toDateString()
  user.split('').map(k => charSum = charSum + k.charCodeAt(0))
  if (superDebug) console.log(user, charSum)
  let charString = ''
  for (let k = 0; k < LOTTO_SIZE; k++) {
    const charCode = charSum / (LOTTO_SIZE + charSum) * (k + 12) +
    date.getDate() * charSum * (k + 12) -
    date.getDay() * charSum * (k + 12)

    if (superDebug) console.log(charCode)
    charString += String.fromCharCode(charCode)
  }
  if (superDebug) console.log(user, charString)
  const userLotto = charString
  // let userLotto = ''
  // if (superDebug) console.log(user, userLotto, stringToLotto(userLotto))
  // userLotto += String.fromCharCode(date.getDate())
  // if (superDebug) console.log(user, userLotto, stringToLotto(userLotto))
  // userLotto += String.fromCharCode(date.getMonth())
  // if (superDebug) console.log(user, userLotto, stringToLotto(userLotto))
  // userLotto += String.fromCharCode(date.getFullYear() - 2000)
  // if (superDebug) console.log(user, userLotto, stringToLotto(userLotto))

  // userLotto += (user.charAt(date.getMonth()) || user.charAt(user.length - 3))
  // userLotto += (user.charAt(date.getDay()) || user.charAt(user.length - 5))
  // userLotto += (user.charAt(date.getDate() - 2) || user.charAt(user.length - 7))
  // userLotto += (user.charAt(date.getDate() - 4) || user.charAt(user.length - 9))
  // if (superDebug) console.log(user, userLotto, stringToLotto(userLotto))
  // userLotto = user.charAt(date.getDate() || Math.abs(LOTTO_SIZE - date.getDate())) + user
  // userLotto = user.charAt(date.getMonth() || Math.abs(LOTTO_MAX - date.getMonth())) + user
  // userLotto = user.charAt(date.getFullYear() % LOTTO_MAX || Math.abs(LOTTO_SIZE - date.getMonth())) + user
  // userLotto = user.charAt(date.getFullYear() % user.length) + user
  // userLotto = user.charAt(date.getDay() % user.length) + user
  // const str = date.getDate() + (date.getMonth() + 1) + user
  return stringToLotto(userLotto)
}

function computeOdds() {
  const userIds = [
    'veXJXuNwZ7RsUXV6tQqWjboQOy03',
    '0040tkOgKANhZsVCFb1gDM7EVIM2',
    '12dnPpSQIsPKLNXcc52nbRSPl7D3',
    '2ADKp495HOa9UIH5J1FoHzunJze2',
    '3EbmP2nrykPl6Q3OH4Ck4pRaJ2K3',
    '4bksHJuXDgPGSEMIYmVefaF5K5s2',
    '54G6YeLdU2R9yGpS9Puey8WvI9o2',
    '5LPq8PAZieUFayS73F9YH61Z1R72',
    '5h0SwdPrl0QhjxCm49EJRheQHTH3',
    'BgCSVQ8b7reNVUTO70xVtTxR0o82',
    'NSXiXsEN0Faw3Vm7LhO0mr4Hqwg1',
    'PsBckZIZzqOABXvx5aYE3DX4Kqs2',
    'e8Av130iMtN7fGsvAziXd9NetGZ2',
    'goxwFDtU9sTEubk49E9IRaA2yBC2',
    'kQZ5ikkGOiOWWGYlgE7mJVIOP632',
    'nmaHYxCIm0ellTBykb2Ahunfl9f2',
    'oWpynuzi2hZzChve63Frlp6Hmtj1',
    'qo3gmtrzh7ZQ8c1i2rXdj1QSFYB3',
    'XX5EkfuL4sb8Z49kCiVp7etYUGE2',
    'S9pUsuxWaSU01oFOuBqIrbBESPJ3', // 20
    'QhqHMLtWpKMeuyvuZnaXXDX3SHh1',
    'OvIxYaQZq1hBPfDA5kGsVk9GA9t2',
    'GfHvjalB8hgM2yiwiWc2Vth4Ytw2',
    '7y8OFpi5mwfRWlyyDGPwxf1mwlB2',
    '9dEHW7VFkQMbNSqgtOkabuYk2xy2', // 25
    '94oKpaYMLkePIeVtbLJDEjEOHh02',
    '8ljDCxRyx9gfTW0qjCp6l7yauvB2',
    'IrPFr1VLHHSpVXCpVhybCYlKVKg1',
    'JRWPwLaKoGNPHlKUhIpDMKBVfQ43',
    'JTmOQVUGx1V4b0wBT2pWUmEfayk1', // 30
    'KTnamBGwXmflKi1TI60fxGWjPTd2',
    'MYPIgkW99ZRCdki4gD25acl2it42',
    'NMC8ZUvYpDZ1nJiNVfOgIuLy40B3',
    'NLoleyYAnqgjQZGCl32P8dVVlTI2',
    'OL2eSrkTQJNOT6PsGinl76CiXil2', // 35
    'Q1UjNgpwc9bwZ4HVR5affgL221M2',
    'SiOPG53IMqXmcuJyIdODjAZ84zK2',
    'anZZ3UAKHhTwfbn5d599swCHgF42',
    'ddDl2GhiTydsnaWYouhh6dY8tXb2',
    'niPdic2mQWWk41ovC8NPCLsQYPS2', // 40
  ]
  const DAY = 1000 * 60 * 60 * 24

  let matches = 0
  let grand = 0
  let sum = 0

  let date = new Date('01-01-2019')
  for (let d = 0; d < 365; d++) {
    date = new Date(date.getTime() + DAY)
    console.log(date.toDateString())
    const lotto = getUserLotto(userIds[d % 40])
    for (const user of userIds) {
      if (user === userIds[d % 40]) continue
      const input = getUserLotto(user)
      const matchCount = match(input, lotto)
      sum += matchCount
      if (matchCount >= LOTTO_SIZE) {
        console.log(matchCount, user, input, lotto)
        grand++
      }
      if (matchCount > 0) matches++
      // console.log(user, input, lotto, matchCount)
    }
  }
  console.log(`${matches} matches occurred. Sum of ${sum}. Average of ${sum/matches}.`)
  console.log(`Grand prize obtained ${grand} times.`)
}

if (process.argv.length === 3) {
  const arg = process.argv[2]
  if (arg === 'today') {
    console.log(getDailyLotto())
  } else if (arg === 'compute') {
    computeOdds()
  } else {
    console.log(getUserLotto(arg, true))
  }
} else if (process.argv.length > 3) {
  const arg = process.argv[2]
  if (arg === 'match') {
    const param = process.argv[3]
    console.log(match(getUserLotto(param), getDailyLotto()), 'matches')
  }
} else {
  console.error('Provide parameters')
}