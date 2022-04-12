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
import {TeamsBadge} from './shared/badge2.js'
import * as Sprite from './shared/sprites.js'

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
          Like with the GTS, you can trade items and Pokémon. Pokémon may even
          evolve!
        </p>
        <p>
          Note that this feature is in a very early state and you can expect
          many more improvements over time.
        </p>
        <paper-button id="btn-close" raised on-tap="close">Close Room</paper-button>
      </collapsible-card>

      <collapsible-card>
        <h1>Notice:</h1>
        <p>
          Trades are no longer supported in the old UI. This older UI only
          supports a legacy badge format which results in matching errors
          when trying to conduct valid trades.
        </p>
        <p>
          If you want to continue to trade, please use
          <a href="https://pokemon-of-the-week.firebaseapp.com/multiplayer/trade">
            the current website
          </a>. Thank you.
        </p>
      </collapsible-card>

      <div class="card" id="host" style="display:none">
        <!--Loading your account...-->

        <pokemon-dialog id="pokemon2"></pokemon-dialog>
        <pokemon-picker id="pokemon"></pokemon-picker>
        <item-dialog id="bag2"></item-dialog>
        <item-picker id="bag"></item-picker>

        <br>
        <b>My Offer</b>
        <br>
        <template is="dom-if" if="{{yourOfferSpeciesSprite}}">
          <sprite-pokemon badge="{{yourOfferSpecies}}"></sprite-pokemon>
          <br>
          <small>{{yourOfferSpeciesLabel}}</small>
        </template>
        <template is="dom-if" if="{{yourOfferItemSprite}}">
          <sprite-item id="selectedItem" item="{{yourOfferItem}}"></sprite-item>
          <br>
        </template>
        <template is="dom-if" if="{{yourConfirmed}}">
        ✓ Confirmed
        </template>
        <br>

        <paper-button raised id="btn-confirm" on-tap="confirm" disabled>Confirm</paper-button>
      </div>

      <div class="card">
        {{otherLdap}}@
        <br>
        <div id="ldap-hidden"><!-- {{otherHidden}} --></div>
        <br>
        <template is="dom-if" if="{{otherOfferSpeciesSprite}}">
          <sprite-pokemon badge="{{otherOfferSpecies}}"></sprite-pokemon><br>
          <small>{{otherOfferSpeciesLabel}}</small>
        </template>
        <br>
        <template is="dom-if" if="{{otherOfferItemSprite}}">
          <sprite-item item="{{otherOfferItem}}"></sprite-item>
          <br>
        </template>
        <template is="dom-if" if="{{otherConfirmed}}">
        ✓ Confirmed
        </template>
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
  }

  async close() {
    this.$['btn-close'].disabled = true
    try { 
      await firebase.functions().httpsCallable('trade_close')({roomId: this.roomId})
    } catch (e) {
      alert(e)
    }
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
    this.db.collection('trades').doc(roomId).onSnapshot(doc => {
      if (!doc.exists) {
        alert('This trade room does not exist.')
        return
      }
      const data = doc.data()
      if (!data.active) {
        alert('This trade room has been closed.')
        return
      }
      // Get a 'role'
      if (data.host.id === firebase.auth().getUid()) {
        this.role = 'host'
        this.otherRole = 'player'
      } else if (data.player === undefined) {
        this.role = 'player'
        this.otherRole = 'host'
        this.joinTradeRoom(roomId)
        return // Wait for join and then update data
      } else if (data.player.id === firebase.auth().getUid()) {
        this.role = 'player'
        this.otherRole = 'host'
      } else {
        this.role = 'INVALID'
        alert('ERRNO 2')
        return
      }

      this.tradeRoom = data
      this.otherLdap = data[this.otherRole] !== undefined ?
        data[this.otherRole].ldap : 'Waiting...'

      this.yourOfferSpecies = data[this.role].offerSpecies
      if (this.yourOfferSpecies) {
        this.yourOfferSpeciesLabel = new TeamsBadge(this.yourOfferSpecies).toLabel()
        // Deprecated
        this.yourOfferSpeciesSprite = Sprite.pkmn(this.yourOfferSpecies)
      } else {
        // Deprecated
        this.yourOfferSpeciesSprite = null
        this.yourOfferSpeciesLabel = ''
      }
      this.yourOfferItem = data[this.role].offerItem
      if (this.yourOfferItem) {
        // Deprecated
        this.yourOfferItemSprite = Sprite.item(this.yourOfferItem)
      } else {
        // Deprecated
        this.yourOfferItemSprite = null
      }
      this.yourConfirmed = data[this.role].offerConfirmed
      
      this.otherOfferSpecies = data[this.otherRole].offerSpecies
      if (this.otherOfferSpecies) {
        this.otherOfferSpeciesLabel = new TeamsBadge(this.otherOfferSpecies).toLabel()
        // Deprecated
        this.otherOfferSpeciesSprite = Sprite.pkmn(this.otherOfferSpecies)
      } else {
        this.otherOfferSpeciesLabel = ''
        // Deprecated
        this.otherOfferSpeciesSprite = null
      }
      this.otherOfferItem = data[this.otherRole].offerItem
      if (this.otherOfferItem) {
        // Deprecated
        this.otherOfferItemSprite = Sprite.item(this.otherOfferItem)
      } else {
        // Deprecated
        this.otherOfferItemSprite = null
      }
      this.otherConfirmed = data[this.otherRole].offerConfirmed
      this.otherHidden = data[this.otherRole].hiddenItems
    })
  }

  async joinTradeRoom(roomId) {
    try {
      await firebase.functions().httpsCallable('trade_room_join')({
        roomId,
      })
    } catch (e) {
      alert(e)
    }
  }

  async confirm() {
    if (!this.elPokemon.selected) return

    this.$['btn-confirm'].disabled = true

    try {
      await firebase.functions().httpsCallable('trade_confirm')({
        confirmed: true, roomId: this.roomId,
      })
    } catch (e) {
      // Error in confirm/trade
      alert(e)
    }
  }

  async updateMsg() {
    if (!this.elPokemon.selected) return

    this.$['btn-confirm'].disabled = false
    const species = this.elPokemon.selected
    const item = this.elBag.selected

    this.yourOfferSpeciesSprite = Sprite.pkmn(species)
    if (item) {
      this.yourOfferItemSprite = Sprite.item(item)
    }

    try {
      // TODO throttle this by waiting until picker closes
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
