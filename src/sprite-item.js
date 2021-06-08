import { PolymerElement, html } from "@polymer/polymer";
import './shared-styles.js';
import { ITEMS } from "./shared/items-list.js";
import * as Sprite from './shared/sprites'

class SpriteItem extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: inline-block;
        }

        img {
          display: block;
          width: 32px;
          height: 32px;
          object-fit: none;
        }
      </style>

      <img src$="{{src}}" alt$="{{alt}}" title$="{{alt}}">
    `
  }

  static get properties() {
    return {
      item: {
        type: String,
        reflectToAttribute: true,
        observer: '_spriteChanged',
      }
    }
  }

  _spriteChanged(newv, oldv) {
    this.src = Sprite.item(newv)
    if (ITEMS[newv]) {
      this.alt = ITEMS[newv].label
    }
  }

  connectedCallback() {
    super.connectedCallback()
    this._spriteChanged(this.item, undefined)
  }
}

window.customElements.define('sprite-item', SpriteItem);
