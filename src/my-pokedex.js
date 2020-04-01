/**
 * @license
 * Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
 */

import { PolymerElement, html } from '@polymer/polymer/polymer-element.js';
import './shared-styles.js';
import { Badge } from './badge.js';
import { openPokedex } from './utils.js';
import * as Sprite from './sprites.js';
import { SHINY_KANTO, SHINY_JOHTO, SHINY_HOENN, SHINY_LIST_ALL } from './shiny';
import * as Pkmn from './pokemon';

const RANGE = [
  [],
  [1, 151],
  [152, 251],
  [252, 386],
  [387, 493],
  [494, 649],
  [650, 721],
  [722, 807],
  [808, 809], // Lost generation
  [-1, -1]
]

const TOTAL = [0, 151, 100, 135, 107, 156, 72, 86, 2, -1]

class MyPokedex extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        .badge {
          padding: 8px;
          cursor: pointer;
          display: inline-block;
        }

        .badge.uncaught {
          filter: grayscale(100%);
          opacity: 0.5;
          cursor: initial;
        }

        .badge.uncaught.invalid {
          filter: contrast(0);
          opacity: 1;
          cursor: initial;
        }

        #shiny-dex-toggle {
          display: none;
        }

        #dex-view-label, #dex-view {
          /* Hidden behind flag */
          display: none;
        }

        img:hover {
          background-color: rgba(0, 0, 0, 0.1)
        }

        img:active {
          background-color: rgba(0, 0, 0, 0.25)
        }
      </style>

      <div class="card" id="card">
        <h1>Registered Pokemon</h1>
        <p>All of these Pokemon have been registered in your Pokedex. Tap on a Pokemon to view their Pokedex entry.</p>
        <paper-toggle-button id="living-dex-toggle">Living Dex</paper-toggle-button>
        <paper-toggle-button id="shiny-dex-toggle">Shiny Dex</paper-toggle-button>

        <label id="dex-view-label">Pokemon View</label>
        <paper-radio-group id="dex-view" selected="living" aria-labelledby="dex-view-label">
          <paper-radio-button name="living">Living Dex</paper-radio-button>
          <paper-radio-button name="register">Registered Dex</paper-radio-button>
          <paper-radio-button name="shiny">Shiny Dex</paper-radio-button>
        </paper-radio-group>

        <p><b>Kanto Pokedex:</b>
          <span id="count-kanto">?</span> /
          <span id="total-kanto"></span>
        </p>
        <div id='kanto-pokemon'>
          Collecting data from Professor Oak...
        </div>
        
        <p><b>Johto Pokedex:</b>
          <span id="count-johto">?</span> /
          <span id="total-johto"></span>
        </p>
        <div id='johto-pokemon'>
          Collecting data from Professor Elm...
        </div>
        
        <p><b>Hoenn Pokedex:</b>
          <span id="count-hoenn">?</span> /
          <span id="total-hoenn"></span>
        </p>
        <div id='hoenn-pokemon'>
          Collecting data from Professor Birch...
        </div>

        <div id="api-messages"></div>
      </div>
    `;
  }

  async unlockPokedexEntry(region, badge) {
    if (!this.$[`${region}-pokemon`].querySelector(`#badge-${badge}`)) return;
    this.$[`${region}-pokemon`].querySelector(`#badge-${badge}`).classList.remove('uncaught')
    this.$[`${region}-pokemon`].querySelector(`#badge-${badge}`).onclick = (event) => {
      if (event.path[1].classList.contains('uncaught')) return;
      openPokedex(badge, undefined, this.currentBadges);
    }
    if (!Pkmn.get(badge)) {
      console.warn(`Pokemon ${badge} is not defined`)
    } else {
      this.$[`${region}-pokemon`].querySelector(`#badge-${badge} img`).alt = Pkmn.get(badge).species
    }
  }

  updatePokedexDisplay(pokemonList, invalidList) {
    if (!pokemonList) return;
    this.$['count-kanto'].innerText = '?'
    this.$['count-johto'].innerText = '?'
    this.$['card'].querySelectorAll('.badge').forEach(element => {
      element.classList.add('uncaught')
      if (invalidList !== undefined) {
        element.classList.add('invalid')
      }
    })

    if (invalidList !== undefined) {
      invalidList.forEach(badge => {
        window.requestAnimationFrame(() => {
          this.$[`card`].querySelector(`#badge-${badge}`).classList.remove('invalid')
        })
      })
    }

    const kantoSet = this.getRegionalSet(pokemonList, RANGE[1])
    this.$['count-kanto'].innerText = kantoSet.size
    this.$['total-kanto'].innerText = TOTAL[1]

    if (kantoSet.size === TOTAL[1]) {
      this.$['count-kanto'].innerText += ' 🎉'
    }
    for (const badge of kantoSet) {
      this.unlockPokedexEntry('kanto', badge)
    }

    const johtoSet = this.getRegionalSet(pokemonList, RANGE[2])
    this.$['count-johto'].innerText = johtoSet.size
    this.$['total-johto'].innerText = TOTAL[2]
    if (johtoSet.size === TOTAL[2]) {
      this.$['count-johto'].innerText += ' 🎉'
    }
    for (const badge of johtoSet) {
      this.unlockPokedexEntry('johto', badge)
    }

    const hoennSet = this.getRegionalSet(pokemonList, RANGE[3])
    this.$['count-hoenn'].innerText = hoennSet.size
    this.$['total-hoenn'].innerText = TOTAL[3]
    if (hoennSet.size === TOTAL[3]) {
      this.$['count-hoenn'].innerText += ' 🎉'
    }
    for (const badge of hoennSet) {
      this.unlockPokedexEntry('hoenn', badge)
    }
  }

  updatePokemon(data) {
    this.currentBadges = data.currentBadges

    if (!this.$['living-dex-toggle'].checked) {
      this.readPokedex()
    }

    if (data.settings.flagPokedex2) {
      // Load living dex
      this.updatePokedexDisplay(this.currentBadges.map(badgeId => {
        return Badge.toBadge(badgeId).id
      }))
      this.$['dex-view'].selected = 'living'
      // livingDex
      this.updatePokedexDisplay(this.currentBadges.map(badgeId => {
        return Badge.toBadge(badgeId).id
      }))
      // Prepare view
      this.$['dex-view'].style.display = 'initial'
      this.$['dex-view-label'].style.display = 'initial'
      this.$['living-dex-toggle'].style.display = 'none'
      this.$['dex-view'].onclick = () => {
        const mode = this.$['dex-view'].selected
        if (mode === 'shiny') {
          // Perform sprite replacement
          // See encounter.ts

          SHINY_LIST_ALL.forEach(badge => {
            const id = Badge.toBadge(badge).id.toString().padStart(3, '0')
            window.requestAnimationFrame(() => {
              this.$['total-kanto'].innerText = SHINY_KANTO
              this.$['total-johto'].innerText = SHINY_JOHTO
              this.$['total-hoenn'].innerText = SHINY_HOENN
              this.$[`card`].querySelector(`#badge-${badge} img`).src =
                  Sprite.pkmn(`potw-${id}-shiny`)
            })
          })
          // Perform shiny dex read
          this.readShinydex()
        } else {
          // Perform non-shiny replacement
          this.$['total-kanto'].innerText = TOTAL[1]
          this.$['total-johto'].innerText = TOTAL[2]
          this.$['total-hoenn'].innerText = TOTAL[3]
          SHINY_LIST_ALL.forEach(badge => {
            const id = Badge.toBadge(badge).id.toString().padStart(3, '0')
            window.requestAnimationFrame(() => {
              this.$[`card`].querySelector(`#badge-${badge} img`).src =
                  Sprite.pkmn(`potw-${id}`)
            })
          })
        }

        if (mode === 'register') {
          // readPokedex
          this.readPokedex()
        } else if (mode === 'living') {
          // livingDex
          this.updatePokedexDisplay(this.currentBadges.map(badgeId => {
            return Badge.toBadge(badgeId).id
          }))
        }
      }
    }
  }

  async readPokedex() {
    if (this.pokedexBadges) {
      // Cache!
      this.updatePokedexDisplay(this.pokedexBadges)
      return
    }
    try {
      const res = await firebase.functions().httpsCallable('user_pokedex')()
      const {kanto, johto} = res.data
      this.pokedexBadges = [...kanto, ...johto]
      const mode = this.$['dex-view'].selected
      if (mode === 'register') {
        // Verify that we are still in this mode after async op
        this.updatePokedexDisplay(this.pokedexBadges)
      }
    } catch(err) {
      this.$['api-messages'].innerText = `Error getting Pokedex data: ${err}`
    }
  }

  async readShinydex() {
    this.updatePokedexDisplay(this.currentBadges.filter(badge => {
      return badge.includes('shiny')
    }).map(badge => {
      return Badge.toBadge(badge).id
    }), SHINY_LIST_ALL)
  }

  getRegionalSet(pokemonList, range) {
    const [regionStart, regionEnd] = range
    const regionalSet = new Set();
    const filteredList = pokemonList.filter(badgeNo => {
      return badgeNo >= regionStart && badgeNo <= regionEnd
    })
    filteredList.forEach(filteredBadgeNo => {
      const badge = Badge.toString({ id: filteredBadgeNo })
      regionalSet.add(badge)
    })
    return regionalSet
  }

  generatePokedexBadges(region, range) {
    const [startNo, endNo] = range
    let regionBadgeHtml = '';
    for (let i = startNo; i <= endNo; i++) {
      const id = i.toString().padStart(3, '0')
      // Only show valid Pokemon
      const badge = `potw-${id}`
      if (!Pkmn.get(badge)) {
        console.warn(`Badge ${badge} DNE`)
        continue
      }
      regionBadgeHtml += `<div class="badge-${id} badge uncaught"
          id="badge-potw-${id}">
        <img src='${Sprite.pkmn(`potw-${id}`)}'/>
      </div>`

      window.requestAnimationFrame(() => {
        this.$[`${region}-pokemon`].querySelector(`#badge-${badge} img`).alt = Pkmn.get(badge).species
      })
    }
    this.$[`${region}-pokemon`].innerHTML = regionBadgeHtml;
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.generatePokedexBadges('kanto', RANGE[1])
    this.generatePokedexBadges('johto', RANGE[2])
    this.generatePokedexBadges('hoenn', RANGE[3])
    this.readPokedex()

    this.$['living-dex-toggle'].onclick = () => {
      if (this.$['living-dex-toggle'].checked) {
        this.updatePokedexDisplay(this.currentBadges.map(badgeId => {
          return Badge.toBadge(badgeId).id
        }))
      } else {
        this.updatePokedexDisplay(this.pokedexBadges)
      }
    }

    this.$['shiny-dex-toggle'].onclick = () => {
      this.readShinydex()
    }
  }
}

window.customElements.define('my-pokedex', MyPokedex);
