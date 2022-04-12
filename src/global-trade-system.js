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
import '@polymer/paper-dialog/paper-dialog.js';
import '@polymer/paper-listbox/paper-listbox.js';
import '@polymer/paper-item/paper-item.js';
import './collapsible-card'

import './shared-styles.js';
import * as Sprite from './shared/sprites.js';
import './trade-card.js';
import * as Pkmn from './shared/pokemon'
import { ITEMS } from './shared/items-list'
/**
 * IMPORTANT:
 *   When applying a new install of CEL,
 *   remove the first line from the compiled
 *   CelParser.js. This ensures Myna is loaded
 *   through browser window rather than trying
 *   to find in Node Modules
 */
import {CelSpec, TextFormatter} from 'cel-spec-js'
import { TeamsBadge, MATCH_GTS, Potw } from './shared/badge2';
import { pokemonForms } from './shared/pokemon/types';
import { getAllPokemon } from './shared/badge-inflate';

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
        
        /* Need fixed height and width to help with height calculations */
        .pokemon-badge {
            height: 40px;
            width: 40px;
        } 

        .selected {
          border: solid 1px #555;
        }

        #pokemon-listing {
          font-size: 10pt;
        }

        input {
          background: var(--input-bg);
        }

        input#filter-seeking, input#filter-offering {
          margin-left: 44px;
        }

        paper-toggle-button {
          display: inline-block;
          margin-left: 16px;
          margin-right: 4px;
          --paper-toggle-button-label-color: var(--paper-toggle-color);
        }

        span.loading {
          display: block;
          text-align: center;
          font-size: 14pt;
        }

        #cel-filter input {
          width: 95%;
          padding-top: 4px;
          padding-bottom: 4px;
          padding-left: 8px;
          color: #333;
        }

        span.collapse {
          font-size: 10pt;
          font-family: monospace;
          margin-left: 24px;
          cursor: pointer;
          float: right;
        }

        #gts-history {
          display: none;
        }
      </style>

      <paper-tabs id="trade-category" selected="0">
        <paper-tab data-key="gts">GTS</paper-tab>
        <!--<paper-tab data-key="wt">Wonder Trade</paper-tab>-->
        <paper-tab data-key="p2p">Private Trade</paper-tab>
      </paper-tabs>
      <div id="card-gts">
        <div class="card">
          The <b>Global Trade System</b> allows you to trade your Pokémon with trainers all around the world.
          Each trainer can list several of their Pokémon in the GTS at a time. They can then specify which
          Pokémon that they would like in return. If two trainers find a match, your Pokémon are traded!
        </div>

        <collapsible-card id="my-listing" hidden$="[[!myListingsCount]]">
          <h2>
            Your current entries in the GTS
          </h2>
          <template is="dom-repeat" items="[[gtsData]]" filter="_isMyEntry"
              rendered-item-count="{{myListingsCount}}">
            <img class="pokemon-badge" title="[[item.legacySpeciesId]]" src="[[item.src]]" /><br>
            Looking for a <b>[[item.lookingFor]]</b><br>

            <template is="dom-if" if="[[item.heldItem]]">
              Holding <b>[[item.heldItem]]</b><br>
            </template>

            <template is="dom-if" if="[[item.lookingForItem]]">
              Seeking <b>[[item.lookingForItem]]</b><br>
            </template>

            <template is="dom-if" if="[[item.noteworthy]]">
              This Pokémon will evolve into <b>[[item.noteworthy]]</b>
              when someone receives it.
              <br>
            </template>

            <br>
            <paper-button on-click="_cancelListing">Cancel</paper-button>
            <br><br>
          </template>
        </collapsible-card>

        <collapsible-card>
          <paper-button raised on-click="showHistory" id="btn-history">Query trade history</paper-button>
          <div id="gts-history">
            <h2>My Trades</h2>
            <b>My Created Trades</b>
            <ul>
              <template is="dom-repeat" items="{{historyTradesCreated}}">
                <li>
                  My <b>{{item.species}}</b> for <b>{{item.lookingFor}}</b>
                  on {{item.date}}
                </li>
              </template>
            </ul>

            <b>My Completed Trades</b>
            <ul>
              <template is="dom-repeat" items="{{historyTradesCompleted}}">
                <li>
                  A <b>{{item.species}}</b> for my <b>{{item.lookingFor}}</b>
                  on {{item.date}}
                </li>
              </template>
            </ul>
          </div>
        </collapsible-card>

        <collapsible-card>
          <h1>Notice:</h1>
          <p>
            Trades are no longer supported in the old UI. This older UI only
            supports a legacy badge format which results in matching errors
            when trying to conduct valid trades.
          </p>
          <p>
            If you want to continue to trade, please use
            <a href="https://pokemon-of-the-week.firebaseapp.com/multiplayer/gts">
              the current website
            </a>. Thank you.
          </p>
        </collapsible-card>

        <collapsible-card style="display:none">
          <p><b>Add one of your Pokémon below</b></p>
          <pokemon-picker id="pokemon"></pokemon-picker>
          <div>
            Optionally include an item in your trade.
            Some items cause Pokémon to evolve!<br>
            <item-picker id="bag"></item-picker>
          </div>
          Select the Pokémon you want in return.<br>

          <pokemon-datalist id="lookingforpokemon" filter="base"></pokemon-datalist>
          <input id="lookingforpokemonform" placeholder="Optional form" type="search" list="formlist" />
          <input id="lookingforpokemonvar" placeholder="Optional variant" type="search" list="varlist" />
          <input id="lookingforpokemongender" placeholder="Optional gender" type="search" list="genderlist" />
          <paper-toggle-button id="lookingforpokemonshiny">Shiny</paper-toggle-button>

          <datalist id="formlist">
            <template is="dom-repeat" items="[[availablePokemonFormList]]">
              <option value$="[[item]]">[[item]]</option>
            </template>
          </datalist>

          <datalist id="varlist">
            <option value="">Any</option>
            <option value="0">var0</option>
            <option value="1">var1</option>
            <option value="2">var2</option>
            <option value="3">var3</option>
          </datalist>

          <datalist id="genderlist">
            <option value="">Any</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </datalist>
          <br>

          <span class="error" hidden$="[[lookingForPokemonId]]">Pokémon cannot be found</span>
          <br>
          Optionally request an item in return
          <item-datalist id="lookingforitem"></item-datalist>
          <br>
          <span id="pokemon-listing" hidden$="[[!lookingForPokemonId]]">
            Trade <b>[[species]]</b> for <b>[[lookingForPokemon]]</b>
          </span><br>
          <template is="dom-if" if="[[lookingForPokemonId]]">
            <paper-button raised id="btn-push" on-click="createListing">Create listing</paper-button>
          </template>
        </collapsible-card>

        <strong>Filter</strong>
        <div id="legacy-filters">
          <input value="{{filters.filterOfferingText::input}}" placeholder="Trades offering..." type="search" list="available-pokemon"/>
          <input value="{{filters.filterSeekingText::input}}" placeholder="Trades seeking..." type="search" list="available-pokemon"/>
          <input value="{{filters.filterRegex::input}}" placeholder="Trade strings (Regex)" type="search"/>
          <br>
          <paper-toggle-button checked="{{filters.seekFilterChecked}}">Seeking Pkmn you have</paper-toggle-button>
          <paper-toggle-button checked="{{filters.dupeFilterChecked}}">Seeking Pkmn you have many of</paper-toggle-button>
          <paper-toggle-button checked="{{filters.offerFilterChecked}}">Offering Pkmn you don't have</paper-toggle-button>
          <paper-toggle-button checked="{{filters.holdFilterChecked}}">Holding an item</paper-toggle-button>
          <paper-toggle-button checked="{{filters.evoFilterChecked}}">Evolve via trade</paper-toggle-button>
          <paper-button on-click="_clearFilters">Clear filters</paper-button>
        </div>
        <div id="cel-filter">
          <input value="{{celFilter::input}}" placeholder="Search using Common Expression Language" type="search" />
          <span id="cel-filter-ctx"></span>
          <button id="cel-help">Help</button>
        </div>
        <span id="results-count">[[_formatNumber(filteredEntries.length)]] results found</span>

        <br>
        <div id="listings" class="listings">
          <paper-button raised on-tap="loadListings">Get all GTS Entries</paper-button>
          <br>
          <template is="dom-if" if="[[!gtsData.length]]">
            <span id="listing-loading" class="loading">Press button to load...</span>
          </template>
          <iron-list items="[[filteredEntries]]" grid>
              <template>
                <trade-card entry="[[item]]" current-badges="[[currentBadges]]" items="[[items]]"></trade-card>
              </template>
          </iron-list>
        </div>

        <span id="results-count-cel">[[_formatNumber(filteredEntries2.length)]] results found</span>
        <div id="listings-cel" class="listings">
          <template is="dom-if" if="[[!gtsData.length]]">
            <span id="listing-loading" class="loading">Loading data from server...</span>
          </template>
          <iron-list items="[[filteredEntries2]]" grid>
              <template>
                <trade-card entry="[[item]]" current-badges="[[currentBadges]]" items="[[items]]"></trade-card>
              </template>
          </iron-list>
        </div>
      </div>
      <div id="card-wt">
        <div class="card">
          The <b>Wonder Trade</b> system allows you to send a Pokémon to the
          cloud. You get one back. Where do they come from??
        </div>
      </div>
      <div id="card-p2p">
        <div class="card">
          The <b>Private Trade</b> system allows you to create a trade room
          URL that you can share with a friend. Then you will be able to
          create and complete trades with each other.
        </div>
        <br>
        <paper-button raised on-click="newTradeRoom" id="btn-traderoom">Create Private Trade Room</paper-button>
      </div>
      
      <paper-dialog id="trade-card-menu-dialog" modal>
        <paper-listbox>
          <paper-item on-click="_hideTradesOffering">
            Hide trades offering [[tradeCardDialogInfo.offeringLabel]]
          </paper-item>
          <paper-item on-click="_hideTradesSeeking">
            Hide trades seeking [[tradeCardDialogInfo.seekingLabel]]
          </paper-item>
        </paper-listbox>
        <paper-button dialog-dismiss>Nevermind</paper-button>
      </paper-dialog>
    `;
  }

  static get properties() {
    return {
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
          'filters.filterRegex',
          'filters.seekFilterChecked',
          'filters.dupeFilterChecked',
          'filters.offerFilterChecked',
          'filters.holdFilterChecked',
          'filters.evoFilterChecked',
          'filters.hideTradesOfferingList.length',
          'filters.hideTradesSeekingList.length'].join()
        })`,
      },
      filteredEntries2: {
        type: Array,
        value: [],
      },
      filters: {
        type: Object,
        value : {
          filterOfferingText: "",
          filterSeekingText: "",
          filterRegex: "",
          hideTradesOfferingList: [],
          hideTradesSeekingList: []
        },
      },
      lookingForPokemon: {
        type: String,
      },
      lookingForPokemonId: {
        type: String,
      },
      myListingsCount: {
        type: Number,
        value: 0,
      },
      numMyPokemonRendered: {
        type: Number,
      },
      pokemonList: {
        type: Array,
      },
      tradeCardDialogInfo: {
        type: Object,
        value : {
          offeringId: "",
          offeringLabel: "",
          seekingId: "",
          seekingLabel: "",
        },
      },
      scrollOffset: {
        type: Number,
      },
      scrollTarget: {
        type: HTMLElement,
      },
      userData: {
        type: Object,
        // observer: '_loadGts'
      },
      celFilter: {
        type: String,
        observer: '_renderCel'
      }
    };
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.$.listings.addEventListener('transaction complete', () => this._loadGts());
    this.$.listings.addEventListener('open trade card menu dialog',
        (e) => this._openTradeCardDialog(e));

    // Calculate scroll offset when elements above listings update DOM
    // this.$['my-listing'].addEventListener('dom-change', () => this._calculateScrollOffset());
    // this.$.bag.addEventListener('dom-change', () => this._calculateScrollOffset());
    // this.$.pokemon.addEventListener('dom-change', () => this._calculateScrollOffset());
    this.$['cel-help'].onclick = () => {
      document.querySelector('#cel-dialog').open()
    }

    this.$['lookingforpokemon'].custominput = (id, label) => {
      this.lookingForPokemonId = id
      this.lookingForPokemon = label
    }
  }

  loadListings(ev) {
    // Manual button to initiate fetch
    ev.target.disabled = true
    this._loadGts()
  }

  _formatNumber(num) {
    return Number(num).toLocaleString();
  }

  updatePokemon(data) {
    this.currentBadges = getAllPokemon(data);
    this.items = data.items;

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }
    this.$.pokemon.update(data)
    this.$.bag.update(data)
  }

  async _queryGts(userId) {
    try {
      // const res = await fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/gts_query', {
      //   method: 'POST',
      //   body: JSON.stringify({ userId })
      // });
      // return res.json();
      const res = await firebase.functions().httpsCallable('gts_query')()
      return res.data
    } catch (e) {
      return e // String
    }
  }

  _idFromLabel(label){
    return this.lookingForPokemonId
  }

  _computeLookingForPokemonId(){
    return this.lookingForPokemonId
  }

  async createListing(e) {
    const target = e.target;
    target.disabled = true;
    const lookingforitemEl = this.$.lookingforitem
    // Merge all form fields together
    const lookingForPokemon = new TeamsBadge(Potw(this.lookingForPokemonId, {}))
    lookingForPokemon.form = this.$.lookingforpokemonform.value
    lookingForPokemon.gender = this.$.lookingforpokemongender.value
    if (lookingForPokemon.gender === '') {
      lookingForPokemon.gender = undefined
    }
    lookingForPokemon.variant = this.$.lookingforpokemonvar.value
    if (lookingForPokemon.variant === '') {
      lookingForPokemon.variant = undefined
    }
    lookingForPokemon.shiny = this.$.lookingforpokemonshiny.checked
    // Update our variable
    this.lookingForPokemonId = lookingForPokemon.toString()
    console.log('to trade', this.$.pokemon.selected2);
    console.log('looking for', this.lookingForPokemon, this.lookingForPokemonId, lookingforitemEl.value);
    console.log('held item', this.$.bag.selected);
    // Send to GTS
    const listing = {
      speciesId: this.$.pokemon.selected2,
      lookingForId: this.lookingForPokemonId
    };
    if (this.$.bag.selected) {
      listing.heldItem = this.$.bag.selected
    }
    if (lookingforitemEl.value) {
      const label = lookingforitemEl.value
      listing.lookingForItem = label
    }
    try {
      const res = await firebase.functions().httpsCallable('gts_upload')(listing)
      // Reset our globals
      this.$.pokemon.reset()
      this.$.bag.reset()
      console.log(res.data)
      this._loadGts();
      this.$['pokemon-listing'].innerText = ''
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
      e.target.disabled = false;
      // Deleted document
      this._loadGts();
      // Reset our globals
      this.$.pokemon.reset()
      this.$.bag.reset()
    } catch (e) {
      document.getElementById('gts-dialog').open();
      document.getElementById('gts-dialog-text').innerHTML = `Error canceling listing: ${e}`
      e.target.disabled = false;
    }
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

    const querySnapshot = await this._queryGts(userId)
    if (!Array.isArray(querySnapshot)) {
      // Failure to query
      console.log('Failure to query')
      this.$['listings'].querySelector('.loading').innerText =
          `Error querying GTS server: ${querySnapshot}`
      return
    }

    this.currentBadges = getAllPokemon(this.userData)
    this.$.bag.update(this.userData)

    if (this.userData.settings && this.userData.settings.pokeindex) {
      this.currentBadges.sort()
    }

    if (this.userData.settings && this.userData.settings.flagSearch2) {
      if (localStorage['expr']) {
        window.requestAnimationFrame(() => {
          // Wait til after mapping GTS results
          this.celFilter = localStorage['expr']
        })
      }
      this.$['legacy-filters'].style.display = 'none'
      this.$['results-count'].style.display = 'none'
      this.$['listings'].style.display = 'none'
    } else {
      this.$['cel-filter'].style.display = 'none'
      this.$['results-count-cel'].style.display = 'none'
      this.$['listings-cel'].style.display = 'none'
    }

    this.set('pokemonList',  this._createPokemonList(this.currentBadges));
    this.gtsData = querySnapshot.map(gtsEntry => {
      const lfMatches = TeamsBadge.match(gtsEntry.lookingForId, this.currentBadges, MATCH_GTS).count
      const seekMatches = TeamsBadge.match(gtsEntry.legacySpeciesId, this.currentBadges, MATCH_GTS).count
      let classList = ''
      if (seekMatches === 0) {
        classList += 'newPkmn '
      }
      if (lfMatches > 1) {
        classList += 'dupeMatches '
      }
      const heldItemLabel = (gtsEntry.heldItem && ITEMS[gtsEntry.heldItem]) ?
        ITEMS[gtsEntry.heldItem].label : undefined
      const lookingForItemLabel = (gtsEntry.lookingForItem && ITEMS[gtsEntry.lookingForItem]) ?
        ITEMS[gtsEntry.lookingForItem].label : undefined
      // Create tradeCard entry
      return {...gtsEntry, ...{
          id: gtsEntry.id,
          newPkmn: seekMatches === 0,
          dupeMatch: lfMatches > 1,
          mine: gtsEntry.user === userId,
          speciesLabel: new TeamsBadge(gtsEntry.legacySpeciesId).toLabel(),
          src: Sprite.pkmn(gtsEntry.legacySpeciesId),
          disabled: lfMatches === 0,
          classList: classList,
          heldItemLabel,
          lookingForItemLabel,
        }}
    });
  }

  _createPokemonList(currentBadges, pokemon){
    return currentBadges.map(id => ({
      id,
      data: Pkmn.get(id),
    }));
  }

  _openTradeCardDialog(e){
    this.tradeCardDialogInfo = e.detail;
    // move to body, as suggested here: https://github.com/PolymerElements/paper-dialog/issues/152#issuecomment-312139650
    document.body.appendChild(this.$['trade-card-menu-dialog']);
    this.$['trade-card-menu-dialog'].open();
  }

  _hideTradesOffering() {
    this.push('filters.hideTradesOfferingList', this.tradeCardDialogInfo.offeringId);
    this.$['trade-card-menu-dialog'].close();
  }

  _hideTradesSeeking(){
    this.push('filters.hideTradesSeekingList', this.tradeCardDialogInfo.seekingId);
    this.$['trade-card-menu-dialog'].close();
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

  _entryMatchesFilter(entry) {
    if (entry.mine) {
      return false;
    }
    const offering = new TeamsBadge(entry.legacySpeciesId).toLabel()
    if (!offering.toLowerCase()
        .includes(this.filters.filterOfferingText.toLowerCase())) {
      return false;
    }
    const lookingFor = (() => {
      const lf = new TeamsBadge(entry.lookingForId).toLabel()
      if (lf === undefined) {
        return entry.lookingForId
      }
    })()

    if(!lookingFor.toLowerCase()
        .includes(this.filters.filterSeekingText.toLowerCase())) {
      return false;
    }
    if (this.filters.filterRegex) {
      // Non-null
      const filterString = `Offering ${entry.species} Seeking ` +
        `${entry.lookingFor} Holding ${entry.heldItemLabel} ` +
        `Seeking ${entry.lookingForItemLabel} from you!`
      const regex = new RegExp(this.filters.filterRegex)
      if (!regex.test(filterString)) {
        return false
      }
    }
    if (entry.disabled && this.filters.seekFilterChecked) {
      // Hide Pokémon if you don't have it
      return false;
    }
    if (!entry.dupeMatch && this.filters.dupeFilterChecked) {
      return false;
    }
    if (!entry.newPkmn && this.filters.offerFilterChecked) {
      return false;
    }
    if (!entry.heldItem && this.filters.holdFilterChecked) {
      return false;
    }
    if (!entry.noteworthy && this.filters.evoFilterChecked) {
      return false;
    }
    if (this.filters.hideTradesOfferingList.includes(entry.legacySpeciesId)){
      return false;
    }
    if (this.filters.hideTradesSeekingList.includes(entry.lookingForId)){
      return false;
    }
    return true;
  }

  _clearFilters() {
    this.filters = {
      filterOfferingText: "",
      filterSeekingText: "",
      filterRegex: "",
      offerFilterChecked : false,
      seekFilterChecked : false,
      dupeFilterChecked : false,
      holdFilterChecked : false,
      evoFilterChecked : false,
      hideTradesOfferingList: [],
      hideTradesSeekingList: []
    };
  }

  _renderCel() {
    const localExpr = this.celFilter
    this.$['cel-filter-ctx'].innerText = '...'
    setTimeout(() => {
      if (this.celFilter === localExpr) {
        // Debounced
        this.$['cel-filter-ctx'].innerText = '###'
        localStorage['expr'] = this.celFilter
        console.log('render cel')
        try {
          this.__internal_render_cel(this.celFilter)
        } catch (e) {
          // Do not adjust filter if it failed
          console.error(e.message)
          this.$['cel-filter-ctx'].innerText = '?!'
        }
      }
    }, 50)
  }

  __internal_render_cel(expr) {
    if (!expr || !expr.length) expr = 'true'
    const filteredEntries = this.gtsData.filter(entry => {
      const celSpec = new CelSpec()
      // Create CEL-compatible bindings
      const pkmn = Pkmn.get(entry.legacySpeciesId)
      const badge = new TeamsBadge(entry.legacySpeciesId)
      // FIXME Hack for Nidoran X
      const species = pkmn.species.replace(/[♀♂]/g, '')
      const bindings = {
        species: `"${species}"`,
        id: `${badge.id}`,
        shiny: `${badge.shiny}`,
        // FIXME Hack for Unown
        form: `'${badge.form.replace(/[?!]/, '')}'`,
        gender: `'${badge.gender}'`,
        moves: Array.isArray(pkmn.move) ?
          `[${pkmn.move.map(m => `"${m}", `).join('')}]` :
          `["${pkmn.move}"]`,
        tms: `[${pkmn.moveTMs.map(m => `"${m}", `).join('')}]`,
        types: pkmn.type2 ?
          `["${pkmn.type1}", "${pkmn.type2}"]` :
          `["${pkmn.type1}"]`,
        var: `${badge.variant || null}`,
      }
      const ast = celSpec.toAST(expr, {});
      const bindingsAst = (() => {
        if (!bindings) return {}
        const tf = new TextFormatter({}, bindings)
        let res = {}
        for (const [key, entry] of Object.entries(bindings)) {
          const entryAst = celSpec.toAST(`${entry}`)
          const entryCel = tf.format(entryAst)
          res[key] = entryCel
        }
        return res
      })()
      const tf = new TextFormatter({}, bindingsAst)
      const cel = tf.format(ast)
      // console.log(expr, cel)
      if (cel.bool_value) {
        return true
      }
    })
    console.log(`Filtered ${filteredEntries.length} / ${this.gtsData.length}`)
    this.$['cel-filter-ctx'].innerText = ''
    this.set('filteredEntries2', filteredEntries)
  }

  async showHistory() {
    this.$['btn-history'].disabled = true
    const res = await firebase.functions().httpsCallable('gts_history')()
    this.$['gts-history'].style.display = 'block'
    const {tradeData} = res.data

    this.set('historyTradesCreated', [])
    this.set('historyTradesCompleted', [])
    for (const history of tradeData) {
      const {created, completed} = history
      const entriesCreated = Object.values(created)
      const entriesCompleted = Object.values(completed)
      entriesCreated.forEach(entry => {
        const {seeking, offer, timestamp} = entry
        let date
        if (timestamp && timestamp._seconds) {
          date = new Date(timestamp._seconds * 1000).toDateString()
        } else if (timestamp) {
          date = new Date(timestamp).toDateString()
        } else {
          date = "Date unknown"
        }
        const speciesLabel = new TeamsBadge(offer).toLabel()
        const seekingLabel = new TeamsBadge(seeking).toLabel()

        const entryDatum = {
          species: speciesLabel,
          lookingFor: seekingLabel,
          date
        }
        this.push('historyTradesCreated', entryDatum)
      })
      entriesCompleted.forEach(entry => {
        const {seeking, offer, timestamp} = entry
        let date
        if (timestamp && timestamp._seconds) {
          date = new Date(timestamp._seconds * 1000).toDateString()
        } else if (timestamp) {
          date = new Date(timestamp).toDateString()
        } else {
          date = "Date unknown"
        }
        const speciesLabel = new TeamsBadge(offer).toLabel()
        const seekingLabel = new TeamsBadge(seeking).toLabel()

        const entryDatum = {
          species: speciesLabel,
          lookingFor: seekingLabel,
          date
        }
        this.push('historyTradesCompleted', entryDatum)
      })
    }
  }

  async newTradeRoom() {
    this.$['btn-traderoom'].disabled = true
    const res = await firebase.functions().httpsCallable('trade_room_create')()
    const {roomId} = res.data
    // Just redirect
    window.location.href = `/trade?${roomId}`
    this.$['btn-traderoom'].disabled = false
  }

  async connectedCallback() {
    super.connectedCallback();

    // Add a clear-out feature to GTS dialog
    document.getElementById('gts-dialog-dismiss').onclick = () => {
      document.getElementById('gts-dialog-text').innerHTML = '...'
    }

    // Setup Trade Tabs
    this.$['trade-category'].addEventListener('selected-changed', ev => {
      const index = ev.detail.value
      const key = ['gts', /*'wt',*/ 'p2p'][index]
      this.$['card-gts'].style.display = 'none'
      this.$['card-wt'].style.display = 'none'
      this.$['card-p2p'].style.display = 'none'
      this.$[`card-${key}`].style.display = 'block'
    })
    this.$['card-wt'].style.display = 'none'
    this.$['card-p2p'].style.display = 'none'

    this.set('availablePokemonFormList', pokemonForms)
  }
}

window.customElements.define('global-trade-system', GlobalTradeSystem);
