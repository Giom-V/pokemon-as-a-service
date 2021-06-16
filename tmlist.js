const {ITEMS} = require('./functions/lib/shared/items-list')
const fetch = require('node-fetch')

const validItems = Object.entries(ITEMS)

async function getTMsList(id) {
  const page = await fetch(`https://serebii.net/pokedex-sm/${id}.shtml`)
  const text = await page.text()
  // console.log(text)
  const movesTM = []
  validItems.forEach(([key, item]) => {
    if (item.category === 'tms' || item.category === 'trs') {
      const label = key.substring(3)
      // <a href="...">MOVENAME</a>
      if (text.includes(`>${label}<`)) {
        movesTM.push(label)
      }
    }
  })
  return movesTM
}

async function getMoveTutors(id) {
  const page = await fetch(`https://serebii.net/pokedex-sm/${id}.shtml`)
  const text = await page.text()
  const validMoveTutors = [
    'Weather Ball', 'Air Cutter', 'Heat Wave', 'Seed Bomb', 'Liquidation',
    'Electroweb', 'Ice Punch', 'Throat Chop', 'Outrage', 'Vacuum Wave',
    'Zen Headbutt', 'Signal Beam', 'Gunk Shot', 'Earth Power', 'Iron Head',
  ]
  const movesTM = []
  validMoveTutors.forEach(move => {
    if (text.includes(move)) {
      movesTM.push(move)
    }
  })
  return movesTM
}

(async () => {
  const res = await (async () => {
    if (process.argv[3] === 'tutor') {
      console.log(`Fetching tutors list for ${process.argv[2]}`)
      return await getMoveTutors(process.argv[2])
    }
    console.log(`Fetching TM/TR list for ${process.argv[2]}`)
    return await getTMsList(process.argv[2])
  })() 
  let out = '[\n    '
  res.forEach((v, i) => out += `'${v}', ${(i % 5 === 4) ? '\n    ' : ''}`)
  out += '\n  ]'
  console.log(out)
})()
