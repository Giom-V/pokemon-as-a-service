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

class DowsingMachine extends PolymerElement {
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
          margin-bottom: 24px;
        }

        paper-button[disabled] {
            background-color: #999;
        }
      </style>

      <div class="card" id="card">
        Scanning the area with the dowsing machine...<br>
        <img src="{{DOWSING_MCHN}}" />
      </div>
    `;
  }

  async submitAnswer(questionId, hiddenItem) {
    this.$.card.querySelector('paper-button').disabled = true
    try {
      const res = await firebase.functions().httpsCallable('radio_quiz')({
        question: questionId,
        hiddenItem,
        answer: this.$.card.querySelector('[name="answer"]:checked').value
      })
      this.$.card.querySelector('#result').innerHTML = res.data.html
    } catch (e) {
      this.$.card.querySelector('paper-button').disabled = false
      this.$.card.querySelector('#result').innerText = e.message
    }
  }

  ready() {
    super.ready();
    const hiddenId = window.location.search.substr(1);
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.DOWSING_MCHN = Sprite.DOWSING_MCHN;

    firebase.auth().onAuthStateChanged(async (user) => {
      if (user) {
        try {
          const res = await firebase.functions().httpsCallable('dowse')({
            hiddenId
          })
          console.log(res)
          if (res.data.html) {
            this.$.card.innerHTML = res.data.html
          } else if (res.data.question) {
            const {id, hiddenItem, question, options} = res.data
            this.$.card.innerHTML = `Welcome to the radio show! Here's a question for all our listeners!<br>` +
              `${question}<br>`
            const optionsHtml = options.map((option, i) =>
              `<input type='radio' name='answer' id="answer${i}" value='${option}'/>
              <label for="answer${i}">${option}</label>&nbsp;&nbsp;`)
            this.$.card.innerHTML += optionsHtml.join('')
            this.$.card.innerHTML += `<br><br><paper-button raised>Submit</paper-button><div id="result"></div>`
            window.requestAnimationFrame(() => {
              this.$.card.querySelector('paper-button').onclick = async () => {
                await this.submitAnswer(id, hiddenItem)
              }
            })
          }
        } catch (err) {
          console.error(err)
          this.$.card.innerHTML = err.message
        }
      } else {
        // Don't do anything.
      }
    });
  }
}

window.customElements.define('dowsing-machine', DowsingMachine);
