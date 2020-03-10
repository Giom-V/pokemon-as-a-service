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
import * as Sprite from './sprites.js';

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
      </style>

      <div id="items">
        <template is="dom-repeat" items="[[bag]]">
          <img src$="[[item.src]]" alt$="[[item.title]]" title$="[[item.title]]"
            on-tap="handleClick" data-key$="[[item.key]]" />
          &emsp;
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

  title(key) {
    const labels = {
      pokeball: 'Pokeball'
    }
    return labels[key] || key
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
    Object.entries(items).forEach(([key, count]) => {
      this.bag.push({
        title: this.title(key),
        src: Sprite.item(key),
        key,
        count
      })
    })
    this.bag = this.bag.filter(item => item.count > 0)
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
  }
}

window.customElements.define('item-picker', ItemPicker);
