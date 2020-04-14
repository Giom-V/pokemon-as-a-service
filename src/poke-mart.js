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

import { ITEMS } from './items-list'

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
          /* padding-right: 8px; */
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

        .mart-buy-item, .mart-sell-item {
          cursor: pointer;
        }

        .mart-buy-item:hover, .mart-sell-item:hover {
          background-color: rgba(0, 0, 0, 0.1)
        }

        .mart-buy-item:active, .mart-sell-item:active {
          background-color: rgba(0, 0, 0, 0.25)
        }

        div#bag > span {
          display: inline-block;
        }

        #mart-buy-2 paper-input,
        #mart-sell-2 paper-input {
          width: 3em;
          margin-top: -44px;
          display: inline-block;
          margin-left: 8px;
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
            1
            <img class$="[[item.id]]" />
            &emsp; ➡ &emsp;
            [[item.rate.price]]
            <img class='pokeball' />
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

      <div class="card" id="mart-buy-2"></div>
      <div class="card" id="mart-sell-2"></div>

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
      this.$.base.querySelectorAll(`.count-${icon.replace(/ /g, '-')}`).forEach(el => {
        el.innerText = this.items[icon]
      })
    })

    for (const [key, value] of Object.entries(this.items)) {
      this[key] = value
      if (!this.$.bag.querySelector(`#count-${key.replace(/ /g, '-')}`)) continue
      if (value <= 0) {
        // Hide items you do not have
        this.$.bag.querySelector(`span.${key.replace(/ /g, '-')}`).style.display = 'none'
        continue
      }
      this.$.bag.querySelector(`#count-${key.replace(/ /g, '-')}`).innerText = value
    }

    this.updateMartItems();

    if (userData.settings.flagMart2) {
      // Hide v1
      this.$['pokemart'].style.display = 'none'
      this.$['sell'].style.display = 'none'
      this.updateMart2Items()
      this.loadMart2 = true
    }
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

  updateMart2Items() {
    if (this.loadMart2) {
      // Perform this once per page load
      return
    }
    // Implement all of the logic for the second version of the mart
    // Inflate v2
    const htmlBuy = {}
    const htmlSell = {}
    for (const [key, item] of Object.entries(ITEMS)) {
      console.log(key, item)
      if (item.buy > 0) {
        if (!htmlBuy[item.category]) {
          htmlBuy[item.category] = ''
        }
        // Populate the icon
        htmlBuy[item.category] += `<img src="${Sprite.item(key)}" title="${item.label}"
          class="mart-buy-item" data-key="${key}" data-cat="${item.category}" />`
      }
      if (item.sell > 0) {
        if (!htmlSell[item.category]) {
          htmlSell[item.category] = ''
        }
        // Populate the icon
        htmlSell[item.category] += `<img src="${Sprite.item(key)}" title="${item.label}"
          class="mart-sell-item" data-key="${key}" data-cat="${item.category}" />`
      }
    }

    const categoriesBuy = [{
      title: 'Pokeballs',
      key: 'balls'
    }, {
      title: 'Items',
      key: 'items'
    }, {
      title: 'Hold Items',
      key: 'hold'
    }, /*{
      title: 'Treasure',
      key: 'treasure'
    }, */{
      title: 'Berries',
      key: 'berry'
    }, {
      title: 'Battle Items',
      key: 'battle'
    }, {
      title: 'TMs',
      key: 'tms'
    }, /*{
      title: 'TRs',
      key: 'trs'
    } */]

    const categoriesSell = [{
      title: 'Pokeballs',
      key: 'balls'
    }, {
      title: 'Items',
      key: 'items'
    }, {
      title: 'Hold Items',
      key: 'hold'
    }, {
      title: 'Treasure',
      key: 'treasure'
    }, {
      title: 'Berries',
      key: 'berry'
    }, {
      title: 'Battle Items',
      key: 'battle'
    }, {
      title: 'TMs',
      key: 'tms'
    }, {
      title: 'TRs',
      key: 'trs'
    }]

    this.$['mart-buy-2'].innerHTML = `<h1>Buy</h1>`
    for (const cat of categoriesBuy) {
      this.$['mart-buy-2'].innerHTML += `<h2>${cat.title}</h2>
        ${htmlBuy[cat.key]}<br>
        <paper-button raised id="mart-2-buy-${cat.key}">
          <span></span>
          <img src="${Sprite.item('pokeball')}" />
          &emsp; ➡ &emsp;
          <span></span> <img /> <span></span>
        </paper-button><br>
        How many?
        <paper-input value="1" type="number" min="1" max="99"
          data-cat="${cat.key}" class="buy inc"
          id="mart-2-buy-${cat.key}-in">
        </paper-input><br>
        <small id="mart-2-buy-${cat.key}-ctx"></small>`
    }

    this.$['mart-sell-2'].innerHTML = `<h1>Sell</h1>`
    for (const cat of categoriesSell) {
      this.$['mart-sell-2'].innerHTML += `<h2>${cat.title}</h2>
        ${htmlSell[cat.key]}<br>
        <paper-button raised id="mart-2-sell-${cat.key}">
          <span></span> <img /> <span></span>
          &emsp; ➡ &emsp;
          <span></span>
          <img src="${Sprite.item('pokeball')}" />
        </paper-button><br>
        How many?
        <paper-input value="1" type="number" min="1" max="99"
          data-cat="${cat.key}" class="sell inc"
          id="mart-2-sell-${cat.key}-in">
        </paper-input><br>
        <small id="mart-2-sell-${cat.key}-ctx"></small>`
    }

    window.requestAnimationFrame(() => {
      this.mart2Buy = {}
      this.$.base.querySelectorAll('.mart-buy-item').forEach(el => {
        el.onclick = (() => {
          console.log(el.dataset.key)
          const button = this.$.base.querySelector(`#mart-2-buy-${el.dataset.cat}`)
          const input = this.$.base.querySelector(`#mart-2-buy-${el.dataset.cat}-in`)
          const price = button.querySelectorAll('span')[0]
          const buying = button.querySelectorAll('span')[1]
          const label = button.querySelectorAll('span')[2]
          const img = button.querySelectorAll('img')[1]
          price.innerText = ITEMS[el.dataset.key].buy * input.value
          buying.innerText = input.value
          this.mart2Buy[el.dataset.cat] = ITEMS[el.dataset.key].buy
          label.innerText = ITEMS[el.dataset.key].label
          button.disabled = ITEMS[el.dataset.key].buy * input.value > this.items.pokeball
          img.src = Sprite.item(el.dataset.key)
          const ctx = this.$.base.querySelector(`#mart-2-buy-${el.dataset.cat}-ctx`)
          ctx.innerHTML = `In bag: <b>Pokeball x${this.items.pokeball}</b>
            - <b>${ITEMS[el.dataset.key].label} x${this.items[el.dataset.key]}</b>`
          button.onclick = () => {
            button.disabled = true
            this.exchange(el.dataset.key, input.value)
              .then(() => {
                ctx.innerText = `Bought!`
              })
              .catch(e => {
                ctx.innerText = e.message
              })
            // Forces a reset as the top-level update function is called again
            // As we've modified our bag
            // This shouldn't happen later
          }
        })
      })

      this.$.base.querySelectorAll('paper-input.buy.inc').forEach(el => {
        el.oninput = (() => {
          console.log(el.dataset.cat)
          const cost = this.mart2Buy[el.dataset.cat]
          if (!cost) return
          const button = this.$.base.querySelector(`#mart-2-buy-${el.dataset.cat}`)
          const input = this.$.base.querySelector(`#mart-2-buy-${el.dataset.cat}-in`)
          const price = button.querySelectorAll('span')[0]
          const buying = button.querySelectorAll('span')[1]
          price.innerText = cost * input.value
          buying.innerText = input.value
          button.disabled = cost * input.value > this.items.pokeball
        })
      })
    })

    this.mart2Sell = {}
    this.$.base.querySelectorAll('.mart-sell-item').forEach(el => {
      el.onclick = (() => {
        console.log(el.dataset.key)
        const button = this.$.base.querySelector(`#mart-2-sell-${el.dataset.cat}`)
        const input = this.$.base.querySelector(`#mart-2-sell-${el.dataset.cat}-in`)
        const selling = button.querySelectorAll('span')[0]
        const label = button.querySelectorAll('span')[1]
        const price = button.querySelectorAll('span')[2]
        const img = button.querySelectorAll('img')[0]
        selling.innerText = input.value
        label.innerText = ITEMS[el.dataset.key].label
        price.innerText = ITEMS[el.dataset.key].sell * input.value
        button.disabled = this.items[el.dataset.key] < input.value
        this.mart2Sell[el.dataset.cat] = ITEMS[el.dataset.key].sell
        img.src = Sprite.item(el.dataset.key)
        const ctx = this.$.base.querySelector(`#mart-2-sell-${el.dataset.cat}-ctx`)
          ctx.innerHTML = `In bag: 
          <b>${ITEMS[el.dataset.key].label} x${this.items[el.dataset.key]}</b>
          - <b>Pokeball x${this.items.pokeball}</b>`
        button.onclick = () => {
          button.disabled = true
          this.exchangeInverse(el.dataset.key, input.value)
            .then(() => {
              ctx.innerHTML = `Sold!`
            })
            .catch(e => {
              ctx.innerText = e.message
            })
          // Forces a reset as the top-level update function is called again
          // As we've modified our bag
          // This shouldn't happen later
        }
      })
    })

    this.$.base.querySelectorAll('paper-input.sell.inc').forEach(el => {
      el.oninput = (() => {
        console.log(el.dataset.cat)
        const cost = this.mart2Sell[el.dataset.cat]
        if (!cost) return
        const button = this.$.base.querySelector(`#mart-2-sell-${el.dataset.cat}`)
        const input = this.$.base.querySelector(`#mart-2-sell-${el.dataset.cat}-in`)
        const selling = button.querySelectorAll('span')[0]
        const price = button.querySelectorAll('span')[2]
        price.innerText = cost * input.value
        selling.innerText = input.value
      })
    })
  }

  loadPokeballIcons() {
    this.icons.forEach(icon => {
      this.$['bag'].innerHTML += `<span class="${icon.replace(/ /g, '-')}">
        <img class="item-icon ${icon.replace(/ /g, '-')}"
          alt="${icon}" title="${icon}" />
          x<span id="count-${icon.replace(/ /g, '-')}">0</span>&emsp;</span>`
    })

    window.requestAnimationFrame(() => {
      this.icons.forEach(icon => {
        this.$['base'].querySelectorAll(`img.${icon.replace(/ /g, '-')}`).forEach(element => {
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

  exchange(type, count) {
    return firebase.functions().httpsCallable('exchange')({ type, count })
      .then(() => { this.updateMartItems() })
  }

  exchangeInverse(type, count) {
    return firebase.functions().httpsCallable('exchange_inverse')({ type, count })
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

    this.icons = Object.keys(ITEMS)

    this.loadPokeballIcons();
  }
}

window.customElements.define('poke-mart', PokeMart);
