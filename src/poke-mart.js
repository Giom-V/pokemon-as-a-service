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
import * as Sprite from './sprites.js';

const HELD_TYPE_ITEM = {
  price: 4,
  sellFor: 3,
  buy: false, sell: true
}

const RATES = {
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
    price: 6,
    sellFor: 6,
    buy: false, sell: true
  },
  leafstone: {
    price: 6,
    sellFor: 6,
    buy: false, sell: true
  },
  moonstone: {
    price: 6,
    sellFor: 6,
    buy: false, sell: true
  },
  sunstone: {
    price: 6,
    sellFor: 6,
    buy: false, sell: true
  },
  thunderstone: {
    price: 6,
    sellFor: 6,
    buy: false, sell: true
  },
  waterstone: {
    price: 6,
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
    price: 4,
    sellFor: 4,
    buy: false, sell: true
  },
  kelpsy: {
    price: 4,
    sellFor: 4,
    buy: false, sell: true
  },
  blackbelt: HELD_TYPE_ITEM,
  blackglasses: HELD_TYPE_ITEM,
  dragonfang: HELD_TYPE_ITEM,
  hardstone: HELD_TYPE_ITEM,
  miracleseed: HELD_TYPE_ITEM,
  mysticwater: HELD_TYPE_ITEM,
  nevermeltice: HELD_TYPE_ITEM,
  softsand: HELD_TYPE_ITEM,
  silkscarf: HELD_TYPE_ITEM,
  silverpowder: HELD_TYPE_ITEM,
  spelltag: HELD_TYPE_ITEM,
  charcoal: HELD_TYPE_ITEM,
  magnet: HELD_TYPE_ITEM,
  poisonbarb: HELD_TYPE_ITEM,
  sharpbeak: HELD_TYPE_ITEM,
  twistedspoon: HELD_TYPE_ITEM,
}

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

        <template is="dom-repeat" items="[[buyPokeballs]]">
          <paper-button raised id$="mart-[[item.id]]" disabled>
            [[item.rate.price]] <img class='pokeball' />
            &emsp; ➡ &emsp;
            1 <img class$="[[item.id]]" /> ([[item.label]])
          </paper-button>
          You have [[pokeball]] Pokeball(s). You have <span class$="count-[[item.id]]"></span> [[item.label]](s).
          <br>
        </template>

        <h2>Hold Items</h2>
        <template is="dom-repeat" items="[[buyHolds]]">
          <paper-button raised id$="mart-[[item.id]]" disabled>
            [[item.rate.price]] <img class='pokeball' />
            &emsp; ➡ &emsp;
            1 <img class$="[[item.id]]" /> ([[item.label]])
          </paper-button>
          You have [[pokeball]] Pokeball(s). You have <span class$="count-[[item.id]]"></span> [[item.label]](s).
          <br>
        </template>
      </div>

      <div class="card" id="sell">
        <h1>Sell</h1>
        <template is="dom-repeat" items="[[sellPokeballs]]">
          <paper-button raised id$="mart-[[item.id]]-inv" disabled>
            1 <img class$="[[item.id]]" />
            &emsp; ➡ &emsp;
            [[item.rate.price]] <img class='pokeball' />
          </paper-button>
          You have <span class$="count-[[item.id]]"></span> [[item.label]](s). You have [[pokeball]] Pokeball(s).
          <br>
        </template>

        <h2>Rare stones</h2>
        <template is="dom-repeat" items="[[sellStones]]">
          <paper-button raised id$="mart-[[item.id]]-inv" disabled>
            1 <img class$="[[item.id]]" />
            &emsp; ➡ &emsp;
            [[item.rate.price]] <img class='pokeball' />
          </paper-button>
          You have <span class$="count-[[item.id]]"></span> [[item.label]](s). You have [[pokeball]] Pokeball(s).
          <br>
        </template>

        <h2>Hold Items</h2>
        <template is="dom-repeat" items="[[buyHolds]]">
          <paper-button raised id$="mart-[[item.id]]-inv" disabled>
            1 <img class$="[[item.id]]" />
            &emsp; ➡ &emsp;
            [[item.rate.price]] <img class='pokeball' />
          </paper-button>
          You have <span class$="count-[[item.id]]"></span> [[item.label]](s). You have [[pokeball]] Pokeball(s).
          <br>
        </template>

        <h2>Battle Items</h2>
        <template is="dom-repeat" items="[[sellBattles]]">
          <paper-button raised id$="mart-[[item.id]]-inv" disabled>
            1 <img class$="[[item.id]]" />
            &emsp; ➡ &emsp;
            [[item.rate.sellFor]] <img class='pokeball' />
          </paper-button>
          You have <span class$="count-[[item.id]]"></span> [[item.label]](s). You have [[pokeball]] Pokeball(s).
          <br>
        </template>

        <!-- Reference: https://bulbapedia.bulbagarden.net/wiki/Valuable_item -->
        <h2>Treasure Hunter</h2>
        <p>The treasure hunter is interested in rare finds.</p>
        <template is="dom-repeat" items="[[sellTreasure]]">
          <paper-button raised id$="mart-[[item.id]]-inv" disabled>
            1 <img class$="[[item.id]]" />
            &emsp; ➡ &emsp;
            [[item.rate.price]] <img class='pokeball' />
          </paper-button>
          You have <span class$="count-[[item.id]]"></span> [[item.label]](s). You have [[pokeball]] Pokeball(s).
          <br>
        </template>


        <h2>Kurt, the Pokeball Guru</h2>
        <p>Kurt is an expert on special Pokeballs.</p>
        <template is="dom-repeat" items="[[sellKurt]]">
          <paper-button raised id$="mart-[[item.id]]-inv" disabled>
            1 <img class$="[[item.id]]" />
            &emsp; ➡ &emsp;
            [[item.rate.price]] <img class='pokeball' />
          </paper-button>
          You have <span class$="count-[[item.id]]"></span> [[item.label]](s). You have [[pokeball]] Pokeball(s).
          <br>
        </template>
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
      this.$.base.querySelectorAll(`.count-${icon}`).forEach(el => {
        el.innerText = this.items[icon]
      })
    })

    for (const [key, value] of Object.entries(this.items)) {
      this[key] = value
      if (!this.$.bag.querySelector(`#count-${key}`)) continue
      this.$.bag.querySelector(`#count-${key}`).innerText = value
    }

    this.updateMartItems();
  }

  updateMartItems() {
    this.icons.forEach(icon => {
      if (this.$.base.querySelector(`#mart-${icon}`)) {
        this.$.base.querySelector(`#mart-${icon}`).disabled = (this.pokeball < RATES[icon].price)
      }
      if (this.$.base.querySelector(`#mart-${icon}-inv`)) {
        this.$.base.querySelector(`#mart-${icon}-inv`).disabled = (!this[icon] || this[icon] < 1);
      }
    })
  }

  loadPokeballIcons() {
    this.icons.forEach(icon => {
      this.$['bag'].innerHTML += `<img class="item-icon ${icon}" alt="${icon}" title="${icon}" />
        x<span id="count-${icon}">0</span>&emsp;`
    })

    window.requestAnimationFrame(() => {
      this.icons.forEach(icon => {
        this.$['base'].querySelectorAll(`img.${icon}`).forEach(element => {
          element.src = Sprite.item(icon)
          element.title = icon
          element.alt = icon
        })

        if (this.$.base.querySelector(`#mart-${icon}`)) {
          this.$.base.querySelector(`#mart-${icon}`).onclick = () => {
            this.exchange(icon);
          };
        }

        if (this.$.base.querySelector(`#mart-${icon}-inv`)) {
          this.$.base.querySelector(`#mart-${icon}-inv`).onclick = () => {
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
    
    this.buyPokeballs = [{
      id: 'greatball',
      label: 'Greatball',
      rate: RATES.greatball,
    }, {
      id: 'ultraball',
      label: 'Ultraball',
      rate: RATES.ultraball,
    }, {
      id: 'masterball',
      label: 'Masterball',
      rate: RATES.masterball
    }]

    this.buyHolds = [{
      id: 'kingsrock',
      label: "King's Rock",
      rate: RATES.kingsrock
    }, {
      id: 'metalcoat',
      label: 'Metal Coat',
      rate: RATES.metalcoat
    }, {
      id: 'dragonscale',
      label: 'Dragon Scale',
      rate: RATES.dragonscale
    }, {
      id: 'upgrade',
      label: 'Upgrade',
      rate: RATES.upgrade
    }, {
      id: 'everstone',
      label: 'Everstone',
      rate: RATES.everstone
    }]

    this.sellPokeballs = [{
      id: 'greatball',
      label: 'Greatball',
      rate: RATES.greatball
    }, {
      id: 'ultraball',
      label: 'Ultraball',
      rate: RATES.ultraball
    }, {
      id: 'masterball',
      label: 'Masterball',
      rate: RATES.masterball
    }, {
      id: 'pomeg',
      label: 'Pomeg',
      rate: RATES.pomeg
    }, {
      id: 'kelpsy',
      label: 'Kelpsy',
      rate: RATES.kelpsy
    }]
    
    this.sellStones = [{
      id: 'firestone',
      label: 'Fire Stone',
      rate: RATES.firestone
    }, {
      id: 'leafstone',
      label: 'Leaf Stone',
      rate: RATES.leafstone
    }, {
      id: 'moonstone',
      label: 'Moon Stone',
      rate: RATES.moonstone
    }, {
      id: 'sunstone',
      label: 'Sun Stone',
      rate: RATES.sunstone
    }, {
      id: 'thunderstone',
      label: 'Thunderstone',
      rate: RATES.thunderstone
    }, {
      id: 'waterstone',
      label: 'Water Stone',
      rate: RATES.waterstone
    }, {
      id: 'protein',
      label: 'Protein',
      rate: RATES.protein
    }, {
      id: 'iron',
      label: 'Iron',
      rate: RATES.iron
    }, {
      id: 'carbos',
      label: 'Carbos',
      rate: RATES.carbos
    }]

    this.sellBattles = [{
      id: 'blackbelt',
      label: 'Black Belt',
      rate: RATES.blackbelt
    }, {
      id: 'blackglasses',
      label: 'Black Glasses',
      rate: RATES.blackglasses
    }, {
      id: 'dragonfang',
      label: 'Dragon Fang',
      rate: RATES.dragonfang
    }, {
      id: 'hardstone',
      label: 'Hard Stone',
      rate: RATES.hardstone
    }, {
      id: 'miracleseed',
      label: 'Miracle Seed',
      rate: RATES.miracleseed
    }, {
      id: 'mysticwater',
      label: 'Mystic Water',
      rate: RATES.mysticwater
    }, {
      id: 'nevermeltice',
      label: 'Nevermeltice',
      rate: RATES.nevermeltice
    }, {
      id: 'softsand',
      label: 'Soft Sand',
      rate: RATES.softsand
    }, {
      id: 'silkscarf',
      label: 'Silk Scarf',
      rate: RATES.silkscarf
    }, {
      id: 'silverpowder',
      label: 'Silver Powder',
      rate: RATES.silverpowder
    }, {
      id: 'spelltag',
      label: 'Spell Tag',
      rate: RATES.spelltag
    }, {
      id: 'charcoal',
      label: 'Charcoal',
      rate: RATES.charcoal
    }, {
      id: 'magnet',
      label: 'Magnet',
      rate: RATES.magnet
    }, {
      id: 'poisonbarb',
      label: 'Poison Barb',
      rate: RATES.poisonbarb
    }, {
      id: 'sharpbeak',
      label: 'Sharp Beak',
      rate: RATES.sharpbeak
    }, {
      id: 'twistedspoon',
      label: 'Twisted Spoon',
      rate: RATES.twistedspoon
    }]

    this.sellTreasure = [{
      id: 'tinymushroom',
      label: 'Tiny Mushroom',
      rate: RATES.tinymushroom
    }, {
      id: 'pearl',
      label: 'Pearl',
      rate: RATES.pearl
    }, {
      id: 'stardust',
      label: 'Stardust',
      rate: RATES.stardust
    }, {
      id: 'bigmushroom',
      label: 'Big Mushroom',
      rate: RATES.bigmushroom
    }, {
      id: 'nugget',
      label: 'Nugget',
      rate: RATES.nugget
    }]

    this.sellKurt = [{
      id: 'safariball',
      label: 'Safariball',
      rate: RATES.safariball
    }, {
      id: 'fastball',
      label: 'Fastball',
      rate: RATES.fastball
    }, {
      id: 'friendball',
      label: 'Friendball',
      rate: RATES.friendball
    }, {
      id: 'heavyball',
      label: 'Heavyball',
      rate: RATES.heavyball
    }, {
      id: 'levelball',
      label: 'Levelball',
      rate: RATES.levelball
    }, {
      id: 'loveball',
      label: 'Loveball',
      rate: RATES.loveball
    }, {
      id: 'lureball',
      label: 'Lureball',
      rate: RATES.lureball
    }, {
      id: 'moonball',
      label: 'Moonball',
      rate: RATES.moonball
    }, {
      id: 'competitionball',
      label: 'Competition Ball',
      rate: RATES.competitionball
    }]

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
      'blackbelt',
      'blackglasses',
      'dragonfang',
      'hardstone',
      'miracleseed',
      'mysticwater',
      'nevermeltice',
      'softsand',
      'silkscarf',
      'silverpowder',
      'spelltag',
      'charcoal',
      'magnet',
      'poisonbarb',
      'sharpbeak',
      'twistedspoon',
    ]

    this.loadPokeballIcons();
  }
}

window.customElements.define('poke-mart', PokeMart);
