import { PolymerElement, html } from "@polymer/polymer";
import { Globe } from "./shared/locations-list";
import { Swarms } from './shared/swarms'
import * as Pkmn from './shared/pokemon'
import './shared-styles.js';
import { getForecasts } from './utils.js';
import { Badge } from "./shared/badge2";
import * as Sprite from './shared/sprites'
import {ENCOUNTER_MAP, HOLD_ITEMS} from './shared/encounter-map'
import './shared-styles.js';
import './move-span'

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

      <!-- TODO: Unlockables -->
      <paper-tabs selected="{{selected}}">
        <paper-tab>Summary</paper-tab>
        <paper-tab>Moveset</paper-tab>
        <paper-tab>Areas</paper-tab>
        <paper-tab style="display:none">Forms</paper-tab>
      </paper-tabs>

      <iron-pages selected="{{selected}}">
        <div>
          {{pokemon.pokedex}}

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

          <!-- TODO Quick Links to #-1, #+1, Evolutions -->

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

          <h3>May be Holding</h3>
          <template is="dom-repeat" items="{{held}}">
            <sprite-item item="{{item}}"></sprite-item>
          </template>
        </div>

        <div>
          <h2>Forms</h2>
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
    this.$.dialog.open()
    this.selected = 0
  }

  close() {
    this.$.dialog.close()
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
  }

  async connectedCallback() {
    super.connectedCallback()
    this._keyChanged(this.key, undefined)
  }
}

window.customElements.define('dialog-pokedex', DialogPokedex);
