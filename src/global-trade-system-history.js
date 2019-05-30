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
        <ul id="tradeList">
        </ul>
      </div>
    `;
  }

  getPokemonId(pokeName) {
    return this.db.collection('badges').where('species', '==', pokeName).get().then(snapshot => {
      if (snapshot.docs.length) {
        return snapshot.docs[0].id
      } else {
        return null;
      }
    })
  }

  loadTrades() {
    firebase.functions().httpsCallable('gts_history')()
      .then(res => {
        const {entriesCreated, entriesCompleted} = res.data
        let html = '<b>My created trades</b><br>'
        if (!entriesCreated.length) {
          html += 'No trades found.<br>Try using the GTS to initiate trades!<br>'
        }
        entriesCreated.forEach(entry => {
          const {species, lookingFor, timestampInitiated} = entry
          let date
          if (timestampInitiated._seconds) {
            date = new Date(timestampInitiated._seconds * 1000).toDateString()
          } else {
            date = new Date(timestampInitiated).toDateString()
          }
          html += `<li>Traded <b>${species}</b> for <b>${lookingFor}</b> on ${date}</li>`
        })

        html += '<br><br><b>My completed trades</b><br>'
        if (!entriesCompleted.length) {
          html += `No trades found.<br>Try searching the GTS for new trades!<br>`
        }
        entriesCompleted.forEach(entry => {
          const {species, lookingFor, timestampCompleted} = entry;
          let date
          if (timestampCompleted._seconds) {
            date = new Date(timestampCompleted._seconds * 1000).toDateString()
          } else {
            date = new Date(timestampCompleted).toDateString()
          }
          html += `<li>Traded <b>${lookingFor}</b> for <b>${species}</b> on ${date}</li>`
        })
        this.$.tradeList.innerHTML += html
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
