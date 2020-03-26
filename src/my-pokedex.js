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
import { SHINY_KANTO, SHINY_JOHTO, SHINY_LIST_ALL } from './shiny';
import * as Pkmn from './pokemon';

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
          <span id="total-kanto">151</span>
        </p>
        <div id='kanto-pokemon'>
          Collecting data from Professor Oak...
        </div>
        
        <p><b>Johto Pokedex:</b>
          <span id="count-johto">?</span> /
          <span id="total-johto">100</span>
        </p>
        <div id='johto-pokemon'>
          Collecting data from Professor Elm...
        </div>

        <div id="api-messages"></div>
      </div>
    `;
  }

  getRegionalSet(pokemonList, regionStart, regionEnd) {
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

    const kantoSet = this.getRegionalSet(pokemonList, 1, 151)
    this.$['count-kanto'].innerText = kantoSet.size
    if (kantoSet.size === 151) {
      this.$['count-kanto'].innerText += ' 🎉'
    }
    for (const badge of kantoSet) {
      this.unlockPokedexEntry('kanto', badge)
    }

    const johtoSet = this.getRegionalSet(pokemonList, 152, 251)
    this.$['count-johto'].innerText = johtoSet.size
    if (johtoSet.size === 100) {
      this.$['count-johto'].innerText += ' 🎉'
    }
    for (const badge of johtoSet) {
      this.unlockPokedexEntry('johto', badge)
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
          this.$['total-kanto'].innerText = SHINY_KANTO
          this.$['total-johto'].innerText = SHINY_JOHTO

          SHINY_LIST_ALL.forEach(badge => {
            const id = Badge.toBadge(badge).id.toString().padStart(3, '0')
            window.requestAnimationFrame(() => {
              this.$[`card`].querySelector(`#badge-${badge} img`).src =
                  Sprite.pkmn(`potw-${id}-shiny`)
            })
          })
          // Perform shiny dex read
          this.readShinydex()
        } else {
          // Perform non-shiny replacement
          this.$['total-kanto'].innerText = 151
          this.$['total-johto'].innerText = 100
          SHINY_LIST_ALL.forEach(badge => {
            const id = Badge.toBadge(badge).id.toString().padStart(3, '0')
            if (id === '139') {
              console.log(id, this.$[`card`], this.$[`card`].querySelector(`#badge-${badge}`))
            }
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
      this.pokedexBadges = [...res.data.kanto, ...res.data.johto]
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

  async generatePokedexBadges(region, startNo, endNo) {
    let regionBadgeHtml = '';
    for (let i = startNo; i <= endNo; i++) {
      const id = i.toString().padStart(3, '0')
      regionBadgeHtml += `<div class="badge-${id} badge uncaught" id="badge-potw-${id}">` +
        `<img src='${Sprite.pkmn(`potw-${id}`)}'/>` +
        `</div>`

      const badge = `potw-${id}`
      if (!Pkmn.get(badge)) {
        console.warn(`Badge ${badge} DNE`)
      }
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

    this.generatePokedexBadges('kanto', 1, 151)
    this.generatePokedexBadges('johto', 152, 251)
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
