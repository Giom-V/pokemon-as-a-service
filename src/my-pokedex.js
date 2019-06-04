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

      <div class="card" id="card">
        <h1>Registered Pokemon</h1>
        <p>All of these Pokemon have been registered in your Pokedex. Tap on a Pokemon to view their Pokedex entry.</p>
        <p><b>Kanto Pokedex:</b> <span id="count-kanto"></span> / 151</p>
        <div id='kanto-pokemon'>
          Collecting data from Professor Oak...
        </div>
        
        <p><b>Johto Pokedex:</b> <span id="count-johto">?</span> / 100</p>
        <div id='johto-pokemon'>
          Collecting data from Professor Elm...
        </div>

        <paper-toggle-button id="living-dex-toggle">Living Dex</paper-toggle-button>

        <div id="api-messages"></div>
      </div>
    `;
  }

  updatePokemon(data, livingDex) {
    if (data) {
      this.currentBadges = data.currentBadges
      // Invalidate pokedex data
      this.pokedexBadges = undefined
    }

    this.$['card'].querySelectorAll('.badge').forEach(element => {
      element.classList.add('uncaught')
    })

    if (livingDex) {
      const kantoSet = new Set();
      const kantoBadges = this.currentBadges.sort().filter(badgeId => {
        return parseInt(badgeId.substring(5)) <= 151
      })
      
      for (const badge of kantoBadges) {
        kantoSet.add(badge)
        this.$['kanto-pokemon'].querySelector(`#badge-${badge}`).classList.remove('uncaught')
        this.$['kanto-pokemon'].querySelector(`#badge-${badge}`).onclick = () => {
          this.pokedexInfo(badge);
        }
        if (!this.pokemon[badge]) {
          this.db.collection('badges').doc(badge).get().then(doc => {
            const {pokedex, species, type1, type2} = doc.data();
            this.pokemon[badge] = {
              pokedex,
              type1,
              type2,
              species
            }
            this.$['kanto-pokemon'].querySelector(`#badge-${badge} img`).alt = species
            if (!window.localStorageDisabled) {
              localStorage.pokemon = JSON.stringify(this.pokemon)
            }
          }).catch(err => {
            console.error(err);
          });
        } else {
          this.$['kanto-pokemon'].querySelector(`#badge-${badge} img`).alt = this.pokemon[badge].species
        }
      }

      this.$['count-kanto'].innerText = kantoSet.size
      if (kantoSet.size === 151) {
        this.$['count-kanto'].innerText += ' 🎉'
      }

      const johtoSet = new Set();
      const johtoBadges = this.currentBadges.sort().filter(badgeId => {
        return parseInt(badgeId.substring(5)) > 151 && parseInt(badgeId.substring(5)) <= 251
      })
      
      for (const badgeId of johtoBadges) {
        johtoSet.add(badgeId)
        // potw-201-a
        // ^^^^^^^^
        const badge = badgeId.substring(0, 8)
        this.$['johto-pokemon'].querySelector(`#badge-${badge}`).classList.remove('uncaught')
        this.$['johto-pokemon'].querySelector(`#badge-${badge}`).onclick = () => {
          this.pokedexInfo(badge);
        }
        if (!this.pokemon[badge]) {
          this.db.collection('badges').doc(badge).get().then(doc => {
            const {pokedex, species, type1, type2} = doc.data();
            this.pokemon[badge] = {
              pokedex,
              species,
              type1,
              type2
            }
            this.$['johto-pokemon'].querySelector(`#badge-${badge} img`).alt = species
            if (!window.localStorageDisabled) {
              localStorage.pokemon = JSON.stringify(this.pokemon)
            }
          }).catch(err => {
            console.error(err);
          });
        } else {
          this.$['johto-pokemon'].querySelector(`#badge-${badge} img`).alt = this.pokemon[badge].species
        }
      }

      this.$['count-johto'].innerText = johtoSet.size
      if (johtoSet.size === 100) {
        this.$['johto-kanto'].innerText += ' 🎉'
      }

      return
    }

    this.$['count-kanto'].innerText = '?'

    if (!this.pokedexBadges) {
      firebase.functions().httpsCallable('user_pokedex')().then(res => {
        this.pokedexBadges = res.data
        this.populatePokedex()
      }).catch((err) => {
        this.$['api-messages'].innerText = `Error getting Pokedex data: ${err}`
      })
      return;
    }
    this.populatePokedex()
  }

  populatePokedex() {
    const kantoBadges = this.pokedexBadges.kanto.sort()
    this.$['count-kanto'].innerText = kantoBadges.length
    if (kantoBadges.length === 151) {
      this.$['count-kanto'].innerText += ' 🎉'
    }
    for (const badge of kantoBadges) {
      this.$['kanto-pokemon'].querySelector(`#badge-${badge}`).classList.remove('uncaught')
      this.$['kanto-pokemon'].querySelector(`#badge-${badge}`).onclick = () => {
        this.pokedexInfo(badge);
      }
      if (!this.pokemon[badge]) {
        this.db.collection('badges').doc(badge).get().then(doc => {
          const {pokedex, species, type1, type2} = doc.data();
          this.pokemon[badge] = {
            pokedex,
            type1,
            type2,
            species,
          }
          this.$['kanto-pokemon'].querySelector(`#badge-${badge} img`).alt = species
          if (!window.localStorageDisabled) {
            localStorage.pokemon = JSON.stringify(this.pokemon)
          }
        }).catch(err => {
          console.error(err);
        });
      } else {
        this.$['kanto-pokemon'].querySelector(`#badge-${badge} img`).alt = this.pokemon[badge].species
      }
    }

    const johtoBadges = this.pokedexBadges.johto.sort()
    this.$['count-johto'].innerText = johtoBadges.length
    if (johtoBadges.length === 100) {
      this.$['johto-kanto'].innerText += ' 🎉'
    }
    for (const badgeId of johtoBadges) {
      // potw-201-a
      // ^^^^^^^^
      const badge = badgeId.substring(0, 8)
      this.$['johto-pokemon'].querySelector(`#badge-${badge}`).classList.remove('uncaught')
      this.$['johto-pokemon'].querySelector(`#badge-${badge}`).onclick = () => {
        this.pokedexInfo(badge);
      }
      if (!this.pokemon[badge]) {
        this.db.collection('badges').doc(badge).get().then(doc => {
          const {pokedex, species, type1, type2} = doc.data();
          this.pokemon[badge] = {
            pokedex,
            species,
            type1,
            type2,
          }
          this.$['johto-pokemon'].querySelector(`#badge-${badge} img`).alt = species
          if (!window.localStorageDisabled) {
            localStorage.pokemon = JSON.stringify(this.pokemon)
          }
        }).catch(err => {
          console.error(err);
        });
      } else {
        this.$['johto-pokemon'].querySelector(`#badge-${badge} img`).alt = this.pokemon[badge].species
      }
    }
  }

  getPokemonBadge(badgeId) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png?alt=media`;
  }

  pokedexInfo(badgeId) {
    document.getElementById('dex-dialog').open();
    document.getElementById('dex-img').src = this.getPokemonBadge(badgeId);
    if (badgeId) {
      document.getElementById('dex-title').innerText = this.pokemon[badgeId].species;
      document.getElementById('dex-subtitle').innerHTML = `${this.pokemon[badgeId].type2 ?
          `<span class="type ${this.pokemon[badgeId].type1}"></span> / ` +
            `<span class="type ${this.pokemon[badgeId].type2}"></span>` :
          `<span class="type ${this.pokemon[badgeId].type1}"></span>`}`;
      document.getElementById('dex-text').innerText = this.pokemon[badgeId].pokedex;
    } else {
      document.getElementById('dex-title').innerText = 'Misingno';
      document.getElementById('dex-text').innerText = 'A mysterious creature that nobody has ever ' +
        'seen. It has been said that nobody should see it.';
    }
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

    let kantoBadgeHtml = '';
    for (let i = 1; i <= 151; i++) {
      const id = i.toString().padStart(3, '0')
      kantoBadgeHtml += `<div class="badge-${id} badge uncaught" id="badge-potw-${id}">` +
        `<img src='https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-${id}.png?alt=media'/>` +
        `</div>`

      const badge = `potw-${id}`
      if (!this.pokemon[badge]) {
        this.db.collection('badges').doc(badge).get().then(doc => {
          const {pokedex, species, type1, type2} = doc.data();
          this.pokemon[badge] = {
            pokedex,
            species,
            type1,
            type2,
          }
          
          if (!window.localStorageDisabled) {
            localStorage.pokemon = JSON.stringify(this.pokemon)
          }
        }).catch(err => {
          console.error(err);
        });
      }
      window.requestAnimationFrame(() => {
        this.$['kanto-pokemon'].querySelector(`#badge-${badge} img`).alt = this.pokemon[badge].species
      })
    }
    this.$['kanto-pokemon'].innerHTML = kantoBadgeHtml;

    let johtoBadgeHtml = '';
    for (let i = 152; i <= 251; i++) {
      const id = i.toString().padStart(3, '0')
      johtoBadgeHtml += `<div class="badge-${id} badge uncaught" id="badge-potw-${id}">` +
        `<img src='https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-${id}.png?alt=media'/>` +
        `</div>`

      const badge = `potw-${id}`
      if (!this.pokemon[badge]) {
        this.db.collection('badges').doc(badge).get().then(doc => {
          const {pokedex, species, type1, type2} = doc.data();
          this.pokemon[badge] = {
            pokedex,
            species,
            type1,
            type2,
          }
          
          if (!window.localStorageDisabled) {
            localStorage.pokemon = JSON.stringify(this.pokemon)
          }
        }).catch(err => {
          console.error(err);
        });
      }
      window.requestAnimationFrame(() => {
        this.$['johto-pokemon'].querySelector(`#badge-${badge} img`).alt = this.pokemon[badge].species
      })
    }
    this.$['johto-pokemon'].innerHTML = johtoBadgeHtml;

    this.$['living-dex-toggle'].onclick = () => {
      if (this.$['living-dex-toggle'].checked) {
        this.updatePokemon(undefined, true)
      } else {
        this.updatePokemon()
      }
    }
  }
}

window.customElements.define('my-pokedex', MyPokedex);
