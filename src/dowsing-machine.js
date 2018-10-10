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

class DowsingMachine extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;

          padding: 10px;
        }
      </style>

      <div class="card" id="card">
        Scanning the area with the dowsing machine...<br>
        <img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/Key_Dowsing_MCHN_Sprite.png?alt=media&token=7e994ba2-5361-4a51-8f39-eb2c0ec89415" />
      </div>
    `;
  }

  getItemIcon(key) {
    const pathRef = this.storage.ref(`badges/potw-item-${key}.png`);
    return pathRef.getDownloadURL();
  }

  foundItem(item) {
    const userId = firebase.auth().currentUser.uid;
    // Check if the user has already gotten this item
    this.db.collection('users').doc(userId).get().then(doc => {
      const {items, hiddenItemsFound} = doc.data();
      if (hiddenItemsFound && hiddenItemsFound.includes(hiddenItem)) {
        this.$.card.innerHTML = `There was something here before, but you have picked it up.`
      } else {
        hiddenItemsFound.push(hiddenItem);
        items[item] = !items[item] ? 1 : items[item] + 1;
        this.db.collection('users').doc(userId).update({
          hiddenItemsFound,
          items
        })
        console.log(item);
        this.getItemIcon(item)
          .then(url => {
            this.$.card.innerHTML = `You found a ${item}! The ${item} was placed in your bag.<br>
              <img src="${url}" title="${item}" />`
          })
      }
    });
  }

  foundEgg(egg) {
    const userId = firebase.auth().currentUser.uid;
    // Check if the user has already gotten this Pokemon
    this.db.collection('users').doc(userId).get().then(doc => {
      const {currentBadges, eggs} = doc.data();
      if (currentBadges.includes(egg) || eggs[egg]) {
        this.$.card.innerHTML = `There was Pokemon nest here, but it is empty now.`
      } else {
        eggs[egg] = {laid: firebase.firestore.FieldValue.serverTimestamp()};
        this.db.collection('users').doc(userId).update({
          eggs
        })
        console.log(egg);
        this.storage.ref('badges/potw-egg-g7.png')
          .getDownloadURL()
          .then(url => {
            this.$.card.innerHTML = `You found an egg! You carefully picked up the egg.<br>
              <img src="${url}" title="Egg" />`
          })
      }
    });
  }

  foundPokemon(pkmn) {
    const userId = firebase.auth().currentUser.uid;
    // Check if the user has already gotten this Pokemon
    this.db.collection('users').doc(userId).get().then(doc => {
      const {currentBadges} = doc.data();
      if (currentBadges.includes(pkmn)) {
        this.$.card.innerHTML = `You spotted some footprints, but the owner appears to be long gone.`
      } else {
        currentBadges.push(pkmn);
        this.db.collection('users').doc(userId).update({
          currentBadges
        })
        this.db.collection('badges').doc(pkmn).get().then(doc => {
          const {species} = doc.data();
          console.log(pkmn);
          this.storage.ref(`badges/${pkmn}.png`)
            .getDownloadURL()
            .then(url => {
              this.$.card.innerHTML = `You found a wild ${species}! Looks like it wants to stay with you.<br>
                <img src="${url}" title="${species}" />`
            })
        });

      }
    });
  }

  ready() {
      super.ready();
      const hiddenId = window.location.search.substr(1);
      this.db = firebase.firestore();
      this.storage = firebase.storage();

      firebase.auth().onAuthStateChanged((user) => {
        if (user) {
          this.db.collection('hiddenItems').doc(hiddenId).get().then(doc => {
            if (doc.exists) {
              const hiddenItem = doc.id;
              const {item, egg, encounter} = doc.data();
              if (item) {
                this.foundItem(item);
              } else if (egg) {
                this.foundEgg(egg);
              } else if (encounter) {
                this.foundPokemon(encounter);
              } else {
                this.$.card.innerHTML = `Nothing was found nearby.`
              }
            } else {
              this.$.card.innerHTML = `Nothing was found nearby.`
            }
          });
        } else {
          // Don't do anything.
        }
      });
  }
}

window.customElements.define('dowsing-machine', DowsingMachine);
