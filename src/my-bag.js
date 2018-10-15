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

class MyBag extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;

          padding: 10px;
        }

        .item {
          font-size: 10pt;
        }

        .item-icon {
          padding-right: 8px;
        }
      </style>

      <div class="card">
        <h1>Bag</h1>
        <p>Your items are here, divided into categories.</p>
      </div>

      <div class="card">
        <h1>Pokeballs</h1>
        <div id='items-balls'></div>
      </div>
    `;
  }

  static get properties() {
    return {
      itemsCategory: {
        type: Object,
        value: {
          pokeball: 'balls',
          greatball: 'balls',
          ultraball: 'balls',
          masterball: 'balls'
        }
      }
    }
  }

  updateBag(userData) {
    const {items} = userData;
    let htmlOuts = {
      balls: ''
    }
    for (const [key, value] of Object.entries(items)) {
      if (value <= 0) {
        continue;
      }

      if (this.items[key]) {
        const {url} = this.items[key]
        const category = this.itemsCategory[key];
        htmlOuts[category] += `<div id="item-${key}" class="item" title="${key}">` +
          `<img id="item-icon-${key}" class="item-icon" src="${url}" alt="${key}" />` +
          `x${value}</div>`;
      } else {
        const category = this.itemsCategory[key];
        htmlOuts[category] += `<div id="item-${key}" class="item" title="${key}">` +
          `<img id="item-icon-${key}" class="item-icon" src="#" alt="${key}" />` +
          `x${value}</div>`;

        this.getItemIcon(key).then(url => {
          this.items[key] = {
            url
          }
          this.$[`items-${category}`].querySelector(`#item-icon-${key}`).src = url;
        })
      }
    }

    this.$['items-balls'].innerHTML = htmlOuts['balls'];
  }

  getItemIcon(key) {
    const pathRef = this.storage.ref(`badges/potw-item-${key}.png`);
    return pathRef.getDownloadURL();
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.items = {}
  }
}

window.customElements.define('my-bag', MyBag);
