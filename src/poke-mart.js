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

      <div class="card" id="mart-buy-2"></div>
      <div class="card" id="mart-sell-2"></div>

      </div>
    `;
  }

  static get properties() {}

  updateBag(userData) {
    this.items = userData.items;
    this.$.bag.innerHTML = ''
    Object.entries(this.items).forEach(([key, count]) => {
      if (count > 0) {
        // Have item
        this.$.bag.innerHTML +=
          `<span>
            <img src="${Sprite.item(key)}" title="${key}" alt="${key}"/>
            <small>x${count}</small>&emsp;
          </span>`
      }
    })
    this.updateMart2Items()
    this.loadMart2 = true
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
    this.icons = Object.keys(ITEMS)
  }
}

window.customElements.define('poke-mart', PokeMart);
