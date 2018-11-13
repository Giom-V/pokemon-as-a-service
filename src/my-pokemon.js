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
    fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/hatch', {
      method: 'POST',
      body: JSON.stringify({
        key,
        userId: firebase.auth().currentUser.uid
      })
    }).then(res => res.json())
    .then(res => {
      console.log(res)
      const eggCard = this.$.hatch;
      eggCard.innerHTML = res.html;
    })
  }

  getPokemonBadge(badgeId) {
    const pathRef = this.storage.ref(`badges/${badgeId}.png`);
    return pathRef.getDownloadURL();
  }

  pokedexInfo(badgeId) {
    document.getElementById('dex-dialog').open();

    document.getElementById('dex-title').innerText = this.pokemon[badgeId].species;
    document.getElementById('dex-img').src = `https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png` +
    `?alt=media`;
    document.getElementById('dex-text').innerText = this.pokemon[badgeId].pokedex;
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.pokemon = {}
  }
}

window.customElements.define('my-pokemon', MyPokemon);
