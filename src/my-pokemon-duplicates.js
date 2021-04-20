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
import * as Sprite from './shared/sprites.js';
import * as Pkmn from './shared/pokemon'

class MyPokemonDuplicates extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        paper-button {
          background-color: red;
          color: white;
          font-size: 10pt;
        }

        paper-button[disabled] {
          background-color: #999;
        }

        .badge {
          padding: 8px;
          cursor: pointer;
          display: inline-block;
        }
      </style>

      <div class="card">
        <h1>My Pokémon</h1>
        <p>Your Pokémon are waiting patiently with bated breath.</p>
        <pokemon-picker id="pokemon" multiple="true"></pokemon-picker>
        <paper-button raised id="btn-release" disabled="true">Release</paper-button>
        <span id="release-txt"></span>
      </div>
    `;
  }

  updatePokemon(userData) {
    const {currentBadges, settings} = userData;
    if (settings && settings.pokeindex) {
      currentBadges.sort()
    }

    this.$.pokemon.update(userData)
    this.$.pokemon.customListener = () => {
      const select = this.$.pokemon.selected
      this.$['btn-release'].disabled = select.length === 0
      const text = select.map(badge => Pkmn.get(badge).species)
      this.$['release-txt'].innerHTML = (() => {
        let mainText = `Release <b>${text.join(', ')}</b>`
        const shinies = select.filter(badge => badge.includes('shiny'))
        if (shinies.length) {
          mainText += `<br>And <b>${shinies.length.toLocaleString()} shiny Pokémon</b>`
        }
        const shinyVars = select.filter(badge => badge.includes('shiny') && badge.includes('-var'))
        if (shinyVars.length) {
          mainText += `<br>And <b>${shinyVars.length.toLocaleString()} shiny variant Pokémon</b>`
        }
        return mainText
      })()
    }
  }

  releaseDialog() {
    if (this.$.pokemon.selected.length === 0) return

    const select = this.$.pokemon.selected
    const hasShiny = select
        .filter(selection => selection.includes('shiny')).length > 0
    console.log(select)
    const text = select.slice(0, 5).map(badge => Pkmn.get(badge).species).join(', ')

    document.getElementById('release-dialog').open();
    if (this.$.pokemon.selected.length === 1) {
      document.getElementById('release-title').innerText = Pkmn.get(select[0]).species;
      document.getElementById('release-text').innerHTML = 'Release this Pokémon?';
      // Marie Kondo easter egg
      if (Math.random() < 0.5) { // 50% of the time
        document.getElementById('release-text').innerHTML = 'Does this Pokémon spark joy?';
      }
      if (hasShiny) {
        document.getElementById('release-text').innerHTML += '<br>This Pokémon is <b>SHINY</b>.'
      }
      document.getElementById('release-img').src = Sprite.pkmn(select[0])
    } else if (this.$.pokemon.selected.length <= 5) {
      document.getElementById('release-text').innerText = text;
      document.getElementById('release-title').innerHTML =
        `Release ${this.$.pokemon.selected.length.toLocaleString()} Pokémon?`
      if (hasShiny) {
        document.getElementById('release-text').innerHTML += '<br>This selection includes a <b>SHINY</b>.'
      }
      document.getElementById('release-img').src = Sprite.item('pokeball')
    } else {
      document.getElementById('release-text').innerText = `${text}, and others`;
      document.getElementById('release-title').innerHTML =
        `Release ${this.$.pokemon.selected.length.toLocaleString()} Pokémon?`
      if (hasShiny) {
        document.getElementById('release-text').innerHTML += '<br>This selection includes a <b>SHINY</b>.'
      }
      document.getElementById('release-img').src = Sprite.item('pokeball')
    }

    document.getElementById('release-confirm').style.display = 'block';
    document.getElementById('release-dismiss').innerText = 'Cancel';

    document.getElementById('release-confirm').onclick = async () => {
      document.getElementById('release-confirm').style.display = 'none';
      document.getElementById('release-text').innerHTML = '...';

      // Make API call
      try {
        const res = await firebase.functions().httpsCallable('release')({
          pokemon: this.$.pokemon.selected
        })
        const { html } = res.data;
        document.getElementById('release-text').innerHTML = html;
        document.getElementById('release-dismiss').innerText = 'Done';
        this.$.pokemon.reset()
      } catch (e) {
        document.getElementById('release-text').innerHTML = e.message;
        document.getElementById('release-dismiss').innerText = 'Nevermind';
        this.$.pokemon.reset()
      }
    };
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
    this.$['btn-release'].onclick = () => {
      this.releaseDialog()
    }
  }
}

window.customElements.define('my-pokemon-duplicates', MyPokemonDuplicates);
