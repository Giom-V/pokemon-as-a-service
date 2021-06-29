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
import { ITEMS } from './shared/items-list.js';
import './shared-styles.js';
import {Badge} from './shared/badge2.js';

/**
 * A component that lets one select and compose a Pokemon.
 */
class ItemDatalist extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles"></style>

      <input id="search" type="search" list="list" />

      <datalist id="list">
        <template is="dom-repeat" items="[[availableItemList]]">
          <option value$="[[item.id]]">[[item.label]]</option>
        </template>
      </datalist>
    `;
  }

  _createAvailableItemList() {
    const listobj = []
    Object.entries(ITEMS).forEach(([id, data]) => {
      this.map[data.label] = id
      listobj.push({
        label: data.label,
        id,
      })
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
    this.set('availableItemList', this._createAvailableItemList())
  }
}

window.customElements.define('item-datalist', ItemDatalist);
