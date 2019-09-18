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
import { Badge } from './badge.util.js';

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

      <div class="card">
        <h1>My Pokemon</h1>
        <p>Your Pokemon are resting peacefully in the PC.</p>
        <div id='pokemon'></div>
      </div>

      <div class="card" id="card-eggs">
        <h1>My Eggs</h1>
        <p>Your eggs are sitting quietly.</p>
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
      pokemonList += `<div class="badge-${badge} badge">` +
        `<img src='https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-pokeball.png?alt=media'/>` +
        `</div>`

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
          const {pokedex, species, type1, type2} = doc.data();
          this.pokemon[badge] = {
            pokedex,
            species,
            type1,
            type2
          }
          if (!window.localStorageDisabled) {
            localStorage.pokemon = JSON.stringify(this.pokemon)
          }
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

    this.updateEggs(eggs);
  }

  updateEggs(eggs) {
    if (Object.values(eggs).length === 0) {
      this.$['card-eggs'].style.display = 'none';
      return;
    }

    const pathRef = this.storage.ref(`badges/potw-egg-g2.png`);
    const eggDuration = 60 * 60 * 24 * 7; // 1 WEEK
    pathRef.getDownloadURL().then(url => {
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
          if (hatch < 60 * 60) {
            ageString = 'It is moving quite a bit.'
          } else if (hatch < 60 * 60 * 24) {
            ageString = 'It is moving a little bit.'
          } else if (hatch < 60 * 60 * 48) {
            ageString = 'It is moving sometimes.'
          } else if (hatch < 60 * 60 * 72) {
            ageString = 'It is moving occasionally.'
          } else if (hatch < 60 * 60 * 96) {
            ageString = 'It is moving infrequently.'
          } else if (hatch < 60 * 60 * 120) {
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
          <img src="${url}" />
          ${hatching ? "<br>Your egg is hatching!" : `<br>${ageString}`}
        </div>
        `
      }
      this.$.eggs.innerHTML = eggList;

      window.requestAnimationFrame(() => {
        this.$['card-eggs'].querySelectorAll(`.egg.hatching`).forEach(element => {
          element.onclick = () => {
            this.hatchEgg(element.dataset.species);
          }
        })
      })
    });
  }

  hatchEgg(key) {
    console.log('Hatching', key);
    document.getElementById('egg-dialog').open()
    document.getElementById('egg-dialog-text').innerHTML = "The egg is hatching..."
    firebase.functions().httpsCallable('hatch')({
      key
    })
    .then(res => {
      document.getElementById('egg-dialog-text').innerHTML = res.data.html;
    }).catch(err => {
      document.getElementById('egg-dialog-text').innerHTML = err;
    })
  }

  getPokemonBadge(badgeId) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png?alt=media`;
  }

  pokedexInfo(badgeId) {
    document.getElementById('dex-dialog').open();

    document.getElementById('dex-title').innerText = this.pokemon[badgeId].species;
    const badgeNumber = Badge.toBadge(badgeId).id
    document.getElementById('dex-subtitle').innerHTML = `
      ${this.pokemon[badgeId].type2 ?
        `<span class="type ${this.pokemon[badgeId].type1}"></span> / ` +
          `<span class="type ${this.pokemon[badgeId].type2}"></span>` :
        `<span class="type ${this.pokemon[badgeId].type1}"></span>
      `} <small>#${badgeNumber}</small>`;
    document.getElementById('dex-img').src = `https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png` +
    `?alt=media`;
    document.getElementById('dex-text').innerText = this.pokemon[badgeId].pokedex;
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    const dbCache = new Date().getTime() - 1000 * 60 * 60 * 24 * 7 // 1 week
    this.pokemon = {}

    if (!window.localStorageDisabled) {
      if (!localStorage.pokemon || new Date(localStorage.dbCache) < dbCache) {
        localStorage.pokemon = '{}'
        localStorage.dbCache = new Date().getTime()
      }
      this.pokemon = JSON.parse(localStorage.pokemon)
    }
  }
}

window.customElements.define('my-pokemon', MyPokemon);
