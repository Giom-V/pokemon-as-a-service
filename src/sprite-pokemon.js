import { PolymerElement, html } from "@polymer/polymer";
import './shared-styles.js';
import {TeamsBadge} from './shared/badge2'
import * as Sprite from './shared/sprites'

class SpritePokemon extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: inline-block;
        }

        :host(.completed-boss) img {
          width: 120px;
          height: 120px;
          cursor: initial;
        }

        :host(.classified) img {
          filter: contrast(0);
          opacity: 1;
          cursor: initial;
          width: 120px;
          height: 120px;
          image-rendering: pixelated;
          background-image: none !important;
        }

        img {
          display: block;
          width: 40px;
          height: 40px;
          cursor: pointer;
          background-size: contain;
          background-repeat: no-repeat;
          background-size: cover;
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
        img.var4 {
          background: url('/images/sprites/bgvar4.png');
        }
        img.var5 {
          background: url('/images/sprites/bgvar5.png');
        }
        img.var6 {
          background: url('/images/sprites/bgvar6.png');
        }
        img.var7 {
          background: url('/images/sprites/bgvar7.png');
        }

        img:hover {
          background-color: rgba(0, 0, 0, 0.1) !important
        }

        img:active {
          background-color: rgba(0, 0, 0, 0.25) !important
        }
      </style>

      <template is="dom-if" if="{{active}}">
        <img src$="{{src}}"
          class$="var{{var}}"
          alt$="{{alt}}"
          title$="{{alt}}">
      </template>
    `
  }

  static get properties() {
    return {
      badge: {
        type: String,
        reflectToAttribute: true,
        observer: '_spriteChanged',
      }
    }
  }

  _spriteChanged(newv) {
    if (newv === undefined) {
      this.active = false
      this.alt = 'No active sprite'
      return
    }
    this.active = true
    this.src = Sprite.pkmn(newv)
    this.alt = new TeamsBadge(newv).toLabel()
    const pkmnBadge = new TeamsBadge(newv)
    this.var = pkmnBadge.variant
  }

  connectedCallback() {
    super.connectedCallback()
    this._spriteChanged(this.badge, undefined)
  }
}

window.customElements.define('sprite-pokemon', SpritePokemon);
