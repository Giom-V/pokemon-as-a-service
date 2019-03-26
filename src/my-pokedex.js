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

class MyPokedex extends PolymerElement {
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

        .badge.uncaught {
          filter: grayscale(100%);
          opacity: 0.5;
          cursor: initial;
        }
      </style>

      <div class="card">
        <h1>Registered Pokemon</h1>
        <p>All of these Pokemon have been registered in your Pokedex. Tap on a Pokemon to view their Pokedex entry.</p>
        <p><b>Kanto Pokedex:</b> <span id="count-kanto">?</span> / 151</p>
        <div id='kanto-pokemon'>
          Collecting data from Professor Oak...
        </div>
        <!--
        <p><b>Johto Pokedex:</b> <span id="count-johto">?</span> / 100</p>
        <div id='johto-pokemon'>
          Collecting data from Professor Elm...
        </div>
        -->
      </div>
    `;
  }

  updatePokemon() {
    firebase.functions().httpsCallable('user_pokedex')().then(res => {
      const kantoBadges = res.data.kanto.sort()
      this.$['count-kanto'].innerText = kantoBadges.length
      for (const badge of kantoBadges) {
        this.$['kanto-pokemon'].querySelector(`#badge-${badge}`).classList.remove('uncaught')
        this.$['kanto-pokemon'].querySelector(`#badge-${badge}`).onclick = () => {
          this.pokedexInfo(badge);
        }
        this.db.collection('badges').doc(badge).get().then(doc => {
          const {pokedex, species} = doc.data();
          this.pokemon[badge] = {
            pokedex,
            species
          }
        }).catch(err => {
          console.error(err);
        });
      }

      const johtoBadges = res.data.johto.sort()
      this.$['count-johto'].innerText = johtoBadges.length
      for (const badge of johtoBadges) {
        this.$['johto-pokemon'].querySelector(`#badge-${badge}`).classList.remove('uncaught')
        this.$['johto-pokemon'].querySelector(`#badge-${badge}`).onclick = () => {
          this.pokedexInfo(badge);
        }
        this.db.collection('badges').doc(badge).get().then(doc => {
          const {pokedex, species} = doc.data();
          this.pokemon[badge] = {
            pokedex,
            species
          }
        }).catch(err => {
          console.error(err);
        });
      }
    })

  }

  getPokemonBadge(badgeId) {
    const pathRef = this.storage.ref(`badges/${badgeId}.png`);
    return pathRef.getDownloadURL();
  }

  pokedexInfo(badgeId) {
    document.getElementById('dex-dialog').open();
    document.getElementById('dex-img').src = `https://firebasestorage.googleapis.com/v0/b/` +
      `pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png` +
      `?alt=media`;
    if (badgeId) {
      document.getElementById('dex-title').innerText = this.pokemon[badgeId].species;
      document.getElementById('dex-text').innerText = this.pokemon[badgeId].pokedex;
    } else {
      document.getElementById('dex-title').innerText = 'Misingno';
      document.getElementById('dex-text').innerText = 'A mysterious creature that nobody has ever seen. It has been said that nobody should see it.';
    }
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.pokemon = {}
    let badgeHtml = '';
    for (let i = 1; i <= 151; i++) {
      const id = i.toString().padStart(3, '0')
      badgeHtml += `<div class="badge-${id} badge uncaught" id="badge-potw-${id}"><img src='https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-${id}.png?alt=media'/></div>`
    }
    this.$['kanto-pokemon'].innerHTML = badgeHtml;
  }
}

window.customElements.define('my-pokedex', MyPokedex);
