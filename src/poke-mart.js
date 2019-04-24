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
          Exchange 3 Pokeballs for 1 Great Ball
        </paper-button><br><br>
        <paper-button raised id="mart-ultra" disabled>
          Exchange 5 Pokeballs for 1 Ultra Ball
        </paper-button><br><br>
        <paper-button raised id="mart-master" disabled>
          Exchange 8 Pokeballs for 1 Master Ball</paper-button>
        <br><br>
      </div>

      <div class="card" id="sell">
        <h1>Sell</h1>
        <paper-button raised id="mart-great-inv" disabled>
        Exchange 1 Great Ball for 3 Pokeballs
        </paper-button><br><br>
        <paper-button raised id="mart-ultra-inv" disabled>
          Exchange 1 Ultra Ball for 5 Pokeballs
        </paper-button><br><br>
        <paper-button raised id="mart-master-inv" disabled>
          Exchange 1 Master Ball for 8 Pokeballs</paper-button>
        <br><br>
      </div>

      <div class="card" id="kurt">
        <h1>Kurt, the Pokeball Guru</h1>
        <p>Kurt is an expert on special Pokeballs.</p>

        <paper-button raised id="mart-safari-inv" disabled>
          Exchange 1 Safari Ball for 2 Pokeballs</paper-button>
          <br><br>
          
        <!--<paper-button raised id="mart-fast-inv" disabled>
          Exchange 1 Fast Ball for 2 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-friend-inv" disabled>
          Exchange 1 Friend Ball for 2 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-heavy-inv" disabled>
          Exchange 1 Heavy Ball for 2 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-level-inv" disabled>
          Exchange 1 Level Ball for 2 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-love-inv" disabled>
          Exchange 1 Love Ball for 2 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-lure-inv" disabled>
          Exchange 1 Lure Ball for 2 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-moon-inv" disabled>
          Exchange 1 Moon Ball for 2 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-competition-inv" disabled>
          Exchange 1 Competition Ball for 2 Pokeballs</paper-button>
          <br><br>-->
      </div>

      <div class="card" id="treasure">
        <!-- Reference: https://bulbapedia.bulbagarden.net/wiki/Valuable_item -->
        <h1>Treasure Hunter</h1>
        <p>The treasure hunter is interested in rare finds.</p>

        <paper-button raised id="mart-tinymushroom" disabled>
          Exchange 1 Tinymushroom for 2 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-bigmushroom" disabled>
          Exchange 1 Bigmushroom for 3 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-nugget" disabled>
          Exchange 1 Nugget for 3 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-pearl" disabled>
          Exchange 1 Pearl for 2 Pokeballs</paper-button>
          <br><br>

        <paper-button raised id="mart-stardust" disabled style="display:none">
          Exchange 1 bag of stardust for 2 Pokeballs</paper-button>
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
      fastballs: {
        type: Number,
        value: 0
      },
      friendballs: {
        type: Number,
        value: 0
      },
      heavyballs: {
        type: Number,
        value: 0
      },
      levelballs: {
        type: Number,
        value: 0
      },
      loveballs: {
        type: Number,
        value: 0,
      },
      lureballs: {
        type: Number,
        value: 0,
      },
      moonballs: {
        type: Number,
        value: 0
      },
      competitionballs: {
        type: Number,
        value: 0
      },
      tinymushrooms: {
        type: Number,
        value: 0
      },
      bigmushrooms: {
        type: Number,
        value: 0
      },
      nuggets: {
        type: Number,
        value: 0,
      },
      pearls: {
        type: Number,
        value: 0,
      },
      stardusts: {
        type: Number,
        value: 0,
      },
      RATE_GREAT: {
        type: Number,
        value: 3,
      },
      RATE_ULTRA: {
        type: Number,
        value: 5,
      },
      RATE_MASTER: {
        type: Number,
        value: 8,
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
      } else if (key === 'fastball') {
        this.fastballs = value;
      } else if (key === 'friendball') {
        this.fastballs = value;
      } else if (key === 'heavyball') {
        this.heavyballs = value;
      } else if (key === 'levelball') {
        this.levelballs = value;
      } else if (key === 'loveball') {
        this.loveballs = value;
      } else if (key === 'lureball') {
        this.lureballs = value;
      } else if (key === 'moonball') {
        this.moonballs = value;
      } else if (key === 'competitionball') {
        this.competitionballs = value;
      } else if (key === 'tinymushroom') {
        this.tinymushrooms = value;
      } else if (key === 'bigmushroom') {
        this.bigmushrooms = value;
      } else if (key === 'nugget') {
        this.nuggets = value;
      } else if (key === 'pearl') {
        this.pearls = value;
      } else if (key === 'stardust') {
        this.stardusts = value;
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
    // this.$['mart-fast-inv'].disabled = (this.fastballs < 1);
    // this.$['mart-friend-inv'].disabled = (this.friendballs < 1);
    // this.$['mart-heavy-inv'].disabled = (this.heavyballs < 1);
    // this.$['mart-level-inv'].disabled = (this.levelballs < 1);
    // this.$['mart-love-inv'].disabled = (this.loveballs < 1);
    // this.$['mart-lure-inv'].disabled = (this.lureballs < 1);
    // this.$['mart-moon-inv'].disabled = (this.moonballs < 1);
    // this.$['mart-competition-inv'].disabled = (this.competitionballs < 1);

    this.$['mart-tinymushroom'].disabled = (this.tinymushrooms < 1);
    this.$['mart-bigmushroom'].disabled = (this.bigmushrooms < 1);
    this.$['mart-nugget'].disabled = (this.nuggets < 1);
    this.$['mart-pearl'].disabled = (this.pearls < 1);
  }

  getItemIcon(key) {
    return `https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2F${key}.png` +
    `?alt=media`;
  }

  loadPokeballIcons() {
    this.$['item-icon-pokeball'].src = this.getItemIcon('potw-item-pokeball')
    this.$['item-icon-greatball'].src = this.getItemIcon('potw-item-greatball');
    this.$['item-icon-ultraball'].src = this.getItemIcon('potw-item-ultraball');
    this.$['item-icon-masterball'].src = this.getItemIcon('potw-item-masterball');
    this.$['item-icon-safariball'].src = this.getItemIcon('potw-item-safariball');
    // this.$['item-icon-fastball'].src = this.getItemIcon('potw-item-whiteapricorn');
    // this.$['item-icon-friendball'].src = this.getItemIcon('potw-item-greenapricorn');
    // this.$['item-icon-heavyball'].src = this.getItemIcon('potw-item-blackapricorn');
    // this.$['item-icon-levelball'].src = this.getItemIcon('potw-item-redapricorn');
    // this.$['item-icon-loveball'].src = this.getItemIcon('potw-item-pinkapricorn');
    // this.$['item-icon-lureball'].src = this.getItemIcon('potw-item-blueapricorn');
    // this.$['item-icon-moonball'].src = this.getItemIcon('potw-item-yellowapricorn');
    // this.$['item-icon-competitionball'].src = this.getItemIcon('potw-item-competitionball');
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
    // this.$['mart-fast-inv'].onclick = () => {
    //   this.exchangeInverse('fastball');
    // }
    // this.$['mart-friend-inv'].onclick = () => {
    //   this.exchangeInverse('friendball');
    // }
    // this.$['mart-heavy-inv'].onclick = () => {
    //   this.exchangeInverse('heavyball');
    // }
    // this.$['mart-level-inv'].onclick = () => {
    //   this.exchangeInverse('levelball');
    // }
    // this.$['mart-love-inv'].onclick = () => {
    //   this.exchangeInverse('loveball');
    // }
    // this.$['mart-lure-inv'].onclick = () => {
    //   this.exchangeInverse('lureball');
    // }
    // this.$['mart-moon-inv'].onclick = () => {
    //   this.exchangeInverse('moonball');
    // }
    // this.$['mart-competition-inv'].onclick = () => {
    //   this.exchangeInverse('competitionball');
    // }
    this.$['mart-tinymushroom'].onclick = () => {
      this.exchangeInverse('tinymushroom');
    }
    this.$['mart-bigmushroom'].onclick = () => {
      this.exchangeInverse('bigmushroom');
    }
    this.$['mart-nugget'].onclick = () => {
      this.exchangeInverse('nugget');
    }
    this.$['mart-pearl'].onclick = () => {
      this.exchangeInverse('pearl');
    }
  }
}

window.customElements.define('poke-mart', PokeMart);
