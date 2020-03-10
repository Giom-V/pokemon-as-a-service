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
import {Badge} from './badge.js';
import * as Sprite from './sprites.js';

class PokemonPicker extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }
        
        /* Need fixed height and width to help with height calculations */
        .pokemon-badge {
            height: 40px;
            width: 40px;
            cursor: pointer;
        } 

        .selected {
          outline: solid 1px #555;
          background-color: rgba(0, 0, 0, 0.5)
        }

        img:hover {
          background-color: rgba(0, 0, 0, 0.1)
        }

        img:active {
          background-color: rgba(0, 0, 0, 0.25)
        }
      </style>

      <div id="pokemon">
        <input type="search" placeholder="Filter" id="filter" /><br>
        <template is="dom-repeat" items="[[filterBadges]]">
          <img class="pokemon-badge" src$="[[item.src]]" alt$="[[item.title]]" title$="[[item.title]]"
            on-tap="handleClick" data-key$="[[item.key]]" data-index$="[[index]]" />
          &emsp;
        </template>
      </div>
    `;
  }

  static get properties() {
    return {
      multiple: Boolean,
    };
  }

  get selected() {
    if (this.multiple) {
      return this._selected
    }
    return this._selected[0]
  }

  title(key) {
    return this.pokemon[key].species
  }

  handleClick(ev) {
    const img = ev.path[0]
    if (this.customClick) {
      this.customClick(img.dataset.key) 
      return
    }

    const selection = img.dataset.key
    const index = this._selectedImg.indexOf(img)
    if (this.multiple) {
      if (index > -1) {
        this._selected.splice(index, 1)
        this._selectedImg.splice(index, 1)
        img.classList.remove('selected')
      } else {
        this._selected.push(selection)
        this._selectedImg.push(img)
        img.classList.add('selected')
      }
    } else {
      this._selected = [selection]
      this.$.pokemon.querySelectorAll('img').forEach((el) => {
        el.classList.remove('selected')
      })
      img.classList.add('selected')
    }
    
    if (this.customListener) {
      this.customListener()
    }
  }

  reset() {
    this._selected = []
    this._selectedImg = []
    this.$.pokemon.querySelectorAll('img').forEach((el) => {
      el.classList.remove('selected')
    })
    if (this.customListener) {
      this.customListener()
    }
  }

  update(data, pokemon) {
    const {currentBadges} = data;
    this.pokemon = pokemon;
    this.currentBadges = []
    currentBadges.forEach(badge => {
      if (!this.pokemon[badge]) {
        console.warn(`Pokemon ${badge} does not exist`)
        // If this happens, we should regenerate the local db cache
        localStorage.dbCache = 0 // Resets the last date, forcing a resync
        return
      }
      this.currentBadges.push({
        id: badge,
        title: this.title(badge),
        src: Sprite.pkmn(badge),
        key: badge
      })
    })
    this.filterBadges = [...this.currentBadges]
  }

  runFilter(filterText) {
    this.filterBadges = []
    this.currentBadges.forEach(badge => {
      if (this.filterList && !this.filterList.includes(Badge.toSimpleString(badge.key))) {
        return;
      } else if (filterText.length === 0) {
        this.filterBadges.push(badge)
      } else if (badge.title.toLowerCase().includes(filterText)) {
        this.filterBadges.push(badge)
      }
    })
    
  }

  useFilter(filterList) {
    this.filterList = filterList
    this.filterBadges = []
    this.currentBadges.forEach(badge => {
      if (filterList.includes(Badge.toSimpleString(badge.key))) {
        this.filterBadges.push(badge)
      }
    })
  }

  ready() {
    super.ready();
  }

  connectedCallback() {
    super.connectedCallback();
    this.currentBadges = []
    this._selected = []
    this._selectedImg = []
    this.$.filter.oninput = (ev) => {
      this.runFilter(this.$.filter.value.toLowerCase())
    }
    this.customClick
    this.customListener
  }
}

window.customElements.define('pokemon-picker', PokemonPicker);
