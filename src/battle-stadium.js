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
import './collapsible-card.js';
import './hp-bar'
import * as Sprite from './shared/sprites.js'
import { BATTLE_TIERS } from './shared/battle-tiers.js'
import { ITEMS } from './shared/items-list.js';
import { RED_ORB, BLUE_ORB } from './shared/legendary-quests.js';
import { getForecasts } from './utils'
import { Globe } from './shared/locations-list'

const TIERS = BATTLE_TIERS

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

        .opposing-side {
          padding-left: 300px;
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
          background: var(--plane-bg);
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

      <collapsible-card id="preliminary">
        <span slot="title">Battle Stadium</span>
        <p>
            The Battle Stadium is a challenging battle location where you compete with opponents
            in a high-stakes competition for great prizes!
        </p>
        <p>
            When your Pokémon is sent to the box, it will start performing moves as fast as it can to
            deplete the opponent's hit points. If you let your Pokémon hold an item, it can aid their
            chances in winning.
        </p>
        <p>
            You can make a challenge in one of many competition tiers. Depending on each tier, the
            eligible Pokémon may change. At some point we should make this list available.
        </p>
        <p>
          Starting the first week of October, moves with many targets will take effect.
        </p>

        <p>
          You are currently in <b>[[locationsLabel]]</b>.
          The weather is <b>[[locationsForecast]]</b>.<br>
        </p>

        <paper-radio-group selected="Traditional" id="tiers">
          <paper-radio-button name="Traditional">Traditional</paper-radio-button>
          <paper-radio-button name="Red Cup">Red Cup</paper-radio-button>
          <paper-radio-button name="Emerald Cup">Emerald Cup</paper-radio-button>
          <paper-radio-button name="Platinum Cup">Platinum Cup</paper-radio-button>
          <paper-radio-button name="Plasma Cup">Plasma Cup</paper-radio-button>
          <paper-radio-button name="Kalos Cup">Kalos Cup</paper-radio-button>
          <paper-radio-button name="Tiny Cup">Tiny Cup</paper-radio-button>
          <paper-radio-button name="Beginners Cup">Beginners Cup</paper-radio-button>
        </paper-radio-group>

        <pokemon-dialog id="pokemon2"></pokemon-dialog>
        <pokemon-picker id="pokemon"></pokemon-picker>
        <item-dialog id="bag2"></item-dialog>
        <item-picker id="bag"></item-picker>
        <p>
          For this tier, select {{selectedTier.rules.slots}} Pokémon.
          <template is="dom-if" if="{{selectedTier.rules.mega}}">
            Mega evolutions are allowed.
          </template>
          <template is="dom-if" if="{{!selectedTier.rules.mega}}">
            Mega evolutions are not allowed.
          </template>
          <template is="dom-if" if="{{showMaxWins}}">
            Only for those with up to {{selectedTier.rules.maxWins}} wins.
          </template>
        </p>
        <paper-toggle-button id="toggle-practice">Practice (No time limit)</paper-toggle-button><br>
        <paper-button raised id="start-battle">Battle</paper-button>
        <br><span id="picker-msg"></span>
        <paper-button raised id="my-record">Battle Stadium history</paper-button>
        <paper-button raised id="my-record-legacy">Battle Box history</paper-button>
      </collapsible-card>

      <collapsible-card id="leaderboard">
        <span slot="title">{{leaderboardCup}} Leaderboard</span>
        <pagination-container id="leaderboard-pagination">
          <div id="leaderboardData">Reading data from server...</div>
          <small>
            Leaderboard data is updated every week. Top Pokémon based on last week of usage only.
          </small>
        </pagination-container>
      </collapsible-card>

      <div class="card" id="results">
        <h1>Match Results</h1>
        <div id="match-spoiler"></div>
        <div id="match-prize"></div>

        <table><tr>
        <td>
          <template is="dom-repeat" items="{{battleSpecies}}">
            <hp-bar hp="{{item.hp}}"></hp-bar><br>
            <img class="badge" src="{{item.sprite}}" />
          </template>
        </td>
        <td class="opposing-side">
          <template is="dom-repeat" items="{{battleOpponents}}">
            <hp-bar hp="{{item.hp}}"></hp-bar><br>
            <img class="badge" src="{{item.sprite}}" />
          </template>
        </td>
        </tr></table>

        <div id="match-log"></div>
        <span id="match-record"></span>
        <paper-button raised id="match-reset">Reset</paper-button>
      </div>

      <collapsible-card id="card-record">
        <h2 id="card-record-record"></h2>
        <p id="card-record-list"></p>
      </collapsible-card>

      </div>
    `;
  }

  async updatePokemon(data) {
    this.currentBadges = data.currentBadges;
    this.items = data.items;

    this.$['match-reset'].style.display = 'inline-flex'
    this.$['leaderboard'].style.display = 'none'
    this.loadLeaderboard()
    this.$['my-record'].style.display = 'inline-block'

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }

    if (data.settings && data.settings.flagPicker3) {
      this.flagPicker3 = data.settings.flagPicker3
      this.elPokemon = this.$['preliminary'].querySelector('#pokemon2')
      this.elBag = this.$['preliminary'].querySelector('#bag2')
      this.$['preliminary'].querySelector('#bag').style.display = 'none'
      this.$['preliminary'].querySelector('#pokemon').style.display = 'none'
    } else {
      this.elPokemon = this.$['preliminary'].querySelector('#pokemon')
      this.elBag = this.$['preliminary'].querySelector('#bag')
      this.$['preliminary'].querySelector('#pokemon2').style.display = 'none'
      this.$['preliminary'].querySelector('#bag2').style.display = 'none'
    }

    this.elPokemon.update(data)
    this.elPokemon.useFilter(TIERS.Traditional.eligible)
    this.elBag.update(data)
    this.elBag.filter('battle')
    this.elPokemon.customListener = () => {
      this.updateMsg()
    }
    this.elBag.customListener = () => {
      this.updateMsg()
    }

    // Locations
    const {location} = data
    this.userLocation = location || 'US-MTV'
    const locationList = await getForecasts(firebase)
    this.locationsLabel = Globe[this.userLocation].label
    this.locationsForecast = locationList.forecasts[this.userLocation].forecast
    this.season = locationList.season
    this.eventsString = locationList.eventsString
  }

  performBattle() {
    if (!this.elPokemon.selected) return
    this.$['start-battle'].disabled = true
    this.$['start-battle'].innerText = 'Sending...'
    console.log(`Sending ${this.elPokemon.selected}`)

    const requestData = (() => {
      if (typeof this.elPokemon.selected === 'string') {
        return {
          species: [this.elPokemon.selected],
          heldItems: [this.elBag.selected],
          tier: this.$.tiers.selectedItem.innerText,
          practice: this.$['toggle-practice'].checked
        }
      } else {
        return {
          species: this.elPokemon.selected,
          heldItems: this.elBag.selected,
          tier: this.$.tiers.selectedItem.innerText,
          practice: this.$['toggle-practice'].checked
        }
      }
    })()

    firebase.functions().httpsCallable('battle_stadium')(requestData)
    .then(res => {
      this.classList.add('battle-complete')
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
        if (ITEMS[res.data.prize]) {
          const label = ITEMS[res.data.prize].label
          this.$['match-prize'].innerHTML = `You received a <strong>${label}</strong> as a prize.`
        } else if (res.data.prize === RED_ORB) {
          this.$['match-prize'].innerHTML = `You received a glowing <strong>Red Orb</strong> as a prize.`
        } else if (res.data.prize === BLUE_ORB) {
          this.$['match-prize'].innerHTML = `You received a glistening <strong>Blue Orb</strong> as a prize.`
        }
      } else {
        this.$['match-prize'].innerHTML = ''
      }

      const battleSpecies = res.data.species.map((species, i) =>
        ({sprite: Sprite.pkmn(species), hp: res.data.match.playerHps[i]}))
      this.set('battleSpecies', battleSpecies)

      const battleOpponents = res.data.opponent.map((species, i) =>
        ({sprite: Sprite.pkmn(species), hp: res.data.match.opponentHps[i]}))
      this.set('battleOpponents', battleOpponents)

      this.$['match-log'].innerText = res.data.match.msg.join('\n')
      if (res.data.record) {
        this.$['match-record'].style.display = 'block'
        this.$['match-record'].innerText = res.data.record
      }
      console.log(res.data)
      this.$['start-battle'].disabled = false
    }).catch(err => {
      this.classList.add('battle-fail')
      this.$['start-battle'].innerText = 'Error'
      this.$['match-spoiler'].innerText = err
      this.$['start-battle'].disabled = false
    })
  }

  updateMsg() {
    if (!this.elPokemon.selected) {
      this.$['picker-msg'].innerHTML = ''
      return
    }
    const pkmns = (() => {
      if (typeof this.elPokemon.selected === 'string') {
        return [this.elPokemon.selected]
      }
      return this.elPokemon.selected
    })()
    const items = (() => {
      if (!this.elBag.selected) return []
      if (typeof this.elBag.selected === 'string') {
        return [this.elBag.selected]
      }
      return this.elBag.selected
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

  getRecordLegacy() {
    this.$['my-record-legacy'].disabled = true
    firebase.functions().httpsCallable('battle_box_history')()
      .then(res => {
        const {history, record} = res.data
        const recordHtml = (() => {
          if (record) {
            return `Your record: ${record[1]}-${record[2]}-${record[3]}`
          } else {
            return `No record found`
          }
        })()
        const historyHtml = (() => {
          let html = ''
          for (const histora of history) {
            const {battles} = histora
            for (const battle of battles) {
              html += `- Your <img src="${Sprite.pkmn(battle.species)}"/>` +
                ` versus <img src="${Sprite.pkmn(battle.opponent)}"/>` +
                ` on ${new Date(battle.timestamp).toDateString()}`
              if (battle.result === 1) {
                html += ` (WIN)`
              } else if (battle.result === 2) {
                html += ` (LOSS)`
              } else {
                html += ` (DRAW)`
              }
              html += '<br>'
            }
          }
          return html
        })()
        this.$['card-record'].style.display = 'block'
        this.$['card-record-record'].innerHTML = recordHtml
        this.$['card-record-list'].innerHTML = historyHtml
      }).catch(err => {
        this.$['card-record'].style.display = 'block'
        this.$['card-record-record'].innerHTML = `Unable to retrieve record`
        this.$['card-record-list'].innerHTML = err
      })
  }

  async loadLeaderboard() {
    this.$['leaderboard'].style.display = 'block'
    const res = await fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/battle_stadium_leaderboard', {
      method: 'GET',
    })
    const json = await res.json()
    console.log(json.data)
    this.leaderboardData = json.data
    this.populateLeaderboardTier('Traditional')
  }

  populateLeaderboardTier(tier) {
    this.leaderboardCup = tier
    if (!this.leaderboardData[tier]) {
      this.$['leaderboardData'].innerHTML =
        'There is no leaderboard data for this tier.'
      return
    }
    const {topPokemon, topWins, topWinsWeekly, topRatio} = this.leaderboardData[tier]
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
    // Handle the case where the leaderboard has less than 5 entries
    const leaderboardLength = Math.min(topWinsWeekly.length, 5)
    for (let i = 0; i < leaderboardLength; i++) {
      const percent = Math.floor(topRatio[i].percent * 10000) / 100
      html += `<tr>
        <td>${topPokemon[i]}</td>
        <td>${topWinsWeekly[i].ldap}@ (${topWinsWeekly[i].wins})</td>
        <td>${topWins[i].ldap}@ (${topWins[i].wins.toLocaleString()})</td>
        <td>${topRatio[i].ldap}@ (${percent}%)</td>
      </tr>`
    }
    html += `</tbody></table>`
    this.$['leaderboardData'].innerHTML = html
  }

  async connectedCallback() {
    super.connectedCallback();
    this.db = firebase.firestore();

    this.$['my-record'].onclick = () => {
      this.getRecord()
    }
    this.$['my-record-legacy'].onclick = () => {
      this.getRecordLegacy()
    }

    this.$['start-battle'].onclick = () => {
      this.performBattle()
    }

    this.$['tiers'].onclick = () => {
      const tier = this.$['tiers'].selected
      this.elPokemon.useFilter(TIERS[tier].eligible)
      this.set('selectedTier', BATTLE_TIERS[tier])
      this.showMaxWins = this.selectedTier.rules.maxWins > 0
      this.elPokemon.multiple = this.selectedTier.rules.slots > 1
      this.elBag.multiple = this.selectedTier.rules.slots > 1
    }

    this.$['toggle-practice'].onclick = () => {
      if (this.$['toggle-practice'].checked) {
        this.elPokemon.multiple = true
        this.elBag.multiple = true
      } else {
        this.elPokemon.multiple = this.selectedTier.rules.slots > 1
        this.elBag.multiple = this.selectedTier.rules.slots > 1
      }
    }

    this.$['match-reset'].onclick = () => {
      this.classList.remove('battle-complete')
      this.classList.remove('battle-fail')
      this.$['pokemon'].reset()
      this.$['bag'].reset()
      this.$['start-battle'].innerText = 'Battle'
    }

    const cupNames = Object.keys(BATTLE_TIERS)
    this.$['leaderboard-pagination'].size = cupNames.length
    this.$['leaderboard-pagination'].onPage = (index) => {
      const cup = cupNames[index]
      this.populateLeaderboardTier(cup)
    }
  }
}

window.customElements.define('battle-stadium', BattleStadium);
