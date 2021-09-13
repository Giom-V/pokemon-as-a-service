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

        #mart-buy-2 paper-input,
        #mart-bazaar paper-input,
        #mart-sell-2 paper-input {
          width: 3em;
          margin-top: -44px;
          display: inline-block;
          margin-left: 8px;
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

        <collapsible-card>
          <span slot="title">Buy</span>
          <div id="mart-buy-2"></div>
        </collapsible-card>

        <collapsible-card>
          <span slot="title">Sell</span>
          <div id="mart-sell-2"></div>
        </collapsible-card>

        <collapsible-card>
          <span slot="title">Bazaar</span>
          <p>The open bazaar features traveling merchants from all over.</p>
          <div id="mart-bazaar"></div>
        </collapsible-card>

        <collapsible-card>
          <span slot="title">Move Tutors</span>
          <p>
            You can teach your Pokémon new moves in exchange for
            <strong>4 Heart Scales</strong>.
          </p>
          <paper-button raised on-tap="moveTutor">Select a Pokémon</paper-button>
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

  updateMart2Items() {
    if (this.loadMart2) {
      // Perform this once per page load
      return
    }
    console.log('Load mart HTML')
    // Implement all of the logic for the second version of the mart
    // Inflate v2
    const htmlBuy = {}
    const htmlSell = {}
    for (const [key, item] of Object.entries(ITEMS)) {
      if (item.buy > 0) {
        if (!htmlBuy[item.category]) {
          htmlBuy[item.category] = ''
        }
        // Populate the icon
        htmlBuy[item.category] += `<sprite-item item="${key}"
          class="mart-buy-item" data-key="${key}" data-cat="${item.category}"></sprite-item>`
      }
      if (item.sell > 0) {
        if (!htmlSell[item.category]) {
          htmlSell[item.category] = ''
        }
        // Populate the icon
        htmlSell[item.category] += `<sprite-item item="${key}"
          class="mart-sell-item" data-key="${key}" data-cat="${item.category}"></sprite-item>`
      }
    }

    const categoriesBuy = [{
      title: 'Poké Balls',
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
      title: 'Fertilizer',
      key: 'fertilizer'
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

    const categoriesSell = [{
      title: 'Poké Balls',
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
      title: 'Fertilizer',
      key: 'fertilizer'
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

    this.$['mart-buy-2'].innerHTML = ``
    for (const cat of categoriesBuy) {
      this.$['mart-buy-2'].innerHTML += `<h2>${cat.title}</h2>
        ${htmlBuy[cat.key]}<br>
        <paper-button raised id="mart-2-buy-${cat.key}">
          <span></span>
          <img src="${Sprite.item('pokeball')}" />
          &emsp; ➡ &emsp;
          <span></span> <img /> <span></span>
        </paper-button><br>
        Purchase how many?
        <paper-input value="1" type="number" min="1" max="99"
          data-cat="${cat.key}" class="buy inc"
          id="mart-2-buy-${cat.key}-in">
        </paper-input><br>
        <small id="mart-2-buy-${cat.key}-ctx"></small>`
    }

    this.$['mart-sell-2'].innerHTML = ``
    for (const cat of categoriesSell) {
      this.$['mart-sell-2'].innerHTML += `<h2>${cat.title}</h2>
        ${htmlSell[cat.key]}<br>
        <paper-button raised id="mart-2-sell-${cat.key}">
          <span></span> <img /> <span></span>
          &emsp; ➡ &emsp;
          <span></span>
          <img src="${Sprite.item('pokeball')}" />
        </paper-button><br>
        Sell how many?
        <paper-input value="1" type="number" min="1" max="99"
          data-cat="${cat.key}" class="sell inc"
          id="mart-2-sell-${cat.key}-in">
        </paper-input><br>
        <small id="mart-2-sell-${cat.key}-ctx"></small>`
    }

    this.$['mart-bazaar'].innerHTML = ``
    for (const [key, merchant] of Object.entries(BAZAAR)) {
      if (!merchant.isOpen(Date.now(), this.items))
      {
        this.$['mart-bazaar'].innerHTML += `<h3>${merchant.name}</h3><br>`
        for (const item of merchant.items) {
          this.$['mart-bazaar'].innerHTML += `<sprite-item item="${item.name}"
            class="mart-bazaar-item" data-key="${item.name}" data-merchantid="${key}"></sprite-item>`
        }

        const max = (() => {
          if (merchant.maxItems) return merchant.maxItems
          return 99
        })()

        this.$['mart-bazaar'].innerHTML += `
          <br>
          <paper-button raised id="mart-bazaar-${key}">
            <span></span>
            <img src="${Sprite.item(merchant.currency)}" />
            &emsp; ➡ &emsp;
            <span></span> <img /> <span></span>
          </paper-button><br>
          Swap items for how many?
          <paper-input value="1" type="number" min="1" max="${max}"
            data-merchantid="${key}" class="merchant inc"
            value="1"
            id="mart-bazaar-${key}-in">
          </paper-input><br>
          <small id="mart-bazaar-${key}-ctx"></small>`
      }
    }

    window.requestAnimationFrame(() => {
      this.mart2Buy = {}
      this.$.base.querySelectorAll('.mart-buy-item').forEach(el => {
        el.onclick = (() => {
          const button = this.$.base.querySelector(`#mart-2-buy-${el.dataset.cat}`)
          const input = this.$.base.querySelector(`#mart-2-buy-${el.dataset.cat}-in`)
          const price = button.querySelectorAll('span')[0]
          const buying = button.querySelectorAll('span')[1]
          const label = button.querySelectorAll('span')[2]
          const img = button.querySelectorAll('img')[1]
          price.innerText = (ITEMS[el.dataset.key].buy * input.value).toLocaleString()
          buying.innerText = Number(input.value).toLocaleString()
          this.mart2Buy[el.dataset.cat] = ITEMS[el.dataset.key].buy
          label.innerText = ITEMS[el.dataset.key].label
          button.disabled = ITEMS[el.dataset.key].buy * input.value > this.items.pokeball
          img.src = Sprite.item(el.dataset.key)
          const ctx = this.$.base.querySelector(`#mart-2-buy-${el.dataset.cat}-ctx`)
          ctx.innerHTML = `In bag: <b>Poké Balls x${this.items.pokeball.toLocaleString()}</b>
            - <b>${ITEMS[el.dataset.key].label} x${
                (this.items[el.dataset.key] || 0).toLocaleString()}</b>`
          button.onclick = () => {
            button.disabled = true
            this.exchange(el.dataset.key, input.value)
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
    })

    this.mart2Sell = {}
    this.$.base.querySelectorAll('.mart-sell-item').forEach(el => {
      el.onclick = (() => {
        const button = this.$.base.querySelector(`#mart-2-sell-${el.dataset.cat}`)
        const input = this.$.base.querySelector(`#mart-2-sell-${el.dataset.cat}-in`)
        const selling = button.querySelectorAll('span')[0]
        const label = button.querySelectorAll('span')[1]
        const price = button.querySelectorAll('span')[2]
        const img = button.querySelectorAll('img')[0]
        selling.innerText = Number(input.value).toLocaleString()
        label.innerText = ITEMS[el.dataset.key].label
        price.innerText = (ITEMS[el.dataset.key].sell * input.value).toLocaleString()
        button.disabled = this.items[el.dataset.key] < input.value
        this.mart2Sell[el.dataset.cat] = ITEMS[el.dataset.key].sell
        img.src = Sprite.item(el.dataset.key)
        const ctx = this.$.base.querySelector(`#mart-2-sell-${el.dataset.cat}-ctx`)
          ctx.innerHTML = `In bag: 
          <b>${ITEMS[el.dataset.key].label} x${
              (this.items[el.dataset.key] || 0).toLocaleString()}</b>
          - <b>Poké Balls x${this.items.pokeball.toLocaleString()}</b>`
        button.onclick = () => {
          button.disabled = true
          this.exchangeInverse(el.dataset.key, input.value)
            .then(() => {
              ctx.innerHTML = `Sold!`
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
      console.log('Move Tutor', selection)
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
          console.log('Confirm event')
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

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.icons = Object.keys(ITEMS)
  }
}

window.customElements.define('poke-mart', PokeMart);
