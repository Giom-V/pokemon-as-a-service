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

class PokeMart extends PolymerElement {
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

        paper-button {
            background-color: red;
            color: white;
            font-size: 10pt;
        }

        paper-button[disabled] {
            background-color: #999;
        }

        #items-balls {
            padding-bottom: 24px;
        }
      </style>

      <div class="card">
        <h1>Pokeballs</h1>
        <p>Every week you get one Pokeball by pressing <b>Dispense Pokeball</b>.</p>

        <div id="items-balls">
            <img id="item-icon-pokeball" class="item-icon" />
                x<span id="item-count-pokeball">[[pokeballs]]</span><br>
            <img id="item-icon-greatball" class="item-icon" />
                x<span id="item-count-greatball">[[greatballs]]</span><br>
            <img id="item-icon-ultraball" class="item-icon" />
                x<span id="item-count-ultraball">[[ultraballs]]</span><br>
            <img id="item-icon-masterball" class="item-icon" />
                x<span id="item-count-masterball">[[masterballs]]</span><br>
        </div>

        <paper-button id="btn-dispense" raised>Dispense Pokeball</paper-button>
      </div>

      <div class="card" id="pokemart">
        <h1>PokeMart</h1>
        <p>You can trade in your Pokeballs for balls that can capture
        stronger and harder-to-find Pokemon species.</p>

        You currently have [[pokeballs]] Pokeballs.
        <br><br><br>

        <paper-button raised id="mart-great" disabled>
          Exchange 2 Pokeballs for 1 Great Ball
        </paper-button><br><br>
        <paper-button raised id="mart-ultra" disabled>
          Exchange 3 Pokeballs for 1 Ultra Ball
        </paper-button><br><br>
        <paper-button raised id="mart-master" disabled>
          Exchange 5 Pokeballs for 1 Master Ball</paper-button>
        <br><br>
      </div>
    `;
  }

  static get properties() {
    return {
      pokeballs: {
          type: Number,
          value: 0,
      },
      greatballs: {
          type: Number,
          value: 0,
      },
      ultraballs: {
          type: Number,
          value: 0,
      },
      masterballs: {
          type: Number,
          value: 0
      },
      RATE_GREAT: {
        type: Number,
        value: 2,
      },
      RATE_ULTRA: {
        type: Number,
        value: 3,
      },
      RATE_MASTER: {
        type: Number,
        value: 5,
      },
    }
  }

  updateBag(userData) {
    const {lastPokeball, items} = userData;
    this.lastPokeball = lastPokeball;

    for (const entry of Object.entries(items)) {
      const key = entry[0];
      const value = entry[1];

      if (key === 'pokeball') {
        this.pokeballs = value;
      } else if (key === 'greatball') {
        this.greatballs = value;
      } else if (key === 'ultraball') {
        this.ultraballs = value;
      } else if (key === 'masterball') {
        this.masterballs = value;
      }
    }

    this.updateMartItems();

    if (this.lastPokeball) {
        this.$['btn-dispense'].disabled = !this.enableDispenser(lastPokeball);
    }
  }

  updateMartItems() {
    const RATE_ULTRA = 3;
    const RATE_MASTER = 5;
    this.$['mart-great'].disabled = (this.pokeballs < this.RATE_GREAT);
    this.$['mart-ultra'].disabled = (this.pokeballs < this.RATE_ULTRA);
    this.$['mart-master'].disabled = (this.pokeballs < this.RATE_MASTER);
  }

  getItemIcon(key) {
    const pathRef = this.storage.ref(`badges/potw-item-${key}.png`);
    return pathRef.getDownloadURL();
  }

  loadPokeballIcons() {
      this.storage.ref('badges/potw-item-pokeball.png').getDownloadURL().then(url => {
        this.$['item-icon-pokeball'].src = url;
      });
      this.storage.ref('badges/potw-item-greatball.png').getDownloadURL().then(url => {
        this.$['item-icon-greatball'].src = url;
      });
      this.storage.ref('badges/potw-item-ultraball.png').getDownloadURL().then(url => {
        this.$['item-icon-ultraball'].src = url;
      });
      this.storage.ref('badges/potw-item-masterball.png').getDownloadURL().then(url => {
        this.$['item-icon-masterball'].src = url;
      });
  }

  getLastPokeballTimestamp(lastPokeball) {
    if (!lastPokeball) {
      throw new Error('Last Pokeball time is undefined')
    }
    return new Date(lastPokeball.seconds * 1000);
  }

  getPokeballsToDispense(lastPokeball) {
      const lastPokeballDate = this.getLastPokeballTimestamp(lastPokeball);
      const divider = 1000 * 60 * 60 * 24 * 6.75; // 6.75 days
      return Math.floor((new Date() - lastPokeballDate) / divider);
  }

  enableDispenser(lastPokeball) {
      return this.getPokeballsToDispense(lastPokeball) > 0;
  }

  dispense() {
    if (!this.enableDispenser(this.lastPokeball)) return;
    const newPokeballs = this.getPokeballsToDispense(this.lastPokeball);
    this.pokeballs += newPokeballs;

    const userId = firebase.auth().currentUser.uid;
    this.db.collection('users').doc(userId).update({
        lastPokeball: firebase.firestore.FieldValue.serverTimestamp(),
        'items.pokeball': this.pokeballs
    }).then(() => {
        // this.$['item-count-pokeball'].innerText = this.pokeballs;
        this.$['btn-dispense'].disabled = true;
        this.updateMartItems();
    })
  }

  exchangeGreat() {
    const userId = firebase.auth().currentUser.uid;

    console.log(this.pokeballs, this.RATE_GREAT)
    if (this.pokeballs >= this.RATE_GREAT) {
      this.pokeballs -= this.RATE_GREAT;
      this.greatballs += 1;
      this.db.collection('users').doc(userId).update({
        'items.pokeball': this.pokeballs,
        'items.greatball': this.greatballs,
      }).then(() => {
          this.updateMartItems();
      })
    }
  }

  exchangeUltra() {
    const userId = firebase.auth().currentUser.uid;

    if (this.pokeballs >= this.RATE_ULTRA) {
      this.pokeballs -= this.RATE_ULTRA;
      this.ultraballs += 1;
      this.db.collection('users').doc(userId).update({
        'items.pokeball': this.pokeballs,
        'items.ultraball': this.ultraballs,
      }).then(() => {
          this.updateMartItems();
      })
    }
  }

  exchangeMaster() {
    const userId = firebase.auth().currentUser.uid;

    if (this.pokeballs >= this.RATE_MASTER) {
      this.pokeballs -= this.RATE_MASTER;
      this.masterballs += 1;
      this.db.collection('users').doc(userId).update({
        'items.pokeball': this.pokeballs,
        'items.masterball': this.masterballs,
      }).then(() => {
          this.updateMartItems();
      })
    }
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.loadPokeballIcons();
    this.$['btn-dispense'].onclick = () => {
      this.dispense();
    };

    this.$['mart-great'].onclick = () => {
      this.exchangeGreat();
    };
    this.$['mart-ultra'].onclick = () => {
      this.exchangeUltra();
    };
    this.$['mart-master'].onclick = () => {
      this.exchangeMaster();
    }
  }
}

window.customElements.define('poke-mart', PokeMart);
