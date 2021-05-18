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

class ItemPicker extends PolymerElement {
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

        img:hover {
          background-color: rgba(0, 0, 0, 0.1)
        }

        img:active {
          background-color: rgba(0, 0, 0, 0.25)
        }

        img {
          width: 32px;
          object-fit: none;
        }

        paper-toggle-button {
          display: inline-block;
          --paper-toggle-button-label-color: var(--paper-toggle-color);
        }

        input {
          background: var(--input-bg);
          color: var(--app-text-color);
        }
      </style>

      <div id="items">
        <paper-toggle-button id="list" on-tap="swapView">
          List
        </paper-toggle-button>
        <input type="search" id="filter" placeholder="Filter" />
        <br>
        <template is="dom-if" if="{{viewList}}">
          <template is="dom-repeat" items="[[filterBag]]">
            <img src$="[[item.src]]" alt$="[[item.title]]" title$="[[item.title]]"
              on-tap="handleClick" data-key$="[[item.key]]" /> [[item.title]]<br>
          </template>
        </template>
        <template is="dom-if" if="{{!viewList}}">
          <template is="dom-repeat" items="[[filterBag]]">
            <img src$="[[item.src]]" alt$="[[item.title]]" title$="[[item.title]]"
              on-tap="handleClick" data-key$="[[item.key]]" />
          </template>
        </template>
      </div>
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

  getAttributes(key) {
    if (!ITEMS[key]) {
      console.warn('Item DNE', key)
      return {
        title: key,
        battle: false,
        daycare: false,
      }
    }
    return {
      title: ITEMS[key].label,
      battle: ITEMS[key].battle,
      daycare: ITEMS[key].daycare,
    }
  }

  handleClick(ev) {
    const img = ev.path[0]
    if (this.customClick) {
      this.customClick(img.dataset.key) 
      return
    }

    const selection = img.dataset.key
    const index = this._selected.indexOf(selection)
    if (this.multiple) {
      if (index > -1) {
        this._selected.splice(index, 1)
        img.classList.remove('selected')
      } else {
        this._selected.push(selection)
        img.classList.add('selected')
      }
    } else {
      this._selected = [selection]
      this.$.items.querySelectorAll('img').forEach((el) => {
        el.classList.remove('selected')
      })
      img.classList.add('selected')
    }
    
    if (this.customListener) {
      this.customListener()
    }
  }

  reset() {
    this._selected = []
    this.$.items.querySelectorAll('img').forEach((el) => {
      el.classList.remove('selected')
    })
    if (this.customListener) {
      this.customListener()
    }
  }

  update(data) {
    const {items} = data;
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
      } else {
        if (item.key.toLowerCase().includes(text) ||
            (item.category && item.category.toLowerCase().includes(text)) ||
            item.title.toLowerCase().includes(text)) {
          this.filterBag.push(item)
          continue
        }
      }
    }
  }

  ready() {
    super.ready();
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
  }
}

window.customElements.define('item-picker', ItemPicker);
