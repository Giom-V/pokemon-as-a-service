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
import {TeamsBadge} from './shared/badge2.js';
import * as Pkmn from './shared/pokemon'

/**
 * A component that lets one select and compose a Pokémon.
 */
class PokemonDatalist extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles"></style>

      <input id="search" type="search" list="list" placeholder="Select a Pokémon" />

      <datalist id="list">
        <template is="dom-repeat" items="[[availablePokemonList]]">
          <option value$="[[item.id]]">[[item.label]]</option>
        </template>
      </datalist>
    `;
  }

  static get properties() {
    return {
      filter: {
        type: String
      }
    }
  }

  _createAvailablePokemonList() {
    const listobj = []
    const entries = (() => {
      const allEntries = Object.entries(Pkmn.datastore)
      if (this.filter === 'common') {
        // Pick those who release for a Poké Ball (with some exceptions).
        return allEntries.filter(x => x[1].release === undefined)
      }
      return allEntries
    })()
    entries.forEach(([id, data]) => {
      const badge = new TeamsBadge(id)
      this.map[badge.toLabel()] = id
      listobj.push({
        id,
        label: badge.toLabel()
      })

      if (this.filter === undefined) {
        badge.shiny = true
        this.map[badge.toLabel()] = badge.toString()
        listobj.push({
          id: badge.toString(),
          label: badge.toLabel()
        })
      }
    })
    return listobj
  }

  toId(label) {
    return this.map[label]
  }

  get value() {
    return this.$.search.value
  }

  ready() {
    super.ready()
  }

  connectedCallback() {
    super.connectedCallback()
    this.map = {}
    this.set('availablePokemonList', this._createAvailablePokemonList())
    this.$.search.oninput = () => {
      if (this.custominput) {
        this.custominput(this.value, new TeamsBadge(this.value).toLabel())
      }
    }
  }
}

window.customElements.define('pokemon-datalist', PokemonDatalist);
