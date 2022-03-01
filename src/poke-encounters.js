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
import { SHINY_LIST } from './shared/shiny';
import { ITEMS } from './shared/items-list.js';
import { getForecasts } from './utils.js';
import { Globe } from './shared/locations-list'
import * as Q from './shared/quests'
import * as Pkmn from './shared/pokemon'
import { Swarms } from './shared/swarms'

class PokeEncounters extends PolymerElement {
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
          padding-right: 0px;
          margin-left: 16px;
          cursor: pointer;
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

        #btn-throw.hidden {
            display: none;
        }

        #encounter-response {
          padding-top: 24px;
        }

        #encounter-response > em {
          font-size: 9pt;
        }

        img:hover {
          background-color: rgba(0, 0, 0, 0.1) !important
        }

        img:active {
          background-color: rgba(0, 0, 0, 0.25) !important
        }

        div.pokeball {
          display: inline-block;
        }
      </style>

      <div class="card">
        <h1>Poké Balls</h1>
        <p>
        You can use a ball to capture a Pokémon you've never seen before.
        Select the one you want to use.
        </p>
        <template is="dom-if" if="[[hasShinyCharm]]">
          <img id="shinycharm" src="[[hasShinyCharm]]" title="Shiny Charm" />
          <p id="shinycharm-info">
            The Shiny Charm makes it more likely to find <b>Shiny Pokémon</b> in
            the wild.<br>
            There are currently <b id="shiny-count">[[shinys]]</b>
            species which may be shiny.
            <span style="display:none">
              The average
              player has
              <a href="https://docs.google.com/spreadsheets/d/1Z51BqlYXeGizzw-UMSe8CIRO1_m83u66ZB60hUf9heY/#gid=0">
                <b id="shiny-avgdex">?</b>
              </a>
              &nbsp;Pokémon registered in the Pokédex.
            </span>
          </p>
        </template>

        <template is="dom-if" if="[[hasCatchRby]]">
          <img src="[[hasCatchRby]]" title="RBY Catching Charm" />
        </template>
        <template is="dom-if" if="[[hasCatchGsc]]">
          <img src="[[hasCatchGsc]]" title="GSC Catching Charm" />
        </template>
        <template is="dom-if" if="[[hasCatchRse]]">
          <img src="[[hasCatchRse]]" title="RSE Catching Charm" />
        </template>
        <template is="dom-if" if="[[hasCatchDppt]]">
          <img src="[[hasCatchDppt]]" title="DPPt Catching Charm" />
        </template>
        <template is="dom-if" if="[[hasRotoEncounter]]">
          <img src="[[hasRotoEncounter]]" title="Swarms Charm" />
        </template>

        <p>
          You are currently in <b>[[locationsLabel]]</b>.
          The weather is <b>[[locationsForecast]]</b>.<br>
          <small>It is currently <i>[[season]]</i>.</small>
          <template is="dom-if" if="[[eventsString]]">
            <small>There are some events nearby: <i>[[eventsString]]</i></small> 
          </template>
          <br>
          <template is="dom-if" if="[[hasRotoEncounter]]">
            <small>There are swarms of {{swarm}} around.</small>
          </template>
        </p>

        <div id="items-balls">
          <template is="dom-repeat" items="{{balls}}">
            <template is="dom-if" if="{{item.has}}">
              <div class="pokeball" id$="group-[[item.key]]">
                <img id$="item-icon-[[item.key]]"
                  class="item-icon"
                  title$="[[item.label]]"
                  alt$="[[item.label]]"
                  src$="{{item.src}}"
                  on-tap="readyPokeball"
                    />
                  x<span>[[_formatNumber(item.count)]]</span>
              </div>
            </template>
          </template>
        </div>

        <paper-toggle-button id="duplicates">
          Catch Pokémon you already have
        </paper-toggle-button>
        <br>
        <small><em>
          Note: If you haven't caught both male/female of a species, you will
          continue to catch them even with this option turned off.
        </em></small>
        <br>

        <paper-button raised id="btn-throw" class="hidden">
            <img src$="{{selectedItem.src}}" />
            Use a {{selectedItem.title}}
        </paper-button>

        <div id="encounter-response" class="hidden">
        </div>
        <div id="encounter-response-msg" class="hidden">
        </div>
      </div>

      <collapsible-card>
        <span slot="title">Swarm Votes</span>
        <p>
          Wild Pokémon may appear in large swarms all at once depending on
          which region you are in. What Pokémon do you want to see swarm?
          You can vote once below in each swarm cycle.
        </p>
        <pokemon-datalist id="swarm-pick" filter="common"></pokemon-datalist>
        <paper-button raised on-tap="swarmVote">Cast Vote</paper-button>
        <template is="dom-if" if="[[!hasRotoEncounter]]">
          <small>
            <br><br>
            To participate in swarms you must first
            <a href="/quests">unlock them</a>.
          </small>
        </template>
      </collapsible-card>
    `;
  }

  static get properties() {
    return {
      selectedItem: {
        type: Object,
        value: {
          src: '#',
          title: ''
        }
      }
    }
  }

  _formatNumber(num) {
    return Number(num).toLocaleString();
  }

  updateBag(userData) {
    const {items, location, hiddenItemsFound} = userData;
    this.items = items;
    this.balls = []
    this.summation = 0

    Object.entries(ITEMS).forEach(([key, value]) => {
      if (value.category !== 'balls') return
      this.balls.push({
        key,
        label: value.label,
        count: this.items[key] || 0,
        has: this.items[key] && this.items[key] > 0,
        src: Sprite.item(key)
      })
      this.summation += this.items[key] || 0
    })
    
    if (!this.summation) {
      this.$['encounter-response-msg'].classList.remove('hidden');
      this.$['encounter-response-msg'].innerText = 'You have no Poké Balls, so you cannot catch any Pokémon.'
    }

    if (hiddenItemsFound.includes(Q.SHINY_CHARM)) {
      this.hasShinyCharm = Sprite.item('shinycharm')
      this.shinys = SHINY_LIST.length
    }
    if (hiddenItemsFound.includes(Q.CATCH_CHARM_RBY)) {
      this.hasCatchRby = Sprite.item('catchingcharm-rby')
    }
    if (hiddenItemsFound.includes(Q.CATCH_CHARM_GSC)) {
      this.hasCatchGsc = Sprite.item('catchingcharm-gsc')
    }
    if (hiddenItemsFound.includes(Q.CATCH_CHARM_RSE)) {
      this.hasCatchRse = Sprite.item('catchingcharm-rse')
    }
    if (hiddenItemsFound.includes(Q.CATCH_CHARM_DPPT)) {
      this.hasCatchDppt = Sprite.item('catchingcharm-dppt')
    }
    if (hiddenItemsFound.includes(Q.SWARMS_UNLOCK)) {
      this.hasRotoEncounter = Sprite.item('rotoencounter')
    }
    this.swarm = Pkmn.get(Swarms[Globe[location].region]).species
  }

  async updatePokemon(userData) {
    const {location} = userData
    this.userLocation = location || 'US-MTV'
    const locationList = await getForecasts(firebase)
    this.locationsLabel = Globe[this.userLocation].label
    this.locationsForecast = locationList.forecasts[this.userLocation].forecast
    this.season = locationList.season
    this.eventsString = locationList.eventsString
  }

  readyPokeball(event) {
    const element = event.srcElement
    const key = element.id.substring(10)
    this.selectedItem = {
      src: element.src,
      title: element.title,
      key
    }
    this.$['btn-throw'].classList.remove('hidden')
    this.$['btn-throw'].disabled = !(this.items[key] && this.items[key] > 0)
  }

  throwBall() {
    const pokeball = this.selectedItem.key
    this.$['encounter-response'].classList.remove('hidden');
    this.$['encounter-response'].innerHTML = 'Throwing into the grass...';

    firebase.functions().httpsCallable('throw')({
      pokeball,
      duplicates: this.$['duplicates'].checked,
    })
    .then(res => {
      console.log(res.data)
      if (this.$['duplicates'].checked) {
        // Don't add info to the Pokédex since they're a duplicate
        this.$['encounter-response'].innerHTML = res.data.html
      } else {
        this.$['encounter-response'].innerHTML = `${res.data.html}<br><br>${res.data.pokedex}`
      }
    }).catch(err => {
      console.error(err)
      this.$['encounter-response'].innerHTML = err.message
    })
  }

  async swarmVote(ev) {
    const {target} = ev
    target.disabled = true
    try {
      await firebase.functions().httpsCallable('swarm_vote')({
        species: this.$['swarm-pick'].value,
        position: 'swarm',
      })
      alert('Thanks for voting!')
    } catch (e) {
      alert(`Error casting vote: ${e}`)
    } finally {
      target.disabled = false
    }
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.$['items-balls'].querySelectorAll('.item-icon').forEach(element => {
      element.onclick = () => {
        this.readyPokeball(element);
      }
    });

    this.$['btn-throw'].onclick = () => {
      this.throwBall();
    }
  }
}

window.customElements.define('poke-encounters', PokeEncounters);
