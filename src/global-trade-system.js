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
import '@polymer/iron-list/iron-list.js';

import './shared-styles.js';
import { Badge } from './badge.js'
import './trade-card.js';
import { getPokemonStorage } from './utils.js';
import * as Sprite from './sprites.js';

class GlobalTradeSystem extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }
        
        .listings {
         min-height: 480px;
        }

        paper-button {
          background-color: red;
          color: white;
          font-size: 10pt;
        }

        paper-button[disabled] {
          background-color: #999;
        }

        .error {
          color: red;
          font-size: 10pt;
        }

        .badge {
          padding: 8px;
          cursor: pointer;
          display: inline-block;
        }

        .selected {
          border: solid 1px #555;
        }

        #pokemon-listing {
          font-size: 10pt;
        }

        input#filter-seeking, input#filter-offering {
          margin-left: 44px;
        }

        paper-toggle-button {
          display: inline-block;
          margin-left: 16px;
          margin-right: 4px;
        }

        span.loading {
          display: block;
          text-align: center;
          font-size: 14pt;
        }
      </style>

      <div class="card">
        The <b>Global Trade System</b> allows you to trade your Pokemon with trainers all around the world.
        Each trainer can list one of their Pokemon in the GTS at a time. They can then specify which
        Pokemon that they would like in return. If two trainers find a match, your Pokemon are traded!
      </div>

        <div id="my-listing" class="card" hidden$="[[!myListingsCount]]">
          <h2>Your current entries in the GTS</h2>
          <template 
              is="dom-repeat" 
              items="[[gtsData]]" 
              filter="_isMyEntry" 
              rendered-item-count="{{myListingsCount}}">
            <img title="[[item.data.speciesId]]" src="[[item.src]]" /><br>
            Looking for a <b>[[item.data.lookingFor]]</b><br>

            <template is="dom-if" if="[[item.data.heldItem]]">
              Holding <b>[[item.data.heldItem]]</b><br>
            </template>

            <template is="dom-if" if="[[item.data.noteworthy]]">
              This Pokemon will evolve into <b>[[item.data.noteworthy]]</b>
              when someone receives it.
              <br>
            </template>

            <br>
            <paper-button on-click="_cancelListing">Cancel</paper-button>
            <br><br>
          </template>
        </div>

      <div class="card">
        <p><b>Add one of your Pokemon below</b></p>
        <div id="pokemon">
          <template is="dom-repeat" items="[[pokemonList]]" initial-count="1" rendered-item-count="{{numMyPokemonRendered}}">
            <div class="badge">
              <img src$="[[_getPokemonBadge(item.id)]]" alt$="[[item.data.species]]" title$="[[item.data.species]]" on-click="_handleClick"/>
            </div>
          </template>
        </div>
        <div id="bag">
          Include an item in your trade. Some items cause Pokemon to evolve!<br>
          <item-picker id="bag"></item-picker>
        </div>
        <input type="search" value="{{lookingForPokemon::input}}" list="available-pokemon" />
        <span class="error" hidden$="[[lookingForPokemonId]]">Pokemon cannot be found</span>
        <br>
        <span id="pokemon-listing" hidden$="[[!lookingForPokemonId]]">
          Trade <b>[[species]]</b> for <b>[[lookingForPokemon]]</b>
        </span><br>
        <template is="dom-if" if="[[lookingForPokemonId]]">
          <paper-button raised id="btn-push" on-click="createListing">Create listing</paper-button>
        </template>
      </div>

      <strong>Filter</strong>
      <input value="{{filters.filterOfferingText::input}}" placeholder="Trades offering..." type="search" list="available-pokemon"/>
      <input value="{{filters.filterSeekingText::input}}" placeholder="Trades seeking..." type="search" list="available-pokemon"/>
      <paper-toggle-button checked="{{filters.seekFilterChecked}}">Seeking Pkmn you have</paper-toggle-button>
      <paper-toggle-button checked="{{filters.dupeFilterChecked}}">Seeking Pkmn you have many of</paper-toggle-button>
      <paper-toggle-button checked="{{filters.offerFilterChecked}}">Offering Pkmn you don't have</paper-toggle-button>
      <paper-toggle-button checked="{{filters.holdFilterChecked}}">Holding an item</paper-toggle-button>
      <paper-toggle-button checked="{{filters.evoFilterChecked}}">Evolve via trade</paper-toggle-button>
      <paper-button on-click="_clearFilters">Clear filters</paper-button>
      <br>
      <span id="results-count">[[filteredEntries.length]] results found</span>

      <div id="listings" class="listings">
        <template is="dom-if" if="[[!gtsData.length]]">
          <span class="loading">Loading data from server...</span>
        </template>
        <iron-list items="[[filteredEntries]]" grid scroll-target="[[scrollTarget]]" scroll-offset="[[scrollOffset]]">
            <template>
              <trade-card entry="[[item]]" current-badges="[[currentBadges]]" filters="{{filters}}"></trade-card>
            </template>
        </iron-list>
      </div>

      <datalist id="available-pokemon">
        <template is="dom-repeat" items="[[availablePokemonList]]">
          <option value$="[[item.label]]">[[item.id]]</option>
        </template>
      </datalist>
    `;
  }

  static get properties() {
    return {
      availablePokemonList: {
        type: Array,
      },
      gtsData: {
        type: Array,
        value: [],
      },
      filteredEntries: {
        type: Array,
        computed: `_computeFilteredEntries(${[
          'gtsData.length',
          'filters.filterOfferingText',
          'filters.filterSeekingText',
          'filters.seekFilterChecked',
          'filters.dupeFilterChecked',
          'filters.offerFilterChecked',
          'filters.holdFilterChecked',
          'filters.evoFilterChecked',
          'filters.hideTradesOfferingList.length',
          'filters.hideTradesSeekingList.length'].join()
        })`,
      },
      filters: {
        type: Object,
        value : {
          filterOfferingText: "",
          filterSeekingText: "",
          hideTradesOfferingList: [],
          hideTradesSeekingList: []
        },
      },
      itemList: {
        type: Array,
      },
      lookingForPokemon: {
        type: String,
      },
      lookingForPokemonId: {
        type: String,
        value: "",
        computed: '_computeLookingForPokemonId(lookingForPokemon)',
      },
      myListingsCount: {
        type: Number,
        value: 0,
      },
      numMyPokemonRendered: {
        type: Number,
        observer: '_calculateScrollOffset',
      },
      pokemonList: {
        type: Array,
      },
      scrollOffset: {
        type: Number,
      },
      scrollTarget: {
        type: HTMLElement,
      },
      userData: {
        type: Object,
        observer: '_loadGts'
      }
    };
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.$.listings.addEventListener('transaction complete', () => this._loadGts());
  }

  async _queryGts(userId) {
    const res = await fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/gts_query', {
      method: 'POST',
      body: JSON.stringify({ userId })
    });
    return res.json();
  }

  _idFromLabel(label){
    const pokemon = this.availablePokemonList.find(pokemon=>pokemon.label===label);
    if (pokemon) {
      return pokemon.id
    }
  }

  _computeLookingForPokemonId(){
    return this._idFromLabel(this.lookingForPokemon);
  }

  async createListing(e) {
    const target = e.target;
    target.disabled = true;
    console.log('to trade', this.species);
    console.log('looking for', this.lookingForPokemon);
    console.log('held item', this.$.bag.selected);
    // Send to GTS
    const listing = {
      speciesId: this.speciesId,
      lookingForId: this.lookingForPokemonId
    };
    if (this.$.bag.selected) {
      listing.heldItem = this.$.bag.selected
    }
    try {
      const res = await firebase.functions().httpsCallable('gts_upload')(listing)
      // Reset our globals
      this.species = ''
      this.$.bag.reset()
      console.log(res.data)
      this._loadGts();
    } catch (e) {
      this.$['pokemon-listing'].innerText = e
    }
    target.disabled = false;
  }

  async _cancelListing(e) {
    const item = e.model.item;
    e.target.disabled = true;
    try {
      await firebase.functions().httpsCallable('gts_cancel')({
        tradeId: item.id
      })
      // Deleted document
      this._loadGts();
      // Reset our globals
      this.species = ''
      this.$.bag.reset()
    } catch (e) {
      document.getElementById('gts-dialog').open();
      document.getElementById('gts-dialog-text').innerHTML = 'Error canceling listing'
    }
  }

  _getPokemonBadge(badgeId) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png?alt=media`;
  }

  async _authenticate() {
    return new Promise((resolve, reject) => {
      firebase.auth().onAuthStateChanged((user) => {
        if (user) {
          resolve(user);
        } else {
          reject();
        }
      });
    });
  }

  async _loadGts() {
    const user = await this._authenticate();
    const userId = user.uid;

    const querySnapshot = await this._queryGts(userId);

    this.currentBadges = this.userData.currentBadges;
    this.$.bag.update(this.userData)

    if (this.userData.settings && this.userData.settings.pokeindex) {
      this.currentBadges.sort()
    }

    this.set('pokemonList',  this._createPokemonList(this.currentBadges, this.pokemon));
    this.set('itemList',  this._createItemList(this.items));

    this.gtsData = querySnapshot.map(gtsEntry => {
      const lfMatches = Badge.countOfExactSpecies(this.currentBadges, gtsEntry.data.lookingForId);
      const seekMatches = Badge.countOfExactSpecies(this.currentBadges, gtsEntry.data.speciesId);
      let classList = ''
      if (seekMatches === 0) {
        classList += 'newPkmn '
      }
      if (lfMatches > 1) {
        classList += 'dupeMatches '
      }
      return {...gtsEntry, ...{
          id: gtsEntry.id,
          newPkmn: seekMatches === 0,
          dupeMatch: lfMatches > 1,
          mine: gtsEntry.data.user === userId,
          speciesLabel: this._getSpeciesLabel(gtsEntry.data.species, gtsEntry.data.speciesId),
          src: this._getPokemonBadge(gtsEntry.data.speciesId),
          disabled: lfMatches === 0,
          classList: classList,
        }}
    });
  }

  _getSpeciesLabel(species, speciesId) {
    return `${species} ${Badge.toExtraLabel(speciesId)}`.trim();
  }

  _createPokemonList(currentBadges, pokemon){
    return currentBadges.map(id=>({
      id,
      data: pokemon[id],
    }));
  }

  _createItemList(items){
    return  Object.keys(items)
        .filter((key)=>items[key] > 0)
        .map((key)=>({
          key,
          src: this._getItemIcon(key),
        }));
  }

  _selectItem(e){
    const item = e.model.item;
    const element = e.target;
    this.$.bag.querySelectorAll('img').forEach((el) =>
        el.classList.remove('selected'));
    this.heldItem = item.key;
    element.classList.add('selected');
  }

  _getItemIcon(key) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
        `potw-item-${key}.png?alt=media`
  }


  _handleClick(e) {
    const item = e.model.item;
    const element = e.target;
    this.species = item.data.species;
    this.speciesId = item.id;
    this.$.pokemon.querySelectorAll('.selected').forEach(el => {
      el.classList.remove('selected');
    });
    element.classList.add('selected');
  }


  _computeFilteredEntries(){
    if (!this.gtsData.length) {
      return [];
    }
    // disable iron-list weird behavior: https://github.com/PolymerElements/iron-list/issues/460
    const ironList = this.$.listings.querySelector('iron-list');
    if (ironList) {
      ironList._resetScrollPosition = ()=>{};
    }

    return this.gtsData.filter(entry=>this._entryMatchesFilter(entry));
  }


  _calculateScrollOffset(){
    this.scrollOffset = this.$.listings.getBoundingClientRect().top +
        this.scrollTarget.scrollTop;
  }

  _isMyEntry(entry) {
    return entry.mine;
  }

  _entryMatchesFilter(entry){
    if (entry.mine){
      return false;
    }
    if (!entry.speciesLabel.toLowerCase()
        .includes(this.filters.filterOfferingText.toLowerCase())) {
      return false;
    }
    if(!entry.data.lookingFor.toLowerCase()
        .includes(this.filters.filterSeekingText.toLowerCase())) {
      return false;
    }
    if (entry.disabled && this.filters.seekFilterChecked) {
      // Hide Pokemon if you don't have it
      return false;
    }
    if (!entry.dupeMatch && this.filters.dupeFilterChecked) {
      return false;
    }
    if (!entry.newPkmn && this.filters.offerFilterChecked) {
      return false;
    }
    if (!entry.data.heldItem && this.filters.holdFilterChecked) {
      return false;
    }
    if (!entry.data.noteworthy && this.filters.evoFilterChecked) {
      return false;
    }
    if (this.filters.hideTradesOfferingList.includes(entry.data.speciesId)){
      return false;
    }
    if (this.filters.hideTradesSeekingList.includes(entry.data.lookingForId)){
      return false;
    }
    return true;
  }

  _clearFilters() {
    this.filters = {
      filterOfferingText: "",
      filterSeekingText: "",
      offerFilterChecked : false,
      seekFilterChecked : false,
      dupeFilterChecked : false,
      holdFilterChecked : false,
      evoFilterChecked : false,
      hideTradesOfferingList: [],
      hideTradesSeekingList: []
    };
  }

  _createAvailablePokemonList(pokemon) {
    return Object.entries(pokemon).map(([id, data])=>({
      id,
      label: this._getSpeciesLabel(data.species, id),
    }));
  }


  async connectedCallback() {
    super.connectedCallback();

    // Populate the datalist for autocomplete
    this.pokemon = await getPokemonStorage(this.db);
    this.availablePokemonList = this._createAvailablePokemonList(this.pokemon);

    // Add a clear-out feature to GTS dialog
    document.getElementById('gts-dialog-dismiss').onclick = () => {
      document.getElementById('gts-dialog-text').innerHTML = '...'
    }
  }
}

window.customElements.define('global-trade-system', GlobalTradeSystem);
