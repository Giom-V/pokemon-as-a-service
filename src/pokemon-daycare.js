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
import { Badge } from './badge.util'

class DayCare extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        #listings > .card {
          display: inline-block;
          text-align: center;
        }

        paper-button {
          background-color: red;
          color: white;
          font-size: 10pt;
        }

        paper-button[disabled] {
          background-color: #999;
        }

        .newPkmn {
          background-color: orange;
          font-weight: bold;
        }

        .error {
          color: red;
          font-size: 10pt;
          display: none;
        }

        .badge {
          padding: 8px;
          cursor: pointer;
          display: inline-block;
        }

        .selected {
          border: solid 1px #555;
        }

        #pokemon-listing {
          font-size: 10pt;
        }
      </style>

      <div class="card">
        The <b>Day Care</b> allows you to send one of your Pokemon for some special training.
        They may come back stronger than before, <strike>even evolve</strike>. You may also
        find eggs from time to time.
        <small>Evolutions through the Day Care aren't ready yet.</small>
      </div>

      <div id="my-collection" class="card">
        <p><b>Add one of your Pokemon below</b></p>
        <div id="pokemon"></div>
        <div id="bag">
          Include an item in your trade. Some items will have specific reactions to a Pokemon!<br>
        </div>
        <span id="pokemon-listing"></span><br>
        <paper-button raised id="btn-push" on-tap="createListing">Send to Day Care</paper-button>
        <br>
        <span id="result"></span>
      </div>
    `;
  }
  async createListing() {
    this.$['btn-push'].disabled = true;
    console.log('to send', this.species, 'with', this.heldItem);

    // Send to GTS
    const listing = {
      speciesId: this.speciesId,
    }
    if (this.heldItem) {
      listing.heldItem = this.heldItem
    }
    try {
      const res = await firebase.functions().httpsCallable('daycare')(listing)
      console.log(res.data)
      this.$['result'].innerText = res.data.html
    } catch (e) {
      console.error(e)
      this.$['result'].innerText = e
    }
    this.$['btn-push'].disabled = false;
    // Reset our globals
    this.species = ''
    this.heldItem = ''
  }

  getPokemonBadge(badgeId) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png?alt=media`;
  }

  updatePokemon(data) {
    this.currentBadges = data.currentBadges;
    this.items = data.items;

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }
    this.showPokemon(this.currentBadges)
    this.showItems(this.items)
  }

  showPokemon(badges) {
    // my-pokemon.js
    let pokemonList = '';
    for (const badge of badges) {
      pokemonList += `<div class="badge-${badge} badge">` +
        `<img src='${this.getPokemonBadge(badge)}' data-id="${badge}"/>` +
        `</div>`

      window.requestAnimationFrame(() => {
        const me = this;
        this.$.pokemon.querySelectorAll(`.badge img`).forEach(element => {
          element.onclick = () => {
            me.handleClick(element);
          }
        });
      });
    }

    this.$.pokemon.innerHTML = pokemonList;
  }

  showItems(items) {
    this.$['bag'].innerHTML = ''
    for (const [key, value] of Object.entries(items)) {
      if (value > 0) {
        this.$['bag'].innerHTML += `<img src="${this.getItemIcon(key)}" title="${key}" />&emsp;`
      }
    }

    const me = this
    window.requestAnimationFrame(() => {
      this.$['bag'].querySelectorAll('img').forEach(element => {
        element.onclick = () => {
          me.$['bag'].querySelectorAll('img').forEach((el) => {
            el.classList.remove('selected')
          })
          me.heldItem = element.title
          element.classList.add('selected')
        }
      })
    })
  }

  getItemIcon(key) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
      `potw-item-${key}.png?alt=media`
  }

  updateListing() {
    this.$['pokemon-listing'].innerHTML = `Send to Daycare`
  }

  handleClick(element) {
    this.species = element.title;
    this.speciesId = element.dataset.id;
    this.$.pokemon.querySelectorAll('.selected').forEach(el => {
      el.classList.remove('selected');
    });
    element.classList.add('selected');
    this.updateListing();
  }

  ready() {
    super.ready();
  }

  async connectedCallback() {
    super.connectedCallback();
  }
}

window.customElements.define('day-care', DayCare);
