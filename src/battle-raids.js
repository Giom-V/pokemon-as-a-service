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
import * as Sprite from './shared/sprites.js'
import * as Pkmn from './shared/pokemon'
import { ITEMS } from './shared/items-list'
import './hp-bar'
import './collapsible-card'
import { Badge } from './shared/badge2.js';
import { ObjectEntries } from './utils.js';
import { GLOBAL_QUEST_DATE } from './shared/quests.js';
import * as RB from './shared/raid-bosses'
import { BATTLE_TIERS } from './shared/battle-tiers.js';

class BattleRaids extends PolymerElement {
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

        span.tank {
          cursor: pointer;
        }

        .grayed {
          filter: grayscale(1);
          opacity: 0.6;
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
          background: var(--plane-bg);
          padding-top: 8px;
          padding-left: 8px;
          padding-bottom: 16px;
          width: 400px;
        }

        #join, #results {
          display: none;
        }

        .raidPlayer {
          width: 40px;
          display: inline-grid;
        }

        .mine {
          background-color: #999;
          border: solid 1px red;
        }

        :host(.complete) #join,
        :host(.complete) #results
        {
          display: none;
        }
        :host(.create) #preliminary,
        {
          display: block;
        }

        :host(.join) #preliminary,
        :host(.join) #results,
        :host(.join) #raid-list-card
        {
          display: none;
        }
        :host(.join) #join {
          display: block;
        }

        :host(.complete) #preliminary,
        :host(.complete) #join,
        :host(.complete) #raid-list-card
        {
          display: none;
        }
        :host(.complete) #results
        {
          display: block;
        }

        :host(.capacity) #join {
          display: none;
        }

        #capacity {
          display: none;
        }

        :host(.capacity) #capacity {
          display: block;
        }

        .classified, .completed-boss {
          filter: contrast(0);
          opacity: 1;
          cursor: initial;
          width: 120px;
          margin-top: 12px;
          margin-left: 8px;
          image-rendering: pixelated;
        }

        .classified.small {
          width: 14pt;
          margin-top: 0px;
          margin-left: 0px;
        }

        .battler {
          filter: contrast(0);
        }

        #match-prize {
          margin-left: 24px;
        }

        .battler {
          transition-delay: 0.5s;
          transition-duration: 0.5s;
        }

        .completed-boss {
          transition-delay: 1s;
          transition-duration: 3s;
        }

        #match-spoiler,
        #match-prize {
          opacity: 0;
          transition-delay: 3s;
          transition-duration: 0.5s;
        }

        #match-prize, #match-boss {
          display: inline-block;
        }

        :host(.completed) .completed-boss {
          cursor: initial;
          width: 120px;
          margin-top: 12px;
          margin-left: 8px;
          image-rendering: pixelated;
          filter: contrast(1);
        }

        :host(.completed) .battler {
          filter: contrast(1);
        }

        :host(.completed) #match-spoiler,
        :host(.completed) #match-prize {
          opacity: 1;
        }

        img.small {
          width: 24px;
        }

        #share {}

        .uppercase {
          text-transform: uppercase;
        }

        .center {
          text-align: center;
        }

        .underline {
          border-bottom: dotted 1px #999;
        }
      </style>

      <div>

      <template is="dom-if" if="{{raidFull}}">
        <div class="card" id="capacity">
          This raid is at max capacity. You cannot join.
        </div>
      </template>

      <template is="dom-if" if="{{raidStateExpire}}">
        <div class="card">
          This raid has expired. You cannot join.
        </div>
      </template>

      <template is="dom-if" if="{{raidStateInProgress}}">
        <div class="card">
          This raid is already in-progress. You cannot join.
        </div>
      </template>

      <collapsible-card id="preliminary">
        <span slot="title">Raid Battles</span>
        <p>
            Raids are challenging battles where multiple trainers must cooperate
            to defeat a powerful Pokémon, whose powers have been pushed to the
            limit.
        </p>
        <p>
            A host is able to create a raid and share it with others. All trainers
            can then select a Pokémon to use against the boss. When everyone is
            ready, the host is able to start the raid.
        </p>
        <p>
            A host can use a Wishing Piece to create a raid, and anyone can participate
            as long as they have raid passes.
            Victors can receive a number of rewards and may
            be able to catch the Pokémon. This Pokémon can often be rarer than
            would be encountered in the wild.
        </p>
        <p>
            Every player will receive 5 Raid Passes and 2 Wishing Pieces per day, and can hold up to 10 at
            a time of each.
        </p>
        <p>
          <paper-button raised on-tap="bossDialog">View Bosses</paper-button>
        </p>

        <template is="dom-if" if="[[lastRaidDate]]">
          <small>
          You have [[_formatNumber(wishingpiece)]] wishing pieces you can use
          at any time.
          </small>
        </template>

        <br><small>Good for 2-4 players</small><br>
        <paper-button raised id="raid-create-1">Create a 1-Star Raid</paper-button>
        <br><small>Good for 4-8 players</small><br>
        <paper-button raised id="raid-create-2">Create a 2-Star Raid</paper-button>
        <br><small>Good for 8-12 players</small><br>
        <paper-button raised id="raid-create-3">Create a 3-Star Raid</paper-button>
        <br><small>Good for 12-16 players</small><br>
        <paper-button raised id="raid-create-4">Create a 4-Star Raid</paper-button>
        <br><small>Good for 16-20 players</small><br>
        <paper-button raised id="raid-create-5">Create a 5-Star Raid</paper-button>
        <br><small>Good for up to 24 players</small><br>
        <paper-button raised id="raid-create-6">Create a 6-Star Raid</paper-button>
        <br><small>A tiny raid for up to 4 players</small><br>
        <paper-button raised id="raid-create-7">Create a Tiny Raid</paper-button>
        <br><small>A challenging raid for up to 4 players</small><br>
        <paper-button raised id="raid-create-8">Create an Expert Raid</paper-button>
        
        <div id="raid-create-msg"></div>
      </collapsible-card>

      <collapsible-card id="raid-list-card">
        <span slot="title">Active Raids</span>
        <div id="my-raids">
          <template is="dom-if" if="[[myRaids]]">
            <h3>Current raids you are hosting</h3>
            <ul id="my-raids-list">
              <template is="dom-repeat" items="[[myRaids]]">
                <li>
                  <a class="raid"
                      data-raid$="{{item.id}}"
                      href="/raids?{{item.id}}">
                    Versus
                    <img src="{{item.boss}}" class="classified small" />
                  </a>
                  &emsp;
                  {{item.rating}} ☆
                  &emsp;
                  {{item.players}}/{{item.playerMax}}
                </li>
              </template>
            </ul>
          </template>
        </div>

        <div id="joined-raids">
          <template is="dom-if" if="[[joinedRaids]]">
            <h3>Joined raids</h3>
            <paper-button on-tap="clear" id="raid-clear">Clear all raids</paper-button>
            <ul id="joined-raids-list">
              <template is="dom-repeat" items="[[joinedRaids]]">
                <li>
                  <a class="raid"
                      data-raid$="{{item.id}}"
                      href="/raids?{{item.id}}">
                    Versus
                    <img src="{{item.boss}}" class="classified small" />
                  </a>
                  &emsp;
                  {{item.rating}} ☆
                  &nbsp;-&nbsp;
                  {{item.reason}}
                  <paper-button on-tap="clear" data-id$="{{item.id}}">Remove</paper-button>
                </li>
              </template>
            </ul>
          </template>
        </div>

        <div id="public-raids">
          <template is="dom-if" if="[[publicRaids]]">
            <h3>Public raids (BETA)</h3>
            <ul id="public-raids-list">
              <template is="dom-repeat" items="[[publicRaids]]">
                <li>
                  <a class="raid"
                      data-raid$="{{item.id}}"
                      href="/raids?{{item.id}}">
                    Versus
                    <img src="{{item.boss}}"
                      alt="{{item.title}}"
                      title="{{item.title}}"
                      class="classified small" />
                  </a>
                  &emsp;
                  {{item.rating}} ☆
                </li>
              </template>
            </ul>
          </template>
        </div>
      </collapsible-card>

      <collapsible-card style="display: none">
        <span slot="title">Raid History</span>
        <paper-button id="raidHistoryButton" on-tap="getRaidHistory">Get raid history</paper-button>
        <br><br>
        <strong>My record:</strong> {{raidRecord}}
        <template is="dom-repeat" items="{{raidHistory}}">
          {{item}}
          <br>
        </template>
      </collapsible-card>

      <template is="dom-if" if="{{raidBadId}}">
        <div class="card">
          This is awkward. No raid was found here.
        </div>
      </template>

      <div class="card" id="join">
        <sprite-pokemon class="classified" badge="{{boss}}"></sprite-pokemon>
        <br>
        <small>{{stars}} &emsp; &emsp; <b>Type</b>: {{types}}</small><br>
        <small>
          You are in <b>{{location}}</b>. The weather is <b>{{weather}}</b>.
        </small>
        <br>
        <small>Hosted by {{host}}@</small><br>
        <small>Expires at
          <time class="underline" datetime="{{expireDateIso}}">
            {{expireDate}}
          </time>
        </small><br>
        <br><br>
        A raid Pokémon has been found!<br><b id="share">Share</b> this with your teammates:<br>
        <small><a href="/raids?{{raidId}}">
          pokemon-of-the-week.firebaseapp.com/raids?{{raidId}}
        </a></small>
        <br>
        <small>
          Join the Raids <a href="https://chat.google.com/room/AAAA9pHq-00" target="_blank">
            Chat
          </a>.
        </small>
        <br>

        <br><br>
        <template is="dom-if" if="{{raidFull}}">
          <p>
            This raid will have the full number of players.
          </p>
        </template>
        <template is="dom-if" if="{{!raidFull}}">
          <p>
            {{raidPlayers}} / {{raidMax}} players have joined.
          </p>
        </template>
        <template is="dom-if" if="{{notInRaid}}">
          <paper-button id="raid-join" raised on-tap="raidJoin">Join Raid</paper-button><br>
          <small>
            This will cost {{passPrice}} passes. You have [[_formatNumber(passCount)]] passes.
          </small>
          <small>
            Need help picking? Visit the
              <a href="https://docs.google.com/spreadsheets/d/1fNqPOewe7g9KyRb2rpuMyN_SgsQ65bYBm38MpOk4r0E/edit#gid=0" target="_blank">
                community-managed spreadsheet.
              </a>
              <a href="https://docs.google.com/document/d/1YkP179ZHWsMxB9-uHUuY_P9-iwopYNd98uZoT2o1eac">
                Or read this community-managed doc.
              </a>
          </small>
          <br>
          <template is="dom-if" if="{{needToBuyRaidPass}}">
            <paper-button raised on-tap="buyRaidPass" id="buyRaidPassBtn">
              <span id="buyRaidPassCount">?</span> -
              <img src$="{{pokeball}}" /> x
              <span id="buyRaidPassCost">?</span>
            </paper-button>
          </template>
        </template>
        <br>
        <table>
          <template is="dom-repeat" items="{{playerArray}}">
            <tr>
            <td>
              <template is="dom-if" if="{{item.ready}}">
              ✔️
              </template>
              <template is="dom-if" if="{{item.tank}}">
                <span class="tank" on-tap="tank" data-player$="{{item.key}}" data-istank="false" title="Player has high position">
                  🥇
                </span>
              </template>
              <template is="dom-if" if="{{!item.tank}}">
                <span class="tank grayed" on-tap="tank" data-player$="{{item.key}}" data-istank="true" title="Player has normal position">
                  🥇
                </span>
              </template>
            </td>
            <td>
              <small class='uppercase'>{{item.ldap}}@</small>
            </td>
            <td>
              <sprite-pokemon badge="{{item.species}}"></sprite-pokemon>
            </td>
            <td>
              <template is="dom-if" if="{{item.item}}">
                <sprite-item item="{{item.item}}"></sprite-item>
              </template>
            </td>
            </tr>
          </template>
        </table>
        <br>
        <template is="dom-if" if="{{hosting}}">
          <paper-button id="raid-publish" raised on-tap="raidPublish">Make raid public</paper-button><br>
          <paper-button id="raid-start" raised on-tap="raidStart">Start Raid with Players</paper-button><br>
          <paper-button id="raid-wish" raised on-tap="raidWish">Use Wishing Piece &nbsp;&nbsp;
            <img src$="{{wishsprite}}" width="16" />
          </paper-button>
          <small>
            Use a Wishing Piece to change the encounter. You have [[_formatNumber(wishingpiece)]] pieces.
          </small>
          <br><br>
        </template>

        <span>Species Clause is <b>ON</b></span>
        <pokemon-dialog id="pokemon2"></pokemon-dialog>
        <pokemon-picker id="pokemon"></pokemon-picker>
        <item-dialog id="bag2"></item-dialog>
        <item-picker id="bag"></item-picker>
        <paper-toggle-button id="ready">Ready</paper-toggle-button>
        <paper-button raised id="raid-select">Select</paper-button><br>
        <template is="dom-if" if="{{notInRaid}}">
          <small>
            This will cost {{passPrice}} passes. You have [[_formatNumber(passCount)]] passes.
          </small>
        </template>
        <br><span id="picker-msg"></span>
        <br><br>
        <paper-button id="raid-leave" raised>Leave Raid</paper-button>
        <br><br>
        <paper-button raised on-tap="raidReturn">Return to raid list</paper-button>
      </div>

      <div class="card" id="results">
        <h1>Match Results</h1>
        <div id="match-spoiler"></div>
        <div id="match-boss">
          <template is="dom-if" if="{{bossHp}}">
            <hp-bar hp="{{bossHp}}" width="120" class="secret"></hp-bar><br>
          </template>
          <sprite-pokemon class="completed-boss" badge="{{boss}}"></sprite-pokemon>
        </div>
        <div id="match-prize"></div>

        <br><br>
        <div id="results-table">
        <template is="dom-repeat" items="{{playerArray}}">
          <template is="dom-if" if="{{item.mine}}">
            <div class="raidPlayer mine">
              <hp-bar hp="{{item.hp}}" class="secret"></hp-bar><br>
              <img class="battler" src="{{item.speciesImg}}"
                title="{{item.species}}" alt="{{item.species}}" />
            </div>
          </template>
          <template is="dom-if" if="{{!item.mine}}">
            <div class="raidPlayer">
              <hp-bar hp="{{item.hp}}" class="secret"></hp-bar><br>
              <img class="battler" src="{{item.speciesImg}}"
                title="{{item.species}}" alt="{{item.species}}" />
            </div>
          </template>
        </template>
        </div>
        <br>
        <div id="match-log"></div>
        <paper-button raised id="raid-reset">Reset</paper-button>
      </div>

      </div>
    `;
  }

  _formatNumber(num) {
    return Number(num).toLocaleString();
  }

  updatePokemon(data) {
    this.currentBadges = data.currentBadges;
    this.items = data.items
    this.handlePasses()

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }
    if (data.lastRaidDate) {
      this.lastRaidDate = data.lastRaidDate
    }

    if (data.settings && data.settings.flagPicker3) {
      this.flagPicker3 = data.settings.flagPicker3
      this.elPokemon = this.$['join'].querySelector('#pokemon2')
      this.elBag = this.$['join'].querySelector('#bag2')
      this.$['join'].querySelector('#bag').style.display = 'none'
      this.$['join'].querySelector('#pokemon').style.display = 'none'
    } else {
      this.elPokemon = this.$['join'].querySelector('#pokemon')
      this.elBag = this.$['join'].querySelector('#bag')
      this.$['join'].querySelector('#pokemon2').style.display = 'none'
      this.$['join'].querySelector('#bag2').style.display = 'none'
    }

    if (data.raidRecord && data.raidRecord[1] < 50) {
      this.$['raid-create-7'].disabled = true
    }

    if (!data.hiddenItemsFound.includes('93Nj1QmwJlx8eGW9Vq18')) {
      // Shiny charm
      this.$['raid-create-8'].disabled = true
    }

    this.elPokemon.update(data)
    this.elBag.update(data)
    this.elBag.filter('battle')
    this.elPokemon.customListener = () => {
      this.updateMsg()
    }
    this.elBag.customListener = () => {
      this.updateMsg()
    }

    this.$['raid-reset'].style.display = 'inline-flex'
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

  async raidJoin() {
    const join = this.$.join.querySelector('#raid-join')
    try {
      join.disabled = true
      await firebase.functions().httpsCallable('raid_select')({
        raidId: this.raidId,
        ready: false,
        item: null,
        species: 'first' // To select first and lock in
      })
      join.disabled = false
    } catch (e) {
      alert(e.message)
      join.disabled = false
    }
  }

  handlePasses() {
    if (!this.items) return
    this.passPrice = [0, 1, 1, 2, 2, 3, 3, 2, 2][this.rating]
    this.passCount = ('raidpass' in this.items) ? this.items.raidpass : 5
    this.passDebt = this.passPrice - this.passCount
    this.wishingpiece = this.items['wishingpiece'] || 0
    this.needToBuyRaidPass = this.passPrice > this.passCount
    // Hope UI loads in
    window.requestAnimationFrame(() => {
      const raidPassCount = this.$.join.querySelector('#buyRaidPassCount')
      if (!raidPassCount) return;
      if (this.passDebt === 1) {
        raidPassCount.innerText = `Buy 1 raid pass`
      } else {
        raidPassCount.innerText = `Buy ${this.passDebt} raid passes`
      }

      const raidPassCost = this.$.join.querySelector('#buyRaidPassCost')
      raidPassCost.innerText = `${ITEMS.raidpass.buy * this.passDebt}`
    })
    // Show pricing
    if (this.$['raid-join']) {
      this.$['raid-join'].disabled = this.passPrice > this.passCount
    }
    if (this.$['raid-wish']) {
      this.$['raid-wish'].disabled = this.wishingpiece <= 0
    }
  }

  buyRaidPass() {
    const raidPassButton = this.$.join.querySelector('#buyRaidPassBtn')
    raidPassButton.disabled = true
    return firebase.functions().httpsCallable('exchange')({
      type: 'raidpass',
      count: this.passDebt
    })
    .then(() => { })
    .catch((e) => { alert(e.message) })
  }

  raidPublish() {
    document.getElementById('raid-dialog').open()
    document.getElementById('raid-dialog-details').innerHTML =
      `Make this raid public? Once this is done, any player will be able to
      manually or automatically find this raid ID.
      You cannot take it back.`
    document.getElementById('raid-dialog-button').onclick = async _ => {
      const raidPublish = this.$.join.querySelector('#raid-publish')
      try {
        raidPublish.disabled = true
        document.getElementById('raid-dialog').close()
        await firebase.functions().httpsCallable('raid_publicize')({
          raidId: this.raidId
        })
      } catch (e) {
        raidPublish.disabled = false
        document.getElementById('raid-dialog').open()
        document.getElementById('raid-dialog-details').innerText = e.message
      }
    }
  }

  raidStart() {
    document.getElementById('raid-dialog').open()
    document.getElementById('raid-dialog-details').innerHTML =
      `Begin raid?`
    document.getElementById('raid-dialog-details').innerHTML =
      `${this.raidPlayers} / ${this.raidMax} players`
    document.getElementById('raid-dialog-button').onclick = async _ => {
      const raidStart = this.$.join.querySelector('#raid-start')
      try {
        raidStart.disabled = true
        document.getElementById('raid-dialog').close()
        await firebase.functions().httpsCallable('raid_start', {
          timeout: 180 * 1000, // 3 min
        })({
          raidId: this.raidId,
          override: this.override
        })
        raidStart.disabled = false
      } catch (e) {
        raidStart.disabled = false
        this.override = true // 2-step override for readiness
        document.getElementById('raid-dialog').open()
        document.getElementById('raid-dialog-details').innerText = e.message
          // +
          // '\n You may be able to run this raid again now if things were not settled originally.'
      }
    }
  }

  // TODO: Migrate to a more regular `raid-bosses` shared function for the list
  getRaidBoss(rating) {
    const allBosses = [...RB.standardBosses[rating]]
    if (rating >= 1 && rating <= 3) {
      Object.entries(RB.regionBoss).forEach(list => {
        list.forEach(l => {
          if (!Array.isArray(l)) return
          allBosses.push(...l)
        })
      })
    }
    if (rating === 3 || rating === 4) {
      Object.entries(RB.forecastBoss).forEach(list => {
        list.forEach(l => {
          if (!Array.isArray(l)) return
          allBosses.push(...l)
        })
      })
    }
    if (rating >= 2 && rating <= 4) {
      Object.entries(RB.terrainBoss).forEach(list => {
        list.forEach(l => {
          if (!Array.isArray(l)) return
          allBosses.push(...l)
        })
      })
    }
    if (rating <= 2) {
      allBosses.push(...RB.timeBoss['Day'], ...RB.timeBoss.Night)
    }
  
    if (!allBosses || !allBosses.length) {
      console.error(`Error trying to get bosses for a ${rating}-star raid`)
      return {
        species: 'potw-129'
      }
    }

    return allBosses
  }

  raidWish() {
    document.getElementById('raid-dialog').open()
    if (this.willPity) {
      // Pity dialog
      const validRaids = this.getRaidBoss(this.rating)
      console.log(validRaids)
      document.getElementById('raid-dialog-details').innerHTML =
        `You have been wishing a lot. Your wish should come true.<br>
          <select id="raid-dialog-pity-select">
          ${validRaids.map(b => 
            `<option value="${b.species}">${new Badge(b.species).toLabel()}</option>`)
            .join('')}
          </select>
          <br>
          This will mark all players
          as unready and they may not be aware of this change.
        `
    } else {
      // Standard dialog
      document.getElementById('raid-dialog-details').innerHTML =
        `Do you want to change the encounter with a wishing piece?
        <img src="${Sprite.item('wishingpiece')}" /><br><br>
        This will mark all players
        as unready and they may not be aware of this change.`
    }
    document.getElementById('raid-dialog-button').onclick = async _ => {
      const raidWish = this.$.join.querySelector('#raid-wish')
      try {
        raidWish.disabled = true
        document.getElementById('raid-dialog').close()
        const res = await firebase.functions().httpsCallable('raid_wish')({
          raidId: this.raidId,
          wishForBoss: this.willPity ?
            document.getElementById('raid-dialog-pity-select').value :
            undefined
        })
        this.bossSprite = '' // Reset image
        this.willPity = res.data.willPity
        raidWish.disabled = false
      } catch (e) {
        raidWish.disabled = false
        document.getElementById('raid-dialog').open()
        document.getElementById('raid-dialog-details').innerText = e.message
      }
    }
  }

  async clear(ev) {
    const clearBtn = ev.target
    const params = (() => {
      if (ev.target.dataset.id !== undefined) {
        return {id: ev.target.dataset.id}
      }
      return {}
    })()
    try {
      clearBtn.disabled = true
      await firebase.functions().httpsCallable('raid_active_clear')(params)
    } catch (e) {}
    finally {
      clearBtn.disabled = false
    }
  }
  
  join(raidId) {
    // Joining the raid
    // Remove tildes if Google Chat strikethrough leaves it in URL
    this.raidId = raidId.replace('~', '')
    this.classList.add('join')
    console.log('Joined raid', this.raidId)
    this.db.collection('raids').doc(this.raidId).onSnapshot(doc => {
      if (!doc.exists) {
        this.raidBadId = true
        return
      }
      const data = doc.data()
      this.boss = data.boss
      this.host = (() => {
        if (!data.players) {
          return undefined
        }
        if (!data.host) {
          return undefined
        }
        if (!data.players[data.host]) {
          return undefined
        }
        return data.players[data.host].ldap
      })()
      this.bossSprite = Sprite.pkmn(this.boss)
      const expirationDate = new Date(data.timestamp.toMillis() + 1000 * 60 * 60 * 24 * 3.25)
      this.expireDate = `${expirationDate.toLocaleString()} local time`
      this.expireDateIso = expirationDate.toISOString()
      if (data.state === 0 || data.state === 2 || data.state === 4) {
        const p = Pkmn.get(this.boss)
        this.types = `${p.type1} ${p.type2 ? ` / ${p.type2}` : ''}`
        this.rating = data.rating
        this.stars = '☆'.repeat(this.rating)

        this.location = data.locationLabel
        this.weather = data.locationWeather || 'Sunny'
        this.playerArray = ObjectEntries(data.players).map(([key, player]) => ({
          ...player,
          key,
          speciesImg: Sprite.pkmn(player.species),
          itemImg: Sprite.item(player.item),
        }))
        this.notInRaid = !data.players[firebase.auth().getUid()]
        this.hosting = firebase.auth().getUid() === data.host
        this.handlePasses()

        // Enforce species clause
        if (data.rating === 7) {
          // Enforce Tiny clause
          setTimeout(() => {
            this.elPokemon.useFilter([])
            this.elPokemon.useFilter(BATTLE_TIERS['Tiny Cup'].eligible)
          }, 500)
        }
        // const notYouPlayers = Object.entries(data.players)
        //   .filter(([pid, _]) => pid !== firebase.auth().getUid())
        // const usedSpecies = notYouPlayers.map(([_, plyr])  => plyr.species)
        // const speciesClause = Object.keys(Pkmn.datastore).filter(id =>
        //   !usedSpecies.includes(id))
        // // console.log(usedSpecies, speciesClause)
        // setTimeout(() => {
        //   this.$.pokemon.useFilter(speciesClause)
        // }, 1000)

        // Check room capacity
        this.raidFull = false
        const capacity = [0, 4, 8, 12, 16, 20, 24, 4, 4][data.rating]
        if (!data.players[firebase.auth().getUid()] &&
          data.host !== firebase.auth().getUid() &&
          Object.values(data.players).length > capacity - 1) {
            this.classList.remove('join')
            this.$['preliminary'].style.display = 'none'
            this.classList.add('capacity')
            this.raidFull = true
        }
        this.raidPlayers = Object.values(data.players).length
        this.raidMax = capacity
      } else if (data.state === 1) {
        this.classList.remove('join')
        this.classList.add('complete')
        setTimeout(() => {
          console.log('Sprite')
          this.classList.add('completed')
        }, 100)
        setTimeout(() => {
          this.$.results.querySelectorAll('hp-bar.secret').forEach(el => {
            el.classList.remove('secret')
          })
        }, 3000)
        if (!data.log) {
          this.$['match-log'].innerText = 'The battle is in progress!'
          return // Exit listener now, wait for next cycle
        }
        this.$['match-log'].innerText = data.log
        this.bossHp = data.matchState.opponentHps[0]
        const players = [
          ...Object.keys(data.players).sort()
            .filter(key => data.players[key].tank),
          ...Object.keys(data.players).sort()
            .filter(key => !data.players[key].tank),
        ]
        this.playerArray = players.map((_, i) => ({
          key: players[i],
          ...data.players[players[i]],
          speciesImg: Sprite.pkmn(data.players[players[i]].species),
          hp: data.matchState.playerHps[i],
          mine: players[i] === firebase.auth().getUid(),
        }))
        if (data.result === 1 && data.players[firebase.auth().getUid()]) {
          this.$['match-spoiler'].innerText =
            'The Pokémon was subdued! You captured it!'
        } else if (data.result === 1) {
          this.$['match-spoiler'].innerText = 'The Pokémon was subdued!'
        } else if (data.result === 2) {
          this.$['match-spoiler'].innerText =
            'The Pokémon was too powerful and you were forced to flee!'
        } else {
          // 3
          this.$['match-spoiler'].innerText =
            `The wild Pokémon grew bored and fled!`
        }
        if (data.prizes) {
          const myPrizes = data.prizes[firebase.auth().getUid()]
            .map(prize => {
              if(ITEMS[prize]) {
                return `<sprite-item item="${prize}"></sprite-item>${ITEMS[prize].label}`
              }
              return prize
            })
            .join('<br>')
          if (myPrizes.includes('Prize allocation failed')) {
            const claimButton = document.createElement('paper-button')
            claimButton.raised = true
            claimButton.onclick = () => {
              claimButton.disabled = true
              this.claimPrizes()
              claimButton.disabled = false
            }
            claimButton.innerText = 'Claim prizes'
            this.$['match-prize'].innerHTML = ''
            this.$['match-prize'].appendChild(claimButton)
          } else {
            this.$['match-prize'].innerHTML = `<strong>You Won</strong><br>${myPrizes}`
          }
        } else {
          this.$['match-prize'].innerHTML = ''
        }
      } else if (data.state === 2) {
        if (!data.players[firebase.auth().getUid()]) {
          this.classList.remove('join')
        }
        this.raidStateInProgress = true
        console.warn('Raid already in progress')
      } else if (data.state === 3) {
        this.classList.remove('join')
        this.raidStateExpire = true
        console.warn('Raid has expired')
      }
    })
    this.$.share.onclick = () => {
      if (navigator.share) {
        navigator.share({
          title: 'You have been invited to a raid',
          text: 'A new raid is starting right now. Accept the invitation!',
          url: `https://pokemon-of-the-week.firebaseapp.com/raids?${raidId}`,
        })
        .then(() => console.log('Successful share'))
        .catch((error) => console.log('Error sharing', error));
      } else {
        console.warn('Sharing is not available on this platform')
      }
    }
    this.$['raid-select'].onclick = async () => {
      try {
        this.$['raid-select'].disabled = true
        const ready = (() => {
          const toggled = this.$.ready.checked
          if (!toggled) {
            return confirm('Are you ready for the raid?')
          }
          return toggled
        })()
        await firebase.functions().httpsCallable('raid_select')({
          species: this.elPokemon.selected,
          item: this.elBag.selected,
          ready,
          raidId: this.raidId
        })
        this.$['raid-select'].disabled = false
      } catch (e) {
        this.$['raid-select'].disabled = false
        alert(e.message)
      }
    }
    this.$['raid-leave'].onclick = async () => {
      try {
        const actually = confirm('Actually leave this raid')
        if (!actually) return // Misclick
        this.$['raid-leave'].disabled = true
        await firebase.functions().httpsCallable('raid_select')({
          raidId,
          species: 'null' // To remove entry
        })
        this.$['raid-leave'].disabled = false
      } catch (e) {
        alert(e.message)
      }
    }
  }

  async create(i) {
    this.$[`raid-create-${i}`].disabled = true
    try {
      const res = await firebase.functions().httpsCallable('raid_create')({
        rating: i
      })
      this.raidId = res.data.raidId
      // Populate history
      window.location.search = res.data.raidId
      this.join(res.data.raidId)
    } catch (e) {
      this.$['raid-create-msg'].innerText = `Cannot create raid: ${e.message}`
    }
    this.$[`raid-create-${i}`].disabled = false
  }

  async claimPrizes() {
    try {
      const res = await firebase.functions().httpsCallable('raid_claim')({
        raidId: this.raidId
      })
      this.$['match-prize'].innerHTML = `${res.data.prizes}`
    } catch (e) {
      this.$['match-prize'].innerHTML = `Prize allocation failed: ${e}`
    }
  }

  async getRaidHistory() {
    this.$['raidHistoryButton'].disabled = true
    try {
      const res = await firebase.functions().httpsCallable('raid_history')()
      const { raids, raidRecord } = res
      this.raidRecord = `${raidRecord[1]}-${raidRecord[2]}-${raidRecord[3]}`
      this.set('raidHistory', raids)
    } catch (e) {
      alert(e)
    }
    this.$['raidHistoryButton'].disabled = true
  }

  async tank(ev) {
    const {istank, player} = ev.target.dataset
    if (!this.hosting) return; // Save a trip
    try {
      await firebase.functions().httpsCallable('raid_tank')({
        playerId: player,
        isTank: istank === 'true', // string -> boolean
        raidId: this.raidId,
      })
      // Update page asynchronously
    } catch (e) {
      alert(e)
    }
  }

  async populateRaidsList() {
    // Try to find a list of raids
    firebase.auth().onAuthStateChanged(async () => {
      const search = await this.db.collection('raids')
        .where('host', '==', firebase.auth().getUid())
        .where('state', '==', 0) // Created
        .limit(10) // Limit number of documents read
        .get()
      if (!search.empty) {
        console.log()
        const myRaids = search.docs.map(doc => {
          const data = doc.data()
          const capacity = [0, 4, 8, 12, 16, 20, 24, 4, 4][data.rating]
          return {
            id: doc.id,
            url: `/raids?${doc.id}`,
            boss: Sprite.pkmn(data.boss),
            rating: data.rating,
            players: Object.keys(data.players).length,
            playerMax: capacity,
          }
        })
        this.set('myRaids', myRaids)
        this.linkListener()
      }

      // Get public raids
      const publicSearch = await this.db.collection('raids').doc('_public').get()
      console.log(`There are ${publicSearch.data().list.length} public raids :o`)
      const publicRaids = publicSearch.data().list.map(data => {
        return {
          url: `/raids?${data.id}`,
          id: data.id,
          bossId: data.boss,
          boss: Sprite.pkmn(data.boss),
          title: new Badge(data.boss).toLabel(),
          rating: data.rating,
        }
      }).sort((a, b) => {
        if (a.bossId === b.bossId) {
          return a.rating - b.rating
        }
        return a.bossId > b.bossId  ? 1 : -1 // Sort by ID
      })/*.slice(0, 100) // No more than 100 listed */
      this.set('publicRaids', publicRaids)

      // Get joined raids
      const raidList = await firebase.functions().httpsCallable('raid_list')()
      const joinedRaids = raidList.data.map(data => {
        return {
          url: `/raids?${data.id}`,
          id: data.id,
          boss: Sprite.pkmn(data.boss),
          rating: data.rating,
          reason: data.reason,
        }
      })
      this.set('joinedRaids', joinedRaids)
      this.linkListener()
    })
  }

  raidReturn() {
    // Return to main page
    this.classList.add('create')
    this.classList.remove('join')
    this.classList.remove('complete')

    // window.location.search = '' // Reset URL forces page load

    this.populateRaidsList()
  }

  bossDialog() {
    // Use quest dialog

    // Subroutine
    const bossList = (arr) => {
      return arr.map(x => x.species)
        .map(badgeId => new Badge(badgeId).toLabel())
        .join(', ')
    }

    document.getElementById('quest-dialog-head').innerText = 'Current Bosses'
    document.getElementById('quest-dialog-details').innerHTML = `
      <p>Here are the primary bosses in each category. You may also encounter
      their pre-evolutions.</p>
      <strong>Standard (Changes first week of each month)</strong><br>
      <strong>1-Star</strong><br>
      ${bossList(RB.standardBosses[1])}<br><br>
      <strong>2-Star</strong><br>
      ${bossList(RB.standardBosses[2])}<br>
      <br><strong>3-Star</strong><br>
      ${bossList(RB.standardBosses[3])}<br>
      <br><strong>4-Star</strong><br>
      ${bossList(RB.standardBosses[4])}<br>
      <br><strong>5-Star</strong><br>
      ${bossList(RB.standardBosses[5])}<br>
      <br><strong>Tiny Raid</strong><br>
      ${bossList(RB.standardBosses[7])}<br>
      <br><strong>Expert Raid</strong><br>
      ${bossList(RB.standardBosses[8])}<br>
      <br>
      <strong>Time of Day (1-2*) (Changes first week of each month)</strong><br>
      ${bossList([...RB.timeBoss.Day[2], ...RB.timeBoss.Night[2]])}<br>
      <br>
      <strong>Terrain (2-4*) (Changes second week of each month)</strong><br>
      ${bossList([
        ...RB.terrainBoss.Bay[4],
        ...RB.terrainBoss.Beach[4],
        ...RB.terrainBoss.Desert[4],
        ...RB.terrainBoss.Forest[4],
        ...RB.terrainBoss.Gardens[4],
        ...RB.terrainBoss.Grasslands[4],
        ...RB.terrainBoss.Mountain[4],
        ...RB.terrainBoss.Oceanic[4],
        ...RB.terrainBoss.Rainforest[4],
        ...RB.terrainBoss.Rural[4],
        ...RB.terrainBoss.Tropical[4],
        ...RB.terrainBoss.Urban[4],
      ])}
      <br>
      <br>
      <strong>Region (1-3*) (Changes third week of each month)</strong><br>
      ${bossList([
        ...RB.regionBoss["Africa / Middle East"][3],
        ...RB.regionBoss.Asia[3],
        ...RB.regionBoss["Australia / New Zealand"][3],
        ...RB.regionBoss.Mediterranean[3],
        ...RB.regionBoss["North America"][3],
        ...RB.regionBoss["North Europe"][3],
        ...RB.regionBoss["Pacific Islands"][3],
        ...RB.regionBoss["South America"][3],
      ])}
      <br>
      <br>
      <strong>Weather (3-4*) (Changes fourth week of each month)</strong><br>
      ${bossList([
        ...RB.forecastBoss.Cloudy[4],
        ...RB.forecastBoss["Diamond Dust"][4],
        ...RB.forecastBoss.Fog[4],
        ...RB.forecastBoss["Heat Wave"][4],
        ...RB.forecastBoss.Rain[4],
        ...RB.forecastBoss.Sandstorm[4],
        ...RB.forecastBoss.Snow[4],
        ...RB.forecastBoss.Sunny[4],
        ...RB.forecastBoss.Thunderstorm[4],
      ])}
      <br>
      <br>
    `
    document.getElementById('quest-dialog').open()
  }

  async connectedCallback() {
    super.connectedCallback();
    this.db = firebase.firestore();
    this.raidId = ''
    this.types = ''
    this.wishsprite = Sprite.item('wishingpiece')
    this.pokeball = Sprite.item('pokeball')

    const supportLegendaryRaid = GLOBAL_QUEST_DATE()
    if (!supportLegendaryRaid) {
      this.$['raid-create-6'].disabled = true
    }
    const maxRaidRating = 8
    for (let i = 1; i <= maxRaidRating; i++) {
      this.$[`raid-create-${i}`].onclick = async () => {
        document.getElementById('raid-dialog').open()
        const wishingPieces = [0, 1, 2, 3, 4, 5, 5, 2, 2]
        document.getElementById('raid-dialog-details').innerHTML =
              `Use ${wishingPieces[i]} wishing piece(s) to create a ${i}-star raid?
              <img src="${Sprite.item('wishingpiece')}" /><br>
              You have ${this.wishingpiece} in your bag.`
        
        document.getElementById('raid-dialog-button').onclick = () => {
          this.create(i)
          document.getElementById('raid-dialog').close()
        }
      }
    }

    this.$['raid-reset'].onclick = () => {
      this.raidReturn()
    }

    const raidId = window.location.search.substr(1)
    if (raidId) {
      this.join(raidId)
    } else {
      this.populateRaidsList()
    }
  }

  linkListener() {
    window.requestAnimationFrame(() => {
      this.$['raid-list-card'].querySelectorAll('a.raid').forEach(el => {
        // Add click listeners to jump into raid
        // console.log('raid', el, el.dataset.raid)
        el.onclick = () => {
          this.join(el.dataset.raid)
        }
      })
    })
  }
}

window.customElements.define('battle-raids', BattleRaids);
