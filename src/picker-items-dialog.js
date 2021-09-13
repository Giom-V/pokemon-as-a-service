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
import { ITEMS } from './shared/items-list.js';
import { ObjectEntries } from './utils';

class ItemDialog extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        .selected {
          outline: solid 1px #555;
          background-color: rgba(0, 0, 0, 0.5)
        }

        sprite-item:hover {
          background-color: rgba(0, 0, 0, 0.1)
        }

        sprite-item:active {
          background-color: rgba(0, 0, 0, 0.25)
        }

        paper-toggle-button {
          display: inline-block;
          --paper-toggle-button-label-color: var(--paper-toggle-color);
        }

        input {
          background: var(--input-bg);
          color: var(--app-text-color);
        }

        paper-dialog {
          width: 420px;
        }

        paper-tabs {
          background: var(--plane-bg);
          height: 36px;
        }

        paper-tab {
          --paper-tab-ink: #09f;
          font-size: x-small;
        }

        #bag-list {
          overflow-y: auto;
          height: 300px;
        }
      </style>

      <paper-button raised on-tap="openDialog">Open Bag</paper-button>

      <paper-dialog id="bag-dialog">
        <h3>My Bag</h3>
        <div id="items">
          <paper-toggle-button id="list" on-tap="swapView" style="display:none">
            List
          </paper-toggle-button>
          <input type="search" id="filter" placeholder="Filter" />
          <br>
          <paper-tabs id="bag-category">
            <template is="dom-repeat" items="{{bagCategories}}">
              <paper-tab data-key="{{item.key}}">
                {{item.label}}
              </paper-tab>
            </template>
          </paper-tabs>
          <div id="bag-list">
            <template is="dom-repeat" items="[[filterBag]]">
              <sprite-item item$="[[item.key]]"
                on-tap="handleClick"
                on-mouseover="handleHover"
                on-mouseout="handleUnhover"
                data-key$="[[item.key]]"></sprite-item>
            </template>
          </div>
        </div>
        <div id="bag-hover">
          <img src="{{hoverImg}}" /> {{hoverName}}&emsp; x{{_formatNumber(hoverCount)}}<br>
          <small>
            {{hoverDescription}}
          </small>
        </div>
        <span on-tap="reset">×</span>
        <span id="bag-selected"></span>
        <br>
        <paper-button dialog-dismiss>Cancel</paper-button>
        <paper-button on-tap="confirm">Confirm</paper-button>
      </paper-dialog>
    `;
  }

  static get properties() {
    return {
      multiple: Boolean,
      viewList: {
        type: Boolean,
        value: false,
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
    this.$['bag-dialog'].open()
    this._selected = [] // Reset
    this.$['bag-selected'].innerText = ''
    window.requestAnimationFrame(() => {
      this.$['filter'].select()
    })
  }

  getAttributes(key) {
    if (!ITEMS[key]) {
      console.warn('Item DNE', key)
      return {
        title: key,
        battle: false,
        daycare: false,
        category: '',
      }
    }
    return {
      title: ITEMS[key].label,
      battle: ITEMS[key].battle,
      daycare: ITEMS[key].daycare,
      category: ITEMS[key].category,
    }
  }

  handleClick(ev) {
    const sprite = ev.target
    if (this.customClick) {
      this.customClick(sprite.dataset.key)
    }

    const selection = sprite.dataset.key
    const index = this._selected.indexOf(selection)
    if (this.multiple) {
      if (index > -1) {
        this._selected.splice(index, 1)
        sprite.classList.remove('selected')
      } else {
        this._selected.push(selection)
        sprite.classList.add('selected')
      }
    } else {
      this._selected = [selection]
      this.$.items.querySelectorAll('sprite-item').forEach((el) => {
        el.classList.remove('selected')
      })
      sprite.classList.add('selected')
    }

    if (this.customListener) {
      this.customListener()
    }

    this.$['bag-selected'].innerText =
      this._selected.map(s => ITEMS[s].label).join(', ')
  }

  handleHover(ev) {
    const sprite = ev.target
    const selection = sprite.dataset.key
    this.hoverImg = Sprite.item(selection)
    this.hoverCount = this.items[selection]
    if (ITEMS[selection]) {
      this.hoverName = ITEMS[selection].label
      this.hoverDescription = ITEMS[selection].description
    } else {
      console.warn(`Cannot get info on ${selection}`)
    }
  }

  handleUnhover() {
    this.hoverImg = ''
    this.hoverName = ''
    this.hoverDescription = ''
    this.hoverCount = 0
  }

  confirm() {
    if (this.onConfirm) {
      this.onConfirm(this._selected)
    }
    this.$['bag-dialog'].close()
  }

  reset() {
    this._selected = []
    this.$.items.querySelectorAll('sprite-item').forEach((el) => {
      el.classList.remove('selected')
    })
    if (this.customListener) {
      this.customListener()
    }
    this.$['bag-selected'].innerText = ''
  }

  update(data) {
    const {items} = data;
    this.items = items
    this.bag = []
    ObjectEntries(items).forEach(([key, count]) => {
      this.bag.push({
        ...this.getAttributes(key),
        src: Sprite.item(key),
        key,
        count,
      })
    })
    this.bag = this.bag.filter(item => item.count > 0)
    this.filterBag = [...this.bag]
  }

  swapView(ev) {
    this.viewList = ev.target.checked
  }

  filter(text) {
    this.filterBag = []
    for (const item of this.bag) {
      if (text === 'battle' && item.battle) {
        this.filterBag.push(item)
      } else if (text === 'daycare' && item.daycare) {
        this.filterBag.push(item)
      } else if (text === 'berry' && item.category === 'berry') {
        this.filterBag.push(item)
      } else {
        if (item.key.toLowerCase().includes(text) ||
        (item.category && item.category.toLowerCase().includes(text)) ||
            item.title.toLowerCase().includes(text)) {
          this.filterBag.push(item)
          continue
        }
      }
    }

    if (this.bagCategories && this.$['bag-category']) {
      const category = this.bagCategories[this.$['bag-category'].selected]
      if (category) {
        this.showCategory(category.key, this.filterBag)
      }
    }
  }

  showCategory(category, filterBag) {
    // Reset or use prefilter
    const bag = (() => {
      if (!filterBag) {
        return this.bag
      } else {
        return filterBag
      }
    })()
    this.filterBag = []
    for (const item of bag) {
      if (item.category === category) {
        this.filterBag.push(item)
      }
    }
  }

  ready() {
    super.ready();
    // TODO Pull from bag dynamically
    this.set('bagCategories', [{
      key: 'items',
      label: 'Items',
    }, {
      key: 'balls',
      label: 'Balls',
    }, {
      key: 'hold',
      label: 'Hold',
    }, {
      key: 'treasure',
      label: 'Treasure'
    }, {
      key: 'battle',
      label: 'Battle',
    }, {
      key: 'berry',
      label: 'Berries'
    }, {
      key: 'tms',
      label: 'TMs'
    }, {
      key: 'trs',
      label: 'TRs'
    }])
  }

  connectedCallback() {
    super.connectedCallback();
    this.bag = []
    this._selected = []
    this.customClick
    this.customListener
    this.$.filter.oninput = (ev) => {
      this.filter(this.$.filter.value)
    }

    this.showCategory('items')

    this.$['bag-category'].addEventListener('selected-changed', ev => {
      const {key} = this.bagCategories[ev.detail.value]
      this.showCategory(key)
    })
  }
}

window.customElements.define('item-dialog', ItemDialog);
