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
import { Badge } from './shared/badge.js';
import { ITEMS } from './shared/items-list.js'
import * as Club from './shared/breeding-club'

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

        #api-res {
          display: none;
        }
      </style>

      <collapsible-card>
        <p>
          The <b>Day Care</b> allows you to send one of your Pokémon for some special training.
          They may come back stronger than before, even evolve. You may also
          find eggs from time to time.
        </p>
        <p>
          The <b>Day Care breeding club</b> currently is accepting
          <ul>
          <template is="dom-repeat" items="{{parents}}">
            <li><em>{{item}}</em></li>
          </template>
          </ul>
        </p>
      </collapsible-card>

      <collapsible-card id="api-res">
        <span id="result"></span>
      </collapsible-card>

      <div id="my-collection" class="card">
        <p><b>Add one of your Pokémon below</b></p>
        <pokemon-dialog id="pokemon2"></pokemon-dialog>
        <pokemon-picker id="pokemon"></pokemon-picker>
        <div>
          Include an item. Some items will have specific reactions to a Pokémon!<br>
          <item-dialog id="bag2"></item-dialog>
          <item-picker id="bag"></item-picker>
        </div>
        <span id="pokemon-listing"></span><br>
        <paper-toggle-button id="toggle-private">Private (Limited shiny chances, but pick mother and then father)</paper-toggle-button>
        <paper-button raised id="btn-push" on-tap="createListing">Send {{selection}} to Day Care {{heldItem}}</paper-button>
      </div>
    `;
  }
  async createListing() {
    this.$['btn-push'].disabled = true;
    console.log('to send', this.elPokemon.selected, 'with', this.elBag.selected);

    // Send to GTS
    const listing = {
      species: (typeof this.elPokemon.selected === 'string') ?
        [this.elPokemon.selected] : this.elPokemon.selected,
      isPrivate: this.$['toggle-private'].checked,
    }
    if (this.elBag.selected) {
      listing.heldItem = this.elBag.selected
    }
    try {
      const res = await firebase.functions().httpsCallable('daycare')(listing)
      console.log(res.data)
      this.$['result'].innerText = res.data.html
    } catch (e) {
      console.error(e)
      this.$['result'].innerText = e
    } finally {
      this.$['api-res'].style.display = 'block'
    }
    this.$['btn-push'].disabled = false;
    // Reset our globals
    this.elPokemon.reset()
    this.elBag.reset()
  }

  updatePokemon(data) {
    this.currentBadges = data.currentBadges;
    this.items = data.items;

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }
    if (data.settings && data.settings.flagPicker3) {
      this.flagPicker3 = data.settings.flagPicker3
      this.elPokemon = this.$['my-collection'].querySelector('#pokemon2')
      this.elBag = this.$['my-collection'].querySelector('#bag2')
      this.$['my-collection'].querySelector('#bag').style.display = 'none'
      this.$['my-collection'].querySelector('#pokemon').style.display = 'none'
      this.elPokemon.customClick = (id) => {
        this.selection = Badge.toLabel(id)
      }
      this.elBag.customClick = (id) => {
        if (id) {
          this.heldItem = `with ${ITEMS[id].label}`
        } else {
          this.heldItem = ''
        }
      }
    } else {
      this.elPokemon = this.$['my-collection'].querySelector('#pokemon')
      this.elBag = this.$['my-collection'].querySelector('#bag')
      this.$['my-collection'].querySelector('#pokemon2').style.display = 'none'
      this.$['my-collection'].querySelector('#bag2').style.display = 'none'
    }
    this.elPokemon.update(data)
    this.elBag.update(data)
    this.elBag.filter('daycare')
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.picker3 = false

    this.$['toggle-private'].onclick = () => {
      if (this.$['toggle-private'].checked) {
        this.elPokemon.multiple = true
        this.elBag.multiple = false // No need to send multiple
      } else {
        this.elPokemon.multiple = false
        this.elBag.multiple = false
      }
    }

    this.parents = Club.parents.map(badgeId => Badge.toLabel(badgeId))
  }

  connectedCallback() {
    super.connectedCallback();
  }
}

window.customElements.define('day-care', DayCare);
