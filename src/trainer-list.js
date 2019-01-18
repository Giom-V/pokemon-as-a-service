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

class TrainerList extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        div#list li {
          display: inline-block;
          margin-right: 32px;
          margin-bottom: 32px;
          text-align: center;
        }
      </style>

      <div class="card">
        <h1>Me</h1>
        <p>You can change your Trainer Card settings in <strong><a href='/trainer'>Trainer Card</a></strong>.</p>
      </div>

      <div class="card">
        <h1>All trainers</h1>
        <p>
          Click on a trainer's name to visit their Teams page. Perhaps you may some a hidden item!
        </p>

        <div id='list'>gathering trainers...</div>
      </div>
    `;
  }

  ready() {
    super.ready();

    fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/trainer_list', {
      method: 'POST',
    }).then(res => res.json())
    .then(res => {
      this.$.list.innerHTML = '';
      res.forEach(trainer => {
        this.$.list.innerHTML += `<li><a href='https://moma.corp.google.com/person/${trainer.ldap}' target='_blank'>` +
          `<img src='${this.getTrainerSprite('beauty')}' /><br>` +
          `${trainer.ldap}</a>` +
          `</li>`;
      })
    })
  }

  getTrainerSprite(trainerClass) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/` +
      `trainers%2Ftrainer-${trainerClass}.png?alt=media`
  }
}

window.customElements.define('trainer-list', TrainerList);
