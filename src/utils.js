import { TeamsBadge } from "./shared/badge2";
import * as Badgex from './shared/badge'
import * as Sprite from './shared/sprites'
import * as Pkmn from './shared/pokemon'
import { ITEMS } from "./shared/items-list";
import { datastore } from "./shared/pokemon";

function getMoves(moves) {
  if (!moves) return 'None'
  if (typeof moves === 'string') return `<b>${moves}</b>`
  return `<b>${moves.join(', ')}</b>`
}

function getStats({ hp, attack, defense, spAttack, spDefense, speed }) {
  if (!attack) return ``
  return `
  <stats-hexagon hp="${Math.ceil(hp)}" attack="${attack}" defense="${defense}"
    spattack="${spAttack}" spdefense="${spDefense}" speed="${speed}">
  </stats-hexagon>
  <br>
  <table class='stats'>
    <tr>
      <td>HP</td><td>ATK</td><td>DEF</td><td>SpA</td><td>SpD</td><td>SPE</td>
    </tr>
    <tr>
      <td>${Math.ceil(hp)}</td><td>${attack}</td><td>${defense}</td>
      <td>${spAttack}</td><td>${spDefense}</td><td>${speed}</td>
    </tr>
  </table>`
}

export function openPokedex(badgeId, _, currentBadges) {
  // Check whether the feature flag is on or not
  const flagPokedex3 = document.getElementsByTagName('my-app')[0].userData.settings.flagPokedex3
  if (flagPokedex3) {
    const dialog = document.getElementsByTagName('dialog-pokedex')[0]
    dialog.key = badgeId
    dialog.open()
    return console.info('You are using the Pokedex 3 experiment. Switch back in the Trainer Card.')
  }
  document.getElementById('dex-dialog').open();

  const {
    moveTMs, type1, type2, species, pokedex, moveAll, move
  } = Pkmn.get(badgeId)

  const badgeMoves = [...move]

  const altMoves = (() => {
    const alts = moveAll
      .filter(m => !badgeMoves.includes(m))
    if (alts.length) {
      return `<br>Variants may have: ${getMoves(alts)}`
    } else {
      return ``
    }
  })()

  const tmsList = (() => {
    if (moveTMs) {
      return `<br>Can learn: ${getMoves(moveTMs)}`
    }
    return ``
  })()

  document.getElementById('dex-title').innerText = species;
  document.getElementById('dex-subtitle').innerHTML = `
    ${type2 ?
      `<span class="type ${type1}"></span> / ` +
      `<span class="type ${type2}"></span>` :
      `<span class="type ${type1}"></span>
    `} <small>#${badgeId.slice(5, 8)}</small>`;
  document.getElementById('dex-img').src = Sprite.pkmn(badgeId)
  document.getElementById('dex-text').innerHTML = `${pokedex}<br><br>
      Known Moves: ${getMoves(badgeMoves)}
      ${altMoves}
      ${tmsList}<br><br>
      ${getStats(Pkmn.get(badgeId))}`
  document.getElementById('dex-pagination').size = 1

  if (currentBadges) {
    const set = Badgex.Badge.setOfSpecies(currentBadges, badgeId)
    console.log(set)
    if (set.length > 1) {
      // Show all available forms
      document.getElementById('dex-text').innerHTML += "<br><br><b>Current Forms</b><br>"
      set.forEach(badge => {
        document.getElementById('dex-text').innerHTML +=
          `<img src="${Sprite.pkmn(badge)}"
              title="${badge}"
              alt="${badge}" />&emsp;`
      })
    }

    // Also include a pagination iff more than one form (TODO)
    const matchingBadges = Object.keys(datastore).filter(badge =>
      new TeamsBadge(badge).toSimple() === new TeamsBadge(badgeId).toSimple())
    if (matchingBadges.length > 1) {
      document.getElementById('dex-pagination').size = matchingBadges.length
      document.getElementById('dex-pagination').onPage = (index) => {
        openPokedex(matchingBadges[index], _, currentBadges)
      }
    }
  }
}

/**
 * Iterator for an Object's entries but in the right order
 * @param obj Object in key-value pairs
 * @returns Entries in a sorted order
 */
export function ObjectEntries(obj) {
  const sortedKeys = Object.keys(obj).sort()
  return sortedKeys.map(key => [key, obj[key]])
}

/**
 * Iterator for an item map but in the right order
 * @param obj Object in key-value pairs
 * @returns Items in a sorted order
 */
export function ItemEntries(obj) {
  const sortedKeys = Object.keys(obj).sort()
  const itemLabelMap = {}
  sortedKeys.forEach(key => {
    if (!ITEMS[key]) {
      console.warn(`You have an item ${key} that should not exist`)
      itemLabelMap[key] = key // Dummy
      return
    }
    itemLabelMap[ITEMS[key].label] = key
  })
  const sortedLabels = Object.keys(itemLabelMap).sort()
  return sortedLabels.map(label => [itemLabelMap[label], obj[itemLabelMap[label]]])
}

const DAY = 1000 * 60 * 60 * 24

const lastDayTimestamp = () => {
  return Date.now() - Date.now() % DAY
}

const locationCache = {
  lastDay: 0,
  forecasts: {},
  eventsString: '',
  season: 'Spring'
}

export async function getForecasts(firebase) {
  if (locationCache.lastDay === lastDayTimestamp()) {
    // Check cache
    if (locationCache) {
      // if (window.debuggingLocally) {
      //   console.debug('Re-using existing cache')
      // }
      return locationCache
    }
  }
  // Refresh cached data
  const locationsList = await firebase.functions().httpsCallable('location_list')()
  // if (window.debuggingLocally) {
  //   console.log('Re-fetched location_list', locationsList.data)
  // }
  const { locations, season, events } = locationsList.data
  locationCache.forecasts = locations
  locationCache.season = season
  locationCache.eventsString = Object.entries(events)
    .filter(([k, v]) => v)
    .map(([k, v]) => k)
    .join(', ')
  locationCache.lastDay = lastDayTimestamp()
  return locationCache
}
