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
import { getPokemonStorage } from './utils.js';

const BATTLE_TIERS = {
  Traditional: [
    'potw-003', 'potw-006', 'potw-009', 'potw-010', 'potw-012', 'potw-015', 'potw-018', 'potw-020',
    'potw-022', 'potw-024', 'potw-026', 'potw-028', 'potw-031', 'potw-034', 'potw-036', 'potw-038',
    'potw-040', 'potw-042', 'potw-045', 'potw-047', 'potw-049', 'potw-051', 'potw-053', 'potw-055',
    'potw-057', 'potw-059', 'potw-062', 'potw-065', 'potw-068', 'potw-071', 'potw-073', 'potw-076',
    'potw-078', 'potw-080', 'potw-082', 'potw-083', 'potw-085', 'potw-087', 'potw-089', 'potw-091',
    'potw-094', 'potw-097', 'potw-099', 'potw-101', 'potw-103', 'potw-105', 'potw-106', 'potw-107',
    'potw-108', 'potw-110', 'potw-112', 'potw-113', 'potw-114', 'potw-115', 'potw-117', 'potw-119',
    'potw-121', 'potw-122', 'potw-123', 'potw-124', 'potw-125', 'potw-126', 'potw-127', 'potw-128',
    'potw-130', 'potw-131', 'potw-134', 'potw-135', 'potw-136', 'potw-137', 'potw-139', 'potw-141',
    'potw-142', 'potw-143', 'potw-144', 'potw-145', 'potw-146', 'potw-149', 'potw-151', 'potw-154', 'potw-157',
    'potw-160', 'potw-162', 'potw-164', 'potw-166', 'potw-168', 'potw-169', 'potw-171', 'potw-176',
    'potw-178', 'potw-181', 'potw-182', 'potw-184', 'potw-185', 'potw-186', 'potw-189', 'potw-190',
    'potw-192', 'potw-193', 'potw-195', 'potw-196', 'potw-197', 'potw-198', 'potw-199', 'potw-200',
    'potw-201', 'potw-203', 'potw-205', 'potw-206', 'potw-207', 'potw-208', 'potw-210', 'potw-211',
    'potw-212', 'potw-213', 'potw-214', 'potw-215', 'potw-217', 'potw-219', 'potw-221', 'potw-222',
    'potw-224', 'potw-225', 'potw-226', 'potw-227', 'potw-229', 'potw-230', 'potw-232', 'potw-233',
    'potw-234', 'potw-235', 'potw-237', 'potw-241', 'potw-242', 'potw-243' ,'potw-244', 'potw-245',
    'potw-248', 'potw-249', 'potw-250', 'potw-251',
  ],
  // 'Red Cup': [
  //   'potw-003', 'potw-006', 'potw-009', 'potw-010', 'potw-012', 'potw-015', 'potw-018', 'potw-020',
  //   'potw-022', 'potw-024', 'potw-026', 'potw-028', 'potw-031', 'potw-034', 'potw-036', 'potw-038',
  //   'potw-040', 'potw-042', 'potw-045', 'potw-047', 'potw-049', 'potw-051', 'potw-053', 'potw-055',
  //   'potw-057', 'potw-059', 'potw-062', 'potw-065', 'potw-068', 'potw-071', 'potw-073', 'potw-076',
  //   'potw-078', 'potw-080', 'potw-082', 'potw-083', 'potw-085', 'potw-087', 'potw-089', 'potw-091',
  //   'potw-094', 'potw-097', 'potw-099', 'potw-101', 'potw-103', 'potw-105', 'potw-106', 'potw-107',
  //   'potw-108', 'potw-110', 'potw-112', 'potw-113', 'potw-114', 'potw-115', 'potw-117', 'potw-119',
  //   'potw-121', 'potw-122', 'potw-123', 'potw-124', 'potw-125', 'potw-126', 'potw-127', 'potw-128',
  //   'potw-130', 'potw-131', 'potw-134', 'potw-135', 'potw-136', 'potw-137', 'potw-139', 'potw-141',
  //   'potw-142', 'potw-143', 'potw-144', 'potw-145', 'potw-146', 'potw-149', 'potw-150', 'potw-151',
  // ],
  // 'Tiny Cup': [
  //   'potw-001', 'potw-004', 'potw-007', 'potw-010', 'potw-013', 'potw-016', 'potw-019', 'potw-021',
  //   'potw-023', 'potw-025', 'potw-027', 'potw-029', 'potw-032', 'potw-129'
  // ]
}

class BattleStadium extends PolymerElement {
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

        .selected {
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

        :host(.battle-complete) div #pokemon, :host(.battle-fail) div #pokemon {
          display: none;
        }

        :host(.battle-complete) div #preliminary, :host(.battle-fail) div #preliminary {
          display: none;
        }

        :host(.battle-complete) div #results, :host(.battle-fail) div #results {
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

      <div class="card" id="preliminary">
        <h1>Battle Stadium</h1>
        <p>
            The Battle Stadium is a challenging battle location where you compete with opponents
            in a high-stakes competition for great prizes!
        </p>
        <p>
            When your Pokemon is sent to the box, it will start performing moves as fast as it can to
            deplete the opponent's hit points. If you let your Pokemon hold an item, it can aid their
            chances in winning.
        </p>
        <p>
            You can make a challenge in one of many competition tiers. Depending on each tier, the
            eligible Pokemon may change. At some point we should make this list available.
        </p>

        <paper-radio-group selected="Traditional" id="tiers">
            <paper-radio-button name="Traditional">Traditional</paper-radio-button>
            <!--<paper-radio-button name="Red Cup">Red Cup</paper-radio-button>
            <paper-radio-button name="Tiny Cup">Tiny Cup</paper-radio-button>-->
        </paper-radio-group>

        <pokemon-picker id="pokemon"></pokemon-picker>
        <item-picker id="bag"></item-picker>
        <paper-toggle-button id="toggle-practice">Practice (No time limit)</paper-toggle-button><br>
        <paper-button raised id="start-battle">Battle</paper-button>
        <br><span id="picker-msg"></span>
        <paper-button raised id="my-record">Get my battle history</paper-button>
      </div>

      <div class="card" id="leaderboard">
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
    this.items = data.items;

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }
    this.$.pokemon.update(data, this.pokemon)
    this.$.pokemon.useFilter(BATTLE_TIERS.Traditional)
    this.$.bag.update(data)
    this.useCssClasses = data.settings.flagReset
    if (this.useCssClasses) {
      this.$['match-reset'].style.display = 'inline-flex'
    } else {
      this.$['match-reset'].style.display = 'none'
    }
    if (!data.settings.flagLeaderboard2) {
      this.$['leaderboard'].style.display = 'none'
    }
    this.loadLeaderboard(data.settings.flagLeaderboard2)
    if (data.settings.flagStadiumHistory) {
      this.$['my-record'].style.display = 'inline-block'
    } else {
      this.$['my-record'].style.display = 'none'
    }
  }

  performBattle() {
    if (!this.$.pokemon.selected) return
    this.$['start-battle'].disabled = true
    this.$['start-battle'].innerText = 'Sending...'
    console.log(`Sending ${this.$.pokemon.selected}`)

    const requestData = (() => {
      if (typeof this.$.pokemon.selected === 'string') {
        return {
          species: [this.$.pokemon.selected],
          heldItems: [this.$.bag.selected],
          tier: this.$.tiers.selectedItem.innerText,
          practice: this.$['toggle-practice'].checked
        }
      } else {
        return {
          species: this.$.pokemon.selected,
          heldItems: this.$.bag.selected,
          tier: this.$.tiers.selectedItem.innerText,
          practice: this.$['toggle-practice'].checked
        }
      }
    })()

    firebase.functions().httpsCallable('battle_stadium')(requestData)
    .then(res => {
      if (this.useCssClasses) {
        this.classList.add('battle-complete')
      } else {
        this.$['pokemon'].style.display = 'none'
        this.$['preliminary'].style.display = 'none'
        this.$['results'].style.display = 'block'
      }
      this.$['start-battle'].innerText = 'Results Below'
      if (res.data.match.result === 1) {
        this.$['match-spoiler'].innerText = 'You were victorious!'
      } else if (res.data.match.result === 2) {
        this.$['match-spoiler'].innerText = 'You whited out!'
      } else {
        // 3
        this.$['match-spoiler'].innerText = `You and the other trainer run out of time!`
      }
      if (!res.data.record) {
        this.$['match-spoiler'].innerText += ' This was a practice match, so it does not count towards your record.'
      }

      if (res.data.prize) {
        this.$['match-prize'].innerHTML = `You received a <strong>${res.data.prize}</strong> as a prize.`
      } else {
        this.$['match-prize'].innerHTML = ''
      }

      this.$['hp-species'].style.width = `${Math.max(res.data.match.playerHps[0], 0) * 48}px`
      if (res.data.match.trainerHp < 0.25) {
        this.$['hp-species'].style.backgroundColor = 'red'
      } else if (res.data.match.trainerHp < 0.5) {
        this.$['hp-species'].style.backgroundColor = 'orange'
      }
      this.$['hp-opponent'].style.width = `${Math.max(res.data.match.opponentHps[0], 0) * 48}px`
      if (res.data.match.targetHp < 0.25) {
        this.$['hp-opponent'].style.backgroundColor = 'red'
      } else if (res.data.match.targetHp < 0.5) {
        this.$['hp-opponent'].style.backgroundColor = 'orange'
      }

      this.$['match-species'].src = Sprite.pkmn(res.data.species[0])
      this.$['match-opponent'].src = Sprite.pkmn(res.data.opponent[0])
      this.$['match-log'].innerText = res.data.match.msg.join('\n')
      if (res.data.record) {
        this.$['match-record'].style.display = 'block'
        this.$['match-record'].innerText = res.data.record
      }
      console.log(res.data)
      this.$['start-battle'].disabled = false
    }).catch(err => {
      if (this.useCssClasses) {
        this.classList.add('battle-fail')
      } else {
        this.$['pokemon'].style.display = 'none'
        this.$['preliminary'].style.display = 'none'
        this.$['results'].style.display = 'block'
        this.$['hpbar-species'].style.display = 'none'
        this.$['hpbar-opponent'].style.display = 'none'
        this.$['match-log'].style.display = 'none'
        this.$['match-record'].style.display = 'none'
      }
      this.$['start-battle'].innerText = 'Error'
      this.$['match-spoiler'].innerText = err
      this.$['start-battle'].disabled = false
    })
  }

  updateMsg() {
    const pkmns = (() => {
      if (typeof this.$.pokemon.selected === 'string') {
        return [this.$.pokemon.selected]
      }
      return this.$.pokemon.selected
    })()
    const items = (() => {
      if (typeof this.$.bag.selected === 'string') {
        return [this.$.bag.selected]
      }
      return this.$.bag.selected
    })()
    let html = ''
    for (let i = 0; i < pkmns.length; i++) {
      if (items && items[i]) html += `${pkmns[i]} holding ${items[i]}<br>`
      else html += `${pkmns[i]}<br>`
    }
    this.$['picker-msg'].innerHTML = html
  }

  getRecord() {
    this.$['my-record'].disabled = true
    firebase.functions().httpsCallable('battle_stadium_history')()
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

  async loadLeaderboard(leaderboard2) {
    if (!leaderboard2) {
      return
    }
    this.$['leaderboard'].style.display = 'block'
    const res = await fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/battle_stadium_leaderboard', {
      method: 'GET',
    })
    const json = await res.json()
    const {topPokemon, topWins, topWinsWeekly, topRatio} = json.data.Traditional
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
    this.pokemon = {}
    this.db = firebase.firestore();
    this.pokemon = await getPokemonStorage(this.db)

    this.$['my-record'].onclick = () => {
      this.getRecord()
    }

    this.$['start-battle'].onclick = () => {
      this.performBattle()
    }

    this.$['tiers'].onclick = () => {
      const tier = this.$['tiers'].selected
      this.$.pokemon.useFilter(BATTLE_TIERS[tier])
      // this.loadLeaderboard(tier)
    }

    this.$['toggle-practice'].onclick = () => {
      if (this.$['toggle-practice'].checked) {
        this.$.pokemon.multiple = true
        this.$.bag.multiple = true
      } else {
        this.$.pokemon.multiple = false
        this.$.bag.multiple = false
      }
    }

    this.$['match-reset'].onclick = () => {
      this.classList.remove('battle-complete')
      this.classList.remove('battle-fail')
      this.$['pokemon'].reset()
      this.$['bag'].reset()
      this.$['start-battle'].innerText = 'Battle'
    }

    this.$.pokemon.customListener = () => {
      this.updateMsg()
    }
    this.$.bag.customListener = () => {
      this.updateMsg()
    }
  }
}

window.customElements.define('battle-stadium', BattleStadium);
