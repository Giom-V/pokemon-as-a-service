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
import {Badge} from './shared/badge.js';
import * as B3 from './shared/badge3'
import * as Sprite from './shared/sprites.js';
import * as Pkmn from './shared/pokemon'
import {CelSpec, TextFormatter} from 'cel-spec-js'
import {getAllPokemon} from './shared/badge-inflate'

class PokemonPicker extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        :host(.cel) #filter {
          min-width: 320px;
          margin-bottom: 12px;
          padding-top: 2px;
          padding-bottom: 2px;
          padding-left: 6px;
        }

        iron-list div {
          display: block;
        }

        /* Need fixed height and width to help with height calculations */
        .pokemon-badge {
          height: 40px;
          width: 40px;
          cursor: pointer;
        }

        .pokemon-badge.var0 {
          background: url('/images/sprites/bgvar0.png');
        }
        .pokemon-badge.var1 {
          background: url('/images/sprites/bgvar1.png');
        }
        .pokemon-badge.var2 {
          background: url('/images/sprites/bgvar2.png');
        }
        .pokemon-badge.var3 {
          background: url('/images/sprites/bgvar3.png');
        }

        .selected {
          outline: solid 1px #555;
          background-color: rgba(0, 0, 0, 0.5)
        }

        input {
          background: var(--input-bg);
          color: var(--app-text-color);
        }
      </style>

      <div id="pokemon">
        <input type="search" placeholder="Filter" id="filter" />
        <span id="filter-ctx"></span>
        <template is="dom-if" if="[[useCel]]">
          <button id="cel-help">Help</button>
        </template>
        [[_formatNumber(count)]]
        <br>
        <template is="dom-repeat" items="[[filterBadges]]">
          <sprite-pokemon badge$="[[item.key]]" class$="pokemon-badge"
            on-tap="handleClick"
            data-key$="[[item.key]]"
            data-key2$="[[item.key2]]"
            data-index$="[[index]]"></sprite-pokemon>
        </template>
      </div>
    `;
  }

  static get properties() {
    return {
      multiple: Boolean,
    };
  }

  get selected() {
    if (this.multiple) {
      return this._selected
    }
    return this._selected[0]
  }

  get selected2() {
    if (this.multiple) {
      return this._selected2
    }
    return this._selected2[0]
  }

  _formatNumber(num) {
    return Number(num).toLocaleString();
  }

  title(key) {
    return Badge.toLabel(key)
  }

  handleClick(ev) {
    const sprite = ev.target
    if (this.customClick) {
      this.customClick(sprite.dataset.key)
      return
    }
    if (this.customClick2) {
      this.customClick2(sprite.dataset.key2)
      return
    }

    const selection = sprite.dataset.key
    const selection2 = sprite.dataset.key2
    const index = this._selectedSprite.indexOf(sprite)
    if (this.multiple) {
      if (index > -1) {
        this._selected.splice(index, 1)
        this._selected2.splice(index, 1)
        this._selectedSprite.splice(index, 1)
        sprite.classList.remove('selected')
      } else {
        this._selected.push(selection)
        this._selected2.push(selection2)
        this._selectedSprite.push(sprite)
        sprite.classList.add('selected')
      }
    } else {
      this._selected = [selection]
      this._selected2 = [selection2]
      this.$.pokemon.querySelectorAll('sprite-pokemon').forEach((el) => {
        el.classList.remove('selected')
      })
      sprite.classList.add('selected')
    }

    if (this.customListener) {
      this.customListener()
    }
  }

  reset() {
    this._selected = []
    this._selected2 = []
    this._selectedSprite = []
    this.$.pokemon.querySelectorAll('sprite-pokemon').forEach((el) => {
      el.classList.remove('selected')
    })
    if (this.customListener) {
      this.customListener()
    }
  }

  update(data) {
    const {settings} = data;
    const currentBadges = getAllPokemon(data)
    if (settings && settings.pokeindex) {
      currentBadges.sort()
    }
    this.currentBadges = []
    currentBadges.forEach(badge => {
      if (!Pkmn.get(badge)) {
        console.warn(`Pokémon ${badge} does not exist`)
        return
      }
      this.currentBadges.push({
        id: badge,
        title: this.title(badge),
        src: Sprite.pkmn(badge),
        key: badge,
        key2: B3.Badge.fromLegacy(badge).toString(),
        var: Badge.toBadge(badge).variant
      })
    })
    this.filterBadges = [...this.currentBadges]
    this.count = this.filterBadges.length
    if (settings && settings.flagSearch2) {
      this.useCel = true
      this.classList.add('cel')
      this.$.filter.placeholder = 'Filter with CEL'
      window.requestAnimationFrame(() => {
        this.$.pokemon.querySelector('#cel-help').onclick = () => {
          document.querySelector('#cel-dialog').open()
        }
      })
      window.requestAnimationFrame(() => {
        // Wait til after mapping GTS results
        this.celFilter = localStorage['expr-picker']
        this.$.filter.value = localStorage['expr-picker']
        this.__internal_render_cel(this.celFilter)
      })
    }
  }

  runFilter(filterText) {
    this.filterBadges = []
    this.currentBadges.forEach(badge => {
      if (this.filterList && !this.filterList.includes(Badge.toSimpleString(badge.key))) {
        return;
      } else if (filterText.length === 0) {
        this.filterBadges.push(badge)
      } else if (badge.title.toLowerCase().includes(filterText)) {
        this.filterBadges.push(badge)
      } else if (filterText === 'shiny' && badge.key.includes('shiny')) {
        this.filterBadges.push(badge)
      }
    })
    this.count = this.filterBadges.length
  }

  useFilter(filterList) {
    this.filterList = filterList
    this.filterBadges = []
    this.currentBadges.forEach(badge => {
      if (filterList.includes(Badge.toSimpleString(badge.key))) {
        this.filterBadges.push(badge)
      }
    })
    this.count = this.filterBadges.length
  }

  renderCel() {
    const localExpr = this.$.filter.value
    this.$['filter-ctx'].innerText = '...'
    setTimeout(() => {
      if (this.$.filter.value === localExpr) {
        // Debounced
        this.$['filter-ctx'].innerText = '###'
        localStorage['expr-picker'] = localExpr
        console.log('render cel')
        try {
          this.__internal_render_cel(localExpr)
        } catch (e) {
          // Do not adjust filter if it failed
          console.error(e.message)
          this.$['filter-ctx'].innerText = '?!'
          this.$['filter-ctx'].title = e.message
        }
      }
    }, 50)
  }

  __internal_render_cel(expr) {
    if (!expr || !expr.length) expr = 'true'
    const badgeCount = (() => {
      const countMap = new Map()
      this.currentBadges.forEach(badge => {
        if (countMap.has(badge)) {
          countMap.set(badge, countMap.get(badge) + 1)
        } else {
          countMap.set(badge, 1)
        }
      })
    })()
    const filteredEntries = this.currentBadges.filter(entry => {
      const celSpec = new CelSpec()
      // Create CEL-compatible bindings
      const pkmn = Pkmn.get(entry.key)
      const badge = Badge.toBadge(entry.key)

      // FIXME Hack for Nidoran X
      const species = pkmn.species.replace(/[♀♂]/g, '')

      const bindings = {
        species: `"${species}"`,
        id: `${badge.id}`,
        shiny: `${badge.shiny}`,
        // FIXME Hack for Unown
        form: `'${badge.form.replace(/[?!]/, '')}'`,
        gender: `'${badge.gender}'`,
        moves: Array.isArray(pkmn.move) ?
          `[${pkmn.move.map(m => `"${m}", `).join('')}]` :
          `["${pkmn.move}"]`,
        tms: `[${pkmn.moveTMs.map(m => `"${m}", `).join('')}]`,
        types: pkmn.type2 ?
          `["${pkmn.type1}", "${pkmn.type2}"]` :
          `["${pkmn.type1}"]`,
        var: `${badge.variant || null}`,
        count: `${badgeCount[entry]}`
      }
      const ast = celSpec.toAST(expr, {});
      const bindingsAst = (() => {
        if (!bindings) return {}
        const tf = new TextFormatter({}, bindings)
        let res = {}
        for (const [key, entry] of Object.entries(bindings)) {
          const entryAst = celSpec.toAST(`${entry}`)
          const entryCel = tf.format(entryAst)
          res[key] = entryCel
        }
        return res
      })()
      const tf = new TextFormatter({}, bindingsAst)
      const cel = tf.format(ast)
      if (cel.bool_value) {
        return true
      }
    })
    .filter(entry => {
      if (this.filterList) {
        return this.filterList.includes(Badge.toSimpleString(entry.key))
      }
      return true
    })
    console.log(`Filtered ${filteredEntries.length} / ${this.currentBadges.length}`)
    this.$['filter-ctx'].innerText = ''
    this.set('filterBadges', filteredEntries)
    this.count = this.filterBadges.length
  }

  ready() {
    super.ready();
  }

  connectedCallback() {
    super.connectedCallback();
    this.currentBadges = []
    this._selected = []
    this._selected2 = []
    this._selectedSprite = []
    this.$.filter.oninput = (_) => {
      if (this.useCel) {
        this.renderCel()
      } else {
        this.runFilter(this.$.filter.value.toLowerCase())
      }
    }
    this.customClick
    this.customListener
  }
}

window.customElements.define('pokemon-picker', PokemonPicker);
