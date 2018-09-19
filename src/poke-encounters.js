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

class PokeEncounters extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;

          padding: 10px;
        }

        .item {
          font-size: 10pt;
        }

        .item-icon {
          padding-right: 0px;
          padding-left: 16px;
          cursor: pointer;
        }

        paper-button {
            background-color: red;
            color: white;
            font-size: 10pt;
        }

        paper-button[disabled] {
            background-color: #999;
        }

        #items-balls {
            padding-bottom: 24px;
        }

        #btn-throw.hidden {
            display: none;
        }

        #encounter-response {
          padding-top: 24px;
        }

        #encounter-response > em {
          font-size: 9pt;
        }
      </style>

      <div class="card">
        <h1>Pokeballs</h1>
        <p>
        You can use a ball to capture a Pokemon you've never seen before.
        Select the one you want to use.
        </p>

        <div id="items-balls">
            <img id="item-icon-pokeball" class="item-icon" title="pokeball" />
                x<span id="item-count-pokeball">[[pokeballs]]</span>
            <img id="item-icon-greatball" class="item-icon" title="greatball" />
                x<span id="item-count-greatball">[[greatballs]]</span>
            <img id="item-icon-ultraball" class="item-icon" title="ultraball" />
                x<span id="item-count-ultraball">[[ultraballs]]</span>
            <img id="item-icon-masterball" class="item-icon" title="masterball" />
                x<span id="item-count-masterball">[[masterballs]]</span>
        </div>

        <paper-button raised id="btn-throw" class="hidden">
            <img src$="{{selectedItem.src}}" />
            Use a {{selectedItem.title}}
        </paper-button>

        <div id="encounter-response" class="hidden">
        </div>
      </div>
    `;
  }

  static get properties() {
    return {
      pokeballs: {
          type: Number,
          value: 0,
      },
      greatballs: {
          type: Number,
          value: 0,
      },
      ultraballs: {
          type: Number,
          value: 0,
      },
      masterballs: {
          type: Number,
          value: 0
      },
      selectedItem: {
          type: Object,
          value: {
              src: '#',
              title: ''
          }
      }
    }
  }

  updateBag(userData) {
    const {items} = userData;
    this.items = items;

    for (const entry of Object.entries(items)) {
      const key = entry[0];
      const value = entry[1];

      if (key === 'pokeball') {
        this.pokeballs = value;
      } else if (key === 'greatball') {
        this.greatballs = value;
      } else if (key === 'ultraball') {
        this.ultraballs = value;
      } else if (key === 'masterball') {
        this.masterballs = value;
      }
    }
  }

  updatePokemon(userData) {
    // Need to keep store of current Pokemon
    const {currentBadges, eggs} = userData;
    this.currentBadges = currentBadges;
    this.eggs = eggs;
  }

  getItemIcon(key) {
    const pathRef = this.storage.ref(`badges/potw-item-${key}.png`);
    return pathRef.getDownloadURL();
  }

  loadPokeballIcons() {
      this.storage.ref('badges/potw-item-pokeball.png').getDownloadURL().then(url => {
        this.$['item-icon-pokeball'].src = url;
      });
      this.storage.ref('badges/potw-item-greatball.png').getDownloadURL().then(url => {
        this.$['item-icon-greatball'].src = url;
      });
      this.storage.ref('badges/potw-item-ultraball.png').getDownloadURL().then(url => {
        this.$['item-icon-ultraball'].src = url;
      });
      this.storage.ref('badges/potw-item-masterball.png').getDownloadURL().then(url => {
        this.$['item-icon-masterball'].src = url;
      });
  }

  readyPokeball(element) {
    this.selectedItem = {
        src: element.src,
        title: element.title,
    };
    this.$['btn-throw'].classList.remove('hidden');

    this.$['btn-throw'].disabled = !(this[`${element.title}s`] &&
        this[`${element.title}s`] > 0);
  }

  pokeballToCategory(pokeball) {
    return {
        pokeball: 'common',
        greatball: 'uncommon',
        ultraball: 'rare',
        masterball: 'legendary',
    }[pokeball];
  }

  upgradePokeball(pokeball) {
    return {
      pokeball: 'greatball',
      greatball: 'ultraball',
      ultraball: 'masterball',
      masterball: null,
    }[pokeball]
  }

  throwBall(pokeball) {
    if (!pokeball) return;

    this.$['encounter-response'].classList.remove('hidden');
    this.$['encounter-response'].innerHTML = "???";

    const userId = firebase.auth().currentUser.uid;
    // TODO Make capture, get pokemon, lose ball
    // Get all pokemon of the given type
    const group = this.pokeballToCategory(pokeball);
    this.db.collection('pokemon-categories').doc('pokeballs').collection(group)
      .get()
      .then(querySnapshot => {
        const availablePokemon = querySnapshot.docs.map(i => i.data().badge);
        console.log(availablePokemon);
        let iterCount = 0;
        while (true) {
          let selectedPokemon = availablePokemon[Math.floor(Math.random() * availablePokemon.length)];
          console.log(`Looking at ${selectedPokemon}`);
          if (++iterCount > 100) {
            // This is not working
            console.warn('We cannot find a unique Pokemon')
            const newBall = this.upgradePokeball(pokeball);
            if (newBall) {
              this.throwBall(newBall); // Try again with a differet ball
            }
            return;
          }
          if (!this.currentBadges.includes(selectedPokemon)) {
            return Promise.resolve(selectedPokemon);
          }
        }
      }).then(pokemon => {
        // Add to database
        if (!pokemon) return;
        console.log(`Adding ${pokemon}`);
        this.currentBadges.push(pokemon)
        return this.db.collection('users').doc(userId).update({
          currentBadges: this.currentBadges
        }).then(() => {
          return pokemon;
        })
      }).then((pokemon) => {
        if (!pokemon) return;
        // Remove current ball from inventory
        console.log(`Remove 1 ${this.selectedItem.title}`);
        if (this.items[this.selectedItem.title] && this.items[this.selectedItem.title] > 0) {
          this.items[this.selectedItem.title]--;
          return this.db.collection('users').doc(userId).update({
            items: this.items
          }).then(() => {
            return pokemon;
          })
        }
      }).then((pokemon) => {
        if (!pokemon) return;

        return this.getPokemonBadge(pokemon)
          .then(url => {
            this.getPokemonDetails(pokemon)
              .then(details => {
                this.$['encounter-response'].innerHTML = `
                  <img src="${url}" /><br>
                  You caught a wild ${details.species}!<br>
                  ${details.species} was sent to the PC!<br><br>

                  ${details.species}'s information was added to the Pokedex:<br>
                  <em>${details.pokedex}</em>
                `
              })
          })
      });
  }

  getPokemonBadge(badgeId) {
    const pathRef = this.storage.ref(`badges/${badgeId}.png`);
    return pathRef.getDownloadURL();
  }

  getPokemonDetails(badgeId) {
    return new Promise((resolve, reject) => {
      this.db.collection('badges').doc(badgeId).get().then(doc => {
        console.log(doc.data());
        const {species} = doc.data();
        this.db.collection('pokemon-species').doc(species).get().then(doc => {
          const {pokedex} = doc.data();
          resolve({species, pokedex});
        });
      });
    });
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.loadPokeballIcons();
    console.log(this.$);
    this.$['items-balls'].querySelectorAll('.item-icon').forEach(element => {
        element.onclick = () => {
            this.readyPokeball(element);
        }
    });

    this.$['btn-throw'].onclick = () => {
        this.throwBall(this.selectedItem.title);
    }
  }
}

window.customElements.define('poke-encounters', PokeEncounters);
