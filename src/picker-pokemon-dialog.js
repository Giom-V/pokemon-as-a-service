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
import {Badge} from './badge.js';
import * as Sprite from './sprites.js';
import * as Pkmn from './pokemon'
import {CelSpec, TextFormatter} from 'cel-spec-js'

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

        /* Need fixed height and width to help with height calculations */
        .pokemon-badge {
          height: 40px;
          width: 40px;
          cursor: pointer;
        }

        .pokemon-badge.var0 {
          background: url('https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/bgvar0.png?alt=media');;
        }
        .pokemon-badge.var1 {
          background: url('https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/bgvar1.png?alt=media');
        }
        .pokemon-badge.var2 {
          background: url('https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/bgvar2.png?alt=media');;
        }

        .selected {
          outline: solid 1px #555;
          background-color: rgba(0, 0, 0, 0.5)
        }

        img:hover {
          background-color: rgba(0, 0, 0, 0.1) !important
        }

        img:active {
          background-color: rgba(0, 0, 0, 0.25) !important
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
      </style>

      <paper-button raised on-tap="openDialog">Select Pokemon</paper-button>

      <paper-dialog id="collection-dialog">
        <h3>My Boxes</h3>
        <div id="pokemon">
          <input type="search" placeholder="Filter" id="filter" />
          <span id="filter-ctx"></span>
          <template is="dom-if" if="[[useCel]]">
            <button id="cel-help">Help</button>
          </template>
          <br><br>
          <table><tr>
            <td id="grid">
              <pagination-container id="pagination">
                <template is="dom-repeat" items="[[filterPageBadges]]">
                  <img class$="pokemon-badge var[[item.var]]"
                    src$="[[item.src]]"
                    alt$="[[item.title]]"
                    title$="[[item.title]]"
                    on-tap="handleClick"
                    on-mouseover="handleHover"
                    data-key$="[[item.key]]"
                    data-index$="[[index]]" />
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
              <canvas id="hoverStats" width="60" height="60"
                  title="{{hoverStatsTable}}" alt="{{hoverStatsTable}}">
              </canvas>
              <br>
              <small id="moveset">
              - {{hoverMoves}}
              </small>
            </td>
          </tr></table>
        </div>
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
    };
  }

  get selected() {
    if (this.multiple) {
      return this._selected
    }
    return this._selected[0]
  }

  openDialog() {
    this.$['collection-dialog'].open()
    this._selected = [] // Reset
    this.$['pokemon-selected'].innerText = ''
  }

  title(key) {
    return Badge.toLabel(key)
  }

  handleClick(ev) {
    const img = ev.path[0]
    if (this.customClick) {
      this.customClick(img.dataset.key)
    }

    const selection = img.dataset.key
    const index = this._selectedImg.indexOf(img)
    if (this.multiple) {
      if (index > -1) {
        this._selected.splice(index, 1)
        this._selectedImg.splice(index, 1)
        img.classList.remove('selected')
      } else {
        this._selected.push(selection)
        this._selectedImg.push(img)
        img.classList.add('selected')
      }
    } else {
      this._selected = [selection]
      this.$.pokemon.querySelectorAll('img').forEach((el) => {
        el.classList.remove('selected')
      })
      img.classList.add('selected')
    }
    
    if (this.customListener) {
      this.customListener()
    }

    this.$['pokemon-selected'].innerText =
      this._selected.map(s => Badge.toLabel(s)).join(', ')
  }

  handleHover(ev) {
    const img = ev.path[0]
    const selection = img.dataset.key
    const pokemon = Pkmn.get(selection)
    this.hoverImg = Sprite.pkmn(selection)
    this.hoverName = Badge.toLabel(selection)
    this.hoverType = `${pokemon.type1}${pokemon.type2 ? ` / ${pokemon.type2}` : ``}`
    this.handleStats(pokemon.hp, pokemon.attack, pokemon.defense,
        pokemon.spAttack, pokemon.spDefense, pokemon.speed)
    this.hoverMoves = Array.isArray(pokemon.move) ?
        pokemon.move.join('\n- ') : pokemon.move
  }

  handleStats(hp, attack, defense, spAttack, spDefense, speed) {
    this.hoverStatsTable = [hp, attack, defense, spAttack, spDefense, speed].join(' | ')

    const ctx = this.$['hoverStats'].getContext('2d');
    ctx.fillStyle = '#fdd';
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(45, 0);
    ctx.lineTo(60, 25);
    ctx.lineTo(45, 50);
    ctx.lineTo(15, 50);
    ctx.lineTo(0, 25);
    ctx.lineTo(15, 0);
    ctx.closePath();
    ctx.fill();

    // Text
    ctx.fillStyle = '#333'
    ctx.font = "6px monospace";
    ctx.fillText("ATK", 4, 6);
    ctx.fillText("DEF", 45, 6);
    ctx.fillText("HP", 0, 28);
    ctx.fillText("SPE", 47, 28);
    ctx.fillText("SPA", 4, 55);
    ctx.fillText("SPD", 45, 55);

    // Smaller hexagon
    const divisor = 180
    const hpp = Math.min(15 * (hp/divisor), 15)
    const attackp = Math.min(15 * (attack/divisor), 15)
    const defensep = Math.min(15 * (defense/divisor), 15)
    const spAttackp = Math.min(15 * (spAttack/divisor), 15)
    const spDefensep = Math.min(15 * (spDefense/divisor), 15)
    const speedp = Math.min(15 * (speed/divisor), 15)
    ctx.fillStyle = '#09f';
    ctx.beginPath();
    ctx.moveTo(30 - attackp, 15 - attackp);
    ctx.lineTo(30 + defensep, 15 - defensep);
    ctx.lineTo(45 + speedp, 25);
    ctx.lineTo(30 + spDefensep, 35 + spDefensep);
    ctx.lineTo(30 - spAttackp, 35 + spAttackp);
    ctx.lineTo(15 - hpp, 25);
    ctx.lineTo(30 - attackp, 15 - attackp);
    ctx.closePath();
    ctx.fill();
  }

  confirm() {
    if (this.onConfirm) {
      this.onConfirm(this._selected)
    }
    this.$['collection-dialog'].close()
  }

  reset() {
    this._selected = []
    this._selectedImg = []
    this.$.pokemon.querySelectorAll('img').forEach((el) => {
      el.classList.remove('selected')
    })
    if (this.customListener) {
      this.customListener()
    }
    if (this.customClick) {
      this.customClick(undefined)
    }
  }

  update(data) {
    const {currentBadges, settings} = data;
    this.currentBadges = []
    currentBadges.forEach(badge => {
      if (!Pkmn.get(badge)) {
        console.warn(`Pokemon ${badge} does not exist`)
        return
      }
      this.currentBadges.push({
        id: badge,
        title: this.title(badge),
        src: Sprite.pkmn(badge),
        key: badge,
        var: Badge.toBadge(badge).variant
      })
    })
    this.filterBadges = [...this.currentBadges]
    this.$.pagination.size = Math.ceil(this.filterBadges.length / 30)
    this.filterPageBadges = this.filterBadges.slice(0, 30)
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
    this.$.pagination.size = Math.ceil(this.filterBadges.length / 30)
    this.set('filterPageBadges', this.filterBadges.slice(0, 30))
  }

  useFilter(filterList) {
    this.filterList = filterList
    this.filterBadges = []
    this.currentBadges.forEach(badge => {
      if (filterList.includes(Badge.toSimpleString(badge.key))) {
        this.filterBadges.push(badge)
      }
    })
    this.$.pagination.size = Math.ceil(this.filterBadges.length / 30)
    this.set('filterPageBadges', this.filterBadges.slice(0, 30))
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
        var: `${badge.variant || 0}`,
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
    this.$.pagination.size = Math.ceil(this.filterBadges.length / 30)
    this.set('filterPageBadges', this.filterBadges.slice(0, 30))
  }

  ready() {
    super.ready();
  }

  connectedCallback() {
    super.connectedCallback();
    this.currentBadges = []
    this._selected = []
    this._selectedImg = []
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
