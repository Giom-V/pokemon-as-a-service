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
      </style>

      <div class="card">
        <h1>Registered Pokemon</h1>
        <p>All of these Pokemon have been registered in your Pokedex. Tap on a Pokemon to view their Pokedex entry.</p>
        <p><b>Kanto Pokedex:</b> <span id="count-kanto">?</span> / 151
        <div id='pokemon'>
            Loading...
        </div>
      </div>
    `;
  }

  updatePokemon() {
    firebase.functions().httpsCallable('user_pokedex')().then(res => {
        const currentBadges = res.data.data.sort()
        this.$['count-kanto'].innerText = currentBadges.length
        let pokemonList = '';
        for (const badge of currentBadges) {
          pokemonList += `<div class="badge-${badge} badge"><img src='https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-pokeball.png?alt=media'/></div>`
    
          if (this.pokemon[badge]) {
            window.requestAnimationFrame(() => {
              const p = this.pokemon[badge]
              const badgeHtml = `<img src="${p.url}" alt="${p.species}" title="${p.species}" />`;
              this.$.pokemon.querySelectorAll(`.badge-${badge}`).forEach(element => {
                element.innerHTML = badgeHtml;
              });
            })
          } else {
            this.getPokemonBadge(badge).then(url => {
              this.db.collection('badges').doc(badge).get().then(doc => {
                const {pokedex, species} = doc.data();
                this.pokemon[badge] = {
                  pokedex,
                  species,
                  url
                }
                const badgeHtml = `<img src="${url}" alt="${species}" title="${species}" />`;
                this.$.pokemon.querySelectorAll(`.badge-${badge}`).forEach(element => {
                  element.innerHTML = badgeHtml;
                });
              }).catch(err => {
                console.error(err);
              });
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
  }
}

window.customElements.define('my-pokedex', MyPokedex);
