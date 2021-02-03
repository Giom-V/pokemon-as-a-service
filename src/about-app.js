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

class AboutApp extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }
      </style>

      <div class="card">
        <h1>About Pokémon of the Week</h1>
        <p>
          The <a href$="{{mailing.url}}">Pokémon of the Week club</a> 
          is a group dedicated to the exploration and collection of creatures called Pokémon.
        </p>
        <p>
          Each week, players will receive Poké Balls that they can use to find wild Pokémon to 
          add to their collection.
        </p>
        <p>
          Players may also search through the Teams pages of colleagues to find additional items
          and new Pokémon.
        </p>
        <p>
          Visit <a href$="{{guide.url}}">the game guide</a>
          to learn more.
        </p>
        <p>
          Questions? Comments? Email 
          <a href$="mailto:{{contact.email}}">{{contact.label}}</a>.
        </p>
        <p>
          You can also file bugs to the 
          <a href$="{{bugs.url}}">
            {{bugs.label}}
          </a>.
          Major bugs, where sharing it publicly or not disclosing it would break the game
          in some way (quickly gaining/losing infinite resources,
            blocking other players from fair play,
            or another significant vulnerability
          ),
          can be responsibly disclosed via
          (1) email or chat with the game creator, or
          (2) through a bug.
          Rather than exploiting the bug, those that responsibly disclose it will receive
          a <b>shiny Pokémon of your choice</b>. It will be a <i>var0</i>, and can have
          a custom legal movepool of your choice if it has not been defined already.
        </p>
      </div>
    `;
  }

  async connectedCallback() {
    super.connectedCallback()

    const res = await firebase.functions().httpsCallable('about_info')()
    this.bugs = res.data.bugs
    this.contact = res.data.contact
    this.guide = res.data.guide
    this.mailing = res.data.mailing
  }
}

window.customElements.define('about-app', AboutApp);
