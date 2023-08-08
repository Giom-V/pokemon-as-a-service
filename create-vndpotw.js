const { Blob } = require('buffer')
const fs = require('fs')
const { pipeline } = require('node:stream')

const firebaseId = process.argv[2] || '2Vm8CGQZlKSfgBGqOwJQ'

const fileData = new Blob([firebaseId], {
  type: 'application/vnd.pokemon-of-the-week+text'
});

(async () => {
  const text = await fileData.text()
  const writing = fs.createWriteStream('demo.potw')
  if (!('stream') in fileData) {
    return console.error('Only available in Node.js >15.7')
  }
  const bs = fileData.stream()
  pipeline(
    bs,
    writing,
    (err) => {
      console.log(err ?? 'Done')
    }
  )
  console.log('wrote to file')
})()