import { PolymerElement, html } from "@polymer/polymer";
import './shared-styles.js';
import {Badge} from './shared/badge'
import * as Sprite from './shared/sprites'

class SpritePokemon extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        img {
          height: 40px;
          width: 40px;
          cursor: pointer;
        }

        img.var0 {
          background: url('/images/sprites/bgvar0.png');
        }
        img.var1 {
          background: url('/images/sprites/bgvar1.png');
        }
        img.var2 {
          background: url('/images/sprites/bgvar2.png');
        }
        img.var3 {
          background: url('/images/sprites/bgvar3.png');
        }

        img:hover {
          background-color: rgba(0, 0, 0, 0.1) !important
        }

        img:active {
          background-color: rgba(0, 0, 0, 0.25) !important
        }
      </style>

      <img src$="[[src]]"
        class$="var[[var]]"
        alt$="[[alt]]"
        title$="[[alt]]" />
      `
  }

  static get properties() {
    return {
      badge: {
        type: String,
        reflectToAttribute: true,
      }
    }
  }

  connectedCallback() {
    super.connectedCallback()
    this.src = Sprite.pkmn(this.badge)
    this.alt = Badge.toLabel(this.badge)
    const pkmnBadge = Badge.toBadge(this.badge)
    this.var = pkmnBadge.variant
  }
}

window.customElements.define('sprite-pokemon', SpritePokemon);
