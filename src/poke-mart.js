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
        <h1>My Bag</h1>
        <div id="bag"></div>
      </div>

      <div class="card" id="pokemart">
        <h1>Buy</h1>
        <p>You can trade in your Pokeballs for balls that can capture
        stronger and harder-to-find Pokemon species.</p>

        <paper-button raised id="mart-greatball" disabled>
          [[RATES.greatball.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='greatball' /> (Great Ball)
        </paper-button>
        You have [[pokeball]] Pokeball(s). You have [[greatball]] Greatball(s).
        <br>

        <paper-button raised id="mart-ultraball" disabled>
          [[RATES.ultraball.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='ultraball' /> (Ultra Ball)
        </paper-button>
        You have [[pokeball]] Pokeball(s). You have [[ultraball]] Ultraballs(s).
        <br>

        <paper-button raised id="mart-masterball" disabled>
          [[RATES.masterball.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='masterball' /> (Master Ball)
        </paper-button>
        You have [[pokeball]] Pokeball(s). You have [[masterball]] masterball(s).
        <br>

        <h2>Hold Items</h2>
        <paper-button raised id="mart-kingsrock" disabled>
          [[RATES.kingsrock.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='kingsrock' /> (King's Rock)
        </paper-button>
        You have [[pokeball]] Pokeball(s). You have [[kingsrock]] kingsrock(s).
        <br>

        <paper-button raised id="mart-metalcoat" disabled>
          [[RATES.metalcoat.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='metalcoat' /> (Metal Coat)
        </paper-button>
        You have [[pokeball]] Pokeball(s). You have [[metalcoat]] metalcoat(s).
        <br>

        <paper-button raised id="mart-dragonscale" disabled>
          [[RATES.dragonscale.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='dragonscale' /> (Dragon Scale)
        </paper-button>
        You have [[pokeball]] Pokeball(s). You have [[dragonscale]] dragonscale(s).
        <br>

        <paper-button raised id="mart-upgrade" disabled>
          [[RATES.upgrade.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='upgrade' /> (Upgrade)
        </paper-button>
        You have [[pokeball]] Pokeball(s). You have [[upgrade]] upgrade(s).
        <br>


        <paper-button raised id="mart-everstone" disabled>
          [[RATES.everstone.price]] <img class='pokeball' />
          &emsp; ➡ &emsp;
          1 <img class='everstone' /> (Everstone)
        </paper-button>
        You have [[pokeball]] Pokeball(s). You have [[everstone]] everstone(s).
        <br>
      </div>

      <div class="card" id="sell">
        <h1>Sell</h1>
        <paper-button raised id="mart-greatball-inv" disabled>
          1 <img class='greatball' />
          &emsp; ➡ &emsp;
          [[RATES.greatball.price]] <img class='pokeball' />
        </paper-button>
        You have [[greatball]] greatball(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-ultraball-inv" disabled>
          1 <img class='ultraball' />
          &emsp; ➡ &emsp;
          [[RATES.ultraball.price]] <img class='pokeball' />
        </paper-button>
        You have [[ultraball]] ultraball(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-masterball-inv" disabled>
          1 <img class='masterball' />
          &emsp; ➡ &emsp;
          [[RATES.masterball.price]] <img class='pokeball' />
        </paper-button>
        You have [[masterball]] masterball(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-pomeg-inv" disabled>
          1 <img class='pomeg' />
          &emsp; ➡ &emsp;
          [[RATES.pomeg.sellFor]] <img class='pokeball' />
        </paper-button>
        You have [[pomeg]] pomeg(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-kelpsy-inv" disabled>
          1 <img class='kelpsy' />
          &emsp; ➡ &emsp;
          [[RATES.kelpsy.sellFor]] <img class='pokeball' />
        </paper-button>
        You have [[kelpsy]] kelpsy(s). You have [[pokeball]] Pokeball(s).
        <br>

        <h2>Rare stones</h2>
        <paper-button raised id="mart-firestone-inv" disabled>
          1 <img class='firestone' />
          &emsp; ➡ &emsp;
          [[RATES.firestone.sellFor]] <img class='pokeball' />
        </paper-button>
        You have [[firestone]] firestone(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-leafstone-inv" disabled>
          1 <img class='leafstone' />
          &emsp; ➡ &emsp;
          [[RATES.leafstone.sellFor]] <img class='pokeball' />
        </paper-button>
        You have [[leafstone]] leafstone(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-moonstone-inv" disabled>
          1 <img class='moonstone' />
          &emsp; ➡ &emsp;
          [[RATES.moonstone.sellFor]] <img class='pokeball' />
        </paper-button>
        You have [[moonstone]] moonstone(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-sunstone-inv" disabled>
          1 <img class='sunstone' />
          &emsp; ➡ &emsp;
          [[RATES.sunstone.sellFor]] <img class='pokeball' />
        </paper-button>
        You have [[sunstone]] sunstone(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-thunderstone-inv" disabled>
          1 <img class='thunderstone' />
          &emsp; ➡ &emsp;
          [[RATES.thunderstone.sellFor]] <img class='pokeball' />
        </paper-button>
        You have [[thunderstone]] thunderstone(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-waterstone-inv" disabled>
          1 <img class='waterstone' />
          &emsp; ➡ &emsp;
          [[RATES.waterstone.sellFor]] <img class='pokeball' />
        </paper-button>
        You have [[waterstone]] waterstone(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-protein-inv" disabled>
          1 <img class='protein' />
          &emsp; ➡ &emsp;
          [[RATES.protein.price]] <img class='pokeball' />
        </paper-button>
        You have [[protein]] protein(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-iron-inv" disabled>
          1 <img class='iron' />
          &emsp; ➡ &emsp;
          [[RATES.iron.price]] <img class='pokeball' />
        </paper-button>
        You have [[iron]] iron(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-carbos-inv" disabled>
          1 <img class='carbos' />
          &emsp; ➡ &emsp;
          [[RATES.carbos.price]] <img class='pokeball' />
        </paper-button>
        You have [[carbos]] carbos(s). You have [[pokeball]] Pokeball(s).
        <br>

        <h2>Hold Items</h2>
        <paper-button raised id="mart-kingsrock-inv" disabled>
          1 <img class='kingsrock' />
          &emsp; ➡ &emsp;
          [[RATES.kingsrock.price]] <img class='pokeball' />
        </paper-button>
        You have [[kingsrock]] kingsrock(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-metalcoat-inv" disabled>
          1 <img class='metalcoat' />
          &emsp; ➡ &emsp;
          [[RATES.metalcoat.price]] <img class='pokeball' />
        </paper-button>
        You have [[metalcoat]] metalcoat(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-dragonscale-inv" disabled>
          1 <img class='dragonscale' />
          &emsp; ➡ &emsp;
          [[RATES.dragonscale.price]] <img class='pokeball' />
        </paper-button>
        You have [[dragonscale]] dragonscale(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-upgrade-inv" disabled>
          1 <img class='upgrade' />
          &emsp; ➡ &emsp;
          [[RATES.upgrade.price]] <img class='pokeball' />
        </paper-button>
        You have [[upgrade]] upgrade(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-everstone-inv" disabled>
          1 <img class='everstone' />
          &emsp; ➡ &emsp;
          [[RATES.everstone.price]] <img class='pokeball' />
        </paper-button>
        You have [[everstone]] everstone(s). You have [[pokeball]] Pokeball(s).
        <br>

        <!-- Reference: https://bulbapedia.bulbagarden.net/wiki/Valuable_item -->
        <h2>Treasure Hunter</h2>
        <p>The treasure hunter is interested in rare finds.</p>

        <paper-button raised id="mart-tinymushroom-inv" disabled>
          1 <img class='tinymushroom' />
          &emsp; ➡ &emsp;
          [[RATES.tinymushroom.price]] <img class='pokeball' />
        </paper-button>
        You have [[tinymushroom]] tinymushroom(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-pearl-inv" disabled>
          1 <img class='pearl' />
          &emsp; ➡ &emsp;
          [[RATES.pearl.price]] <img class='pokeball' />
        </paper-button>
        You have [[pearl]] pearl(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-stardust-inv" disabled>
          1 <img class='stardust' />
          &emsp; ➡ &emsp;
          [[RATES.stardust.price]] <img class='pokeball' />
        </paper-button>
        You have [[stardust]] stardust(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-bigmushroom-inv" disabled>
          1 <img class='bigmushroom' />
          &emsp; ➡ &emsp;
          [[RATES.bigmushroom.price]] <img class='pokeball' />
        </paper-button>
        You have [[bigmushroom]] bigmushroom(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-nugget-inv" disabled>
          1 <img class='nugget' />
          &emsp; ➡ &emsp;
          [[RATES.nugget.price]] <img class='pokeball' />
        </paper-button>
        You have [[nugget]] nugget(s). You have [[pokeball]] Pokeball(s).
        <br>

        <h2>Kurt, the Pokeball Guru</h2>
        <p>Kurt is an expert on special Pokeballs.</p>

        <paper-button raised id="mart-safariball-inv" disabled>
          1 <img class='safariball' />
          &emsp; ➡ &emsp;
          [[RATES.safariball.price]] <img class='pokeball' />
        </paper-button>
        You have [[safariball]] safariball(s). You have [[pokeball]] Pokeball(s).
        <br>
          
        <paper-button raised id="mart-fastball-inv" disabled>
          1 <img class='fastball' />
          &emsp; ➡ &emsp;
          [[RATES.fastball.price]] <img class='pokeball' />
        </paper-button>
        You have [[fastball]] fastball(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-friendball-inv" disabled>
          1 <img class='friendball' />
          &emsp; ➡ &emsp;
          [[RATES.friendball.price]] <img class='pokeball' />
        </paper-button>
        You have [[friendball]] friendball(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-heavyball-inv" disabled>
          1 <img class='heavyball' />
          &emsp; ➡ &emsp;
          [[RATES.heavyball.price]] <img class='pokeball' />
        </paper-button>
        You have [[heavyball]] heavyball(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-levelball-inv" disabled>
          1 <img class='levelball' />
          &emsp; ➡ &emsp;
          [[RATES.levelball.price]] <img class='pokeball' />
        </paper-button>
        You have [[levelball]] levelball(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-loveball-inv" disabled>
          1 <img class='loveball' />
          &emsp; ➡ &emsp;
          [[RATES.loveball.price]] <img class='pokeball' />
        </paper-button>
        You have [[loveball]] loveball(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-lureball-inv" disabled>
          1 <img class='lureball' />
          &emsp; ➡ &emsp;
          [[RATES.lureball.price]] <img class='pokeball' />
        </paper-button>
        You have [[lureball]] lureball(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-moonball-inv" disabled>
          1 <img class='moonball' />
          &emsp; ➡ &emsp;
          [[RATES.moonball.price]] <img class='pokeball' />
        </paper-button>
        You have [[moonball]] moonball(s). You have [[pokeball]] Pokeball(s).
        <br>

        <paper-button raised id="mart-competitionball-inv" disabled>
          1 <img class='competitionball' />
          &emsp; ➡ &emsp;
          [[RATES.competitionball.price]] <img class='pokeball' />
        </paper-button>
        You have [[competitionball]] competitionball(s). You have [[pokeball]] Pokeball(s).
        <br>
      </div>

      </div>
    `;
  }

  static get properties() {}

  updateBag(userData) {
    this.items = userData.items;
    this.icons.forEach(icon => {
      // Default count to 0
      if (!this.items[icon]) {
        this.items[icon] = 0
      }
    })

    for (const [key, value] of Object.entries(this.items)) {
      this[key] = value
      this.$.bag.querySelector(`#count-${key}`).innerText = value
    }

    this.updateMartItems();
  }

  updateMartItems() {
    this.icons.forEach(icon => {
      if (this.$[`mart-${icon}`]) {
        this.$[`mart-${icon}`].disabled = (this.pokeball < this.RATES[icon].price)
      }
      if (this.$[`mart-${icon}-inv`]) {
        this.$[`mart-${icon}-inv`].disabled = (!this[icon] || this[icon] < 1);
      }
    })
  }

  getItemIcon(key) {
    return `https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2F${key}.png` +
    `?alt=media`;
  }

  loadPokeballIcons() {
    this.icons.forEach(icon => {
      this.$['bag'].innerHTML += `<img class="item-icon ${icon}" alt="${icon}" title="${icon}" />
        x<span id="count-${icon}">0</span>&emsp;`
    })

    window.requestAnimationFrame(() => {
      this.icons.forEach(icon => {
        this.$['base'].querySelectorAll(`img.${icon}`).forEach(element => {
          element.src = this.getItemIcon(`potw-item-${icon}`)
          element.title = icon
          element.alt = icon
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
    })
  }

  exchange(type) {
    firebase.functions().httpsCallable('exchange')({ type })
      .then(() => { this.updateMartItems() })
  }

  exchangeInverse(type) {
    firebase.functions().httpsCallable('exchange_inverse')({ type })
      .then(() => { this.updateMartItems() })
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.icons = [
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
      'firestone',
      'leafstone',
      'moonstone',
      'sunstone',
      'thunderstone',
      'waterstone',
      'everstone',
      'carbos',
      'protein',
      'iron',
      'pomeg',
      'kelpsy',
      'squirtbottle',
    ]

    this.RATES = {
      // Pokeballs
      greatball: {
        price: 3,
        buy: true, sell: true
      },
      safariball: {
        price: 2,
        buy: true, sell: true
      },
      ultraball: {
        price: 8,
        buy: true, sell: true
      },
      masterball: {
        price: 24,
        buy: true, sell: true
      },
      fastball: {
        price: 2,
        buy: false, sell: true
      },
      friendball: {
        price: 2,
        buy: false, sell: true
      },
      heavyball: {
        price: 2,
        buy: false, sell: true
      },
      levelball: {
        price: 2,
        buy: false, sell: true
      },
      loveball: {
        price: 2,
        buy: false, sell: true
      },
      lureball: {
        price: 2,
        buy: false, sell: true 
      },
      moonball: {
        price: 2,
        buy: false, sell: true
      },
      competitionball: {
        price: 2,
        buy: false, sell: true
      },
      // Treasure
      tinymushroom: {
        price: 2,
        buy: false, sell: true
      },
      bigmushroom: {
        price: 3,
        buy: false, sell: true
      },
      nugget: {
        price: 3,
        buy: false, sell: true
      },
      bignugget: {
        price: 4,
        buy: false, sell: true
      },
      pearl: {
        price: 2,
        buy: false, sell: true
      },
      bigpearl: {
        price: 4,
        buy: false, sell: true
      },
      stardust: {
        price: 2,
        buy: false, sell: true
      },
      starpiece: {
        price: 2,
        buy: false, sell: true
      },
      // Hold items
      kingsrock: {
        price: 24,
        buy: true, sell: true
      },
      metalcoat: {
        price: 24,
        buy: true, sell: true
      },
      dragonscale: {
        price: 48,
        buy: true, sell: true
      },
      upgrade: {
        price: 48,
        buy: true, sell: true
      },
      // Evolutionary items
      firestone: {
        price: 24,
        sellFor: 6,
        buy: false, sell: true
      },
      leafstone: {
        price: 24,
        sellFor: 6,
        buy: false, sell: true
      },
      moonstone: {
        price: 24,
        sellFor: 6,
        buy: false, sell: true
      },
      sunstone: {
        price: 24,
        sellFor: 6,
        buy: false, sell: true
      },
      thunderstone: {
        price: 24,
        sellFor: 6,
        buy: false, sell: true
      },
      waterstone: {
        price: 24,
        sellFor: 6,
        buy: false, sell: true
      },
      everstone: {
        price: 6,
        buy: true, sell: true
      },
      carbos: {
        price: 3,
        buy: true,
        sell: true,
      },
      protein: {
        price: 3,
        buy: true,
        sell: true,
      },
      iron: {
        price: 3,
        buy: true,
        sell: true
      },
      // Berries
      pomeg: {
        price: 60,
        sellFor: 4,
        buy: false, sell: true
      },
      kelpsy: {
        price: 60,
        sellFor: 4,
        buy: false, sell: true
      }
    }

    this.loadPokeballIcons();
  }
}

window.customElements.define('poke-mart', PokeMart);
