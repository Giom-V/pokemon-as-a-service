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

class MyPokemon extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        #pokemon {
          display: inline-flex;
        }

        .badge {
          padding: 8px;
          cursor: inherit;
        }
      </style>

      <div class="card">
        <h1>My Pokemon</h1>
        <p>All of your Pokemon are sitting in the PC.</p>
        <div id='pokemon'></div>
      </div>

      <div class="card" id="card-eggs">
        <h1>My Eggs</h1>
        <p>All of your eggs are resting peacefully.</p>
        <div id='eggs'></div>
      </div>

      <paper-dialog id="dex-dialog">
        <h1 id="dex-title">Missingno</h1>
        <p id="dex-text">A strange creature that nobody has ever seen</p>
        <paper-button dialog-confirm>Okay</paper-button>
      </paper-dialog>
    `;
  }

  updatePokemon(userData) {
    const {currentBadges, eggs} = userData;
    let pokemonList = '';
    for (const badge of currentBadges) {
      pokemonList += `<div id="badge-${badge}" class="badge">*</div>`

      this.getPokemonBadge(badge).then(url => {
        this.db.collection('badges').doc(badge).get().then(doc => {
          const {species} = doc.data();
          const badgeHtml = `<img src="${url}" alt="${species}" title="${species}" />`;
          this.$.pokemon.querySelector(`#badge-${badge}`).innerHTML = badgeHtml;
        }).catch(err => {
          console.error(err);
        });
      });
    }

    this.$.pokemon.innerHTML = pokemonList;

    for (const badge of currentBadges) {
      this.$.pokemon.querySelector(`#badge-${badge}`).onclick = () => {
        this.pokedexInfo(badge);
      };
    }

    this.updateEggs(eggs);
  }

  updateEggs(eggs) {
    if (Object.values(eggs).length === 0) {
      this.$['card-eggs'].style.display = 'none';
      return;
    }

    const pathRef = this.storage.ref(`badges/potw-egg-g7.png`);
    pathRef.getDownloadURL().then(url => {
      let eggList = '';
      for (const egg of Object.values(eggs)) {
        eggList += `
        <div class="egg" title="Laid ${egg.laid}">
          <img src="${url}" />
        </div>
        `
      }
      this.$.eggs.innerHTML = eggList;
    });
  }

  getPokemonBadge(badgeId) {
    const pathRef = this.storage.ref(`badges/${badgeId}.png`);
    return pathRef.getDownloadURL();
  }

  pokedexInfo(badgeId) {
    this.$['dex-title'].innerText = badgeId;
    this.$['dex-text'].innerText = "...";
    this.$['dex-dialog'].open();

    this.db.collection('badges').doc(badgeId).get().then(doc => {
      const {species} = doc.data();
      this.db.collection('pokemon-species').doc(species).get().then(doc => {
        const {pokedex} = doc.data();
        this.$['dex-title'].innerText = species;
        this.$['dex-text'].innerText = pokedex;
      });
    });
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
  }
}

window.customElements.define('my-pokemon', MyPokemon);
