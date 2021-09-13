import { PolymerElement, html } from "@polymer/polymer";
import { Globe } from "./shared/locations-list";
import { Swarms } from './shared/swarms'
import * as Pkmn from './shared/pokemon'
import './shared-styles.js';
import { getForecasts } from './utils.js';
import { Badge, MATCH_REQS } from "./shared/badge2";
import * as Sprite from './shared/sprites'
import {ENCOUNTER_MAP, HOLD_ITEMS} from './shared/encounter-map'
import './shared-styles.js';
import './move-span'
import { CATCH_CHARM_RBY, CATCH_CHARM_GSC, CATCH_CHARM_RSE, CATCH_CHARM_DPPT, CATCH_CHARM_BW } from "./shared/quests";

class DialogPokedex extends PolymerElement {
  static get template() {
    return html`
    <style include="shared-styles">
      :host {
        width: 100vw;
        height: 100vh;
      }

      paper-dialog {
        min-width: 400px;
        border-radius: 16px;
      }

      div[secondary] {
        font-size: x-small;
      }

      .moveset-tab {
        height: 30vh; /* Makes sense only for desktop, not mobile */
        overflow-y: auto;
      }

      .hide {
        display: none;
      }

      .dex-entry {
        width: 340px;
        display: inline-block;
      }
    </style>

    <paper-dialog id="dialog" modal>
      <h1>{{pokemon.species}}</h1>

      <template is="dom-if" if="{{!pokemon.type2}}">
        <span class$="type {{pokemon.type1}}">{{pokemon.type1}}</span>
      </template>
      <template is="dom-if" if="{{pokemon.type2}}">
        <span class$="type {{pokemon.type1}}">{{pokemon.type1}}</span> /
        <span class$="type {{pokemon.type2}}">{{pokemon.type2}}</span>
      </template>
      <small>
        #{{natDexNo}}
      </small>

      <br>

      <img src$="{{sprite}}" />

      <paper-tabs selected="{{selected}}">
        <paper-tab>Summary</paper-tab>
        <paper-tab class$="{{unlockMoves}}">Moveset</paper-tab>
        <paper-tab class$="{{unlockAreas}}">Areas</paper-tab>
        <paper-tab class$="{{unlockForms}}">Forms</paper-tab>
      </paper-tabs>

      <iron-pages selected="{{selected}}">
        <div>
          <span class="dex-entry">
            {{pokemon.pokedex}}
          </span>

          <br><br>

          <strong>Moves</strong><br>
          <template is="dom-repeat" items="{{movesNative}}">
            - <move-span move="{{item}}"></move-span><br>
          </template>

          <br><br>

          <stats-hexagon id="hexagon"
                hp="{{pokemon.hp}}" attack="{{pokemon.attack}}"
                defense="{{pokemon.defense}}" spattack="{{pokemon.spAttack}}"
                spdefense="{{pokemon.spDefense}}" speed="{{pokemon.speed}}">
          </stats-hexagon>

          <br><br>

          <table class='stats'>
            <tr>
              <td>HP</td><td>ATK</td><td>DEF</td>
              <td>SpA</td><td>SpD</td><td>SPE</td>
            </tr>
            <tr>
              <td>{{pokemon.hp}}</td><td>{{pokemon.attack}}</td>
              <td>{{pokemon.defense}}</td><td>{{pokemon.spAttack}}</td>
              <td>{{pokemon.spDefense}}</td><td>{{pokemon.speed}}</td>
            </tr>
          </table>

          <br><br>

          <div class$="{{unlockTiers}}">
            <strong>Battle Stadium Cups</strong>
            <br>
            <template is="dom-repeat" items="{{pokemon.tiers}}">
              - {{item}}
            </template>
          </div>

          <br><br>

          <!-- TODO Quick Links to #-1, #+1, Evolutions -->
          <sprite-pokemon badge="{{pokemonOneMinus}}" on-tap="switch"></sprite-pokemon>
          &emsp;&emsp;
          <template is="dom-repeat" items="{{pokemonEvoPrev}}">
            <sprite-pokemon badge="{{item}}" on-tap="switch"></sprite-pokemon>
          </template>
          ->
          <sprite-pokemon badge="{{pokemon.key}}"></sprite-pokemon>
          ->
          <template is="dom-repeat" items="{{pokemonEvoNext}}">
            <sprite-pokemon badge="{{item}}" on-tap="switch"></sprite-pokemon>
          </template>
          &emsp;&emsp;
          <sprite-pokemon badge="{{pokemonOnePlus}}" on-tap="switch"></sprite-pokemon>

        </div>

        <div class="moveset-tab">
          <h2>Moveset</h2>
          <h3>Variant Moves</h3>

          <template is="dom-repeat" items="{{movesVariant}}">
            - <move-span move="{{item}}"></move-span><br>
          </template>

          <h3>Can Learn</h3>

          <template is="dom-repeat" items="{{movesTmTr}}">
            - <move-span move="{{item}}"></move-span><br>
          </template>
        </div>

        <div>
          <h2>Areas</h2>

          <h3>Catch Criteria</h3>
          <template is="dom-repeat" items="{{criteria}}">
            <sprite-item item="{{item.item}}"></sprite-item> ({{item.rarity}})
            <br>
            <template is="dom-repeat" items="{{item.method}}" as="method">
              - {{method}}<br>
            </template>
            <hr>
          </template>

          <div class$="{{unlockItems}}">
            <h3>May be Holding</h3>
            <template is="dom-repeat" items="{{held}}">
              <sprite-item item="{{item}}"></sprite-item>
            </template>
          </div>

          <div class$="{{unlockRelease}}">
            <h3>Release</h3>
            <sprite-item item="{{pokemon.release}}"></sprite-item>
          </div>
        </div>

        <div>
          <h2>Forms</h2>
          <p>
            Caught forms
          </p>
          <template is="dom-repeat" items="{{caughtForms}}">
            <sprite-pokemon badge="{{item}}" on-tap="switch"></sprite-pokemon>
          </template>
        </div>
      </iron-pages>

      <paper-button dialog-dismiss>Close</paper-button>
    </paper-dialog>
    `
  }

  static get properties() {
    return {
      key: {
        type: String,
        reflectToAttribute: true,
        observer: '_keyChanged'
      },
      pokemon: Object,
      natDexNo: Number,
      sprite: String,
      selected: String,
      movesNative: Array,
      movesVariant: Array,
      movesTmTr: Array,
      criteria: Array,
      held: Array,
    }
  }

  query(selector) {
    return this.$.dialog.querySelector(selector)
  }

  open() {
    this.manageFeatures()
    this.$.dialog.open()
    this.selected = 0
  }

  close() {
    this.$.dialog.close()
  }

  switch(ev) {
    const element = ev.target
    const badgeId = element.badge
    this._keyChanged(badgeId)
  }

  _keyChanged(badgeId) {
    this.key = badgeId
    this.sprite = Sprite.pkmn(badgeId)
    const pkmn = Pkmn.get(badgeId)
    const badge = new Badge(badgeId)
    this.set('pokemon', pkmn)
    this.natDexNo = badge.id
    this.set('movesNative', [...pkmn.move])

    this.set('movesVariant', (() => {
      const alts = pkmn.moveAll
        .filter(m => !this.movesNative.includes(m))
      if (alts.length) {
        return alts
      } else {
        return []
      }
    })())

    this.set('movesTmTr', (() => {
      if (pkmn.moveTMs) {
        return pkmn.moveTMs
      }
      return []
    })())

    this.set('criteria', ENCOUNTER_MAP[pkmn.key])
    this.set('held', HOLD_ITEMS[pkmn.key])

    // Calculate shortcuts
    const dataKeys = Object.keys(Pkmn.datastore)
    let thisIndex = dataKeys.findIndex(k => k === badgeId)
    if (thisIndex < 1) {
      // Pokemon 0 or not found
      this.pokemonOneMinus = undefined
    } else {
      this.pokemonOneMinus = dataKeys[thisIndex - 1]
    }
    if (thisIndex === dataKeys.length) {
      // Last Pokemon
      this.pokemonOnePlus = undefined
    } else {
      this.pokemonOnePlus = dataKeys[thisIndex + 1]
    }

    this.set('pokemonEvoPrev', [])
    this.set('pokemonEvoPrev', Object.entries(Pkmn.datastore)
      .filter(([key, p]) => p.levelTo === badgeId)
      .map(([key, p]) => key))

    this.set('pokemonEvoNext', [])
    if (Array.isArray(pkmn.levelTo)) {
      this.set('pokemonEvoNext', pkmn.levelTo)
    } else {
      this.set('pokemonEvoNext', [pkmn.levelTo])
    }

    // Check that the component is ready
    if (document.getElementsByTagName('my-app')[0] === undefined) {
      return
    }
    if (document.getElementsByTagName('my-app')[0].userData === undefined) {
      return
    }
    const {currentBadges} = document.getElementsByTagName('my-app')[0].userData
    badge.shiny = false
    badge.gender = ''
    badge.variant = undefined
    badge.form = undefined
    const badgeSet = new Set(currentBadges)
    this.set('caughtForms', [])
    badgeSet.forEach(setId => {
      const {match} = Badge.match(badge.toString(), [setId], MATCH_REQS)
      if (match) {
        this.push('caughtForms', setId)
      }
    })
  }

  manageFeatures() {
    // Get user data
    if (!document.getElementsByTagName('my-app')[0]) {
      return
    }
    const hiddenItems = document.getElementsByTagName('my-app')[0].userData.hiddenItemsFound
    this.unlockTiers = 'hide'
    if (!hiddenItems.includes(CATCH_CHARM_RBY)) {
      this.unlockMoves = 'hide'
    }
    if (!hiddenItems.includes(CATCH_CHARM_GSC)) {
      this.unlockAreas = 'hide'
    }
    if (!hiddenItems.includes(CATCH_CHARM_RSE)) {
      this.unlockItems = 'hide'
      this.unlockRelease = 'hide'
    }
    if (!hiddenItems.includes(CATCH_CHARM_DPPT)) {
      this.unlockForms = 'hide'
    }
  }

  async connectedCallback() {
    super.connectedCallback()
    this._keyChanged(this.key, undefined)
  }
}

window.customElements.define('dialog-pokedex', DialogPokedex);
