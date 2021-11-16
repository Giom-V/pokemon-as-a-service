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
import { ITEMS } from './shared/items-list.js'
import * as Pkmn from './shared/pokemon'
import { get } from './shared/pokemon.js';
import * as Quests from './shared/quests'
import * as L from './shared/legendary-quests'
import { ItemEntries } from './utils.js';
import {getEligiblePokemonForMove, getVariantForMove, ItemAvailability} from './shared/items-availablity'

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
          width: 32px;
          object-fit: none;
        }

        collapsible-card i {
          font-size: small;
        }

        .technical-btn {
          cursor: pointer;
        }
      </style>

      <collapsible-card>
        <span slot="title">Bag</span>
        <p>Your items are here, split into several pockets.</p>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">Poké Balls</span>
        <i>Use Poké Balls <a href='/encounters'>to catch Pokémon</a></i>
        <div id='items-balls'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">Items</span>
        <i>These items can have unique effects on some Pokémon</i>
        <div id='items-items'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">Berries</span>
        <i>Berries can have a variety of effects on a Pokémon</i>
        <div id='items-berry'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">Fertilizers</span>
        <i>Fertilizers can be used on
          <a href='/farm'>berry plots</a> for varying effects
        </i>
        <div id='items-fertilizer'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">Hold Items</span>
        <i>Let your Pokémon hold an item
          <a href='/gts'>while trading</a> and something special might happen
        </i>
        <div id='items-hold'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">Battle Items</span>
        <i>Let your Pokémon hold an item
          <a href='/battle-stadium'>while battling</a> to get an advantage
        </i>
        <div id='items-battle'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">Treasure</span>
        <i>Rare items that can go for a high price at the
          <a href='/mart'>Mart</a>
        </i>
        <div id='items-treasure'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">Mega Stones</span>
        <i>Items that a Pokémon can hold in 
          <a href='/battle-stadium'>battles</a> to bring out their full power.
        </i>
        <div id='items-megastone'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">TMs</span>
        <i>Let your Pokémon learn a new move
          <a href='/battle-stadium'>while battling</a> to get an advantage
        </i>
        <br>
        <small><a href$="{{movesFr}}" target="_blank">Request new TM</a></small>
        <br>
        <div id='items-tms'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">TRs</span>
        <i>Let your Pokémon use a new move <b>once</b>
          <a href='/battle-stadium'>while battling</a> to get an advantage
        </i>
        <br>
        <small><a href$="{{movesFr}}" target="_blank">Request new TR</a></small>
        <br>
        <div id='items-trs'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">Key Items</span>
        <i>Items that are key</i>
        <div id='items-key'></div>
      </collapsible-card>

      <collapsible-card>
        <span slot="title">Item History</span>
        <paper-button raised id="btn-history">See Item History</paper-button>
        <div id="res-history"></div>
      </collapsible-card>

      <!-- Space for teaching new Pokemon moves via TM -->
      <collapsible-card>
        <span slot="title">Deploy TM/TR</span>
        <p>
          If you give a TM to a Pokémon, it will permanently learn that move.
          Doing this does consume the TM, however.
        </p>
        <template is="dom-repeat" items="{{tmtrs}}">
          <sprite-item item="{{item.key}}" on-tap="teachMove" class="technical-btn"
            data-move$="{{item.move}}" data-item$="{{item.key}}">
          </sprite-item>
          {{item.move}}
          <br>
        </template>
      </collapsible-card>

      <pokemon-dialog id="pokemon" hidebutton="true"></pokemon-dialog>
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
          [L.RED_ORB]: {
            label: 'Red Orb',
            badge: 'potw-item-redorb'
          },
          [L.BLUE_ORB]: {
            label: 'Blue Orb',
            badge: 'potw-item-blueorb'
          }
        }
      }
    }
  }

  async updateBag(userData) {
    const {currentBadges, items, hiddenItemsFound} = userData;
    this.currentBadges = currentBadges; // Save Pokémon for later
    this.$['pokemon'].update(userData)
    let htmlOuts = {
      balls: '',
      items: '',
      berry: '',
      fertilizer: '',
      hold: '',
      battle: '',
      treasure: '',
      key: '',
      tms: '',
      trs: '',
      megastone: '',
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
          `<sprite-item id="item-icon-${id}" class="item-icon" item="${key}"></sprite-item>` +
          `x${value.toLocaleString()}</div>`;
      } else if (ITEMS[key]) {
        const category = ITEMS[key].category
        const {label, description} = ITEMS[key]
        const id = key.replace(/ /g, '-')
        if (!category) continue
        htmlOuts[category] += `<div id="item-${key}" class="item" title="${label}">
          <sprite-item id="item-icon-${id}" class="item-icon" item="${key}"></sprite-item>
          x${value.toLocaleString()} <small>${label} ${description ? `- ${description}` : ''}
          </small>
        </div>`;
      } else {
        console.warn('You have an item', key, 'that is not a canonical item')
      }
    }

    for (const [key, value] of Object.entries(this.keyItems)) {
      if (hiddenItemsFound.includes(key)) {
        const url = Sprite.quest(value.badge)
        htmlOuts.key += `<div id="item-${value.label}" class="item" title="${value.label}">` +
          `<img id="item-icon-${value.label}" class="item-icon" src="${url}"></img>` +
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
    this.$['items-fertilizer'].innerHTML = htmlOuts['fertilizer'];
    this.$['items-key'].innerHTML = htmlOuts['key'];
    this.$['items-tms'].innerHTML = htmlOuts['tms'];
    this.$['items-trs'].innerHTML = htmlOuts['trs'];
    this.$['items-megastone'].innerHTML = htmlOuts['megastone'];

    window.requestAnimationFrame(async () => {
      const handleDialog = (item) => {
        this.$['pokemon'].openDialog()
        this.$['pokemon'].useFilter(ItemAvailability[item].filter)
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
        ...Object.entries(ITEMS)
          .filter(([key, value]) => value.category === 'items' && value.functional)
          .map(([key, value]) => key)
      ].forEach(item => {
        try {
          this.$['items-items'].querySelector(`#item-icon-${item}`).style.cursor = 'pointer'
          this.$['items-items'].querySelector(`#item-icon-${item}`).onclick = () => {
            handleDialog(item)
          };
        } catch (e) {}
      });

      [
        ...Object.entries(ITEMS)
          .filter(([key, value]) => value.category === 'berry' && value.functional)
          .map(([key, value]) => key)
      ].forEach(item => {
        try {
          this.$['items-berry'].querySelector(`#item-icon-${item}`).style.cursor = 'pointer'
          this.$['items-berry'].querySelector(`#item-icon-${item}`).onclick = () => {
            handleDialog(item)
          };
        } catch (e) {}
      });

      [
        ...Object.entries(ITEMS)
          .filter(([key, value]) => value.category === 'hold' && value.functional)
          .map(([key, value]) => key)
      ].forEach(item => {
        try {
          this.$['items-hold'].querySelector(`#item-icon-${item}`).style.cursor = 'pointer'
          this.$['items-hold'].querySelector(`#item-icon-${item}`).onclick = () => {
            handleDialog(item)
          };
        } catch (e) {}
      });

      [
        ...Object.entries(ITEMS)
          .filter(([key, value]) => value.category === 'tms' && value.functional)
          .map(([key, value]) => key)
      ].forEach(item => {
        try {
          const selector = item.replace(' ', '-') // "Ancient Power" to "Ancient-Power"
          this.$['items-tms'].querySelector(`#item-icon-${selector}`).style.cursor = 'pointer'
          this.$['items-tms'].querySelector(`#item-icon-${selector}`).onclick = () => {
            handleDialog(item)
          };
        } catch (e) {}
      });

      [
        ...Object.entries(ITEMS)
          .filter(([key, value]) => value.category === 'trs' && value.functional)
          .map(([key, value]) => key)
      ].forEach(item => {
        try {
          const selector = item.replace(' ', '-') // "Ancient Power" to "Ancient-Power"
          this.$['items-trs'].querySelector(`#item-icon-${selector}`).style.cursor = 'pointer'
          this.$['items-trs'].querySelector(`#item-icon-${selector}`).onclick = () => {
            handleDialog(item)
          };
        } catch (e) {}
      });

      [
        ...Object.entries(ITEMS)
          .filter(([key, value]) => value.category === 'key' && value.functional)
          .map(([key, value]) => key)
      ].forEach(item => {
        try {
          const selector = item.replace(' ', '-') // "Ancient Power" to "Ancient-Power"
          this.$['items-key'].querySelector(`#item-icon-${selector}`).style.cursor = 'pointer'
          this.$['items-key'].querySelector(`#item-icon-${selector}`).onclick = () => {
            handleDialog(item)
          };
        } catch (e) {}
      });

      // Add item listeners
      [
        ...Object.entries(ITEMS)
          .filter(([key, value]) => value.category === 'battle' && value.functional)
          .map(([key, value]) => key)
      ].forEach(item => {
        try {
          this.$['items-battle'].querySelector(`#item-icon-${item}`).style.cursor = 'pointer'
          this.$['items-battle'].querySelector(`#item-icon-${item}`).onclick = () => {
            handleDialog(item)
          };
        } catch (e) {}
      });
    });

    this.set('tmtrs', Object.entries(ITEMS)
      .filter(([key, value]) => value.category === 'tms' /*|| value.category === 'trs'*/)
      .map(([key, value]) => ({...value, key, move: key.substring(3)}))
    )
  }

  teachMove(ev) {
    const {move, item} = ev.target.dataset
    const availability = getEligiblePokemonForMove(move, false /* doesn't matter */)
    this.$.pokemon.useFilter(availability.filter)
    this.$.pokemon.openDialog()
    this.$.pokemon.onConfirm = ([selection]) => {
      const pkmn = get(selection)
      const variant = getVariantForMove(selection, move)
      const novelMoves = pkmn.novelMoves[variant]
      console.log(variant, novelMoves)

      document.getElementById('quest-dialog-head').innerText = 'Confirm Item Use'
      document.getElementById('quest-dialog-details').innerHTML = `
        Use <strong>${item}</strong> on
        <stong>${pkmn.species}</strong>?
        <br><br>

        It will learn the moves:
        <ul>
        ${novelMoves.map(move =>
          `<li><move-span move="${move}"></move-span></li>`)
          .join('')}
        </ul>

        <br><br>
        <paper-button raised id="btn-confirm">OK</paper-button>
      `
      document.getElementById('quest-dialog').open()
      window.requestAnimationFrame(() => {
        document.getElementById('btn-confirm').onclick = async () => {
          try {
            console.debug({ species: selection, item })
            await firebase.functions()
              .httpsCallable('use_tmtr')({ species: selection, item })
              document.getElementById('quest-dialog-details').innerHTML = `
                ${pkmn.species} learned ${move}!
              `
          } catch (e) {
            console.error(e)
            document.getElementById('quest-dialog-details').innerHTML = e
          }
        }
      })
    }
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
          return; // These are used for Pokédex computation, not meant to be exposed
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
