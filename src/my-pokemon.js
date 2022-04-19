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
import { openPokedex } from './utils.js';
import * as Sprite from './shared/sprites.js';
import * as Pkmn from './shared/pokemon'
import { TeamsBadge } from './shared/badge2.js';
import * as B3 from './shared/badge3'
import {getAllPokemon} from './shared/badge-inflate'

class MyPokemon extends PolymerElement {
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

        .egg {
          display: inline-block;
          text-align: center;
          padding-left: 8px;
          padding-right: 8px;
        }

        .egg.hatching {
          background-color: rgba(0, 255, 0, 0.3);
          cursor: pointer;
        }

        #hatch {
          display: none;
        }
      </style>

      <collapsible-card>
        This web app has been redesigned. Check out
        <a href="https://next-pokemon-of-the-week.firebaseapp.com/">
          the new version
        </a>.
        While this version will continue to see maintenance, it will not
        see new features or minor bug fixes.
      </collapsible-card>

      <collapsible-card>
        <span slot="title">My Pokémon</span>
        <p>Your Pokémon are resting peacefully in the PC.</p>
        <pokemon-picker id="pokemon"></pokemon-picker>
        <div id="pokemon-dedupe"></div>
        <paper-button id="dedupe">Visually De-Duplicate (Experimental, Breaks Click)</paper-button>
      </collapsible-card>

      <collapsible-card id="card-eggs">
        <span slot="title">My Eggs</span>
        <p>Your eggs are sitting quietly.</p>
        <div id='eggs'></div>
      </collapsible-card>

      <collapsible-card id="hatch"></collapsible-card>

      <collapsible-card id="bank">
        <span slot="title">Bank (Experimental)</span>
        <p>
          Here you can place Pokémon in a bank. They can be stored there
          without any worries. However they won't be available for activities.
        </p>
        <strong>Check out new badge format</strong>
        <input id="bank-badge" placeholder="Badge" />
        <paper-button raised on-tap="bbb">Convert to new format</paper-button>
        <paper-button raised on-tap="bbb2">Convert to old format</paper-button>
        <paper-button raised on-tap="bbb3">Parse new format</paper-button>
        <br>
        <span id="bank-badge-out"></span>
        <br>
        <paper-button raised id="bank-list" on-tap="bl">List Pokémon in bank</paper-button>
        <br>
        <strong>Withdraw and Deposit</strong>
        <p>
          Right now these actions will not affect the Pokémon you have in your
          collection. This is because of the experimental nature of these
          features.
        </p>
        <p>
          Please wait ~30s after each operation just to ensure data consistency.
          This problem is undergoing investigation.
        </p>
        <p>
          Enter bank operations below in an array of arrays format:<br>
          <code>
            [<br>
              ["potw-001", 3],<br>
              ["potw-001-shiny", 1],<br>
              [badgeId, count]<br>
            ]<br>
          </code>
        </p>
        <textarea id="bank-ops">[["potw-001", 3]]</textarea>
        <br>
        <paper-button raised id="bank-withdraw" on-tap="bw">Execute Withdraw</paper-button>
        <paper-button raised id="bank-deposit" on-tap="bd">Execute Deposit</paper-button>
        <br>
        <span id="bank-op-msg"></span>
      </collapsible-card>
    `;
  }

  updatePokemon(userData) {
    const {eggs} = userData;

    this.$.pokemon.update(userData)
    this.$.pokemon.customClick = (species) => {
      openPokedex(species)
    }
    this.$.dedupe.onclick = () => {
      // Code based on snippet from shenriot
      const seen = {};
      for (const badge of getAllPokemon(userData)) {
        if (!(badge in seen)) {
          seen[badge] = 1;
        } else {
          seen[badge] = seen[badge] + 1;
        }
      }
      const sortable = Object.entries(seen).map(
          ([badge, count]) =>
              [new TeamsBadge(badge).toSimple(), (/var\d/.exec(badge) || ['var'])[0],
               new TeamsBadge(badge).toSprite(), new TeamsBadge(badge).toLabel(), badge, count]);
      sortable.sort();
      console.log(sortable)
      var res = '';
      var idx = 0;
      for (const [simple, vars, sprite, label, badge, count] of sortable) {
        res += `<sprite-pokemon badge="${badge}"
          class="pokemon-badge ${vars}" data-key="${badge}"
          data-index="${idx}"></sprite-pokemon>`;
        res += `<small>x${count}</small>`;
        idx++;
      }
      res += '';
      console.log(res)
      // This overwrites picker HTML (so may break things)
      // Clicking breaks
      // In the future, make part of picker?
      this.$['pokemon-dedupe'].innerHTML = res;
      this.$['pokemon'].style.display = 'none';
    }

    this.updateEggs(eggs);
  }

  updateEggs(eggs) {
    if (Object.values(eggs).length === 0) {
      this.$['card-eggs'].style.display = 'none';
      return;
    } else {
      this.$['card-eggs'].style.display = 'block'
    }

    const eggDuration = 60 * 60 * 24 * 7; // 1 WEEK
    let eggList = '';
    for (const egg of eggs) {
      let ageString = ''
      if (egg.laid) {
        const age = Math.floor((new Date().getTime()/1000) - egg.laid);
        ageString = `Laid ${age} seconds ago`
        if (age < 60 * 60) {
          ageString = `Laid ${Math.floor(age/60)} minutes ago`
        } else if (age < 60 * 60 * 24) {
          ageString = `Laid ${Math.floor(age/3600)} hours ago`
        } else {
          ageString = `Laid ${Math.floor(age/3600/24)} days ago`
        }
      } else {
        const {hatch} = egg
        const hatchTime = hatch - (new Date().getTime() / 1000)
        if (hatchTime < 60 * 60) {
          ageString = 'It is moving quite a bit.'
        } else if (hatchTime < 60 * 60 * 24) {
          ageString = 'It is moving a little bit.'
        } else if (hatchTime < 60 * 60 * 48) {
          ageString = 'It is moving sometimes.'
        } else if (hatchTime < 60 * 60 * 72) {
          ageString = 'It is moving occasionally.'
        } else if (hatchTime < 60 * 60 * 96) {
          ageString = 'It is moving infrequently.'
        } else if (hatchTime < 60 * 60 * 120) {
          ageString = 'It is moving rarely.'
        } else {
          ageString = 'It is not moving much right now.'
        }
      }
      const hatching = (() => {
        if (egg.laid) {
          const age = Math.floor((new Date().getTime()/1000) - egg.laid);
          return age > eggDuration
        }
        const {hatch} = egg
        return  Math.floor((new Date().getTime()/1000)) > hatch
      })()
      eggList += `
      <div class="egg ${hatching ? "hatching" : ""}" title="${ageString}" data-species="${egg.species}">
        <img src="${Sprite.egg(egg.species)}" />
        ${hatching ? "<br>Your egg is hatching!" : `<br>${ageString}`}
      </div>
      `
    }
    this.$.eggs.innerHTML = eggList;

    window.requestAnimationFrame(() => {
      this.$['card-eggs'].querySelectorAll(`.egg.hatching`).forEach(element => {
        element.onclick = async () => {
          await this.hatchEgg(element.dataset.species);
        }
      })
    })
  }

  async hatchEgg(key) {
    console.log('Hatching', key);
    document.getElementById('egg-dialog').open()
    document.getElementById('egg-dialog-text').innerHTML = "The egg is hatching..."
    try {
      const res = await firebase.functions().httpsCallable('hatch')({ key });
      const species = res.data.species
      const html = `<sprite-pokemon badge="${species}"></sprite-pokemon><br>
        Your egg hatched into ${Pkmn.get(species).species}!`
      document.getElementById('egg-dialog-text').innerHTML = html;
    } catch (err) {
      document.getElementById('egg-dialog-text').innerHTML = err;
    }
  }

  bbb() {
    const orig = this.$['bank-badge'].value
    const next = B3.Badge.fromLegacy(orig)
    this.$['bank-badge-out'].innerText = next.toString()
  }

  bbb2() {
    const orig = this.$['bank-badge'].value
    const next = new B3.Badge(orig)
    this.$['bank-badge-out'].innerText = next.toLegacyString()
  }

  bbb3() {
    const orig = this.$['bank-badge'].value
    const next = new B3.Badge(orig)
    this.$['bank-badge-out'].innerText = JSON.stringify(next)
  }

  async bl() {
    // Just re-using this egg-dialog but could change it to another dialog type later.
    document.getElementById('egg-dialog').open()
    document.getElementById('egg-dialog-text').innerHTML = "Listing from bank..."
    try {
      const res = await firebase.functions().httpsCallable('bank_list')()
      const {pokemon, notices} = res.data
      const html = `<strong>Notices</strong>
        <br>${notices.join('<br>')}<br>` + (() => {
          let spriteHtml = ''
          for (const [id, count] of Object.entries(pokemon)) {
            if (count <= 0) continue
            const badge = new B3.Badge(id)
            const sprite = badge.toSprite()
            const legacy = badge.toLegacyString()
            spriteHtml += `<sprite-pokemon badge="${sprite}"></sprite-pokemon>
              x${count} (${legacy} -> ${id})<br>`
          }
          return spriteHtml
        })()
      document.getElementById('egg-dialog').close()
      document.getElementById('egg-dialog').open()
      document.getElementById('egg-dialog-text').innerHTML = html;
    } catch (err) {
      document.getElementById('egg-dialog-text').innerHTML = err;
    }
  }

  async bd() {
    document.getElementById('egg-dialog').open()
    document.getElementById('egg-dialog-text').innerHTML = "Operating in bank..."
    console.log(this.$['bank-ops'].value)
    try {
      const operations = JSON.parse(this.$['bank-ops'].value)
      const res = await firebase.functions().httpsCallable('bank_deposit')({ operations })
      const {notices} = res.data
      const html = `<strong>Notices</strong>
        <br>${notices.join('<br>')}`
      document.getElementById('egg-dialog-text').innerHTML = html;
    } catch (err) {
      document.getElementById('egg-dialog-text').innerHTML = err;
    }
  }

  async bw() {
    document.getElementById('egg-dialog').open()
    document.getElementById('egg-dialog-text').innerHTML = "Operating in bank..."
    console.log(this.$['bank-ops'].value)
    try {
      const operations = JSON.parse(this.$['bank-ops'].value)
      const res = await firebase.functions().httpsCallable('bank_withdraw')({ operations })
      const {notices} = res.data
      const html = `<strong>Notices</strong>
        <br>${notices.join('<br>')}`
      document.getElementById('egg-dialog-text').innerHTML = html;
    } catch (err) {
      document.getElementById('egg-dialog-text').innerHTML = err;
    }
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
  }
}

window.customElements.define('my-pokemon', MyPokemon);
