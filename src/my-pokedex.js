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
import { getPokemonStorage, openPokedex } from './utils.js';
import * as Sprite from './sprites.js';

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
      </style>

      <div class="card" id="card">
        <h1>Registered Pokemon</h1>
        <p>All of these Pokemon have been registered in your Pokedex. Tap on a Pokemon to view their Pokedex entry.</p>
        <paper-toggle-button id="living-dex-toggle">Living Dex</paper-toggle-button>

        <p><b>Kanto Pokedex:</b> <span id="count-kanto">?</span> / 151</p>
        <div id='kanto-pokemon'>
          Collecting data from Professor Oak...
        </div>
        
        <p><b>Johto Pokedex:</b> <span id="count-johto">?</span> / 100</p>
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
      openPokedex(badge, this.pokemon, this.currentBadges);
    }
    if (!this.pokemon[badge]) {
      console.warn(`Pokemon ${badge} is not defined`)
    } else {
      this.$[`${region}-pokemon`].querySelector(`#badge-${badge} img`).alt = this.pokemon[badge].species
    }
  }

  updatePokedexDisplay(pokemonList) {
    if (!pokemonList) return;
    this.$['count-kanto'].innerText = '?'
    this.$['count-johto'].innerText = '?'
    this.$['card'].querySelectorAll('.badge').forEach(element => {
      element.classList.add('uncaught')
    })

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
  }

  async readPokedex() {
    try {
      const res = await firebase.functions().httpsCallable('user_pokedex')()
      this.pokedexBadges = [...res.data.kanto, ...res.data.johto]
      this.updatePokedexDisplay(this.pokedexBadges)
    } catch(err) {
      this.$['api-messages'].innerText = `Error getting Pokedex data: ${err}`
    }
  }

  async generatePokedexBadges(region, startNo, endNo) {
    let regionBadgeHtml = '';
    for (let i = startNo; i <= endNo; i++) {
      const id = i.toString().padStart(3, '0')
      regionBadgeHtml += `<div class="badge-${id} badge uncaught" id="badge-potw-${id}">` +
        `<img src='${Sprite.pkmn(`potw-${id}`)}'/>` +
        `</div>`

      const badge = `potw-${id}`
      if (!this.pokemon[badge]) {
        console.warn(`Badge ${badge} DNE`)
      }
      window.requestAnimationFrame(() => {
        this.$[`${region}-pokemon`].querySelector(`#badge-${badge} img`).alt = this.pokemon[badge].species
      })
    }
    this.$[`${region}-pokemon`].innerHTML = regionBadgeHtml;
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.pokemon = await getPokemonStorage(this.db)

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
  }
}

window.customElements.define('my-pokedex', MyPokedex);
