import { Badge } from "./badge";
import * as Sprite from './sprites'

const dbCache = new Date().getTime() - 1000 * 60 * 60 * 24 * 7 // 1 week

async function readEveryEntry(db) {
  const pokemon = {}
  const collection = await db.collection('badges').get()
  collection.docs.forEach(doc => {
    const {
      pokedex,
      species,
      type1,
      type2,
      attack,
      defense,
      spAttack,
      spDefense,
      speed,
      hp,
      move,
      moveTMs,
      moveSupport,
    } = doc.data();
    pokemon[doc.id] = {
      pokedex,
      type1,
      type2,
      species,
      attack,
      defense,
      spAttack,
      spDefense,
      speed,
      hp,
      move,
      moveTMs,
      moveSupport,
    }
  })
  console.log('Processed the world of Pokemon')
  if (!window.localStorageDisabled) {
    localStorage.pokemon = JSON.stringify(pokemon)
  }
  return pokemon;
}

export async function getPokemonStorage(db) {
  if (isNaN(parseInt(localStorage.dbCache))) {
    localStorage.dbCache = 0
  }
  if (!window.localStorageDisabled) {
    if (!localStorage.pokemon || localStorage.pokemon == '{}' ||
        new Date(parseInt(localStorage.dbCache)) < new Date(dbCache)) {
      localStorage.pokemon = '{}'
      localStorage.dbCache = new Date().getTime()
      return await readEveryEntry(db)
    } else {
      const pokemon = JSON.parse(localStorage.pokemon)
      if (!pokemon['potw-251']) {
        // We don't have them all
        return await readEveryEntry(db)
      }
      return pokemon
    }
  }
  return await readEveryEntry(db)
}

function getMoves(moves) {
  if (!moves) return 'None'
  if (typeof moves === 'string') return `<b>${moves}</b>`
  return `<b>${moves.join(', ')}</b>`
}

function getStats({hp, attack, defense, spAttack, spDefense, speed}) {
  if (!attack) return ``
  return `<table class='stats'>
    <tr>
      <td>HP</td><td>ATK</td><td>DEF</td><td>SpA</td><td>SpD</td><td>SPE</td>
    </tr>
    <tr>
      <td>${hp}</td><td>${attack}</td><td>${defense}</td>
      <td>${spAttack}</td><td>${spDefense}</td><td>${speed}</td>
    </tr>
  </table>`
}

export function openPokedex(badgeId, pokemon, currentBadges) {
  document.getElementById('dex-dialog').open();

  const moveTms = (() => {
    if (pokemon[badgeId].moveTMs) {
      return `<br>Can learn: ${getMoves(pokemon[badgeId].moveTMs)}`
    }
    return ``
  })()

  document.getElementById('dex-title').innerText = pokemon[badgeId].species;
  const badgeNumber = Badge.toBadge(badgeId).id
  document.getElementById('dex-subtitle').innerHTML = `
    ${pokemon[badgeId].type2 ?
      `<span class="type ${pokemon[badgeId].type1}"></span> / ` +
        `<span class="type ${pokemon[badgeId].type2}"></span>` :
      `<span class="type ${pokemon[badgeId].type1}"></span>
    `} <small>#${badgeNumber}</small>`;
  document.getElementById('dex-img').src = Sprite.pkmn(badgeId)
  document.getElementById('dex-text').innerHTML = `${pokemon[badgeId].pokedex}<br><br>
      Known Moves: ${getMoves(pokemon[badgeId].move)}
      ${moveTms}<br><br>
      ${getStats(pokemon[badgeId])}`
  
  if (currentBadges) {
    const set = Badge.setOfSpecies(currentBadges, badgeId)
    console.log(set)
    if (set.length > 1) {
      // Show all available forms
      document.getElementById('dex-text').innerHTML += "<br><br><b>Current Forms</b><br>"
      set.forEach(badge => {
        document.getElementById('dex-text').innerHTML +=
          `<img src="${Sprite.pkmn(badge)}" />`
      })
    }
  }
}
