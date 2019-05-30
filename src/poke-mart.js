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
            margin-bottom: 24px;
        }

        paper-button[disabled] {
            background-color: #999;
        }

        #items-balls {
            padding-bottom: 24px;
        }
      </style>

      <div id="base">
      <div class="card">
        <h1>Pokeballs</h1>
        <div id="items-balls">
            <img class="item-icon pokeball" />
                x<span id="item-count-pokeball">0</span>&emsp;
            <img class="item-icon greatball" />
                x<span id="item-count-greatball">0</span>&emsp;
            <img class="item-icon ultraball" />
                x<span id="item-count-ultraball">0</span>&emsp;
            <img class="item-icon masterball" />
                x<span id="item-count-masterball">0</span>&emsp;

            <img class="item-icon safariball" />
                x<span id="item-count-safariball">0</span>
            <img class="item-icon fastball" />
                x<span id="item-count-fastball">0</span>
            <img class="item-icon friendball" />
                x<span id="item-count-friendball">0</span>
            <img class="item-icon heavyball" />
                x<span id="item-count-heavyball">0</span>
            <img class="item-icon levelball" />
                x<span id="item-count-levelball">0</span>
            <img class="item-icon loveball" />
                x<span id="item-count-loveball">0</span>
            <img class="item-icon lureball" />
                x<span id="item-count-lureball">0</span>
            <img class="item-icon moonball" />
                x<span id="item-count-moonball">0</span>
            <img class="item-icon competitionball" />
                x<span id="item-count-competitionball">0</span><br>
        </div>
      </div>

      <div class="card" id="pokemart">
        <h1>Buy</h1>
        <p>You can trade in your Pokeballs for balls that can capture
        stronger and harder-to-find Pokemon species.</p>

        <paper-button raised id="mart-great" disabled>
          [[RATES.greatball.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='greatball' /> (Great Ball)
        </paper-button><br>

        <paper-button raised id="mart-ultra" disabled>
          [[RATES.ultraball.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='ultraball' /> (Ultra Ball)
        </paper-button><br>

        <paper-button raised id="mart-master" disabled>
          [[RATES.masterball.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='masterball' /> (Master Ball)
        </paper-button><br>

        <h2>Hold Items</h2>
        <paper-button raised id="mart-kingsrock" disabled>
          [[RATES.kingsrock.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='kingsrock' /> (King's Rock)
        </paper-button><br>
        <paper-button raised id="mart-metalcoat" disabled>
          [[RATES.metalcoat.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='metalcoat' /> (Metal Coat)
        </paper-button><br>
        <paper-button raised id="mart-dragonscale" disabled>
          [[RATES.dragonscale.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='dragonscale' /> (Dragon Scale)
        </paper-button><br>
        <paper-button raised id="mart-upgrade" disabled>
          [[RATES.upgrade.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='upgrade' /> (Upgrade)
        </paper-button><br>
      </div>

      <div class="card" id="sell">
        <h1>Sell</h1>
        <paper-button raised id="mart-great-inv" disabled>
          1 <img class='greatball' />
          &emsp; ➡ &emsp;
          [[RATES.greatball.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-ultra-inv" disabled>
          1 <img class='ultraball' />
          &emsp; ➡ &emsp;
          [[RATES.ultraball.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-master-inv" disabled>
          1 <img class='masterball' />
          &emsp; ➡ &emsp;
          [[RATES.masterball.price]] <img class='pokeball' />
        </paper-button><br>

        <!-- Reference: https://bulbapedia.bulbagarden.net/wiki/Valuable_item -->
        <h2>Treasure Hunter</h2>
        <p>The treasure hunter is interested in rare finds.</p>

        <paper-button raised id="mart-tinymushroom-inv" disabled>
          1 <img class='tinymushroom' />
          &emsp; ➡ &emsp;
          [[RATES.tinymushroom.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-pearl-inv" disabled>
          1 <img class='pearl' />
          &emsp; ➡ &emsp;
          [[RATES.pearl.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-stardust-inv" disabled>
          1 <img class='stardust' />
          &emsp; ➡ &emsp;
          [[RATES.stardust.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-bigmushroom-inv" disabled>
          1 <img class='bigmushroom' />
          &emsp; ➡ &emsp;
          [[RATES.bigmushroom.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-nugget-inv" disabled>
          1 <img class='nugget' />
          &emsp; ➡ &emsp;
          [[RATES.nugget.price]] <img class='pokeball' />
        </paper-button><br>

        <h2>Kurt, the Pokeball Guru</h2>
        <p>Kurt is an expert on special Pokeballs.</p>

        <paper-button raised id="mart-safari-inv" disabled>
          1 <img class='safariball' />
          &emsp; ➡ &emsp;
          [[RATES.safariball.price]] <img class='pokeball' />
        </paper-button><br>
          
        <paper-button raised id="mart-fast-inv" disabled>
          1 <img class='fastball' />
          &emsp; ➡ &emsp;
          [[RATES.fastball.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-friend-inv" disabled>
          1 <img class='friendball' />
          &emsp; ➡ &emsp;
          [[RATES.friendball.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-heavy-inv" disabled>
          1 <img class='heavyball' />
          &emsp; ➡ &emsp;
          [[RATES.heavyball.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-level-inv" disabled>
          1 <img class='levelball' />
          &emsp; ➡ &emsp;
          [[RATES.levelball.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-love-inv" disabled>
          1 <img class='loveball' />
          &emsp; ➡ &emsp;
          [[RATES.loveball.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-lure-inv" disabled>
          1 <img class='lureball' />
          &emsp; ➡ &emsp;
          [[RATES.lureball.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-moon-inv" disabled>
          1 <img class='moonball' />
          &emsp; ➡ &emsp;
          [[RATES.moonball.price]] <img class='pokeball' />
        </paper-button><br>

        <paper-button raised id="mart-competition-inv" disabled>
          1 <img class='competitionball' />
          &emsp; ➡ &emsp;
          [[RATES.competitionball.price]] <img class='pokeball' />
        </paper-button><br>
      </div>

      </div>
    `;
  }

  static get properties() {}

  updateBag(userData) {
    const {items} = userData;

    for (const [key, value] of Object.entries(items)) {
      this[key] = value
      if (this.$[`item-count-${key}`]) {
        this.$[`item-count-${key}`].innerText = value
      }
    }

    this.updateMartItems();
  }

  updateMartItems() {
    this.$['mart-great'].disabled = (this.pokeball < this.RATES.greatball.price);
    this.$['mart-ultra'].disabled = (this.pokeball < this.RATES.ultraball.price);
    this.$['mart-master'].disabled = (this.pokeball < this.RATES.masterball.price);
    this.$['mart-kingsrock'].disabled = (this.pokeball < this.RATES.kingsrock.price);
    this.$['mart-metalcoat'].disabled = (this.pokeball < this.RATES.metalcoat.price);
    this.$['mart-dragonscale'].disabled = (this.pokeball < this.RATES.dragonscale.price);
    this.$['mart-upgrade'].disabled = (this.pokeball < this.RATES.upgrade.price);

    this.$['mart-great-inv'].disabled = (!this.greatball || this.greatball < 1);
    this.$['mart-ultra-inv'].disabled = (!this.ultraball || this.ultraball < 1);
    this.$['mart-master-inv'].disabled = (!this.masterball || this.masterball < 1);
    this.$['mart-safari-inv'].disabled = (!this.safariball || this.safariball < 1);
    this.$['mart-fast-inv'].disabled = (!this.fastball || this.fastball < 1);
    this.$['mart-friend-inv'].disabled = (!this.friendball || this.friendball < 1);
    this.$['mart-heavy-inv'].disabled = (!this.heavyball || this.heavyball < 1);
    this.$['mart-level-inv'].disabled = (!this.levelball || this.levelball < 1);
    this.$['mart-love-inv'].disabled = (!this.loveball || this.loveball < 1);
    this.$['mart-lure-inv'].disabled = (!this.lureball || this.lureball < 1);
    this.$['mart-moon-inv'].disabled = (!this.moonball || this.moonball < 1);
    this.$['mart-competition-inv'].disabled = (!this.competitionball || this.competitionball < 1);

    this.$['mart-tinymushroom-inv'].disabled = (!this.tinymushroom || this.tinymushroom < 1);
    this.$['mart-bigmushroom-inv'].disabled = (!this.bigmushroom || this.bigmushroom < 1);
    this.$['mart-nugget-inv'].disabled = (!this.nugget || this.nugget < 1);
    this.$['mart-pearl-inv'].disabled = (!this.pearl || this.pearl < 1);
    this.$['mart-stardust-inv'].disabled = (!this.stardust || this.stardust < 1);
  }

  getItemIcon(key) {
    return `https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2F${key}.png` +
    `?alt=media`;
  }

  loadPokeballIcons() {
    const icons = [
      'pokeball',
      'greatball',
      'ultraball',
      'masterball',
      'safariball',
      'fastball',
      'friendball',
      'heavyball',
      'levelball',
      'lureball',
      'loveball',
      'moonball',
      'competitionball',
      'tinymushroom',
      'bigmushroom',
      'nugget',
      'pearl',
      'stardust',
      'kingsrock',
      'metalcoat',
      'dragonscale',
      'upgrade',
    ]

    icons.forEach(icon => {
      this.$['base'].querySelectorAll(`img.${icon}`).forEach(element => {
        element.src = this.getItemIcon(`potw-item-${icon}`)
      })

      if (this.$[`mart-${icon}`]) {
        this.$[`mart-${icon}`].onclick = () => {
          this.exchange(icon);
        };
      }

      if (this.$[`mart-${icon}-inv`]) {
        this.$[`mart-${icon}-inv`].onclick = () => {
          this.exchangeInverse(icon);
        };
      }
    })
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

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.RATES = {
      // Pokeballs
      greatball: {
        price: 3,
        exchange: 'BS'
      },
      safariball: {
        price: 2,
        exchange: 'BS'
      },
      ultraball: {
        price: 5,
        exchange: 'BS'
      },
      masterball: {
        price: 8,
        exchange: 'BS'
      },
      fastball: {
        price: 2,
        exchange: 'S'
      },
      friendball: {
        price: 2,
        exchange: 'S'
      },
      heavyball: {
        price: 2,
        exchange: 'S'
      },
      levelball: {
        price: 2,
        exchange: 'S'
      },
      loveball: {
        price: 2,
        exchange: 'S'
      },
      lureball: {
        price: 2,
        exchange: 'S' 
      },
      moonball: {
        price: 2,
        exchange: 'S'
      },
      competitionball: {
        price: 2,
        exchange: 'S'
      },
      // Treasure
      tinymushroom: {
        price: 2,
        exchange: 'S'
      },
      bigmushroom: {
        price: 3,
        exchange: 'S'
      },
      nugget: {
        price: 3,
        exchange: 'S'
      },
      bignugget: {
        price: 4,
        exchange: 'S'
      },
      pearl: {
        price: 2,
        exchange: 'S'
      },
      bigpearl: {
        price: 4,
        exchange: 'S'
      },
      stardust: {
        price: 2,
        exchange: 'S'
      },
      starpiece: {
        price: 2,
        exchange: 'S'
      },
      // Hold items
      kingsrock: {
        price: 48,
        exchange: 'BS'
      },
      metalcoat: {
        price: 48,
        exchange: 'BS'
      },
      dragonscale: {
        price: 96,
        exchange: 'BS'
      },
      upgrade: {
        price: 96,
        exchange: 'BS'
      },
    }

    this.loadPokeballIcons();
  }
}

window.customElements.define('poke-mart', PokeMart);
