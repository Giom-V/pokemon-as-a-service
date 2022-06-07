import { datastore } from "./pokemon"
import { SHINY_LIST_ALL } from "./shiny"

/*
 * Creates an array of all valid badge IDs
 * @returns An array of all valid badge IDs for syncing
 */
export function getValidBadges() {
 const validBadges = new Set()
 SHINY_LIST_ALL.map(simple => `${simple}-shiny`).forEach(badge => {
   validBadges.add(badge)
 })

 for (const [key, value] of Object.entries(datastore)) {
   if (value.syncableForms) {
     for (const form of value.syncableForms) {
       validBadges.add(`${key}-${form}`)
       validBadges.add(`${key}-${form}-shiny`)
     }
   }
   if (value.forms) {
     for (const form of value.forms) {
       validBadges.add(`${key}-${form}`)
       validBadges.add(`${key}-${form}-shiny`)
     }
   }
   if (value.gender) {
     for (const form of value.gender) {
       validBadges.add(`${key}-${form}`)
       validBadges.add(`${key}-${form}-shiny`)
     }
   }
 }

 for (let i = 1; i <= 721; i++) {
   validBadges.add(`potw-${i.toString().padStart(3, '0')}`)
 }
 return [...validBadges]
}
