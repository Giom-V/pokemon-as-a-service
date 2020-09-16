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
import { ITEMS } from './items-list.js'
import * as Pkmn from './pokemon'
import * as Quests from './quests'
import { ItemEntries } from './utils.js';

class MyBag extends PolymerElement {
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

        #items-items .item-icon, #items-berry .item-icon {
          cursor: pointer;
        }

        .card i {
          font-size: small;
        }
      </style>

      <div class="card">
        <h1>Bag</h1>
        <p>Your items are here, split into several pockets.</p>
      </div>

      <div class="card">
        <h1>Pokeballs</h1>
        <i>Use Pokeballs <a href='/encounters'>to catch Pokemon</a></i>
        <div id='items-balls'></div>
      </div>

      <div class="card">
        <h1>Items</h1>
        <i>These items can have unique effects on some Pokemon</i>
        <div id='items-items'></div>
      </div>

      <div class="card">
        <h1>Berries</h1>
        <i>Berries can have a variety of effects on a Pokemon</i>
        <div id='items-berry'></div>
      </div>

      <div class="card">
        <h1>Hold Items</h1>
        <i>Let your Pokemon hold an item <a href='/gts'>while trading</a> and something special might happen</i>
        <div id='items-hold'></div>
      </div>

      <div class="card">
        <h1>Battle Items</h1>
        <i>Let your Pokemon hold an item <a href='/battle-stadium'>while battling</a> to get an advantage</i>
        <div id='items-battle'></div>
      </div>

      <div class="card">
        <h1>Treasure</h1>
        <i>Rare items that can go for a high price at the <a href='/mart'>Mart</a></i>
        <div id='items-treasure'></div>
      </div>

      <div class="card">
        <h1>TMs</h1>
        <i>Let your Pokemon learn a new move <a href='/battle-stadium'>while battling</a> to get an advantage</i><br>
        <small><a href$="{{movesFr}}" target="_blank">Request new TM</a></small><br>
        <div id='items-tms'></div>
      </div>

      <div class="card">
        <h1>TRs</h1>
        <i>Let your Pokemon use a new move <b>once</b> <a href='/battle-stadium'>while battling</a> to get an advantage</i><br>
        <small><a href$="{{movesFr}}" target="_blank">Request new TR</a></small><br>
        <div id='items-trs'></div>
      </div>

      <div class="card">
        <h1>Key Items</h1>
        <i>Items that are key</i>
        <div id='items-key'></div>
      </div>

      <div class="card">
        <paper-button raised id="btn-history">See Item History</paper-button>
        <div id="res-history"></div>
      </div>

      <pokemon-dialog id="pokemon"></pokemon-dialog>
    `;
  }

  static get properties() {
    return {
      keyItems: {
        type: Object,
        value: {
          [Quests.SQUIRTBOTTLE]: {
            label: 'Squirtbottle',
            badge: 'potw-item-squirtbottle',
          },
          [Quests.DEVONSCOPE]: {
            label: 'Devon Scope',
            badge: 'potw-item-devonscope',
          },
          [Quests.RED_ORB]: {
            label: 'Red Orb',
            badge: 'potw-item-redorb'
          },
          [Quests.BLUE_ORB]: {
            label: 'Blue Orb',
            badge: 'potw-item-blueorb'
          }
        }
      }
    }
  }

  async updateBag(userData) {
    const {currentBadges, items, hiddenItemsFound} = userData;
    this.currentBadges = currentBadges; // Save Pokemon for later
    this.$['pokemon'].update(userData)
    let htmlOuts = {
      balls: '',
      items: '',
      berry: '',
      hold: '',
      battle: '',
      treasure: '',
      key: '',
      tms: '',
      trs: '',
    }
    for (const [key, value] of ItemEntries(items)) {
      if (value <= 0 || isNaN(value)) {
        continue;
      }

      if (this.items[key] && ITEMS[key]) {
        const category = ITEMS[key].category
        const label = ITEMS[key].label
        const id = key.replace(/ /g, '-')
        const url = Sprite.item(key)
        htmlOuts[category] += `<div id="item-${key}" class="item" title="${label}">` +
          `<img id="item-icon-${id}" class="item-icon" src="${url}" alt="${label}" />` +
          `x${value}</div>`;
      } else if (ITEMS[key]) {
        const category = ITEMS[key].category
        const {label, description} = ITEMS[key]
        const id = key.replace(/ /g, '-')
        if (!category) continue
        htmlOuts[category] += `<div id="item-${key}" class="item" title="${label}">
          <img id="item-icon-${id}" class="item-icon" src="#" alt="${label}" />
          x${value} <small>${label} ${description ? `- ${description}` : ''}</small>
        </div>`;

        const url = Sprite.item(key)
        window.requestAnimationFrame(() => {
          try {
            this.$[`items-${category}`].querySelector(`#item-icon-${id}`).src = url
          } catch (e) {
            console.error(e, key, category)
          }
        })
      } else {
        console.warn('You have an item', key, 'that is not a canonical item')
      }
    }

    for (const [key, value] of Object.entries(this.keyItems)) {
      if (hiddenItemsFound.includes(key)) {
        const url = Sprite.badge(value.badge)
        htmlOuts.key += `<div id="item-${value.label}" class="item" title="${value.label}">` +
          `<img id="item-icon-${value.label}" class="item-icon" src="${url}" alt="${value.label}" />` +
          value.label +
          `</div>`;
      }
    }

    this.$['items-balls'].innerHTML = htmlOuts['balls'];
    this.$['items-items'].innerHTML = htmlOuts['items'];
    this.$['items-hold'].innerHTML = htmlOuts['hold'];
    this.$['items-battle'].innerHTML = htmlOuts['battle'];
    this.$['items-treasure'].innerHTML = htmlOuts['treasure'];
    this.$['items-berry'].innerHTML = htmlOuts['berry'];
    this.$['items-key'].innerHTML = htmlOuts['key'];
    this.$['items-tms'].innerHTML = htmlOuts['tms'];
    this.$['items-trs'].innerHTML = htmlOuts['trs'];

    window.requestAnimationFrame(async () => {
      const itemsMap = {
        firestone: [
            'potw-037',
            'potw-058',
            'potw-133',
            'potw-513',
        ],
        leafstone: [
          'potw-044',
          'potw-070',
          'potw-102',
          'potw-274',
          'potw-511',
        ],
        thunderstone: [
          'potw-025',
          'potw-133',
          'potw-603',
        ],
        waterstone: [
          'potw-061',
          'potw-090',
          'potw-120',
          'potw-133',
          'potw-271',
          'potw-515',
        ],
        moonstone: [
          'potw-030',
          'potw-033',
          'potw-035',
          'potw-039',
          'potw-300',
          'potw-517',
        ],
        sunstone: [
          'potw-044',
          'potw-191',
          'potw-546',
          'potw-548',
          'potw-694',
        ],
        protein: [
          'potw-236'
        ],
        calcium: [
          'potw-236'
        ],
        iron: [
          'potw-236'
        ],
        zinc: [
          'potw-236'
        ],
        hpup: [
          'potw-236'
        ],
        carbos: [
          'potw-236'
        ],
        prismscale: [
          'potw-349'
        ],
        // Berries that increase happiness
        pomeg: [
          'potw-042',
          'potw-113',
          'potw-133',
          'potw-172',
          'potw-173',
          'potw-174',
          'potw-175',
        ],
        kelpsy: [
          'potw-042',
          'potw-113',
          'potw-133',
          'potw-172',
          'potw-173',
          'potw-174',
          'potw-175',
        ],
      }
      const handleDialog = (item) => {
        this.$['pokemon'].openDialog()
        this.$['pokemon'].useFilter(itemsMap[item])
        this.$['pokemon'].onConfirm = async (target) => {
          try {
            const res = await firebase.functions().httpsCallable('use_item')({
              item,
              target: target[0],
              hours: new Date().getHours(),
            })
    
            document.getElementById('use-item-on').open()
            document.getElementById('use-item-on-list').style.display = 'none'
            document.getElementById('use-item-on-cancel').style.display = 'none'
            document.getElementById('use-item-on-button').style.display = 'none'
            document.getElementById('use-item-on-cool-beans').style.display = 'block'
            document.getElementById('use-item-on-msg').innerHTML = res.data.html
          } catch (e) {
            document.getElementById('use-item-on').open()
            document.getElementById('use-item-on-msg').innerText = 'An error occurred when using item' + e
            console.error('Error using item', e)
          }
        }
      };

      // Add item listeners
      [
        'thunderstone',
        'firestone',
        'waterstone',
        'leafstone',
        'moonstone',
        'sunstone',
        'hpup',
        'protein',
        'carbos',
        'iron',
        'zinc',
        'calcium',
        'prismscale',
      ].forEach(item => {
        try {
          this.$['items-items'].querySelector(`#item-icon-${item}`).onclick = () => {
            handleDialog(item)
          };
        } catch (e) {}
      });

      [
        'pomeg',
        'kelpsy',
      ].forEach(item => {
        try {
          this.$['items-berry'].querySelector(`#item-icon-${item}`).onclick = () => {
            handleDialog(item)
          };
        } catch (e) {}
      });
    });
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.items = {}

    this.$['btn-history'].onclick = async () => {
      this.$['btn-history'].style.display = 'none'
      const adventureLog = await firebase.firestore()
        .collection('users')
        .doc(firebase.auth().currentUser.uid)
        .collection('adventureLog')
        .doc('itemHistory')
        .get()
      const {items} = adventureLog.data()
      let html = ''
      items.forEach(entry => {
        if (entry.item === 'Link Cable') {
          return; // These are used for Pokedex computation, not meant to be exposed
        }
        if (entry.item === 'incubator') {
          html += `Hatched <b>${Pkmn.get(entry.target).species}</b>`
          if (entry.timestamp.toDate) {
            // Timestamp type
            html += ` on ${entry.timestamp.toDate().toDateString()}<br>`
          } else {
            // Number type - ms
            html += ` on ${new Date(entry.timestamp).toDateString()}<br>`
          }
          return
        }
        html += `Used <b>${entry.item}</b> on `
        const pokemonTitle = (() => {
          if (entry.target) return Pkmn.get(entry.target).species
          else if (entry.offeredPkmn) return Pkmn.get(entry.offeredPkmn).species
          return entry.target
        })()
        html += `<b>${pokemonTitle}</b>`
        if (entry.timestamp.toDate) {
          // Timestamp type
          html += ` on ${entry.timestamp.toDate().toDateString()}<br>`
        } else {
          // Number type - ms
          html += ` on ${new Date(entry.timestamp).toDateString()}<br>`
        }
      })
      this.$['res-history'].innerHTML = html
    }

    const about = await firebase.functions().httpsCallable('about_info')()
    this.movesFr = about.data.templates.moves
  }
}

window.customElements.define('my-bag', MyBag);
