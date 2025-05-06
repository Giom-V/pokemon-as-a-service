import {Chamber} from './server-types'
import {typeMatchup} from './battle/matchup'
import { Badge, Pokemon } from './badge3'
import * as Pkmn from './pokemon';
import {PokemonDoc} from './pokemon/types'

export function rankChamberStage(species1: PokemonDoc, species2: PokemonDoc) {
  if (species2.species === 'Celebi') {
    return 6 // Celebi is special
  }
  let seMultiplier = 1
  seMultiplier *= typeMatchup[species2.type1][species1.type1]
  if (species2.type2) {
    seMultiplier *= typeMatchup[species2.type2][species1.type1]
  }
  if (species1.type2) {
    seMultiplier *= typeMatchup[species2.type1][species1.type2]
  }
  if (species1.type2 && species2.type2) {
    seMultiplier *= typeMatchup[species2.type2][species1.type2]
  }
  // console.log(species1.species, '->', species2.species)
  return seMultiplier
}

export const rank = (chamber: Chamber) => {
  let totalMultiplier = 0
  if (chamber.species === undefined) {
    return 0
  }
  if (chamber.species.length < 3) {
    return 0
  }
  const dbs: PokemonDoc[] = chamber.species.map(specie => {
    const pkmn = new Badge(specie)
    return Pkmn.get(pkmn.toLegacyString())!
  })

  for (let i = 0; i < dbs.length - 1; i++) {
    const seMultiplier = rankChamberStage(dbs[i], dbs[i+1])
    totalMultiplier += seMultiplier
  }
  const overlap = rankChamberStage(dbs[dbs.length-1],dbs[0])
  totalMultiplier += overlap
  // Clamp b/w 0-10
  return Math.min(Math.max(totalMultiplier, 0), 10)
}
