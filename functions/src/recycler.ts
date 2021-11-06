import { Badge, MATCH_REQS } from '../../shared/src/badge2'
import { BadgeId } from '../../shared/src/pokemon/types'
import { LEGENDARY_ITEM_QUESTS } from '../../shared/src/quests'

const legendarySpeciesKeyMap: {[key in BadgeId]?: string} = {}
for (const q of LEGENDARY_ITEM_QUESTS) {
  if (q.recyclable) {
    legendarySpeciesKeyMap[q.encounter!] = q.docId
  }
}

export function optionallyRecycle(hiddenItemsFound: string[], currentBadges: BadgeId[]) {
  let needsUpdate = false
  for (const [badgeId, questId] of Object.entries(legendarySpeciesKeyMap)) {
    // Force Shaymin-Sky to 'Shaymin' so that people can't just convert their
    // Shaymin and keep getting them for free.
    const simple = new Badge(badgeId).toSimple()
    const hasPokemon = Badge.match(simple, currentBadges, MATCH_REQS).match
    if (!hasPokemon && hiddenItemsFound.includes(questId!)) {
      needsUpdate = true
      hiddenItemsFound.splice(hiddenItemsFound.indexOf(questId!), 1)
    }
  }
  return {
    needsUpdate,
    hiddenItemsFound,
  }
}
