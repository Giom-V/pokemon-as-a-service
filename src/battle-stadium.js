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
import { Badge } from './badge.js'
import * as Sprite from './sprites.js'
import { getPokemonStorage } from './utils.js';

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
      </style>

      <div class="card" id="preliminary">
        <h1>Battle Stadium</h1>
        <p>
            The Battle Stadium is a challenging battle location where you compete with opponents
            in a high-stakes competition for great prizes!
        </p>
        <p>
            This feature is not available yet.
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
            <paper-radio-button name="Red Cup">Red Cup</paper-radio-button>
            <paper-radio-button name="Tiny Cup">Tiny Cup</paper-radio-button>
        </paper-radio-group>

        <div id="pokemon" style="display:none"></div>
        <item-picker id="bag" style="display:none"></item-picker>
        <paper-toggle-button id="toggle-practice" style="display:none">Practice (No time limit)</paper-toggle-button>
        <paper-button raised id="start-battle" style="display:none">Battle</paper-button>
      </div>

      <div class="card" style="display: none" id="results">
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
      </div>

      <div class="card" style="display: none" id="card-record">
        <h2 id="card-record-record"></h2>
        <p id="card-record-list"></p>
      </div>
    `;
  }

  updatePokemon(data) {
    this.currentBadges = data.currentBadges;
    this.items = data.items;

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }
    this.showPokemon(this.currentBadges)
    this.$.bag.update(data)
  }

  showPokemon(badges) {
    let pokemonList = '';
    for (const badge of badges) {
      pokemonList += `<div class="badge-${badge} badge">${Sprite.img(Sprite.item('pokeball'))}</div>`

      window.requestAnimationFrame(() => {
        const data = this.pokemon[badge]
        const {species} = data;
        const badgeHtml = `<img class="img-badge-${badge}" src="${Sprite.pkmn(badge)}" alt="${species}" title="${species}" data-id="${badge}" />`;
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

  handleClick(element) {
    this.species = element.title;
    this.speciesId = element.dataset.id;
    this.$.pokemon.querySelectorAll('.selected').forEach(el => {
      el.classList.remove('selected');
    });
    element.classList.add('selected');
  }

  performBattle() {
    if (!this.species) return
    this.$['pokemon'].style.display = 'none'
    this.$['start-battle'].disabled = true
    this.$['start-battle'].innerText = 'Sending...'
    console.log(`Sending ${this.species}`)
    firebase.functions().httpsCallable('battle_stadium')({
      species: [this.species],
      heldItem: [this.heldItem],
      tier: this.$.tiers.selectedItem.innerText,
      practice: this.$['toggle-practice'].checked
    })
    .then(res => {
      this.$['start-battle'].innerText = 'Results Below'
      this.$['preliminary'].style.display = 'none'
      this.$['results'].style.display = 'block'
      if (res.data.match.matchResult === 1) {
        this.$['match-spoiler'].innerText = 'You were victorious!'
      } else if (res.data.match.matchResult === 2) {
        this.$['match-spoiler'].innerText = 'You whited out!'
      } else {
        // 3
        this.$['match-spoiler'].innerText = 'You and the other trainer run out of time!'
      }

      if (res.data.prize) {
        this.$['match-prize'].innerHTML = `You received a <strong>${res.data.prize}</strong> as a prize.`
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
      this.$['match-record'].style.display = 'block'
      this.$['match-record'].innerText = res.data.record
      console.log(res.data)
      this.$['start-battle'].disabled = false
    }).catch(err => {
      this.$['start-battle'].innerText = 'Error'
      this.$['results'].style.display = 'block'
      this.$['match-spoiler'].innerText = err
      this.$['hpbar-species'].style.display = 'none'
      this.$['hpbar-opponent'].style.display = 'none'
      this.$['match-log'].style.display = 'none'
      this.$['match-record'].style.display = 'none'
      this.$['start-battle'].disabled = false
    })
  }

  async connectedCallback() {
    super.connectedCallback();
    this.pokemon = {}
    this.db = firebase.firestore();
    this.pokemon = await getPokemonStorage(this.db)

    this.$['start-battle'].onclick = () => {
      this.performBattle()
    }
  }
}

window.customElements.define('battle-stadium', BattleStadium);
