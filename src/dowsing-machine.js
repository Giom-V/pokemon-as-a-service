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

class DowsingMachine extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;

          padding: 10px;
        }
      </style>

      <div class="card" id="card">
        Scanning the area with the dowsing machine...<br>
        <img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/Key_Dowsing_MCHN_Sprite.png?alt=media&token=7e994ba2-5361-4a51-8f39-eb2c0ec89415" />
      </div>
    `;
  }

  ready() {
      super.ready();
      const hiddenId = window.location.search.substr(1);
      this.db = firebase.firestore();
      this.storage = firebase.storage();

      firebase.auth().onAuthStateChanged((user) => {
        if (user) {
          fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/dowse', {
            method: 'POST',
            body: JSON.stringify({
              hiddenId,
              userId: firebase.auth().currentUser.uid
            })
          }).then(res => res.json())
          .then(res => {
            console.log(res)
            this.$.card.innerHTML = res.html
          }).catch(err => {
            console.error(err)
            this.$.card.innerHTML = 'Something went wrong'
          })
        } else {
          // Don't do anything.
        }
      });
  }
}

window.customElements.define('dowsing-machine', DowsingMachine);
