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

        .badge {
          padding: 8px;
          cursor: pointer;
          display: inline-block;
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

      <div class="card" id="hatch"></div>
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
    const eggDuration = 60 * 60 * 24 * 10;
    pathRef.getDownloadURL().then(url => {
      let eggList = '';
      for (const [key, egg] of Object.entries(eggs)) {
        const age = Math.floor((new Date().getTime()/1000) - egg.laid.seconds);
        let id = `egg-${Math.random()}`
        if (age > eggDuration) {
          // Hatches after 10 days or so, with some fuzziness for time zones
          id = `egg-${key}`
        }
        eggList += `
        <div class="egg" title="Laid ${age} seconds ago" id="${id}">
          <img src="${url}" />
          ${(age > eggDuration) ? "<br>Your egg is hatching!" : ""}
        </div>
        `
      }
      this.$.eggs.innerHTML = eggList;

      for (const [key, egg] of Object.entries(eggs)) {
        const age = Math.floor((new Date().getTime()/1000) - egg.laid.seconds);
        if (age > eggDuration) {
          const eggCard = this.$['card-eggs'].querySelector(`#egg-${key}`);
          eggCard.style.cursor = "pointer";
          eggCard.onclick = () => {
            this.hatchEgg(key);
          }
        }
      }
    });
  }

  hatchEgg(key) {
    console.log('Hatching', key);
    // Gotta remove the egg, gotta add a new badge
    const userId = firebase.auth().currentUser.uid;
    this.db.collection('users').doc(userId).get().then(doc => {
      const {eggs, currentBadges} = doc.data();
      delete eggs[key]
      currentBadges.push(key);
      this.db.collection('users').doc(userId).update({
        eggs,
        currentBadges
      }).then(() => {
        this.db.collection('badges').doc(key).get().then(doc => {
          const {species} = doc.data();
          this.getPokemonBadge(key).then(url => {
            const eggCard = this.$.hatch;
            eggCard.innerHTML = `
              <img src="${url}" /><br>
              Your egg hatched into ${species}!`
          });
        });
      });
    });
  }

  getPokemonBadge(badgeId) {
    const pathRef = this.storage.ref(`badges/${badgeId}.png`);
    return pathRef.getDownloadURL();
  }

  pokedexInfo(badgeId) {
    document.getElementById('dex-title').innerText = badgeId;
    document.getElementById('dex-text').innerText = '...';
    document.getElementById('dex-dialog').open();

    this.db.collection('badges').doc(badgeId).get().then(doc => {
      const {species} = doc.data();
      this.db.collection('pokemon-species').doc(species).get().then(doc => {
        const {pokedex} = doc.data();

        document.getElementById('dex-title').innerText = species;
        document.getElementById('dex-text').innerText = pokedex;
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
