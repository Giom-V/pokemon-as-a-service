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
import { Badge } from './badge.util'

class GlobalTradeSystem extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        #listings > .card {
          display: inline-block;
          text-align: center;
        }

        paper-button {
          background-color: red;
          color: white;
          font-size: 10pt;
        }

        paper-button[disabled] {
          background-color: #999;
        }

        .newPkmn {
          background-color: orange;
          font-weight: bold;
        }

        .error {
          color: red;
          font-size: 10pt;
          display: none;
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

        input.fancy {
          // border: none;
          // border-bottom: solid 1px blue;
        }

        input#filter-seeking, input#filter-offering {
          margin-left: 44px;
        }

        img.pokedex, img.noteworthy {
          width: 16px;
          cursor: pointer;
        }

        img.pokedex {
          filter: grayscale(100%);
        }

        img.noteworthy {
          filter: hue-rotate(320deg);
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

      <div id="my-listing" class="card">
        <h2>Your current entries in the GTS</h2>
        <template is="dom-if" if="{{hasGtsData}}">
            <template is="dom-repeat" items="{{gtsData}}">
              <template is="dom-if" if="{{item.mine}}">
                <img title="[[item.data.speciesId]]" id="img-u-[[item.dataid]]" src="[[item.src]]" /><br>
                Looking for a <b>[[item.data.lookingFor]]</b><br>

                <template is="dom-if" if="{{item.data.heldItem}}">
                  Holding <b>{{item.data.heldItem}}</b><br>
                </template>

                <template is="dom-if" if="{{item.data.noteworthy}}">
                  This Pokemon will evolve into <b>{{item.data.noteworthy}}</b>
                  when someone receives it.
                  <br>
                </template>

                <br>
                <paper-button id="btn-u-[[item.data.id]]" raised>Cancel</paper-button>
                <br><br>
              </template>
            </template>
        </template>
      </div>

      <div id="my-collection" class="card">
        <p><b>Add one of your Pokemon below</b></p>
        <div id="pokemon"></div>
        <div id="bag">
          Include an item in your trade. Some items cause Pokemon to evolve!<br>
        </div>
        <input class="fancy" type="search" id="pokemon-looking-for" list="available-pokemon" />
        <span id="pokemon-looking-for-error" class="error">Pokemon cannot be found</span>
        <br>
        <span id="pokemon-listing"></span><br>
        <paper-button raised id="btn-push">Create listing</paper-button>
      </div>

      <strong>Filter</strong>
      <input id="filter-offering" placeholder="Trades offering..." type="search" />
      <input id="filter-seeking" placeholder="Trades seeking..." type="search" />
      <paper-toggle-button id="seek-filter-toggle">Seeking Pkmn you have</paper-toggle-button>
      <paper-toggle-button id="dupe-filter-toggle">Seeking Pkmn you have many of</paper-toggle-button>
      <paper-toggle-button id="offer-filter-toggle">Offering Pkmn you don't have</paper-toggle-button>
      <paper-toggle-button id="hold-filter-toggle">Holding an item</paper-toggle-button>
      <paper-toggle-button id="evo-filter-toggle">Evolve via trade</paper-toggle-button>
      <paper-toggle-button id="time-sort-toggle" style="display:none">Sort by newest</paper-toggle-button>
      <br>
      <span id="filter-length">...</span>

      <div id="listings">
        <template is="dom-if" if="{{!hasGtsData}}">
          <span class="loading">Loading data from server...</span>
        </template>
        <template is="dom-if" if="{{hasGtsData}}">
          <template is="dom-repeat" items="{{gtsData}}">
          <template is="dom-if" if="{{!item.mine}}">
            <div class="card">
              <img id$="img-[[item.id]]" src$="[[item.src]]"
                alt$="[[item.data.speciesId]]" title$="[[item.data.speciesId]]" />
              <br>

              Offering <b>{{item.data.species}}</b><br>
              Seeking <b>{{item.data.lookingFor}}</b><br>
              <br>

              <template is="dom-if" if="{{item.data.heldItem}}">
                Holding <b>{{item.data.heldItem}}</b><br>
              </template>

              <paper-button id$="btn-[[item.id]]" disabled$="[[item.disabled]]" class$="[[item.classList]]" raised>Trade</paper-button>

              <template is="dom-if" if="{{item.data.noteworthy}}">
                <img class="noteworthy" data-species$="[[item.data.noteworthy]]"
                  src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-icon-gts.png?alt=media"
                  />
              </template>

              <img class="pokedex" data-species$="[[item.data.species]]"
                data-speciesId$="[[item.data.speciesId]]"
                data-offer$="[[item.data.lookingFor]]"
                data-offerId$="[[item.data.lookingForId]]"
                src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-dex-kanto.png?alt=media"
                />
            </div>
          </template>
          </template>
        </template>
      </div>

      <datalist id="available-pokemon"></datalist>
    `;
  }

  async loadGts() {
    this.gtsEntries = {};
    const userId = firebase.auth().currentUser.uid;

    const res = await fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/gts_query', {
      method: 'POST',
      body: JSON.stringify({ userId })
    })
    const querySnapshot = await res.json()
    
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
        src: this.getPokemonBadge(gtsEntry.data.speciesId),
        disabled: lfMatches === 0,
        classList: classList
      }}
    })
    this.hasGtsData = true

    this.$['my-collection'].style.display = 'block'
    this.$['my-listing'].style.display = 'none'
    // this.$['my-listing'].innerHTML = ''
    this.gtsData.forEach(doc => {
      const data = doc.data;
      data.id = doc.id;

      if (data.user === userId) {
        console.log(data.id)
        this.$['my-listing'].style.display = 'block'

        window.requestAnimationFrame(() => {
          const button = this.$['my-listing'].querySelector(`#btn-u-${data.id}`);
          if (button) {
            button.onclick = () => {
              button.disabled = true;
              this.cancelListing(data.id);
            }
          }
        })
      }

      this.gtsEntries[data.id] = data;

      // Add a button listener
      window.requestAnimationFrame(() => {
        for (const id of Object.keys(this.gtsEntries)) {
          if (!this.$.listings.querySelector(`#btn-${id}`)) continue
          this.$.listings.querySelector(`#btn-${id}`).onclick = () => {
            this.$.listings.querySelector(`#btn-${id}`).disabled = true;
            this.makeTransaction(id);
          };
        }
        // Show how trade entry relates to your current party
        this.$.listings.querySelectorAll('.pokedex').forEach(element => {
          element.onclick = () => {
            const {species, offer, speciesid, offerid} = element.dataset;
            let speciesCount = Badge.countOfExactSpecies(this.currentBadges, speciesid)
            let offerCount = Badge.countOfExactSpecies(this.currentBadges, offerid)
            document.getElementById('gts-stats').open();
            document.getElementById('gts-stats-text').innerHTML =
              `You have ${speciesCount} <strong>${species}</strong>.<br>` +
              `You have ${offerCount} <strong>${offer}</strong>.`
          }
        });
        // Show how this trade will be useful
        this.$.listings.querySelectorAll('.noteworthy').forEach(element => {
          element.onclick = () => {
            document.getElementById('gts-stats').open();
            document.getElementById('gts-stats-text').innerHTML =
              `This Pokemon will evolve into <b>${element.dataset.species}</b> when you receive it.`
          }
        });
      });
    })
    setTimeout(() => this.performFilter(), 200);
  }

  async makeTransaction(tradeId) {
    const trade = this.gtsEntries[tradeId]
    console.log("Going to trade away your", trade.lookingForId)
    const set = Badge.setOfSpecies(this.currentBadges, trade.lookingForId)
    if (set.length > 0) {
      document.getElementById('gts-disambiguation-dialog').open()
      document.getElementById('gts-disambiguation-title').innerText = 'Choose a Pokemon'
      document.getElementById('gts-disambiguation-text').innerHTML = 'Click a Pokemon to finalize trade.<br>'
      set.forEach(badgeId => {
        const disambiguationImage = document.createElement("img")
        disambiguationImage.src = this.getPokemonBadge(badgeId)
        disambiguationImage.style.cursor = "pointer"
        disambiguationImage.onclick = () => {
          document.getElementById('gts-disambiguation-text').innerHTML = 'Sending Pokemon...'
          this.completeTransaction(tradeId, badgeId)
        }
        document.getElementById('gts-disambiguation-text').appendChild(disambiguationImage)
      })
      return;
    }
    await this.completeTransaction(tradeId)
  }

  async completeTransaction(tradeId, tradeSpeciesId) {
    document.getElementById('gts-disambiguation-dialog').close()
    try {
      document.getElementById('gts-dialog').open();
      document.getElementById('gts-dialog-text').innerText = 'Making trade...'
      const res = await firebase.functions().httpsCallable('gts_trade')({
        tradeId,
        tradeSpeciesId
      })
      // Show this in a dialog
      document.getElementById('gts-dialog-text').innerHTML = res.data.html
      this.loadGts();
    } catch (e) {
      document.getElementById('gts-dialog').open();
      document.getElementById('gts-dialog-text').innerHTML = e
      setTimeout(() => this.performFilter(), 1000);
    }
  }

  async createListing() {
    this.$['btn-push'].disabled = true;
    console.log('to trade', this.species);
    const pkmn = this.$['pokemon-looking-for'].value;
    let lookingForId;
    // Get the associated lookingForId
    // Is there a better way to do this than a loop?
    this.$['available-pokemon'].querySelectorAll('option').forEach(option => {
      if (option.value.trim() === pkmn.trim()) {
        lookingForId = option.innerText // This is the id
      }
    })
    console.log('looking for', pkmn);
    console.log('held item', this.heldItem)
    // Send to GTS
    const listing = {
      speciesId: this.speciesId,
      lookingForId
    }
    if (this.heldItem) {
      listing.heldItem = this.heldItem
    }
    try {
      const res = await firebase.functions().httpsCallable('gts_upload')(listing)
      // Reset our globals
      this.species = ''
      this.heldItem = ''
      console.log(res.data)
      this.loadGts();
    } catch (e) {
      this.$['pokemon-listing'].innerText = e
    }
    this.$['btn-push'].disabled = false;
  }

  async cancelListing(tradeId) {
    try {
      await firebase.functions().httpsCallable('gts_cancel')({
        tradeId
      })
      // Deleted document
      this.loadGts();
      // Reset our globals
      this.species = ''
      this.heldItem = ''
    } catch (e) {
      document.getElementById('gts-dialog').open();
      document.getElementById('gts-dialog-text').innerHTML = 'Error canceling listing'
    }
  }

  getPokemonId(pokeName) {
    for (const [key, pkmn] of Object.entries(this.pokemon)) {
      if (pkmn.species === pokeName) {
        return Promise.resolve(key)
      }
    }

    console.warn(`${pokeName} is not a valid Pokemon!`)
    return Promise.resolve('null') // Missingno
  }

  getPokemonBadge(badgeId) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png?alt=media`;
  }

  updatePokemon(data) {
    this.currentBadges = data.currentBadges;
    this.items = data.items;

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }
    this.showPokemon(this.currentBadges)
    this.showItems(this.items)
    // this.loadGts()
  }

  showPokemon(badges) {
    this.$['my-collection'].style.display = 'block'
    // my-pokemon.js
    let pokemonList = '';
    for (const badge of badges) {
      pokemonList += `<div class="badge-${badge} badge">` +
        `<img src='https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-pokeball.png?alt=media'/>` +
        `</div>`

      window.requestAnimationFrame(() => {
        const data = this.pokemon[badge]
        const {species} = data;
        const badgeHtml = `<img class="img-badge-${badge}" src="${this.getPokemonBadge(badge)}" alt="${species}" title="${species}" data-id="${badge}" />`;
        this.$.pokemon.querySelectorAll(`.badge-${badge}`).forEach(element => {
          element.innerHTML = badgeHtml;
        });

        window.requestAnimationFrame(() => {
          const me = this;
          this.$.pokemon.querySelectorAll(`.img-badge-${badge}`).forEach(element => {
            element.onclick = () => {
              me.handleClick(element);
            }
          });
        });
      })
    }

    this.$.pokemon.innerHTML = pokemonList;
  }

  showItems(items) {
    this.$['bag'].innerHTML = ''
    for (const [key, value] of Object.entries(items)) {
      if (value > 0) {
        this.$['bag'].innerHTML += `<img src="${this.getItemIcon(key)}" title="${key}" />&emsp;`
      }
    }

    const me = this
    window.requestAnimationFrame(() => {
      this.$['bag'].querySelectorAll('img').forEach(element => {
        element.onclick = () => {
          me.$['bag'].querySelectorAll('img').forEach((el) => {
            el.classList.remove('selected')
          })
          me.heldItem = element.title
          element.classList.add('selected')
        }
      })
    })
  }

  getItemIcon(key) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
      `potw-item-${key}.png?alt=media`
  }

  updateListing() {
    const pkmn = this.$['pokemon-looking-for'].value;
    this.$['pokemon-listing'].innerHTML = `Trade <b>${this.species}</b> for <b>${pkmn}</b>`
  }

  handleClick(element) {
    this.species = element.title;
    this.speciesId = element.dataset.id;
    this.$.pokemon.querySelectorAll('.selected').forEach(el => {
      el.classList.remove('selected');
    });
    element.classList.add('selected');
    this.updateListing();
  }

  performFilter() {
    const offerFilter = this.$['filter-offering'].value.toLowerCase()
    const seekFilter = this.$['filter-seeking'].value.toLowerCase()
    // Perform filter
    const cardList = this.$.listings.querySelectorAll('.card')
    let resultSize = cardList.length
    cardList.forEach(card => {
      let hide = false
      card.style.display = 'inline-block'

      if (card.innerText.toLowerCase().includes(`offering ${offerFilter}`) &&
          card.innerText.toLowerCase().includes(`seeking ${seekFilter}`)) {
      } else {
        hide = true
      }
      const button = card.querySelector('paper-button')
      if (this.$['seek-filter-toggle'].checked && button.disabled) {
        // Hide Pokemon if you don't have it
        hide = true
      }
      if (this.$['dupe-filter-toggle'].checked && !button.classList.contains('dupeMatches')) {
        hide = true
      }
      if (this.$['offer-filter-toggle'].checked && !button.classList.contains('newPkmn')) {
        hide = true
      }
      if (this.$['hold-filter-toggle'].checked &&
        !card.innerText.toLowerCase().includes(`holding`)) {
          hide = true
      }
      if (this.$['evo-filter-toggle'].checked && !card.querySelector('.noteworthy')) {
        hide = true
      }
      if (hide) {
        card.style.display = 'none'
        resultSize--
      }
    })

    this.$['filter-length'].innerText = `${resultSize} results found`
  }

  async readEveryEntry() {
    const collection = await this.db.collection('badges').get()
    collection.docs.forEach(doc => {
      const {pokedex, species, type1, type2} = doc.data();
      this.pokemon[doc.id] = {
        pokedex,
        type1,
        type2,
        species
      }
    })
    console.log('Processed the world of Pokemon')
    if (!window.localStorageDisabled) {
      localStorage.pokemon = JSON.stringify(this.pokemon)
    }
  }

  populateAutocomplete(pokemonMap) {
    let html = ''
    for (const [id, value] of Object.entries(pokemonMap)) {
      const {species} = value;
      html += `<option value="${`${species} ${Badge.toExtraLabel(id)}`.trim()}">${id}</option>\n`
    }
    this.$['available-pokemon'].innerHTML = html
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        this.loadGts();
      } else {
        // Don't do anything.
      }
    });

    this.hasGtsData = false
  }

  async connectedCallback() {
    super.connectedCallback();

    // Populate the datalist for autocomplete
    const dbCache = new Date().getTime() - 1000 * 60 * 60 * 24 * 7 // 1 week
    if (!window.localStorageDisabled) {
      if (!localStorage.pokemon || new Date(parseInt(localStorage.dbCache)) < dbCache) {
        localStorage.pokemon = '{}'
        localStorage.dbCache = new Date().getTime()
        await this.readEveryEntry()
      }
      this.pokemon = JSON.parse(localStorage.pokemon)
      this.populateAutocomplete(this.pokemon)
    } else {
      const snapshot = await this.db.collection('badges').get()
      if (!snapshot.empty) {
        this.pokemon = snapshot.docs.map(doc => doc.data())
        this.populateAutocomplete(this.pokemon)
      }
    }

    this.$['pokemon-looking-for'].oninput = () => {
      const pkmn = this.$['pokemon-looking-for'].value;
      this.$['pokemon-looking-for-error'].style.display = 'block';
      this.$['btn-push'].disabled = 'true';

      for (const [key, value] of Object.entries(this.pokemon)) {
        if (`${value.species} ${Badge.toExtraLabel(key)}`.trim() === pkmn) {
          this.$['pokemon-looking-for-error'].style.display = 'none';
          this.$['btn-push'].attributes.removeNamedItem('disabled')
          this.updateListing();
        }
      }
    }

    this.$['btn-push'].onclick = () => {
      this.createListing()
    }

    this.$['filter-offering'].oninput = () => {
      this.performFilter()
    }

    this.$['filter-seeking'].oninput = () => {
      this.performFilter()
    }

    this.$['offer-filter-toggle'].onclick = () => {
      this.performFilter();
    }

    this.$['seek-filter-toggle'].onclick = () => {
      this.performFilter();
    }
    
    this.$['dupe-filter-toggle'].onclick = () => {
      this.performFilter();
    }

    this.$['hold-filter-toggle'].onclick = () => {
      this.performFilter();
    }

    this.$['evo-filter-toggle'].onclick = () => {
      this.performFilter();
    }
    
    this.$['time-sort-toggle'].onclick = () => {
      this.performFilter();
    }

    // Add a clear-out feature to GTS dialog
    document.getElementById('gts-dialog-dismiss').onclick = () => {
      document.getElementById('gts-dialog-text').innerHTML = '...'
    }
  }
}

window.customElements.define('global-trade-system', GlobalTradeSystem);
