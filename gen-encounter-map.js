const {ENCOUNTERS, HOLD_ITEMS_5, HOLD_ITEMS_15} = require('./functions/lib/encounter')
const { Globe } = require('./functions/lib/shared/locations-list')

const pokemonMap = {}

const user = {
  items: {
    darkstone: 0,
    lightstone: 0,
  },
  currentBadges: [
    'potw-001',
  ],
  hiddenItemsFound: [],
  battleStadiumRecord: [0, 5, 0, 0],
  raidRecord: [0, 5, 0, 0],
  berryGrown: 1,
}
const date = new Date()
const location = Globe['AE-DXB']

// TODO: Also highlight held items?

for (const [item, tableFn] of Object.entries(ENCOUNTERS)) {
  const {list} = tableFn(user, date, location, 'Pokedex')
  list.forEach(l => {
    if (l.pokemon === undefined) return
    const encounter = {
      ...l,
      item,
    }
    if (l.pokemon in pokemonMap) {
      pokemonMap[l.pokemon].push(encounter)
    } else {
      pokemonMap[l.pokemon] = [encounter]
    }
  })
}

const itemMap = {}
for (const [key, value] of Object.entries(HOLD_ITEMS_5)) {
  const items = Array.isArray(value) ? value : [value]
  if (key in itemMap) {
    itemMap[key].push(...items)
  } else {
    itemMap[key] = [...items]
  }
}

for (const [key, value] of Object.entries(HOLD_ITEMS_15)) {
  const items = Array.isArray(value) ? value : [value]
  if (key in itemMap) {
    itemMap[key].push(...items)
  } else {
    itemMap[key] = [...items]
  }
}

console.log('export const ENCOUNTER_MAP = ')
console.log(JSON.stringify(pokemonMap).replace(/}],"/g, '}],\n"'))

console.log('export const HOLD_ITEMS = ')
console.log(JSON.stringify(itemMap).replace(/],"/g, '],\n"'))
