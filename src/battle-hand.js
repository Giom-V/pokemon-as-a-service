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
          The Battle Box is being deprecated and will be removed on
          <strong>June 17</strong>.
        </p>
        <p>
          Historical data will remain. Caterpie matches should be wrapped up or
          restart in the Battle Stadium.
        </p>
      </div>
      <div class="card" id="preliminary">
        <h1>Battle Box</h1>
        <p>
            The Battle Box is a fast-paced battle between you and a random trainer. Select a Pokemon
            below. They will be sent to the box to battle. If your Pokemon wins, you will get a prize!
        </p>
        <p>
            When your Pokemon is sent to the box, it will start performing moves as fast as it can to
            deplete the opponent's hit points. It will only use one move, based on the Pokemon's primary type.
            Whichever Pokemon doesn't faint is declared the victor! After 20 turns, the match will be
            declared a draw. This can happen.
        </p>
        <p>
            Note: Not every Pokemon is able to compete. See the Ban List below.
        </p>

        <pokemon-picker id="pokemon"></pokemon-picker>
        <paper-button raised id="start-battle">Battle</paper-button>
        <h1>Ban List</h1>
        <p>
            The following Pokemon are ineligible to compete:
            <ul>
                <li>Any Pokemon that has an evolution in its debut generation</li>
                <li>Baby Pokemon</li>
                <li>Mewtwo</li>
            </ul>

            This list may be expanded in the future in order to ensure a competitive battling environment.
        </p>
        <paper-button raised id="my-record">Get my battle history</paper-button>
      </div>

      <div class="card">
        <h1>Leaderboard</h1>
        <div id="leaderboardData">Reading data from server...</div>
        <small>
          Leaderboard data is updated every week. Top Pokemon based on last week of usage only.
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
    this.currentBadges = data.currentBadges;
    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }
    this.$.pokemon.update(data)
    this.$.pokemon.useFilter(this.validPokemon)
    this.$['match-reset'].style.display = 'inline-flex'
    this.loadLeaderboard()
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

  performBattle() {
    if (!this.$.pokemon.selected) return

    this.$['start-battle'].disabled = true
    this.$['start-battle'].innerText = 'Sending...'
    console.log(`Sending ${this.$.pokemon.selected}`)
    firebase.functions().httpsCallable('battle_box')({
      species: this.$.pokemon.selected
    })
    .then(res => {
      this.classList.add('battle-complete')
      this.$['start-battle'].innerText = 'Results Below'

      if (res.data.match.matchResult === 1) {
        this.$['match-spoiler'].innerText = 'You were victorious!'
      } else if (res.data.match.matchResult === 2) {
        this.$['match-spoiler'].innerText = 'You whited out!'
      } else {
        // 3
        this.$['match-spoiler'].innerText = 'You and the other trainer run out of time!'
      }

      if (res.data.prize) {
        const label = ITEMS[res.data.prize].label
        this.$['match-prize'].innerHTML = `You received a <strong>${label}</strong> as a prize.`
      } else {
        this.$['match-prize'].innerHTML = ''
      }

      this.$['hp-species'].style.width = `${Math.max(res.data.match.trainerHp, 0) * 48}px`
      if (res.data.match.trainerHp < 0.25) {
        this.$['hp-species'].style.backgroundColor = 'red'
      } else if (res.data.match.trainerHp < 0.5) {
        this.$['hp-species'].style.backgroundColor = 'orange'
      }
      this.$['hp-opponent'].style.width = `${Math.max(res.data.match.targetHp, 0) * 48}px`
      if (res.data.match.targetHp < 0.25) {
        this.$['hp-opponent'].style.backgroundColor = 'red'
      } else if (res.data.match.targetHp < 0.5) {
        this.$['hp-opponent'].style.backgroundColor = 'orange'
      }

      this.$['match-species'].src = Sprite.pkmn(res.data.species)
      this.$['match-opponent'].src = Sprite.pkmn(res.data.opponent)
      this.$['match-log'].innerText = res.data.match.matchLog
      this.$['match-record'].innerText = res.data.record
      console.log(res.data)
      this.$['start-battle'].disabled = false
    }).catch(err => {
      this.classList.remove('battle-complete')
      this.classList.add('battle-fail')
      this.$['start-battle'].innerText = 'Error'
      this.$['match-spoiler'].innerText = err
      this.$['start-battle'].disabled = false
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
          <td>Top Pokemon</td>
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
    this.$['start-battle'].onclick = () => {
      this.performBattle()
    }

    this.$['match-reset'].onclick = () => {
      this.classList.remove('battle-complete')
      this.classList.remove('battle-fail')
      this.$['pokemon'].reset()
      this.$['start-battle'].innerText = 'Battle'
    }

    this.validPokemon = BATTLE_TIERS.Traditional
  }
}

window.customElements.define('battle-frontier-box', BattleBox);
