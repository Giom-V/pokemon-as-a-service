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
import '@polymer/iron-list/iron-list.js';
import '@polymer/paper-dialog/paper-dialog.js';
import '@polymer/paper-listbox/paper-listbox.js';
import '@polymer/paper-item/paper-item.js';
import './collapsible-card'
import * as Sprite from './sprites.js'

import './shared-styles.js';
import './trade-card.js';


class TradeRoom extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        paper-button {
          background-color: red;
          color: white;
          font-size: 10pt;
        }

        paper-button[disabled] {
          background-color: #999;
        }
      </style>

      <collapsible-card>
        <p>
          Share this URL with someone else to open up a private room for trading.
          You can only add one player to this room. When your trading is complete
          you can close this room.
        </p>
        <p>
          Like with the GTS, you can trade items and Pokemon. Pokemon may even
          evolve!
        </p>
        <p>
          Note that this feature is in a very early state and you can expect
          many more improvements over time.
        </p>
        <paper-button raised on-tap="close">Close Room</paper-button>
      </collapsible-card>

      <div class="card">
        Loading your account...

        <pokemon-dialog id="pokemon2"></pokemon-dialog>
        <pokemon-picker id="pokemon"></pokemon-picker>
        <item-dialog id="bag2"></item-dialog>
        <item-picker id="bag"></item-picker>

        <br>
        <b>My Offer</b>
        <br>
        <img id="selectedPokemon" />
        <img id="selectedItem" />
        <br>

        <paper-button raised id="btn-confirm" on-tap="confirm" disabled>Confirm</paper-button>
      </div>

      <div class="card">
        LDAP@
        <br>
        <div id="ldap-hidden"></div>
        <br>
        <img id="ldap-pokemon" />
        <img id="ldap-item" />
        <br>

        <span id="ldap-confirmed"></span>
      </div>
    `;
  }

  static get properties() {
    return {
      
    };
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    // Populate the datalist for autocomplete
  }

  async close() {
    // TODO
    await firebase.functions().httpsCallable('trade_close')({roomId: this.roomId})
  }

  updateData(data) {
    console.log('!')
    this.currentBadges = data.currentBadges;
    this.items = data.items;

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }

    if (data.settings && data.settings.flagPicker3) {
      this.flagPicker3 = data.settings.flagPicker3
      this.elPokemon = this.$['pokemon2']
      this.elBag = this.$['bag2']
      this.$['bag'].style.display = 'none'
      this.$['pokemon'].style.display = 'none'
    } else {
      this.elPokemon = this.$['pokemon']
      this.elBag = this.$['bag']
      this.$['pokemon2'].style.display = 'none'
      this.$['bag2'].style.display = 'none'
    }

    this.elPokemon.update(data)
    this.elBag.update(data)
    this.elPokemon.customListener = () => {
      this.updateMsg()
    }
    this.elBag.customListener = () => {
      this.updateMsg()
    }
  }

  hostOrJoin(roomId) {
    // Either you're the host or you can join (or you cannot join)
    // Do some stuff here
    // Get a 'role'
  }

  async updateMsg() {
    if (!this.elPokemon.selected) return

    this.$['btn-confirm'].disabled = false
    const species = this.elPokemon.selected
    const item = this.elBag.selected
    this.$.selectedPokemon.src = Sprite.pkmn(species)
    if (item) {
      this.$.selectedItem.src = Sprite.item(item)
    }

    try {
      await firebase.functions().httpsCallable('trade_offer')({
        species, item, roomId: this.roomId,
      })
    } catch (e) {
      alert(e)
    }
  }

  async connectedCallback() {
    super.connectedCallback();

    this.roomId = window.location.search.substr(1)
    this.hostOrJoin(this.roomId)
  }
}

window.customElements.define('trade-room', TradeRoom);
