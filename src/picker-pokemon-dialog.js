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
import {TeamsBadge, MATCH_FILTER} from './shared/badge2.js';
import * as Sprite from './shared/sprites.js';
import * as Pkmn from './shared/pokemon'
import {Badge} from './shared/badge3'
import {CelSpec, TextFormatter} from 'cel-spec-js'
import {getAllPokemon} from './shared/badge-inflate'

class PokemonPickerDialog extends PolymerElement {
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

        .selected {
          outline: solid 1px #555;
          background-color: rgba(0, 0, 0, 0.5)
        }

        paper-dialog {
          width: 420px;
        }

        table {
          height: 280px;
        }

        tr {
          vertical-align: top;
        }

        td#grid {
          width: 320px;
        }

        td#details {
          width: 100px;
          word-break: break-word;
        }

        #details img {
          image-rendering: pixelated;
        }

        #hoverStats {
          width: 60px;
        }

        small#moveset {
          white-space: pre-line;
        }

        input {
          background: var(--input-bg);
          color: var(--app-text-color);
        }
      </style>

      <template is="dom-if" if="[[!hidebutton]]">
        <paper-button raised on-tap="openDialog">Select Pokémon</paper-button>
      </template>

      <paper-dialog id="collection-dialog">
        <h3>My Boxes</h3>
        <div id="pokemon">
          <input type="search" placeholder="Filter" id="filter" />
          <span id="filter-ctx"></span>
          <template is="dom-if" if="[[useCel]]">
            <button id="cel-help">Help</button>
          </template>
          [[_formatNumber(count)]]
          <br><br>
          <table><tr>
            <td id="grid">
              <pagination-container id="pagination">
                <template is="dom-repeat" items="[[filterPageBadges]]">
                  <sprite-pokemon badge$="[[item.key]]"
                    class$="pokemon-badge var[[item.var]]"
                    on-tap="handleClick"
                    on-mouseover="handleHover"
                    on-mouseout="handleUnhover"
                    data-key$="[[item.key]]"
                    data-key2="{{item.key2}}"
                    data-kez$="[[item.keyx]]"
                    data-index$="[[index]]"></sprite-pokemon>
                </template>
              </pagination-container>
            </td>
            <td id="details">
              <img src="{{hoverImg}}" width="64" />
              <br>
              {{hoverName}}
              <br>
              <small>{{hoverType}}</small>
              <br><br>
              <stats-hexagon id="hexagon" hp="{{hoverHp}}" attack="{{hoverAttack}}"
                  defense="{{hoverDefense}}" spattack="{{hoverSpAttack}}"
                  spdefense="{{hoverSpDefense}}" speed="{{hoverSpeed}}">
              </stats-hexagon>
              <br>
              <small id="moveset">
              - {{hoverMoves}}
              </small>
            </td>
          </tr></table>
        </div>
        <span on-tap="reset">×</span>
        <span id="pokemon-selected"></span>
        <br>
        <paper-button dialog-dismiss>Cancel</paper-button>
        <paper-button on-tap="confirm">Confirm</paper-button>
        <br><br> <!-- bottom padding -->
      </paper-dialog>
    `;
  }

  static get properties() {
    return {
      multiple: Boolean,
      hidebutton: {
        type: Boolean,
        value: false,
        reflectToAttribute: true,
        notify: true,
      },
    };
  }

  get selected() {
    if (this.multiple) {
      return this._selected
    }
    return this._selected[0]
  }

  _formatNumber(num) {
    return Number(num).toLocaleString();
  }

  openDialog() {
    this.$['collection-dialog'].open()
    this._selected = [] // Reset
    this.$['pokemon-selected'].innerText = ''
    window.requestAnimationFrame(() => {
      this.$['filter'].select()
    })
  }

  title(key) {
    return new TeamsBadge(key).toLabel()
  }

  handleClick(ev) {
    const sprite = ev.target
    if (this.customClick) {
      this.customClick(sprite.dataset.key)
    }
    if (this.customClick2) {
      this.customClick2(sprite.dataset.key2)
    }

    const selection = (() => {
      if (sprite.dataset.key2) return sprite.dataset.key2
      return Badge.fromLegacy(sprite.dataset.key).toString()
    })()

    const index = this._selectedSprite.indexOf(sprite)
    if (this.multiple) {
      if (index > -1) {
        this._selected.splice(index, 1)
        this._selectedSprite.splice(index, 1)
        sprite.classList.remove('selected')
      } else {
        this._selected.push(selection)
        this._selectedSprite.push(sprite)
        sprite.classList.add('selected')
      }
    } else {
      this._selected = [selection]
      this.$.pokemon.querySelectorAll('sprite-pokemon').forEach((el) => {
        el.classList.remove('selected')
      })
      sprite.classList.add('selected')
    }

    if (this.customListener) {
      this.customListener()
    }

    this.$['pokemon-selected'].innerText =
      this._selected.map(s => new TeamsBadge(s).toLabel()).join(', ')
  }

  handleHover(ev) {
    const sprite = ev.target
    const selection = sprite.dataset.key
    const pokemon = Pkmn.get(selection)
    this.hoverImg = Sprite.pkmn(selection)
    this.hoverName = new TeamsBadge(selection).toLabel()
    this.hoverType = `${pokemon.type1}${pokemon.type2 ? ` / ${pokemon.type2}` : ``}`
    this.hoverHp = pokemon.hp
    this.hoverAttack = pokemon.attack
    this.hoverDefense = pokemon.defense
    this.hoverSpAttack = pokemon.spAttack
    this.hoverSpDefense = pokemon.spDefense
    this.hoverSpeed = pokemon.speed
    this.hoverMoves = [...pokemon.move].join('\n-')
  }

  handleUnhover() {
    this.hoverImg = ''
    this.hoverName = ''
    this.hoverType = ''
    this.hoverHp = 0
    this.hoverAttack = 0
    this.hoverDefense = 0
    this.hoverSpAttack = 0
    this.hoverSpDefense = 0
    this.hoverSpeed = 0
    this.hoverMoves = ''
  }

  confirm() {
    if (this.onConfirm) {
      this.onConfirm(
        this._selected.map(x => new Badge(x).toLegacyString()),
        this._selected
      )
    }
    this.$['collection-dialog'].close()
  }

  reset() {
    this._selected = []
    this._selectedSprite = []
    this.$.pokemon.querySelectorAll('sprite-pokemon').forEach((el) => {
      el.classList.remove('selected')
    })
    if (this.customListener) {
      this.customListener()
    }
    if (this.customClick) {
      this.customClick()
    }
    if (this.customClick2) {
      this.customClick2()
    }
    this.$['pokemon-selected'].innerText = ''
  }

  update(data) {
    const {settings} = data;
    const currentBadges = getAllPokemon(data)
    if (settings && settings.pokeindex) {
      currentBadges.sort()
    }
    currentBadges.forEach(badge => {
      if (!Pkmn.get(badge)) {
        console.warn(`Pokemon ${badge} does not exist`)
        return
      }
      const badge3 = Badge.fromLegacy(badge)
      console.log(badge, badge3.toString())
      this.currentBadges.push({
        id: badge,
        title: this.title(badge),
        src: Sprite.pkmn(badge),
        key: badge,
        key2: badge3.toString(),
        keyx: badge3.toString(),
        var: badge3.personality.variant,
      })
    })
    console.log(this.currentBadges)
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
    this.filterBadges = [...this.currentBadges]
    this.$.pagination.size = Math.ceil(this.filterBadges.length / 30)
    this.filterPageBadges = this.filterBadges.slice(0, 30)
    this.count = this.filterBadges.length
  }

  runFilter(filterText) {
    this.filterBadges = []
    this.currentBadges.forEach(badge => {
      if (this.filterList && !this.filterList.includes(new TeamsBadge(badge.key).toSimple())) {
        return;
      } else if (filterText.length === 0) {
        this.filterBadges.push(badge)
      } else if (badge.title.toLowerCase().includes(filterText)) {
        this.filterBadges.push(badge)
      } else if (filterText === 'shiny' && badge.key.includes('shiny')) {
        this.filterBadges.push(badge)
      }
    })
    this.$.pagination.size = Math.ceil(this.filterBadges.length / 30)
    this.set('filterPageBadges', this.filterBadges.slice(0, 30))
    this.count = this.filterBadges.length
  }

  useFilter(filterList) {
    this.filterList = filterList
    this.filterBadges = []
    const keys = this.currentBadges.map(b => b.key)
    keys.forEach(key => {
      const {match} = TeamsBadge.match(key, filterList, MATCH_FILTER)
      if (match) {
        this.filterBadges.push({
          id: key,
          title: this.title(key),
          src: Sprite.pkmn(key),
          key: key,
          var: new TeamsBadge(key).variant
        })
      }
    })
    this.$.pagination.size = Math.ceil(this.filterBadges.length / 30)
    this.set('filterPageBadges', this.filterBadges.slice(0, 30))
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
    }, 200)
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
      return countMap
    })()
    const filteredEntries = this.currentBadges.filter(entry => {
      const celSpec = new CelSpec()
      // Create CEL-compatible bindings
      const pkmn = Pkmn.get(entry.key)
      const badge = new TeamsBadge(entry.key)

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
        return this.filterList.includes(new TeamsBadge(entry.key).toSimple())
      }
      return true
    })
    console.log(`Filtered ${filteredEntries.length} / ${this.currentBadges.length}`)
    this.$['filter-ctx'].innerText = ''
    this.set('filterBadges', filteredEntries)
    this.$.pagination.size = Math.ceil(this.filterBadges.length / 30)
    this.set('filterPageBadges', this.filterBadges.slice(0, 30))
    this.count = this.filterBadges.length
  }

  ready() {
    super.ready();
  }

  connectedCallback() {
    super.connectedCallback();
    this.currentBadges = []
    this._selected = []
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
    this.$.pagination.onPage = (index) => {
      this.set('filterPageBadges', this.filterBadges.slice(index * 30, (index + 1) * 30))
    }
  }
}

window.customElements.define('pokemon-dialog', PokemonPickerDialog);
