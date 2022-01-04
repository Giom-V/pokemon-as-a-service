import { Badge } from "../../shared/src/badge3";
import { BadgeId } from "../../shared/src/pokemon/types";
import { ItemId } from "../../shared/src/type-item";
import { Users } from "./db-types";
import { awardItem, hasPokemon, removePokemon } from "./users.utils";
import * as Pkmn from '../../shared/src/pokemon'

export function genReleaseItems(user: Users.Doc, pokemon: BadgeId[]): ItemId[] {
  const receivedItems: ItemId[] = []
  for (const badgeId of pokemon) {
    if (!hasPokemon(user, badgeId)) {
      throw new Error(`User does not have Pokémon ${badgeId}`);
    }
    removePokemon(user, Badge.fromLegacy(badgeId), 1)
    const item = (() => {
      const datastore = Pkmn.get(badgeId)!
      return datastore.release || 'pokeball'
    })()
    if (item) {
      receivedItems.push(item)
      awardItem(user, item)
    }
  }
  return receivedItems
}
