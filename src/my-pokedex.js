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
import { Badge } from './shared/badge.js';
import { openPokedex, ObjectEntries } from './utils.js';
import * as Sprite from './shared/sprites.js';
import { SHINY_KANTO, SHINY_JOHTO, SHINY_HOENN, SHINY_SINNOH, SHINY_UNOVA, SHINY_LIST_ALL } from './shared/shiny';
import * as Pkmn from './shared/pokemon';

const RANGE = [
  [],
  [1, 151],
  [152, 251],
  [252, 386],
  [387, 493],
  [494, 649],
  [650, 721],
  [722, 807],
  [808, 809], // Lost generation
  [-1, -1]
]

const TOTAL = [0, 151, 100, 135, 107, 156, 72, 86, 2, -1]

const DEX_LISTS = ['standard', 'unown', 'variants']
const DEX_LISTING = {
  living: 'standard',
  register: 'standard',
  shiny: 'standard',
  unown: 'unown',
  variants: 'variants',
}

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

        .badge.uncaught.invalid {
          filter: contrast(0);
          opacity: 1;
          cursor: initial;
        }

        #dex-view-label, #dex-view {
          /* Hidden behind flag */
          display: none;
        }

        img {
          height: 40px;
          width: 40px;
        }

        img:hover {
          background-color: rgba(0, 0, 0, 0.1)
        }

        img:active {
          background-color: rgba(0, 0, 0, 0.25)
        }

        #dex-unown, #dex-view-unown {
          display: none;
        }

        #dex-variants, #dex-view-variants {
          display: none;
        }
      </style>

      <div class="card" id="card">
        <h1>Registered Pokémon</h1>
        <p>All of these Pokémon have been registered in your Pokédex. Tap on a Pokémon to view their Pokédex entry.</p>

        <label id="dex-view-label">Pokémon View</label>
        <paper-radio-group id="dex-view" selected="living" aria-labelledby="dex-view-label">
          <paper-radio-button name="living">Living Dex</paper-radio-button>
          <paper-radio-button name="register">Registered Dex</paper-radio-button>
          <paper-radio-button name="shiny">Shiny Dex</paper-radio-button>
          <paper-radio-button name="unown" id="dex-view-unown">Unown Dex</paper-radio-button>
          <paper-radio-button name="variants" id="dex-view-variants">Variants Dex</paper-radio-button>
        </paper-radio-group>

        <div id="dex-standard">
          <!--<p>
            <a href="/pokedex#kanto-pokemon">Kanto</a> &emsp;
            <a href="/pokedex#johto-pokemon">Johto</a> &emsp;
            <a href="/pokedex#hoenn-pokemon">Hoenn</a> &emsp;
            <a href="/pokedex#sinnoh-pokemon">Sinnoh</a> &emsp;
          </p>-->

          <p><b>Kanto Pokédex:</b>
            <span id="count-kanto">?</span> /
            <span id="total-kanto"></span>
          </p>
          <div id='kanto-pokemon'>
            Collecting data from Professor Oak...
          </div>
          
          <p><b>Johto Pokédex:</b>
            <span id="count-johto">?</span> /
            <span id="total-johto"></span>
          </p>
          <div id='johto-pokemon'>
            Collecting data from Professor Elm...
          </div>
          
          <p><b>Hoenn Pokédex:</b>
            <span id="count-hoenn">?</span> /
            <span id="total-hoenn"></span>
          </p>
          <div id='hoenn-pokemon'>
            Collecting data from Professor Birch...
          </div>
          
          <p><b>Sinnoh Pokédex:</b>
            <span id="count-sinnoh">?</span> /
            <span id="total-sinnoh"></span>
          </p>
          <div id='sinnoh-pokemon'>
            Collecting data from Professor Rowan...
          </div>
          
          <p><b>Unova Pokédex:</b>
            <span id="count-unova">?</span> /
            <span id="total-unova"></span>
          </p>
          <div id='unova-pokemon'>
            Collecting data from Professor Juniper...
          </div>
        </div>
        
        <div id="dex-unown">
          <p><b>Unown:</b>
            <span id="count-unown">?</span> /
            <span id="total-unown">28</span>
          </p>
          <div id='unown-pokemon'>
            Collecting data from Professor Hale...
          </div>
        </div>

        <div id="dex-variants">
          <small><a href$="{{variantsFr}}" target="_blank">Request new variant</a></small><br>
          <p><b>Variants:</b>
            <span id="count-variants">?</span> /
            <span id="total-variants"></span>
          </p>
          <div id="variants-pokemon">
            Collecting data from Professor Willow...
          </div>
        </div>

        <div id="api-messages"></div>
      </div>
    `;
  }

  async unlockPokedexEntry(region, badge) {
    const selector = `#badge-${badge.replace('!', 'exc').replace('?', 'que')}`

    if (!this.$[`${region}-pokemon`].querySelector(selector)) return;
    this.$[`${region}-pokemon`].querySelector(selector).classList.remove('uncaught')
    this.$[`${region}-pokemon`].querySelector(selector).onclick = (event) => {
      if (event.path[1].classList.contains('uncaught')) return;
      console.info(`Opening Pokédex entry ${badge}`)
      document.getElementById('dex-pagination').current = 0 // Reset counter
      openPokedex(badge, undefined, this.currentBadges);
    }
    if (!Pkmn.get(badge)) {
      console.warn(`Pokémon ${badge} is not defined`)
    } else {
      const element = this.$[`${region}-pokemon`].querySelector(`${selector} img`)
      // if (element) {
      //   element.alt = Pkmn.get(badge).species
      // } else {
      //   console.error('Failed to perform selector for', selector)
      // }
    }
  }

  updatePokedexDisplay(pokemonList, invalidList) {
    if (!pokemonList) return;

    this.$['dex-standard'].querySelectorAll('.badge').forEach(element => {
      element.classList.add('uncaught')
      if (invalidList !== undefined) {
        element.classList.add('invalid')
      } else {
        element.classList.remove('invalid')
      }
    })

    if (invalidList !== undefined) {
      invalidList.forEach(badge => {
        window.requestAnimationFrame(() => {
          const selector = `[id="badge-${badge.replace('!', 'exc').replace('?', 'que')}"]`
          try {
            this.$[`card`].querySelector(selector).classList.remove('invalid')
          } catch (e) { /* Probably a form that doesn't exist on page */ }
        })
      })
    }

    const kantoSet = this.getRegionalSet(pokemonList, RANGE[1])
    this.$['count-kanto'].innerText = kantoSet.size
    this.$['total-kanto'].innerText = TOTAL[1]

    if (kantoSet.size === TOTAL[1]) {
      this.$['count-kanto'].innerText += ' 🎉'
    }
    for (const badge of kantoSet) {
      this.unlockPokedexEntry('kanto', Badge.toSimpleString(badge))
    }

    const johtoSet = this.getRegionalSet(pokemonList, RANGE[2])
    this.$['count-johto'].innerText = johtoSet.size
    this.$['total-johto'].innerText = TOTAL[2]
    if (johtoSet.size === TOTAL[2]) {
      this.$['count-johto'].innerText += ' 🎉'
    }
    for (const badge of johtoSet) {
      this.unlockPokedexEntry('johto', Badge.toSimpleString(badge))
    }

    const hoennSet = this.getRegionalSet(pokemonList, RANGE[3])
    this.$['count-hoenn'].innerText = hoennSet.size
    this.$['total-hoenn'].innerText = TOTAL[3]
    if (hoennSet.size === TOTAL[3]) {
      this.$['count-hoenn'].innerText += ' 🎉'
    }
    for (const badge of hoennSet) {
      this.unlockPokedexEntry('hoenn', Badge.toSimpleString(badge))
    }

    const sinnohSet = this.getRegionalSet(pokemonList, RANGE[4])
    this.$['count-sinnoh'].innerText = sinnohSet.size
    this.$['total-sinnoh'].innerText = TOTAL[4]
    if (sinnohSet.size === TOTAL[4]) {
      this.$['count-sinnoh'].innerText += ' 🎉'
    }
    for (const badge of sinnohSet) {
      this.unlockPokedexEntry('sinnoh', Badge.toSimpleString(badge))
    }

    const unovaSet = this.getRegionalSet(pokemonList, RANGE[5])
    this.$['count-unova'].innerText = unovaSet.size
    this.$['total-unova'].innerText = TOTAL[5]
    if (unovaSet.size === TOTAL[5]) {
      this.$['count-unova'].innerText += ' 🎉'
    }
    for (const badge of unovaSet) {
      this.unlockPokedexEntry('unova', Badge.toSimpleString(badge))
    }
  }

  updatePokemonFormDisplay(currentBadges) {
    // Unown
    const unownSet = new Set()
    for (const badgeId of currentBadges) {
      const badge = Badge.toBadge(badgeId)
      if (badge.id === 201) {
        unownSet.add(`potw-201-${badge.form}`)
      }
    }
    this.$['count-unown'].innerText = unownSet.size
    this.$['total-unown'].innerText = 28
    if (unownSet.size === 28) {
      this.$['count-unown'].innerText += ' 🎉'
    }
    for (const badge of unownSet) {
      this.unlockPokedexEntry('unown', badge)
    }
    
    // Variants
    const variantsSet = new Set()
    for (const badgeId of currentBadges) {
      const badge = Badge.toBadge(badgeId)
      badge.shiny = false
      if (badge.variant) {
        variantsSet.add(`${Badge.toString(badge)}`)
      }
    }
    this.$['count-variants'].innerText = variantsSet.size
    if (this.$['count-variants'].innerText === this.$['total-variants'].innerText) {
      this.$['count-variants'].innerText += ' 🎉'
    }
    for (const badge of variantsSet) {
      this.unlockPokedexEntry('variants', badge)
    }
  }

  updatePokemon(data) {
    this.currentBadges = data.currentBadges
    if (Badge.containsExactSpecies(this.currentBadges, 'potw-201')) {
      this.$['dex-view-unown'].style.display = 'initial'
    }
    if (data.lastRaidDate) {
      this.$['dex-view-variants'].style.display = 'initial'
    }

    const mode = this.$['dex-view'].selected || 'living'
    const dexLoad = {
      shiny: () => {
        // Perform sprite replacement
        // See encounter.ts
        SHINY_LIST_ALL.forEach(badge => {
          const id = Badge.toBadge(badge).id.toString().padStart(3, '0')
          window.requestAnimationFrame(() => {
            this.$['total-kanto'].innerText = SHINY_KANTO
            this.$['total-johto'].innerText = SHINY_JOHTO
            this.$['total-hoenn'].innerText = SHINY_HOENN
            this.$['total-sinnoh'].innerText = SHINY_SINNOH
            this.$['total-unova'].innerText = SHINY_UNOVA
            this.$[`card`].querySelector(`[id="badge-${badge}"].std img`).src =
                Sprite.pkmn(`potw-${id}-shiny`)
          })
        })
        // Perform shiny dex read
        this.readShinydex()
      },
      register: () => {
        // readPokédex
        this.readPokedex()
      },
      living: () => {
        // livingDex
        this.updatePokedexDisplay(this.currentBadges.map(badgeId => {
          return Badge.toBadge(badgeId).id
        }))
      },
      unown: () => {
        this.updatePokemonFormDisplay(this.currentBadges)
      },
      variants: () => {
        this.updatePokemonFormDisplay(this.currentBadges)
      }
    }

    dexLoad[mode]()
    // Prepare view
    this.$['dex-view'].style.display = 'initial'
    this.$['dex-view-label'].style.display = 'initial'
    this.$['dex-view'].onclick = () => {
      const mode = this.$['dex-view'].selected
      dexLoad[mode]()
      if (mode === 'living' || mode === 'register') {
        // Perform non-shiny replacement
        this.$['total-kanto'].innerText = TOTAL[1]
        this.$['total-johto'].innerText = TOTAL[2]
        this.$['total-hoenn'].innerText = TOTAL[3]
        this.$['total-sinnoh'].innerText = TOTAL[4]
        this.$['total-unova'].innerText = TOTAL[5]
        SHINY_LIST_ALL.forEach(badgeId => {
          const badge = Badge.toBadge(badgeId)
          const id = badge.id.toString().padStart(3, '0')
          window.requestAnimationFrame(() => {
            const selector = badgeId.replace('!', 'exc').replace('?', 'que')
            const cardImg = this.$[`card`].querySelector(`[id="badge-${selector}"].std img`)
            if (cardImg) {
              cardImg.src = Sprite.pkmn(`potw-${id}`)
              this.$[`card`].querySelector(`[id="badge-${badgeId}"]`)
                .classList.remove('invalid')
            }
          })
        })
      }

      for (const dexList of DEX_LISTS) {
        this.$[`dex-${dexList}`].style.display = 'none'
      }
      this.$[`dex-${DEX_LISTING[mode]}`].style.display = 'initial'
    }
  }

  async readPokedex() {
    if (this.pokedexBadges) {
      // Cache!
      this.updatePokedexDisplay(this.pokedexBadges)
      return
    }
    try {
      const res = await firebase.functions().httpsCallable('user_pokedex')()
      this.pokedexBadges = [...Object.values(res.data).flat()]
      const mode = this.$['dex-view'].selected
      if (mode === 'register') {
        // Verify that we are still in this mode after async op
        this.updatePokedexDisplay(this.pokedexBadges)
      }
    } catch(err) {
      this.$['api-messages'].innerText = `Error getting Pokédex data: ${err}`
    }
  }

  async readShinydex() {
    this.updatePokedexDisplay(this.currentBadges.filter(badge => {
      return badge.includes('shiny')
    }).map(badge => {
      return Badge.toBadge(badge).id
    }), SHINY_LIST_ALL)
  }

  getRegionalSet(pokemonList, range) {
    const [regionStart, regionEnd] = range
    const regionalSet = new Set();
    const filteredList = pokemonList.filter(badgeNo => {
      return badgeNo >= regionStart && badgeNo <= regionEnd
    })
    filteredList.forEach(filteredBadgeNo => {
      const badge = Badge.toString({ id: filteredBadgeNo })
      regionalSet.add(badge)
    })
    return regionalSet
  }

  generatePokedexBadges(region, range) {
    const [startNo, endNo] = range
    let regionBadgeHtml = '';
    for (let i = startNo; i <= endNo; i++) {
      const id = i.toString().padStart(3, '0')
      // Only show valid Pokémon
      const badge = `potw-${id}`
      if (!Pkmn.get(badge)) {
        console.warn(`Badge ${badge} DNE`)
        continue
      }
      regionBadgeHtml += `<div class="badge-${id} badge uncaught std"
          id="badge-potw-${id}">
        <img src='${Sprite.pkmn(`potw-${id}`)}'/>
      </div>`

      window.requestAnimationFrame(() => {
        this.$[`${region}-pokemon`].querySelector(`[id="badge-${badge}"] img`).alt = Pkmn.get(badge).species
      })
    }
    this.$[`${region}-pokemon`].innerHTML = regionBadgeHtml;
  }

  generateUnownBadges() {
    let regionBadgeHtml = '';
    for (let i = 97; i <= 122; i++) {
      const id = `201-${String.fromCharCode(i)}`
      const unownFormHtml = `<div class="badge-${id} badge uncaught"
          id="badge-potw-${id}">
        <img src='${Sprite.pkmn(`potw-${id}`)}'/>
      </div>`
      regionBadgeHtml += unownFormHtml

      const badge = `potw-${id}`
      window.requestAnimationFrame(() => {
        this.$[`unown-pokemon`].querySelector(`[id="badge-${badge}"] img`).alt = Pkmn.get(badge).species
      })
    }

    // unown !
    regionBadgeHtml += `<div class="badge-201-exc badge uncaught"
        id="badge-potw-201-exc">
      <img src='${Sprite.pkmn(`potw-201-!`)}'/>
    </div>`

    window.requestAnimationFrame(() => {
      this.$[`unown-pokemon`].querySelector(`#badge-potw-201-exc img`).alt = Pkmn.get('potw-201-!').species
    })

    // unown ?
    regionBadgeHtml += `<div class="badge-201-que badge uncaught"
        id="badge-potw-201-que">
      <img src='${Sprite.pkmn(`potw-201-?`)}'/>
    </div>`

    window.requestAnimationFrame(() => {
      this.$[`unown-pokemon`].querySelector(`#badge-potw-201-que img`).alt = Pkmn.get('potw-201-?').species
    })
    this.$[`unown-pokemon`].innerHTML = regionBadgeHtml;
  }

  generateVariantsBadges() {
    let regionBadgeHtml = '';
    let count = 0
    for (const [badgeId, pokemon] of ObjectEntries(Pkmn.datastore)) {
      if (!pokemon.novelMoves || !pokemon.novelMoves.length) continue;
      for (let i = 1; i < pokemon.novelMoves.length; i++) {
        // Skip var0 Pokémon
        const badge = `${badgeId}-var${i}`
        count++

        regionBadgeHtml += `<div class="badge-${badge.substr(5)} badge uncaught"
            id="badge-${badge}">
          <img src='${Sprite.pkmn(badge)}'/>
        </div>`

        window.requestAnimationFrame(() => {
          this.$[`variants-pokemon`].querySelector(`#badge-${badge} img`).alt = Badge.toLabel(badge)
        })
      }
    }

    this.$[`variants-pokemon`].innerHTML = regionBadgeHtml;
    this.$[`total-variants`].innerText = count;
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();

    this.generatePokedexBadges('kanto', RANGE[1])
    this.generatePokedexBadges('johto', RANGE[2])
    this.generatePokedexBadges('hoenn', RANGE[3])
    this.generatePokedexBadges('sinnoh', RANGE[4])
    this.generatePokedexBadges('unova', RANGE[5])
    this.generateUnownBadges()
    this.generateVariantsBadges()
    this.readPokedex()

    const about = await firebase.functions().httpsCallable('about_info')()
    this.variantsFr = about.data.templates.variants
  }
}

window.customElements.define('my-pokedex', MyPokedex);
