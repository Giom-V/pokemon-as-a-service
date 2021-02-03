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
import * as Sprite from './sprites.js'
import { BATTLE_TIERS } from './battle-tiers.js'
import { ITEMS } from './items-list.js';

class BattleBox extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        paper-button {
            background-color: red;
            color: white;
            font-size: 10pt;
        }

        paper-button[disabled] {
          background-color: #999;
        }

        .badge {
            margin: 8px;
            cursor: pointer;
            display: inline-block;
        }

        .badge > .selected {
            border: solid 1px #555;
        }

        #leaderboardData td {
          min-width: 150px;
        }

        #leaderboardData thead td {
          font-weight: bold;
        }

        #match-species, #hpbar-species {
          margin-right: 300px;
        }

        #hpbar-species, #hpbar-opponent {
          display: inline-block;
          border: solid 1px #555;
          width: 48px;
          height: 6px;
        }

        #hp-species, #hp-opponent {
          background-color: green;
          height: 6px;
        }

        #match-spoiler {
          font-weight: bold;
        }

        #match-log {
          margin-top: 48px;
          font-size: 10pt;
          font-family: monospace;
          background: #efefef;
          padding-top: 8px;
          padding-left: 8px;
          padding-bottom: 16px;
          width: 400px;
        }

        #results, #card-record {
          display: none;
        }

        :host(.battle-complete) div #pokemon {
          display: none;
        }

        :host(.battle-complete) div #preliminary, :host(.battle-fail) div #preliminary {
          display: none;
        }

        :host(.battle-fail) div #pokemon {
          display: none;
        }

        :host(.battle-complete) div #results, :host(.battle-fail) div #results {
          display: block;
        }

        :host(.battle-complete) div #match-record {
          display: block;
        }

        :host(.battle-fail) div #hpbar-species,
        :host(.battle-fail) div #hpbar-opponent,
        :host(.battle-fail) div #match-species,
        :host(.battle-fail) div #match-opponent,
        :host(.battle-fail) div #match-log,
        :host(.battle-fail) div #match-prize {
          display: none;
        }
      </style>

      <div>

      <div class="card">
        <strong>Notice</strong><br>
        <p>
          The Battle Box uses an old battle engine which has since been replaced
          by the Battle Stadium. The limitations of this original engine have
          caused people to believe the behavior is buggy.
        </p>
        <p>
          The Battle Box has closed. Historical data remains.
          Caterpie matches should restart in the Battle Stadium.
        </p>
      </div>
      <div class="card" id="preliminary">
        <paper-button raised id="my-record">Get my battle history</paper-button>
      </div>

      <div class="card">
        <h1>Leaderboard</h1>
        <div id="leaderboardData">Reading data from server...</div>
        <small>
          Leaderboard data is updated every week. Top Pokémon based on last week of usage only.
        </small>
      </div>

      <div class="card" id="results">
        <h1>Match Results</h1>
        <div id="match-spoiler"></div>
        <div id="match-prize"></div>
        <div id="hpbar-species">
          <div id="hp-species"></div>
        </div>
        <div id="hpbar-opponent">
          <div id="hp-opponent"></div>
        </div>
        <br>
        <img class="badge" id="match-species" />
        <img class="badge" id="match-opponent" />
        <div id="match-log"></div>
        <span id="match-record"></span>
        <paper-button raised id="match-reset">Reset</paper-button>
      </div>

      <div class="card" id="card-record">
        <h2 id="card-record-record"></h2>
        <p id="card-record-list"></p>
      </div>

      </div>
    `;
  }

  updatePokemon(data) {
  }

  getRecord() {
    this.$['my-record'].disabled = true
    firebase.functions().httpsCallable('battle_box_history')({ count: 25 })
      .then(res => {
        this.$['card-record'].style.display = 'block'
        this.$['card-record-record'].innerHTML = res.data.record
        this.$['card-record-list'].innerHTML = res.data.html
      }).catch(err => {
        this.$['card-record'].style.display = 'block'
        this.$['card-record-record'].innerHTML = `Unable to retrieve record`
        this.$['card-record-list'].innerHTML = err
      })
  }

  async loadLeaderboard() {
    const res = await fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/battle_box_leaderboard', {
      method: 'GET',
    })
    const json = await res.json()
    const {topPokemon, topWins, topWinsWeekly, topRatio} = json
    let html = `<table>
      <thead>
        <tr>
          <td>Top Pokémon</td>
          <td>Most Wins Weekly</td>
          <td>Most Wins Total</td>
          <td>Best Ratio</td>
        </tr>
      </thead>
      <tbody>`
    for (let i = 0; i < 5; i++) {
      const percent = Math.floor(topRatio[i].percent * 10000) / 100
      html += `<tr>
        <td>${topPokemon[i]}</td>
        <td>${topWinsWeekly[i].ldap}@ (${topWinsWeekly[i].wins})</td>
        <td>${topWins[i].ldap}@ (${topWins[i].wins})</td>
        <td>${topRatio[i].ldap}@ (${percent}%)</td>
      </tr>`
    }
    html += `</tbody></table>`
    this.$['leaderboardData'].innerHTML = html
  }

  async connectedCallback() {
    super.connectedCallback();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.$['my-record'].onclick = () => {
      this.getRecord()
    }

    this.validPokemon = BATTLE_TIERS.Traditional
    this.loadLeaderboard()
  }
}

window.customElements.define('battle-frontier-box', BattleBox);
