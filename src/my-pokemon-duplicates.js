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

class MyPokemonDuplicates extends PolymerElement {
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
        <p>Your Pokemon are waiting patiently.</p>
        <div id='pokemon'></div>
      </div>
    `;
  }

  updatePokemon(userData) {
    const {currentBadges, eggs, settings} = userData;

    if (settings && settings.pokeindex) {
      currentBadges.sort()
    }

    let pokemonList = '';
    for (const badge of currentBadges) {
      pokemonList += `<div class="badge-${badge} badge"><img src='https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-pokeball.png?alt=media'/></div>`

      if (this.pokemon[badge]) {
        window.requestAnimationFrame(() => {
          const p = this.pokemon[badge]
          const badgeHtml = `<img src="${this.getPokemonBadge(badge)}" alt="${p.species}" title="${p.species}" />`;
          this.$.pokemon.querySelectorAll(`.badge-${badge}`).forEach(element => {
            element.innerHTML = badgeHtml;
          });
        })
      } else {
        this.db.collection('badges').doc(badge).get().then(doc => {
          const {pokedex, species} = doc.data();
          this.pokemon[badge] = {
            pokedex,
            species,
            type1,
            type2,
          }
          localStorage.pokemon = JSON.stringify(this.pokemon)
          const badgeHtml = `<img src="${this.getPokemonBadge(badge)}" alt="${species}" title="${species}" />`;
          this.$.pokemon.querySelectorAll(`.badge-${badge}`).forEach(element => {
            element.innerHTML = badgeHtml;
          });
        }).catch(err => {
          console.error(err);
        });
      }
    }

    this.$.pokemon.innerHTML = pokemonList;

    for (const badge of currentBadges) {
      this.$.pokemon.querySelectorAll(`.badge-${badge}`).forEach(element => {
        element.onclick = () => {
          this.pokedexInfo(badge);
        };
      })
    }
  }

  getPokemonBadge(badgeId) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png?alt=media`;
  }

  pokedexInfo(badgeId) {
    document.getElementById('release-dialog').open();

    document.getElementById('release-text').innerHTML = 'Release this Pokemon?';
    // Marie Kondo easter egg
    if (Math.random() < 0.25) { // 25% of the time
      document.getElementById('release-text').innerHTML = 'Does this Pokemon spark joy?';
    }

    document.getElementById('release-title').innerText = this.pokemon[badgeId].species;
    document.getElementById('release-img').src = `https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png` +
    `?alt=media`;
    document.getElementById('release-confirm').style.display = 'block';
    document.getElementById('release-dismiss').innerText = 'Cancel';

    document.getElementById('release-confirm').onclick = () => {
      document.getElementById('release-confirm').style.display = 'none';
      document.getElementById('release-text').innerHTML = '...';

      // Make API call
      firebase.functions().httpsCallable('release')({
        pokemon: badgeId
      })
      .then(res => {
        const {html} = res.data;
        document.getElementById('release-text').innerHTML = html;
        document.getElementById('release-dismiss').innerText = 'Done';
      })
    };
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    const dbCache = new Date().getTime() - 1000 * 60 * 60 * 24 * 7 // 1 week
    if (!localStorage.pokemon || new Date(localStorage.dbCache) < dbCache) {
      localStorage.pokemon = '{}'
      localStorage.dbCache = new Date().getTime()
    }
    this.pokemon = JSON.parse(localStorage.pokemon)
  }
}

window.customElements.define('my-pokemon-duplicates', MyPokemonDuplicates);
