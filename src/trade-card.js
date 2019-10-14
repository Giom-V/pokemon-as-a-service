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

import '@polymer/paper-icon-button/paper-icon-button.js';
import '@polymer/paper-item/paper-item.js';
import '@polymer/paper-listbox/paper-listbox.js';
import '@polymer/paper-menu-button/paper-menu-button.js';

import './shared-styles.js';
import {Badge} from './badge.util';

class TradeCard extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          contain: layout;
          height: 280px;
          width: 280px;
        }

        .card {
          display: inline-block;
          margin: 0;
          padding: 0;
          text-align: center;
        }
        
        #card-header {
          display: flex;
          flex-direction: row;
          justify-content: flex-end;
        } 
        
        #card-body {
          padding: 0 16px 16px;
        } 
        
        paper-button {
          background-color: red;
          color: white;
          font-size: 10pt;
        }

        paper-button[disabled] {
          background-color: #999;
        }
        
        paper-item.iron-selected {
          font-weight: normal;
        } 
        
        paper-item:focus:before {
          background: none;
        } 
        
        .newPkmn {
          background-color: orange;
          font-weight: bold;
        }
        
        #pokedex, #noteworthy {
          width: 16px;
          cursor: pointer;
        }
        
        #pokedex {
          filter: grayscale(100%);
        }
        
        #menu-button {
          padding-bottom: 0;
        } 

        #noteworthy {
          filter: hue-rotate(320deg);
        }
      </style>
      <div class="card">
        <div id="card-header">
          <paper-menu-button id="menu-button" no-animations close-on-activate horizontal-align="right">
            <paper-icon-button icon="my-icons:menu" slot="dropdown-trigger"></paper-icon-button>
            <paper-listbox slot="dropdown-content">
              <paper-item on-click="_hideTradesOffering">Hide trades offering [[entry.speciesLabel]]</paper-item>
              <paper-item on-click="_hideTradesSeeking">Hide trades seeking [[entry.data.lookingFor]]</paper-item>
            </paper-listbox>
          </paper-menu-button>
        </div>
        <div id="card-body">
          <img src$="[[entry.src]]"
            alt$="[[entry.data.speciesId]]" title$="[[entry.data.speciesId]]" />
          <br>
          Offering <b>[[entry.speciesLabel]]</b><br>
          Seeking <b>[[entry.data.lookingFor]]</b><br>
          <br>

          <template is="dom-if" if="[[entry.data.heldItem]]">
            Holding <b>[[entry.data.heldItem]]</b><br>
          </template>

          <paper-button disabled$="[[entry.disabled]]" class$="[[entry.classList]]" on-click="_makeTrade" raised> Trade </paper-button>

          <template is="dom-if" if="[[entry.data.noteworthy]]">
            <img 
                id="noteworthy" 
                on-click="_openEvolutionDialog"
                src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-icon-gts.png?alt=media"/>
          </template>

          <img 
              id="pokedex" 
              on-click="_openPokedexDialog"
              src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-dex-kanto.png?alt=media"/>
        </div>
      </div>
    `;

  }

  static get properties() {
    return {
      currentBadges: {
        type: Array
      },
      entry: {
        type: Object
      },
      filters: {
        type: Object
      },
    };
  }

  ready() {
    super.ready();
  }

  _hideTradesOffering() {
    this.push('filters.hideTradesOfferingList', this.entry.data.speciesId);
  }

  _hideTradesSeeking(){
    this.push('filters.hideTradesSeekingList', this.entry.data.lookingForId);
  }

  // Show how trade entry relates to your current party
  _openPokedexDialog() {
    const speciesCount = Badge.countOfExactSpecies(this.currentBadges, this.entry.data.speciesId);
    const offerCount = Badge.countOfExactSpecies(this.currentBadges, this.entry.data.lookingForId);
    document.getElementById('gts-stats').open();
    document.getElementById('gts-stats-text').innerHTML =
        `You have ${speciesCount} <strong>${this.entry.data.species}</strong>.<br>` +
        `You have ${offerCount} <strong>${this.entry.data.lookingFor}</strong>.`
  }

  // Show how this trade will be useful
  _openEvolutionDialog(){
    document.getElementById('gts-stats').open();
    document.getElementById('gts-stats-text').innerHTML =
        `This Pokemon will evolve into <b>${this.entry.data.noteworthy}</b> when you receive it.`;
  }


  async _makeTrade(){
    this.entry.disabled = true;
    await this._makeTransaction(this.entry.id);
    this.entry.disabled = false;
  }

  _getPokemonBadge(badgeId) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png?alt=media`;
  }

  async _makeTransaction(tradeId) {
    const trade = this.entry.data;
    console.log("Going to trade away your", trade.lookingForId)
    const set = Badge.setOfSpecies(this.currentBadges, trade.lookingForId)
    if (set.length > 0) {
      document.getElementById('gts-disambiguation-dialog').open()
      document.getElementById('gts-disambiguation-title').innerText = 'Choose a Pokemon'
      document.getElementById('gts-disambiguation-text').innerHTML = 'Click a Pokemon to finalize trade.<br>'
      set.forEach(badgeId => {
        const disambiguationImage = document.createElement("img")
        disambiguationImage.dataset.badgeId = badgeId
        disambiguationImage.src = this._getPokemonBadge(badgeId)
        disambiguationImage.style.cursor = "pointer"
        disambiguationImage.style.marginRight = "24px"
        disambiguationImage.onclick = (event) => {
          document.getElementById('gts-disambiguation-text').innerHTML = 'Sending Pokemon...'
          const tradeSpeciesId = event.currentTarget.dataset.badgeId
          if (!tradeSpeciesId) {
            alert('This should never happen.')
            return;
          }
          this._completeTransaction(tradeId, tradeSpeciesId)
        }
        document.getElementById('gts-disambiguation-text').appendChild(disambiguationImage)
      })
      return;
    }
    await this._completeTransaction(tradeId)
  }

  async _completeTransaction(tradeId, tradeSpeciesId) {
    document.getElementById('gts-disambiguation-dialog').close()
    try {
      document.getElementById('gts-dialog').open();
      document.getElementById('gts-dialog-text').innerText = 'Making trade...'
      const res = await firebase.functions().httpsCallable('gts_trade')({
        tradeId,
        tradeSpeciesId
      });
      // Show this in a dialog
      document.getElementById('gts-dialog-text').innerHTML = res.data.html;
      this.dispatchEvent(new CustomEvent('transaction complete', {
        bubbles: true,
        composed: true
      }));
    } catch (e) {
      document.getElementById('gts-dialog').open();
      document.getElementById('gts-dialog-text').innerHTML = e;
    }
  }
}

window.customElements.define('trade-card', TradeCard);
