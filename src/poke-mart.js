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
import * as Sprite from './shared/sprites.js';

import { ITEMS, BAZAAR } from './shared/items-list'
import { ObjectEntries } from './utils.js';
import { datastore, get } from './shared/pokemon.js';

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

        .mart-buy-item, .mart-sell-item, .mart-bazaar-item {
          cursor: pointer;
          width: 32px;
          object-fit: none;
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

        paper-input {
          width: 3em;
          margin-top: -44px;
          display: inline-block;
          margin-left: 8px;
        }

        sprite-item {
          cursor: pointer;
        }
      </style>

      <div id="base">
        <collapsible-card>
          <span slot="title">My Bag</span>
          <div id="bag">
            <template is="dom-repeat" items="{{myitems}}">
              <span>
                <sprite-item item="{{item.key}}"></sprite-item>
                <small>x{{item.count}}</small>&emsp;
              </span>
            </template>
          </div>
        </collapsible-card>

        <collapsible-card id="card-buy">
          <span slot="title">Buy</span>
          <template is="dom-repeat" items="{{buyItems}}" as="cat">
            <h2>{{cat.label}}</h2>
            <template is="dom-repeat" items="{{cat.items}}" as="i">
              <sprite-item item="{{i.key}}" on-mouseover="hoverItem" on-tap="selectItem"
                data-exchange="buy"></sprite-item>
            </template>
            <br>

            <paper-button raised class$="{{cat.key}}">
              <span></span>
              <sprite-item item="pokeball"></sprite-item>
              &emsp; ➡ &emsp;
              <span></span> <img /> <span></span>
            </paper-button>
              <br>
            <p>Purchase how many?</p>

            <paper-input value="1" type="number" min="1" max="99"
              class$="{{cat.key}}"></paper-input>
            <span class$="{{cat.key}}"></span>

          </template>
        </collapsible-card>

        <collapsible-card id="card-sell">
          <span slot="title">Sell</span>
          <template is="dom-repeat" items="{{sellItems}}" as="cat">
            <h2>{{cat.label}}</h2>
            <template is="dom-repeat" items="{{cat.items}}" as="i">
              <sprite-item item="{{i.key}}" on-mouseover="hoverItem" on-tap="selectItem"
                data-exchange="sell"></sprite-item>
            </template>
            <br>

            <paper-button raised class$="{{cat.key}}">
              <span></span> <img /> <span></span>
              &emsp; ➡ &emsp;
              <span></span>
              <sprite-item item="pokeball"></sprite-item>
            </paper-button>
            <br>
            <p>Sell how many?</p>

            <paper-input value="1" type="number" min="1" max="99"
              class$="{{cat.key}}"></paper-input>
            <span class$="{{cat.key}}"></span>

          </template>
        </collapsible-card>

        <collapsible-card id="card-bazaar">
          <span slot="title">Bazaar</span>
          <paper-icon-button icon="my-icons:refresh" id="refresh" on-tap="bazaarRefresh">
          </paper-icon-button>
          <p>The open bazaar features traveling merchants from all over.</p>
          <template is="dom-repeat" items="{{bazaarItems}}" as="cat">
            <h2>{{cat.name}}</h2>
            <template is="dom-repeat" items="{{cat.items}}" as="i">
              <sprite-item item="{{i.name}}" on-mouseover="hoverItem" on-tap="selectItem"
                data-exchange="bazaar" data-merchant$="{{cat.key}}">
              </sprite-item>
            </template>
            <br>

            <paper-button raised class$="{{cat.key}}">
              <span></span>
              <sprite-item item="{{cat.currency}}"></sprite-item>
              &emsp; ➡ &emsp;
              <span></span> <img /> <span></span>
            </paper-button>
              <br>
            <p>Purchase how many?</p>

            <paper-input value="1" type="number" min="1" max="{{cat.max}}"
              class$="{{cat.key}}"></paper-input>
            <span class$="{{cat.key}}"></span>
          </template>
        </collapsible-card>

        <collapsible-card>
          <span slot="title">Move Tutors</span>
          <p>
            You can teach your Pokémon new moves in exchange for
            <strong>4 Heart Scales</strong>.
          </p>
          <paper-button raised on-tap="moveTutor">Select a Pokémon</paper-button>

          <p>
            The Move Deleter can remove moves from your Pokémon, pro bono.
          </p>
          <paper-button raised on-tap="moveDeleter">Select a Pokémon</paper-button>
        </collapsible-card>

        <pokemon-dialog id="pokemon"></pokemon-dialog>
      </div>
    `;
  }

  static get properties() {}

  updateBag(userData) {
    this.items = userData.items;
    this.set('myitems', ObjectEntries(this.items)
      .filter(([key, count]) => count > 0)
      .map(([key, count]) => {
        return {
          key,
          count: count.toLocaleString()
        }
      }))
    this.updateMart2Items()
    this.loadMart2 = true
    this.$.pokemon.update(userData)
  }

  getItemsOfCategory(action, category) {
    let entries = Object.entries(ITEMS)
    if (action === 'buy') {
      entries = entries
        .filter(([_, value]) => value.buy > 0 && value.category === category)
    } else if (action === 'sell') {
      entries = entries
        .filter(([_, value]) => value.sell > 0 && value.category === category)
    }
    return entries.map(([key, value]) => ({...value, key}))
  }

  updateMart2Items() {
    if (this.loadMart2) {
      // Perform this once per page load
      return
    }
    console.log('Load mart HTML')
    // Implement all of the logic for the second version of the mart
    // Inflate v2
    const buyItems = [{
      key: 'balls',
      label: 'Poké Balls',
      items: this.getItemsOfCategory('buy', 'balls')
    }, {
      key: 'items',
      label: 'Other Items',
      items: this.getItemsOfCategory('buy', 'items')
    }, {
      key: 'hold',
      label: 'Hold Items',
      items: this.getItemsOfCategory('buy', 'hold')
    }, {
      key: 'berry',
      label: 'Berries',
      items: this.getItemsOfCategory('buy', 'berry')
    }, {
      key: 'fertilizer',
      label: 'Fertilizers',
      items: this.getItemsOfCategory('buy', 'fertilizer')
    }, {
      key: 'battle',
      label: 'Battle Items',
      items: this.getItemsOfCategory('buy', 'battle')
    }, {
      key: 'tms',
      label: 'TMs',
      items: this.getItemsOfCategory('buy', 'tms')
    }, {
      key: 'trs',
      label: 'TRs',
      items: this.getItemsOfCategory('buy', 'trs'),
    }];
    this.set('buyItems', buyItems);

    const sellItems = [{
      key: 'balls',
      label: 'Poké Balls',
      items: this.getItemsOfCategory('sell', 'balls')
    }, {
      key: 'items',
      label: 'Other Items',
      items: this.getItemsOfCategory('sell', 'items')
    }, {
      key: 'hold',
      label: 'Hold Items',
      items: this.getItemsOfCategory('sell', 'hold')
    }, {
      key: 'treasure',
      label: 'Treasure',
      items: this.getItemsOfCategory('sell', 'treasure')
    }, {
      key: 'berry',
      label: 'Berries',
      items: this.getItemsOfCategory('sell', 'berry')
    }, {
      key: 'fertilizer',
      label: 'Fertilizers',
      items: this.getItemsOfCategory('sell', 'fertilizer')
    }, {
      key: 'battle',
      label: 'Battle Items',
      items: this.getItemsOfCategory('sell', 'battle')
    }, {
      key: 'tms',
      label: 'TMs',
      items: this.getItemsOfCategory('sell', 'tms')
    }, {
      key: 'trs',
      label: 'TRs',
      items: this.getItemsOfCategory('sell', 'trs'),
    }];
    this.set('sellItems', sellItems);

    this.bazaarRefresh()

    console.log(bazaarItems)

    this.$.base.querySelectorAll('paper-input.sell.inc').forEach(el => {
      el.oninput = (() => {
        const cost = this.mart2Sell[el.dataset.cat]
        if (!cost) return
        const button = this.$.base.querySelector(`#mart-2-sell-${el.dataset.cat}`)
        const input = this.$.base.querySelector(`#mart-2-sell-${el.dataset.cat}-in`)
        const selling = button.querySelectorAll('span')[0]
        const price = button.querySelectorAll('span')[2]
        price.innerText = (cost * input.value).toLocaleString()
        selling.innerText = Number(input.value).toLocaleString()
      })
    })

    this.martMerchant = {}
    this.$.base.querySelectorAll('.mart-bazaar-item').forEach(el => {
      el.onclick = (() => {
        const merchant = el.dataset.merchantid
        const button = this.$.base.querySelector(`#mart-bazaar-${merchant}`)
        const input = this.$.base.querySelector(`#mart-bazaar-${merchant}-in`)
        const price = button.querySelectorAll('span')[0]
        const buying = button.querySelectorAll('span')[1]
        const label = button.querySelectorAll('span')[2]
        const img = button.querySelectorAll('img')[1]
        const itemProperties = BAZAAR[merchant].items.find(item => item.name === el.dataset.key)
        price.innerText = (itemProperties.rate * input.value).toLocaleString()
        buying.innerText = Number(input.value).toLocaleString()
        this.martMerchant[el.dataset.cat] = itemProperties.rate
        label.innerText = ITEMS[el.dataset.key].label
        button.disabled = ITEMS[el.dataset.key].buy * input.value > this.items.pokeball
        img.src = Sprite.item(el.dataset.key)
        const ctx = this.$.base.querySelector(`#mart-bazaar-${merchant}-ctx`)
        ctx.innerHTML = `In bag: <b>${ITEMS[BAZAAR[merchant].currency].label} x${
            (this.items[BAZAAR[merchant].currency] || 0).toLocaleString()}</b>
          - <b>${ITEMS[el.dataset.key].label} x${
              (this.items[el.dataset.key] || 0).toLocaleString()}</b>`
        button.onclick = () => {
          button.disabled = true
          this.exchangeBazaar(el.dataset.key, merchant, input.value)
            .then(() => {
              ctx.innerText = `Bought!`
            })
            .catch(e => {
              ctx.innerText = e.message
            })
            .finally(() => {
              button.disabled = false
            })
          // Forces a reset as the top-level update function is called again
          // As we've modified our bag
          // This shouldn't happen later
        }
      })
    })

    this.$.base.querySelectorAll('paper-input.buy.inc').forEach(el => {
      el.oninput = (() => {
        const cost = this.mart2Buy[el.dataset.cat]
        if (!cost) return
        const button = this.$.base.querySelector(`#mart-2-buy-${el.dataset.cat}`)
        const input = this.$.base.querySelector(`#mart-2-buy-${el.dataset.cat}-in`)
        const price = button.querySelectorAll('span')[0]
        const buying = button.querySelectorAll('span')[1]
        price.innerText = (cost * input.value).toLocaleString()
        buying.innerText = Number(input.value).toLocaleString()
        button.disabled = cost * input.value > this.items.pokeball
      })
    })
  }

  bazaarRefresh() {
    const bazaarItems = Object.entries(BAZAAR)
      .filter(([key, merchant]) => !merchant.isOpen(Date.now(), this.items))
      .map(([key, merchant]) => ({...merchant, key, max: merchant.maxItems || 99}))
    this.set('bazaarItems', bazaarItems)
  }

  hoverItem(ev) {
    const el = ev.target
    const key = el.item
    const exc = el.dataset.exchange
    const item = ITEMS[key]
    const category = el.dataset.merchant ? el.dataset.merchant : item.category

    this.$[`card-${exc}`].querySelector(`span.${category}`)
      .innerText = `${item.label}: ${item.description}`
  }

  selectItem(ev) {
    const el = ev.target
    const key = el.item
    const exc = el.dataset.exchange
    const item = ITEMS[key]
    const category = el.dataset.merchant ? el.dataset.merchant : item.category

    const card = this.$[`card-${exc}`]
    const button = card.querySelector(`paper-button.${category}`)
    const input = card.querySelector(`paper-input.${category}`)
    const img = button.querySelector('img')
    const ctx = card.querySelector(`span.${category}`)
    let price, buying, label, rate;

    if (exc === 'buy') {
      price = button.querySelectorAll('span')[0]
      buying = button.querySelectorAll('span')[1]
      label = button.querySelectorAll('span')[2]
      rate = item.buy
      button.disabled = item.buy * input.value > this.items.pokeball

      ctx.innerHTML = `In bag: <b>Poké Balls x${this.items.pokeball.toLocaleString()}</b>
        - <b>${item.label} x${(this.items[key] || 0).toLocaleString()}</b>`
      button.onclick = () => {
        button.disabled = true
        this.exchange(key, input.value)
          .then(() => {
            ctx.innerText = `Bought!`
          })
          .catch(e => {
            ctx.innerText = e.message
          })
          .finally(() => {
            button.disabled = false
          })
      }
    } else if (exc === 'sell') {
      price = button.querySelectorAll('span')[2]
      buying = button.querySelectorAll('span')[0] // its a misnomer
      label = button.querySelectorAll('span')[1]
      rate = item.buy
      button.disabled = this.items[key] < input.value

      ctx.innerHTML = `In bag: <b>${item.label} x${(this.items[key] || 0).toLocaleString()}</b>
        - <b>Poké Balls x${this.items.pokeball.toLocaleString()}</b>`
      button.onclick = () => {
        button.disabled = true
        this.exchangeInverse(key, input.value)
          .then(() => {
            ctx.innerText = `Sold!`
          })
          .catch(e => {
            ctx.innerText = e.message
          })
          .finally(() => {
            button.disabled = false
          })
      }
    } else if (exc === 'bazaar') {
      const merchant = el.dataset.merchant
      price = button.querySelectorAll('span')[0]
      buying = button.querySelectorAll('span')[1]
      label = button.querySelectorAll('span')[2]
      // FIXME: Need this to be currency instead
      const currency = BAZAAR[merchant].currency
      rate = BAZAAR[merchant].items.filter(x => x.name === key)[0].rate
      button.disabled = rate * input.value > currency

      ctx.innerHTML = `In bag: <b>Poké Balls x${(this.items[currency] || 0).toLocaleString()}</b>
        - <b>${item.label} x${(this.items[key] || 0).toLocaleString()}</b>`
      button.onclick = () => {
        button.disabled = true
        this.exchangeBazaar(key, merchant, input.value)
          .then(() => {
            ctx.innerText = `Bought!`
          })
          .catch(e => {
            ctx.innerText = e.message
          })
          .finally(() => {
            button.disabled = false
          })
      }
    }

    price.innerText = (rate * input.value).toLocaleString()
    buying.innerText = Number(input.value).toLocaleString()
    label.innerText = item.label
    img.src = Sprite.item(key)
  }

  loadPokeballIcons() {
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
      .then(() => { })
  }

  exchangeBazaar(type, merchant, count) {
    return firebase.functions().httpsCallable('exchange_bazaar')({ type, bazaarId: merchant, count })
      .then(() => { })
  }

  exchangeInverse(type, count) {
    return firebase.functions().httpsCallable('exchange_inverse')({ type, count })
      .then(() => { })
  }

  moveTutor(ev) {
    // Only show eligible tutorable Pokemon
    const filter = Object.entries(datastore)
      .filter(([key, value]) => value.novelMoves !== undefined && value.novelMoves.length >= 4)
      .map(([key, value]) => key)
    this.$.pokemon.useFilter(filter)
    this.$.pokemon.openDialog()
    this.$.pokemon.onConfirm = ([selection]) => {
      const pkmn = get(selection)
      const novelMoves = pkmn.novelMoves[3]
      // Show confirmation
      document.getElementById('quest-dialog-head').innerText = 'Confirm Tutoring'
      document.getElementById('quest-dialog-details').innerHTML = `
        Let the <strong>Move Tutor</strong> teach your
        <stong>${pkmn.species}</strong>?<br><br>
        It will learn the moves:
        <ul>
        ${novelMoves.map(move =>
          `<li><move-span move="${move}"></move-span></li>`)
          .join('')}
        </ul>
        <paper-button raised id="btn-confirm">OK</paper-button>
      `
      document.getElementById('quest-dialog').open()
      window.requestAnimationFrame(() => {
        document.getElementById('btn-confirm').onclick = async () => {
          try {
            await firebase.functions()
              .httpsCallable('move_tutor')({ tutorId: 3, species: selection })
            document.getElementById('quest-dialog-details').innerHTML = 'Done!'
          } catch (e) {
            console.error(e)
            alert('Error', e)
          }
        }
      })
    }
  }

  moveDeleter(ev) {
    // Only show eligible tutorable Pokemon
    const filter = Object.entries(datastore)
      .filter(([key, value]) => value.novelMoves !== undefined && value.novelMoves.length >= 4)
      .map(([key, value]) => key)
    this.$.pokemon.useFilter(filter)
    this.$.pokemon.openDialog()
    this.$.pokemon.onConfirm = ([selection]) => {
      const pkmn = get(selection)
      const novelMoves = pkmn.novelMoves[3]
      // Show confirmation
      document.getElementById('quest-dialog-head').innerText = 'Confirm Tutoring'
      document.getElementById('quest-dialog-details').innerHTML = `
        Let the <strong>Move Deleter</strong> remove your
        <stong>${pkmn.species}</strong>'s novel moves?<br><br>
        <paper-button raised id="btn-confirm">OK</paper-button>
      `
      document.getElementById('quest-dialog').open()
      window.requestAnimationFrame(() => {
        document.getElementById('btn-confirm').onclick = async () => {
          try {
            await firebase.functions()
              .httpsCallable('move_deleter')({ species: selection })
            document.getElementById('quest-dialog-details').innerHTML = 'Done!'
          } catch (e) {
            console.error(e)
            alert('Error', e)
          }
        }
      })
    }
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.icons = Object.keys(ITEMS)
  }
}

window.customElements.define('poke-mart', PokeMart);
