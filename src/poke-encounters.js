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
import { SHINY_LIST } from './shiny';

// See functions/src/game-config.ts
const SHINY_CHARM = '93Nj1QmwJlx8eGW9Vq18'
const CATCH_CHARM_RBY = 'yuQPa32crRiPBJvi9HU9'
const CATCH_CHARM_GSC = 'LcyYjBeK4KAq1BkYgzlx'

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
          padding-left: 16px;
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

        div.pokeball {
          display: none;
        }
      </style>

      <div class="card">
        <h1>Pokeballs</h1>
        <p>
        You can use a ball to capture a Pokemon you've never seen before.
        Select the one you want to use.
        </p>
        <template is="dom-if" if="[[hasShinyCharm]]">
          <img id="shinycharm" src="[[hasShinyCharm]]" title="Shiny Charm" />
          <p id="shinycharm-info">
            The Shiny Charm makes it more likely to find <b>Shiny Pokemon</b> in
            the wild.<br>
            There are currently <b id="shiny-count">[[shinys]]</b>
            species which may be shiny.
            <span style="display:none">
              The average
              player has
              <a href="https://docs.google.com/spreadsheets/d/1Z51BqlYXeGizzw-UMSe8CIRO1_m83u66ZB60hUf9heY/#gid=0">
                <b id="shiny-avgdex">?</b>
              </a>
              &nbsp;Pokemon registered in the Pokedex.
            </span>
          </p>
        </template>

        <template is="dom-if" if="[[hasCatchRby]]">
          <img src="[[hasCatchRby]]" title="RBY Catching Charm" />
        </template>
        <template is="dom-if" if="[[hasCatchGsc]]">
          <img src="[[hasCatchGsc]]" title="GSC Catching Charm" />
        </template>

        <template is="dom-if" if="[[userLocation]]">
          <p>
            You are currently in <b>[[locationsLabel]]</b>.
            The weather is <b>[[locationsForecast]]</b>.<br>
            <small>It is currently <i>[[season]]</i>.</small>
            <template is="dom-if" if="[[eventsString]]">
              <small>There are some events nearby: <i>[[eventsString]]</i></small> 
            </template>
          </p>
        </template>

        <div id="items-balls">
          <div class="pokeball" id="group-pokeball">
            <img id="item-icon-pokeball" class="item-icon" title="pokeball" />
                x<span id="item-count-pokeball">[[pokeball]]</span>
          </div>
          <div class="pokeball" id="group-greatball">
            <img id="item-icon-greatball" class="item-icon" title="greatball" />
                x<span id="item-count-greatball">[[greatball]]</span>
          </div>
          <div class="pokeball" id="group-ultraball">
            <img id="item-icon-ultraball" class="item-icon" title="ultraball" />
                x<span id="item-count-ultraball">[[ultraball]]</span>
          </div>
          <div class="pokeball" id="group-masterball">
            <img id="item-icon-masterball" class="item-icon" title="masterball" />
                x<span id="item-count-masterball">[[masterball]]</span>
          </div>
          <div class="pokeball" id="group-safariball">
            <img id="item-icon-safariball" class="item-icon" title="safariball" />
                x<span id="item-count-safariball">[[safariball]]</span>
          </div>
          <div class="pokeball" id="group-fastball">
            <img id="item-icon-fastball" class="item-icon" title="fastball" />
                x<span id="item-count-fastball">[[fastball]]</span>
          </div>
          <div class="pokeball" id="group-friendball">
            <img id="item-icon-friendball" class="item-icon" title="friendball" />
                x<span id="item-count-friendball">[[friendball]]</span>
          </div>
          <div class="pokeball" id="group-heavyball">
            <img id="item-icon-heavyball" class="item-icon" title="heavyball" />
                x<span id="item-count-heavyball">[[heavyball]]</span>
          </div>
          <div class="pokeball" id="group-levelball">
            <img id="item-icon-levelball" class="item-icon" title="levelball" />
                x<span id="item-count-levelball">[[levelball]]</span>
          </div>
          <div class="pokeball" id="group-loveball">
            <img id="item-icon-loveball" class="item-icon" title="loveball" />
                x<span id="item-count-loveball">[[loveball]]</span>
          </div>
          <div class="pokeball" id="group-lureball">
            <img id="item-icon-lureball" class="item-icon" title="lureball" />
                x<span id="item-count-lureball">[[lureball]]</span>
          </div>
          <div class="pokeball" id="group-moonball">
            <img id="item-icon-moonball" class="item-icon" title="moonball" />
                x<span id="item-count-moonball">[[moonball]]</span>
          </div>
          <div class="pokeball" id="group-competitionball">
            <img id="item-icon-competitionball" class="item-icon" title="competitionball" />
                x<span id="item-count-competitionball">[[competitionball]]</span>
          </div>
        </div>

        <paper-toggle-button id="duplicates">Catch Pokemon you already have</paper-toggle-button>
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
    `;
  }

  static get properties() {
    return {
      pokeball: {
        type: Number,
        value: 0,
      },
      greatball: {
        type: Number,
        value: 0,
      },
      ultraball: {
        type: Number,
        value: 0,
      },
      masterball: {
        type: Number,
        value: 0
      },
      safariball: {
        type: Number,
        value: 0
      },
      fastball: {
        type: Number,
        value: 0
      },
      friendball: {
        type: Number,
        value: 0
      },
      heavyball: {
        type: Number,
        value: 0
      },
      levelball: {
        type: Number,
        value: 0
      },
      loveball: {
        type: Number,
        value: 0
      },
      lureball: {
        type: Number,
        value: 0
      },
      moonball: {
        type: Number,
        value: 0
      },
      competitionball: {
        type: Number,
        value: 0
      },
      selectedItem: {
        type: Object,
        value: {
          src: '#',
          title: ''
        }
      }
    }
  }

  updateBag(userData) {
    const {items, hiddenItemsFound} = userData;
    this.items = items;
    this.summation = 0;

    for (const [key, value] of Object.entries(items)) {
      if (this.$[`group-${key}`]) {
        if (value > 0) {
          this.$[`group-${key}`].style.display = 'inline-block';
        }
        this[key] = value
        this.summation += value
      }
    }
    
    if (!this.summation) {
      this.$['encounter-response-msg'].classList.remove('hidden');
      this.$['encounter-response-msg'].innerText = 'You have no Pokeballs, so you cannot catch any Pokemon.'
    }

    if (hiddenItemsFound.includes(SHINY_CHARM)) {
      this.hasShinyCharm = Sprite.item('shinycharm')
      this.shinys = SHINY_LIST.length
    }
    if (hiddenItemsFound.includes(CATCH_CHARM_RBY)) {
      this.hasCatchRby = Sprite.item('catchingcharm-rby')
    }
    if (hiddenItemsFound.includes(CATCH_CHARM_GSC)) {
      this.hasCatchGsc = Sprite.item('catchingcharm-gsc')
    }
  }

  updatePokemon(userData) {
    if (document.querySelector('my-app').$['page-trainer'].locations &&
        document.querySelector('my-app').$['page-trainer'].locations.length) {
      // Get locations already loaded locally
      this.locations = document.querySelector('my-app').$['page-trainer'].locations
      this.userLocation = document.querySelector('my-app').$['page-trainer'].userLocation
      this.currentLocation = this.locations.filter(loc => loc.key === this.userLocation)[0]
      this.locationsLabel = this.currentLocation.label
      this.locationsForecast = this.currentLocation.forecast
      this.season = document.querySelector('my-app').$['page-trainer'].season
      this.eventsString = document.querySelector('my-app').$['page-trainer'].eventsString
      this.set('locations', this.locations)
    } else if (this.locations === undefined) {
      // Do it manually
      firebase.functions().httpsCallable('location_list')().then(res => {
        this.locations = res.data.locations
        this.userLocation = userData.location
        this.currentLocation = this.locations.filter(loc => loc.key === this.userLocation)[0]
        this.locationsLabel = this.currentLocation.label
        this.locationsForecast = this.currentLocation.forecast
        this.season = res.data.season
        this.eventsString = Object.entries(res.data.events)
          .filter(([k, v]) => v)
          .map(([k, v]) => k)
          .join(', ')
        this.set('locations', this.locations)
      })
    }
  }

  loadPokeballIcons() {
    this.$['item-icon-pokeball'].src = Sprite.item('pokeball');
    this.$['item-icon-greatball'].src = Sprite.item('greatball');
    this.$['item-icon-ultraball'].src = Sprite.item('ultraball');
    this.$['item-icon-masterball'].src = Sprite.item('masterball');
    this.$['item-icon-safariball'].src = Sprite.item('safariball');
    this.$['item-icon-fastball'].src = Sprite.item('fastball');
    this.$['item-icon-friendball'].src = Sprite.item('friendball');
    this.$['item-icon-heavyball'].src = Sprite.item('heavyball');
    this.$['item-icon-levelball'].src = Sprite.item('levelball');
    this.$['item-icon-loveball'].src = Sprite.item('loveball');
    this.$['item-icon-lureball'].src = Sprite.item('lureball');
    this.$['item-icon-moonball'].src = Sprite.item('moonball');
    this.$['item-icon-competitionball'].src = Sprite.item('competitionball');
  }

  readyPokeball(element) {
    this.selectedItem = {
        src: element.src,
        title: element.title,
    };
    this.$['btn-throw'].classList.remove('hidden');

    this.$['btn-throw'].disabled = !(this[element.title] &&
        this[element.title] > 0);
  }

  throwBall(pokeball) {
    if (!pokeball) return;

    this.$['encounter-response'].classList.remove('hidden');
    this.$['encounter-response'].innerHTML = 'Throwing into the grass...';

    firebase.functions().httpsCallable('throw')({
      pokeball,
      duplicates: this.$['duplicates'].checked,
    })
    .then(res => {
      console.log(res.data)
      if (this.$['duplicates'].checked) {
        // Don't add info to the Pokedex since they're a duplicate
        this.$['encounter-response'].innerHTML = res.data.html
      } else {
        this.$['encounter-response'].innerHTML = `${res.data.html}<br><br>${res.data.pokedex}`
      }
    }).catch(err => {
      console.error(err)
      this.$['encounter-response'].innerHTML = err.message
    })
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.loadPokeballIcons();
    this.$['items-balls'].querySelectorAll('.item-icon').forEach(element => {
      element.onclick = () => {
        this.readyPokeball(element);
      }
    });

    this.$['btn-throw'].onclick = () => {
      this.throwBall(this.selectedItem.title);
    }
  }
}

window.customElements.define('poke-encounters', PokeEncounters);
