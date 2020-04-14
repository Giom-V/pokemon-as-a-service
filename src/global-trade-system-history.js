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
import * as Pkmn from './pokemon'

class GlobalTradeSystemHistory extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }
      </style>

      <div class="card">
        The <b>Global Trade System</b> allows you to trade your Pokemon with trainers all around the world.
        Each trainer can list one of their Pokemon in the GTS at a time. They can then specify which
        Pokemon that they would like in return. If two trainers find a match, your Pokemon are traded!
      </div>

      <div class="card">
        <h2>My Trades</h2>
        <b>My Created Trades</b>
        <ul>
          <template is="dom-repeat" items="{{tradesCreated}}">
            <li>
              My <b>{{item.species}}</b> for <b>{{item.lookingFor}}</b>
              on {{item.date}}
            </li>
          </template>
        </ul>

        <b>My Completed Trades</b>
        <ul>
          <template is="dom-repeat" items="{{tradesCompleted}}">
            <li>
              A <b>{{item.species}}</b> for my <b>{{item.lookingFor}}</b>
              on {{item.date}}
            </li>
          </template>
        </ul>
      </div>
    `;
  }

  async loadTrades() {
    const res = await firebase.functions().httpsCallable('gts_history')()
    const {entriesCreated, entriesCompleted} = res.data
    this.tradesCreated = entriesCreated.map(entry => {
      const {species, lookingFor, speciesId, lookingForId, timestampInitiated} = entry
      let date
      if (timestampInitiated && timestampInitiated._seconds) {
        date = new Date(timestampInitiated._seconds * 1000).toDateString()
      } else if (timestampInitiated) {
        date = new Date(timestampInitiated).toDateString()
      } else {
        date = "Date unknown"
      }
      if (species === undefined && speciesId === undefined) {
        console.error('Broken trade', entry)
        return
      }
      const speciesLabel = species ? species : Pkmn.get(speciesId).species
      const seekingLabel = lookingFor ? lookingFor : Pkmn.get(lookingForId).species

      return {
        species: speciesLabel,
        lookingFor: seekingLabel,
        date
      }
    })

    this.tradesCompleted = entriesCompleted.map(entry => {
      const {species, lookingFor, speciesId, lookingForId, timestampCompleted} = entry;
      let date
      if (timestampCompleted && timestampCompleted._seconds) {
        date = new Date(timestampCompleted._seconds * 1000).toDateString()
      } else if (timestampCompleted) {
        date = new Date(timestampCompleted).toDateString()
      } else {
        date = "Date unknown"
      }
      if (species === undefined && speciesId === undefined) {
        console.error('Broken trade', entry)
        return
      }
      const speciesLabel = species ? species : Pkmn.get(speciesId).species
      const seekingLabel = lookingFor ? lookingFor : Pkmn.get(lookingForId).species
      return {
        species: speciesLabel,
        lookingFor: seekingLabel,
        date
      }
    })
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        this.loadTrades();
      } else {
        // Don't do anything.
      }
    });
  }
}

window.customElements.define('global-trade-system-history', GlobalTradeSystemHistory);
