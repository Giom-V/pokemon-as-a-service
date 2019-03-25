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
        <div id="items-balls">
            <img id="item-icon-pokeball" class="item-icon" />
                x<span id="item-count-pokeball">[[pokeballs]]</span>&emsp;
            <img id="item-icon-greatball" class="item-icon" />
                x<span id="item-count-greatball">[[greatballs]]</span>&emsp;
            <img id="item-icon-ultraball" class="item-icon" />
                x<span id="item-count-ultraball">[[ultraballs]]</span>&emsp;
            <img id="item-icon-masterball" class="item-icon" />
                x<span id="item-count-masterball">[[masterballs]]</span>&emsp;
            
            <br>
            <img id="item-icon-safariball" class="item-icon" />
                x<span id="item-count-safariball">[[safariballs]]</span><br>
        </div>
      </div>

      <div class="card" id="pokemart">
        <h1>PokeMart</h1>
        <p>You can trade in your Pokeballs for balls that can capture
        stronger and harder-to-find Pokemon species.</p>

        You currently have [[pokeballs]] Pokeball(s).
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

        <paper-button raised id="mart-great-inv" disabled>
          Exchange 1 Great Ball for 2 Pokeballs
        </paper-button><br><br>
        <paper-button raised id="mart-ultra-inv" disabled>
          Exchange 1 Ultra Ball for 3 Pokeballs
        </paper-button><br><br>
        <paper-button raised id="mart-master-inv" disabled>
          Exchange 1 Master Ball for 5 Pokeballs</paper-button>
        <br><br>
      </div>

      <div class="card" id="kurt">
        <h1>Kurt, the Pokeball Guru</h1>
        <p>Kurt is an expert on special Pokeballs.</p>
        <paper-button raised id="mart-safari-inv" disabled>
        Exchange 1 Safari Ball for 2 Pokeballs</paper-button>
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
      safariballs: {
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
    const {items} = userData;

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
      } else if (key === 'safariball') {
        this.safariballs = value;
      }
    }

    this.updateMartItems();
  }

  updateMartItems() {
    this.$['mart-great'].disabled = (this.pokeballs < this.RATE_GREAT);
    this.$['mart-ultra'].disabled = (this.pokeballs < this.RATE_ULTRA);
    this.$['mart-master'].disabled = (this.pokeballs < this.RATE_MASTER);

    this.$['mart-great-inv'].disabled = (this.greatballs < 1);
    this.$['mart-ultra-inv'].disabled = (this.ultraballs < 1);
    this.$['mart-master-inv'].disabled = (this.masterballs < 1);
    this.$['mart-safari-inv'].disabled = (this.safariballs < 1);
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
      this.storage.ref('badges/potw-item-safariball.png').getDownloadURL().then(url => {
        this.$['item-icon-safariball'].src = url;
      });
  }

  exchange(type) {
    firebase.functions().httpsCallable('exchange')({
      type
    })
    .then(() => {
      this.updateMartItems()
    })
  }

  exchangeInverse(type) {
    firebase.functions().httpsCallable('exchange_inverse')({
      type
    })
    .then(() => {
      this.updateMartItems()
    })
  }

  exchangeGreat() {
    this.exchange('greatball')
  }

  exchangeUltra() {
    this.exchange('ultraball')
  }

  exchangeMaster() {
    this.exchange('masterball')
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.loadPokeballIcons();

    this.$['mart-great'].onclick = () => {
      this.exchangeGreat();
    };
    this.$['mart-ultra'].onclick = () => {
      this.exchangeUltra();
    };
    this.$['mart-master'].onclick = () => {
      this.exchangeMaster();
    }

    this.$['mart-great-inv'].onclick = () => {
      this.exchangeInverse('greatball');
    };
    this.$['mart-ultra-inv'].onclick = () => {
      this.exchangeInverse('ultraball');
    };
    this.$['mart-master-inv'].onclick = () => {
      this.exchangeInverse('masterball');
    }
    this.$['mart-safari-inv'].onclick = () => {
      this.exchangeInverse('safariball');
    }
  }
}

window.customElements.define('poke-mart', PokeMart);
