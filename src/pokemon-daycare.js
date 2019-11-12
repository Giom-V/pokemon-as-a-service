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
import * as Sprite from './sprites.js';
import { getPokemonStorage } from './utils.js';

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
        They may come back stronger than before, even evolve. You may also
        find eggs from time to time.
      </div>

      <div id="my-collection" class="card">
        <p><b>Add one of your Pokemon below</b></p>
        <pokemon-picker id="pokemon"></pokemon-picker>
        <div>
          Include an item. Some items will have specific reactions to a Pokemon!<br>
          <item-picker id="bag"></item-picker>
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
    console.log('to send', this.$.pokemon.selected, 'with', this.$.bag.selected);

    // Send to GTS
    const listing = {
      speciesId: this.$.pokemon.selected,
    }
    if (this.$.bag.selected) {
      listing.heldItem = this.$.bag.selected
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
    this.$.pokemon.reset()
    this.$.bag.reset()
  }

  updatePokemon(data) {
    this.currentBadges = data.currentBadges;
    this.items = data.items;

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }
    this.$.pokemon.update(data, this.pokemon)
    this.$.bag.update(data)
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.pokemon = await getPokemonStorage(this.db);
  }

  connectedCallback() {
    super.connectedCallback();
  }
}

window.customElements.define('day-care', DayCare);
