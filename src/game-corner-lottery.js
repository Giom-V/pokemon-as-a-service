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

class GameCornerLottery extends PolymerElement {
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
      </style>

      <div class="card">
        <h1>Lottery</h1>
        <p>
            This is the Pokemon Lottery Corner. All visitors get to draw a Pokemon Lotto ticket. If the
            Lotto ticket's number matches today's lucky pattern, you will receive a fabulous gift. Would you
            like to draw a Pokemon Lotto ticket?
        </p>
        <p>
            Numbers match right-to-left. So not only do you need to have matching numbers, but you also will
            need to match the position.
        </p>
        <p>
            For each trainer you trade with, a lottery number will be generated. The more trainers you trade
            with, the more chances you have to win!
        </p>
        <paper-button id="draw" raised>Draw ticket</paper-button>
        <p id="results"></p>
    </div>

    <div class="card" style="display: none">
      <paper-button id="debug" raised>Debug your unique trades</paper-button>
    </div>
    `;
  }

  connectedCallback() {
    super.connectedCallback();

    this.$.draw.onclick = async () => {
      this.$.draw.disabled = true; // Only draw once a day

      try {
        const res = await firebase.functions().httpsCallable('draw_lotto')()
        this.$.results.innerHTML = res.data.html
        this.$.draw.disabled = false;
      } catch (e) {
        this.$.results.innerText = 'Something went wrong. ' + e
      } finally {
        // Reset button
        setTimeout(() => {
          this.$.draw.disabled = false;
        }, 5000)
      }
    }

    this.$.debug.onclick = async () => {
      this.$.debug.disabled = true;
      try {
        const res = await firebase.functions().httpsCallable('draw_lotto_debug')()
        this.$.results.innerHTML = "Unique Trades<br>" + res.data.uniqueTradeIds.join('<br>')
      } catch (e) {
        this.$.results.innerText = 'Whoops. Something went wrong. ' + e
      }
    }
  }
}

window.customElements.define('game-corner-lottery', GameCornerLottery);
