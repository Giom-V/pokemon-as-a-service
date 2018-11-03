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
        <p>Your items are here, split into several pockets.</p>
      </div>

      <div class="card">
        <h1>Pokeballs</h1>
        <div id='items-balls'></div>
      </div>

      <div class="card">
        <h1>Items</h1>
        <div id='items-items'></div>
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
          masterball: 'balls',
          thunderstone: 'items',
          leafstone: 'items',
          firestone: 'items',
          waterstone: 'items',
        }
      }
    }
  }

  updateBag(userData) {
    const {currentBadges, items} = userData;
    this.currentBadges = currentBadges; // Save Pokemon for later
    let htmlOuts = {
      balls: '',
      items: '',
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
    this.$['items-items'].innerHTML = htmlOuts['items'];

    window.requestAnimationFrame(() => {
      // Add item listeners
      this.$['items-items'].querySelector('#item-icon-thunderstone').onclick = () => {
        this.useItem = 'thunderstone'
        let html = '';
        this.currentBadges.forEach(badge => {
          if (badge === 'potw-025') {
            html += `<div><img data-badge="${badge}" src="${this.getPokemonIcon(badge)}"/></div>`
          }
        });
        document.getElementById('use-item-on-list').innerHTML = html;
        document.getElementById('use-item-on').open();
        window.requestAnimationFrame(() => {
          // Add listeners to list items
          document.getElementById('use-item-on-list').querySelectorAll('img').forEach(element => {
            element.onclick = () => {
              document.getElementById('use-item-on-msg').innerText = 'Use on this Pokemon?'
              document.getElementById('use-item-on-list').querySelectorAll('img').forEach(el => {
                el.style.border = 'none'
              });
              element.style.border = 'solid 1px #333';
              this.useItemOn = element.dataset['badge']
            }
          });
        });
      };
    });

    document.getElementById('use-item-on-button').onclick = () => {
      if (!this.useItem || !this.useItemOn) return;
      document.getElementById('use-item-on-msg').innerText = 'Using...'
      fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/use_item', {
        method: 'POST',
        body: JSON.stringify({
          item: this.useItem,
          target: this.useItemOn,
          userId: firebase.auth().currentUser.uid
        })
      }).then(res => res.json())
      .then(res => {
        document.getElementById('use-item-on-msg').innerHTML = res.html
      }).catch(() => {
        document.getElementById('use-item-on-msg').innerText = 'An error occurred'
        console.error('Error using item')
      })
    };
  }

  getItemIcon(key) {
    const pathRef = this.storage.ref(`badges/potw-item-${key}.png`);
    return pathRef.getDownloadURL();
  }

  getPokemonIcon(key) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${key}.png?alt=media`
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.items = {}
  }
}

window.customElements.define('my-bag', MyBag);
