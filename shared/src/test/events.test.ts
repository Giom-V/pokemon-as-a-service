import test from "ava";
import { ITEMS, ItemId } from '../items-list';
import { Events } from '../events'

test('Events have valid items', t => {
  for (const e of Object.values(Events)) {
    e.encounterHoldItems.forEach(i => {
      t.truthy(ITEMS[i], `Event ${e.title} has invalid item ${i}`)
    })
  }
})
