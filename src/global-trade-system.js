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

class GlobalTradeSystem extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        #listings > .card {
          display: inline-block;
          text-align: center;
        }

        paper-button {
          background-color: red;
          color: white;
          font-size: 10pt;
        }

        paper-button[disabled] {
          background-color: #999;
        }

        .newPkmn {
          background-color: orange;
          font-weight: bold;
        }

        .error {
          color: red;
          font-size: 10pt;
          display: none;
        }

        .badge {
          padding: 8px;
          cursor: pointer;
          display: inline-block;
        }

        .selected {
          border: solid 1px #555;
        }

        #pokemon-listing {
          font-size: 10pt;
        }

        input.fancy {
          // border: none;
          // border-bottom: solid 1px blue;
        }

        input#filter-seeking, input#filter-offering {
          margin-left: 44px;
        }

        img.pokedex, img.noteworthy {
          width: 16px;
          cursor: pointer;
        }

        img.pokedex {
          filter: grayscale(100%);
        }

        img.noteworthy {
          filter: hue-rotate(320deg);
        }
      </style>

      <div class="card">
        The <b>Global Trade System</b> allows you to trade your Pokemon with trainers all around the world.
        Each trainer can list one of their Pokemon in the GTS at a time. They can then specify which
        Pokemon that they would like in return. If two trainers find a match, your Pokemon are traded!
      </div>

      <div id="my-collection" class="card">
        <p>You currently don't have any Pokemon in the GTS.</p>
        <p><b>Add one of your Pokemon below</b></p>
        <div id="pokemon"></div>
        <div id="bag" style="display:none">
          Include an item in your trade. Some items cause Pokemon to evolve!<br>
        </div>
        <input class="fancy" type="search" id="pokemon-looking-for" list="available-pokemon" />
        <span id="pokemon-looking-for-error" class="error">Pokemon cannot be found</span>
        <br>
        <span id="pokemon-listing"></span><br>
        <paper-button raised id="btn-push">Create listing</paper-button>
      </div>

      <div id="my-listing" class="card"></div>

      <strong>Filter</strong>
      <input id="filter-offering" placeholder="Trades offering..." type="search" />
      <input id="filter-seeking" placeholder="Trades seeking..." type="search" />
      <paper-toggle-button id="seek-filter-toggle">Seek only Pokemon you have</paper-toggle-button>
      <paper-toggle-button id="offer-filter-toggle">Offer only Pokemon you don't have</paper-toggle-button>

      <div id="listings">Loading data from server...</div>

      <datalist id="available-pokemon"></datalist>
    `;
  }

  loadGts() {
    this.gtsEntries = {};
    let html = '';
    const userId = firebase.auth().currentUser.uid;

    fetch('https://us-central1-pokemon-of-the-week.cloudfunctions.net/gts_query', {
        method: 'POST',
        body: JSON.stringify({
          userId
        })
      }).then(res => res.json())
      .then(querySnapshot => {
        this.$['my-collection'].style.display = 'block'
        this.$['my-listing'].style.display = 'none'
        querySnapshot.forEach(doc => {
          const data = doc.data;
          data.id = doc.id;

          if (data.user === userId) {
            // Add user details
            this.$['my-collection'].style.display = 'none'
            this.$['my-listing'].style.display = 'block'
            this.$['my-listing'].innerHTML = `<p>You have a Pokemon in the GTS</p>
              <img title="${data.species}" id="img-u-${data.id}" />
              <br>
              Looking for a <b>${data.lookingFor}</b><br><br>
              <paper-button id="btn-u-${data.id}" raised>Cancel</paper-button>
              `

            const image = this.$['my-listing'].querySelector(`#img-u-${data.id}`);
            if (image) {
              image.src = this.getPokemonBadge(data.speciesId);
            }

            window.requestAnimationFrame(() => {
              const button = this.$['my-listing'].querySelector(`#btn-u-${data.id}`);
              if (button) {
                button.onclick = () => {
                  button.disabled = true;
                  this.cancelListing(data.id);
                }
              }
            })
          }

          this.gtsEntries[data.id] = data;
          html += `<div class="card">
            <img id="img-${data.id}" alt="${data.species}" title="${data.species}" /><br>
            Offering <b>${data.species}</b> (${data.speciesId})<br>
            Seeking <b>${data.lookingFor}</b><br>
            <br>
            <paper-button id="btn-${data.id}" disabled raised>Trade</paper-button>
            ${data.noteworthy ? `<img class="noteworthy"
              data-species="${data.noteworthy}"
              src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-icon-gts.png?alt=media"
              />` : ''}
            ${data.heldItem ? `Holding <b>${data.heldItem}</b><br>` : ''}
            <img class="pokedex" data-species="${data.species}"
              data-speciesId="${data.speciesId}"
              data-offer="${data.lookingFor}"
              data-offerId="${data.lookingForId}"
              src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-dex-kanto.png?alt=media"
              />
            </div>`;

            if (this.currentBadges && !this.currentBadges.includes(data.lookingForId)) {
              // Highlight this trade
              console.log('You do not have', data.lookingForId)
              window.requestAnimationFrame(() => {
                this.$.listings.querySelector(`#btn-${data.id}`).classList.add('newPkmn')
              })
            }
            window.requestAnimationFrame(() => {
              this.$.listings.querySelector(`#img-${data.id}`).src = this.getPokemonBadge(data.speciesId);
            })

            if (this.currentBadges && 
                this.currentBadges.includes(data.lookingForId) &&
                data.user != userId) {

              window.requestAnimationFrame(() => {
                this.$.listings.querySelector(`#btn-${data.id}`).disabled = false;
              })
            }
        });

        this.$.listings.innerHTML = html;

        // Add a button listener
        window.requestAnimationFrame(() => {
          for (const id of Object.keys(this.gtsEntries)) {
            this.$.listings.querySelector(`#btn-${id}`).onclick = () => {
              this.$.listings.querySelector(`#btn-${id}`).disabled = true;
              this.makeTransaction(id);
            };
          }
          // Show how trade entry relates to your current party
          this.$.listings.querySelectorAll('.pokedex').forEach(element => {
            element.onclick = () => {
              const {species, offer, speciesid, offerid} = element.dataset;
              let speciesCount = 0, offerCount = 0
              for (const badge of this.currentBadges) {
                if (badge === speciesid) {
                  speciesCount++
                } 
                if (badge === offerid) {
                  offerCount++
                }
              }
              document.getElementById('gts-stats').open();
              document.getElementById('gts-stats-text').innerHTML =
                `You have ${speciesCount} <strong>${species}</strong>.<br>` +
                `You have ${offerCount} <strong>${offer}</strong>.`
            }
          });
          // Show how this trade will be useful
          this.$.listings.querySelectorAll('.noteworthy').forEach(element => {
            element.onclick = () => {
              document.getElementById('gts-stats').open();
              document.getElementById('gts-stats-text').innerHTML =
                `This Pokemon will evolve into <b>${element.dataset.species}</b> when you receive it.`
            }
          });
        });
        setTimeout(() => this.performFilter(), 1000);
      })
  }

  makeTransaction(tradeId) {
    firebase.functions().httpsCallable('gts_trade')({
      tradeId
    })
    .then(res => {
      // Show this in a dialog
      document.getElementById('gts-dialog').open();
      document.getElementById('gts-dialog-text').innerHTML = res.data.html
      this.loadGts();
    }).catch(err => {
      document.getElementById('gts-dialog').open();
      setTimeout(() => this.performFilter(), 1000);
      document.getElementById('gts-dialog-text').innerHTML = err
    })
  }

  createListing() {
    this.$['btn-push'].disabled = true;
    console.log('to trade', this.species);
    const pkmn = this.$['pokemon-looking-for'].value;
    console.log('looking for', pkmn);
    console.log('held item', this.heldItem)
    // Send to GTS
    const listing = {
      speciesId: this.speciesId,
      lookingFor: pkmn
    }
    if (this.heldItem) {
      listing.heldItem = this.heldItem
    }
    firebase.functions().httpsCallable('gts_upload')(listing)
      .then(res => {
        console.log(res.data)
        this.loadGts();
      })
  }

  cancelListing(tradeId) {
    firebase.functions().httpsCallable('gts_cancel')({
      tradeId
    })
    .then(_ => {
      // Deleted document
      this.loadGts();
    }).catch(() => {
      document.getElementById('gts-dialog').open();
      document.getElementById('gts-dialog-text').innerHTML = 'Error canceling listing'
    })
  }

  getPokemonId(pokeName) {
    for (const [key, pkmn] of Object.entries(this.pokemon)) {
      if (pkmn.species === pokeName) {
        return Promise.resolve(key)
      }
    }

    console.warn(`${pokeName} is not a valid Pokemon!`)
    return Promise.resolve('null') // Missingno
  }

  getPokemonBadge(badgeId) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${badgeId}.png?alt=media`;
  }

  updatePokemon(data) {
    this.currentBadges = data.currentBadges;
    this.items = data.items;

    if (data.settings && data.settings.pokeindex) {
      this.currentBadges.sort()
    }
    this.showPokemon(this.currentBadges)
    this.showItems(this.items)
    this.loadGts()
  }

  showPokemon(badges) {
    this.$['my-collection'].style.display = 'block'
    this.$['my-listing'].style.display = 'none'
    // my-pokemon.js
    let pokemonList = '';
    for (const badge of badges) {
      pokemonList += `<div class="badge-${badge} badge">` +
        `<img src='https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-pokeball.png?alt=media'/>` +
        `</div>`

      window.requestAnimationFrame(() => {
        const data = this.pokemon[badge]
        const {species} = data;
        const badgeHtml = `<img class="img-badge-${badge}" src="${this.getPokemonBadge(badge)}" alt="${species}" title="${species}" data-id="${badge}" />`;
        this.$.pokemon.querySelectorAll(`.badge-${badge}`).forEach(element => {
          element.innerHTML = badgeHtml;
        });

        window.requestAnimationFrame(() => {
          const me = this;
          this.$.pokemon.querySelectorAll(`.img-badge-${badge}`).forEach(element => {
            element.onclick = () => {
              me.handleClick(element);
            }
          });
        });
      })
    }

    this.$.pokemon.innerHTML = pokemonList;
  }

  showItems(items) {
    for (const [key, value] of Object.entries(items)) {
      if (value > 0) {
        this.$['bag'].innerHTML += `<img src="${this.getItemIcon(key)}" title="${key}" />&emsp;`
      }
    }

    const me = this
    window.requestAnimationFrame(() => {
      this.$['bag'].querySelectorAll('img').forEach(element => {
        element.onclick = () => {
          me.$['bag'].querySelectorAll('img').forEach((el) => {
            el.classList.remove('selected')
          })
          me.heldItem = element.title
          element.classList.add('selected')
        }
      })
    })
  }

  getItemIcon(key) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F` +
      `potw-item-${key}.png?alt=media`
  }

  updateListing() {
    const pkmn = this.$['pokemon-looking-for'].value;
    this.$['pokemon-listing'].innerHTML = `Trade <b>${this.species}</b> for <b>${pkmn}</b>`
  }

  handleClick(element) {
    this.species = element.title;
    this.speciesId = element.dataset.id;
    this.$.pokemon.querySelectorAll('.selected').forEach(el => {
      el.classList.remove('selected');
    });
    element.classList.add('selected');
    this.updateListing();
  }

  performFilter() {
    const offerFilter = this.$['filter-offering'].value.toLowerCase()
    const seekFilter = this.$['filter-seeking'].value.toLowerCase()
    // Perform filter
    this.$.listings.querySelectorAll('.card').forEach(card => {
      if (card.innerText.toLowerCase().includes(`offering ${offerFilter}`) &&
          card.innerText.toLowerCase().includes(`seeking ${seekFilter}`)) {
        card.style.display = 'inline-block'
      } else {
        card.style.display = 'none'
      }
      const button = card.querySelector('paper-button')
      if (this.$['seek-filter-toggle'].checked && button.disabled) {
        // Hide Pokemon if you don't have it
        card.style.display = 'none'
      }
      if (this.$['offer-filter-toggle'].checked && !button.classList.contains('newPkmn')) {
        card.style.display = 'none'
      }
    })
  }

  populateAutocomplete(pokemonMap) {
    let html = ''
    for (const [id, value] of Object.entries(pokemonMap)) {
      const {species} = value;
      html += `<option value="${species}">\n`
    }
    this.$['available-pokemon'].innerHTML = html
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        this.loadGts();
      } else {
        // Don't do anything.
      }
    });
  }

  connectedCallback() {
    super.connectedCallback();

    // Populate the datalist for autocomplete
    if (!window.localStorageDisabled && localStorage.pokemon !== '{}') {
      this.pokemon = JSON.parse(localStorage.pokemon)
      this.populateAutocomplete(this.pokemon)
    } else {
      this.db.collection('badges').get().then(snapshot => {
        if (!snapshot.empty) {
          this.pokemon = snapshot.docs.map(doc => doc.data())
          this.populateAutocomplete(this.pokemon)
        }
      })
    }

    this.$['pokemon-looking-for'].oninput = () => {
      const pkmn = this.$['pokemon-looking-for'].value;
      this.$['pokemon-looking-for-error'].style.display = 'block';
      this.$['btn-push'].disabled = 'true';

      for (const [key, value] of Object.entries(this.pokemon)) {
        if (value.species === pkmn) {
          this.$['pokemon-looking-for-error'].style.display = 'none';
          this.$['btn-push'].attributes.removeNamedItem('disabled')
          this.updateListing();
        }
      }
    }

    this.$['btn-push'].onclick = () => {
      this.createListing()
    }

    this.$['filter-offering'].oninput = () => {
      this.performFilter()
    }

    this.$['filter-seeking'].oninput = () => {
      this.performFilter()
    }

    this.$['offer-filter-toggle'].onclick = () => {
      this.performFilter();
    }

    this.$['seek-filter-toggle'].onclick = () => {
      this.performFilter();
    }

    // Add a clear-out feature to GTS dialog
    document.getElementById('gts-dialog-dismiss').onclick = () => {
      document.getElementById('gts-dialog-text').innerHTML = '...'
    }
  }
}

window.customElements.define('global-trade-system', GlobalTradeSystem);
