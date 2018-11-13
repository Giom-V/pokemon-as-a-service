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

class TrainerCard extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        .badge {
          padding: 8px;
          cursor: pointer;
          display: inline-block;
        }

        paper-button {
          background-color: red;
          color: white;
          font-size: 10pt;
        }
      </style>

      <div class="card">
        <h1>Me</h1>
        <p>This is your Trainer Card. Here is where you can view and change settings.</p>

        <h2>Settings</h2>
        <paper-toggle-button id="union">Enable Mystery Gift</paper-toggle-button>
        <p>
          When this is enabled, you will earn Moma badges each week from the mailing list in addition
          to the game. All Pokemon that have previously been available through the mailing list will be
          added to your box. When this is disabled, those Pokemon will be removed from your box.
        </p>

        <paper-toggle-button id="pokeindex">Sort by Pokedex number</paper-toggle-button>
        <p>Grids of your Pokemon will be sorted by index instead of by date</p>
      </div>

      <div class="card">
        <p>
          You can close your account, removing you from the game. You will not be
          able to earn any more badges.
        </p>
        <paper-button id="new-game" raised>Close my account</paper-button>
      </div>
    `;
  }

  updateSettings(data) {
    this.settings = data.settings
    if (!this.settings) return;

    if (this.settings.union) {
      this.$['union'].checked = this.settings.union
    }

    if (this.settings.pokeindex) {
      this.$['pokeindex'].checked = this.settings.pokeindex
    }
  }

  ready() {
    super.ready();
    this.$['new-game'].onclick = () => {
      if (confirm('Delete my account? This cannot be reverted.')) {
        if (confirm('Are you really sure you want to delete your account?')) {
          fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/npc', {
            method: 'POST',
            body: JSON.stringify({
              userId: firebase.auth().currentUser.uid
            })
          }).then(res => res.json())
          .then(res => {
            // Okay.
            window.location.href = 'http://google.com'
          }).catch(() => {
            console.error('Error')
            alert('Error')
          })
        }
      }
    }

    this.$['union'].onclick = () => {
      fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/settings', {
        method: 'POST',
        body: JSON.stringify({
          userId: firebase.auth().currentUser.uid,
          union: this.$['union'].checked
        })
      }).then(res => res.json())
      .then(res => {
        // Okay.
      }).catch(() => {
        console.error('Error')
      })
    }

    this.$['pokeindex'].onclick = () => {
      fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/settings', {
        method: 'POST',
        body: JSON.stringify({
          userId: firebase.auth().currentUser.uid,
          pokeindex: this.$['pokeindex'].checked
        })
      }).then(res => res.json())
      .then(res => {
        // Okay.
      }).catch(() => {
        console.error('Error')
      })
    }

  }
}

window.customElements.define('trainer-card', TrainerCard);
