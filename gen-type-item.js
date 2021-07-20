/**
 * @fileoverview Description of this file.
 */
const {ITEMS} = require('./functions/lib/shared/items-list')

const validItems = Object.keys(ITEMS)

// console.log(`import {ITEMS} from './items-list'`)
// console.log(`export type ItemId = keyof ITEMS`)
console.log(`export type ItemId =`)
console.log(validItems.map(item => `'${item}'`).join(' | '))


validItems.forEach(item => {
  if (ITEMS[item]) {
    const label = item
      .replace('♂', 'M')
      .replace('♀', 'F')
      .replace(/ /, '_')
      .replace(/-/g, '_')
      .replace('.', '')
      .replace("'", '')
    console.log('/**')
    console.log(' *', ITEMS[item].description || '')
    console.log(' */')
    console.log(`export const ${label} = '${item}'`)
  }
})
