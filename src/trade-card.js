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
import {Badge} from './badge';
import {ITEMS} from './items-list.js';
import * as Sprite from './sprites'

const BG_COLOR = [
  'url("https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/bgvar0.png?alt=media")',
  'url("https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/bgvar1.png?alt=media")',
  'url("https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/bgvar2.png?alt=media")',
]

class TradeCard extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          contain: strict; /* added to improve performance. Forces content to stay inside box */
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
          <paper-icon-button icon="my-icons:menu" on-click="_openMenuDialog">
          </paper-icon-button>
        </div>
        <div id="card-body">
          <img src$="[[entry.src]]"
            alt$="[[entry.speciesId]]" title$="[[entry.speciesId]]" />
          <br>
          Offering <b>[[entry.species]]</b><br>
          Seeking <b>[[entry.lookingFor]]</b><br>
          <br>

          <template is="dom-if" if="[[entry.heldItem]]">
            Holding <b>[[entry.heldItemLabel]]</b><br>
          </template>

          <template is="dom-if" if="[[entry.lookingForItem]]">
            <i>Seeking <b>[[entry.lookingForItemLabel]]</b> from you!</i><br>
          </template>

          <paper-button disabled$="[[entry.disabled]]" class$="[[entry.classList]]" on-click="_makeTrade" raised>
            Trade
          </paper-button>

          <template is="dom-if" if="[[entry.noteworthy]]">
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
    };
  }

  ready() {
    super.ready();
  }

  _openMenuDialog() {
    this.dispatchEvent(new CustomEvent('open trade card menu dialog', {
      bubbles: true,
      composed: true,
      detail: {
        offeringId: this.entry.speciesId,
        offeringLabel: Badge.toLabel(this.entry.speciesId),
        seekingId: this.entry.lookingForId,
        seekingLabel: Badge.toLabel(this.entry.lookingForId),
        lookingForItemId: this.entry.lookingForItem,
        lookingForItemlabel: ITEMS[this.entry.lookingForItem].label,
      }
    }));
  }

  // Show how trade entry relates to your current party
  _openPokedexDialog() {
    const speciesCount = Badge.countOfExactSpecies(this.currentBadges, this.entry.speciesId);
    const offerCount = Badge.countOfExactSpecies(this.currentBadges, this.entry.lookingForId);
    document.getElementById('gts-stats').open();
    document.getElementById('gts-stats-text').innerHTML =
        `You have ${speciesCount.toLocaleString()} <strong>${this.entry.species}</strong>.<br>` +
        `You have ${offerCount.toLocaleString()} <strong>${this.entry.lookingFor}</strong>.`
  }

  // Show how this trade will be useful
  _openEvolutionDialog(){
    document.getElementById('gts-stats').open();
    document.getElementById('gts-stats-text').innerHTML =
        `This Pokémon will evolve into <b>${this.entry.noteworthy}</b> when you receive it.`;
  }


  async _makeTrade(){
    this.entry.disabled = true;
    await this._makeTransaction(this.entry.id);
    this.entry.disabled = false;
  }

  async _makeTransaction(tradeId) {
    const trade = this.entry;
    console.log("Going to trade away your", trade)
    const set = Badge.setOfExactSpecies(this.currentBadges, trade.lookingForId)
    if (set.length > 0) {
      document.getElementById('gts-disambiguation-dialog').open()
      document.getElementById('gts-disambiguation-title').innerText = 'Choose a Pokémon'
      document.getElementById('gts-disambiguation-text').innerHTML = 'Click a Pokémon to finalize trade.<br>'
      set.forEach(badgeId => {
        const disambiguationImage = document.createElement("img")
        disambiguationImage.dataset.badgeId = badgeId
        disambiguationImage.src = Sprite.pkmn(badgeId)
        disambiguationImage.title = badgeId
        disambiguationImage.style.cursor = "pointer"
        disambiguationImage.style.marginRight = "24px"
        const variant = Badge.toBadge(badgeId).variant
        if (variant !== undefined) {
          disambiguationImage.style.background = BG_COLOR[variant]
        } else {
          disambiguationImage.style.background = 'none'
        }
        disambiguationImage.onclick = (event) => {
          document.getElementById('gts-disambiguation-text').innerHTML = 'Sending Pokémon...'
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
