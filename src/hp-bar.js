/**
 * @fileoverview Description of this file.
 */
import { PolymerElement, html } from '@polymer/polymer/polymer-element.js';

import './shared-styles.js';

class HpBar extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host(.secret) #outer {
          filter: contrast(0);
          background-color: black;
        }
        #outer {
          width: 40px;
          height: 8px;
          border: solid 1px var(--app-secondary-color);
          transition-duration: 0.5s;
        }
        #inner {
          height: 8px;
        }
      </style>
      <div id="outer">
        <div id="inner"></div>
      </div>
    `
  }

  static get properties() {
    return {
      hp: {
        type: Number,
        observer: 'changeHp'
      },
      width: {
        type: Number,
        value: 40
      }
    };
  }

  ready() {
    super.ready()
    this.$.outer.style.width = `${this.width}px`
  }

  changeHp() {
    const sanitizedHp = Math.max(this.hp, 0)
    const innerWidth = Math.floor(this.width * sanitizedHp)
    this.$.inner.style.width = `${innerWidth}px`
    if (this.hp > 0.5) {
      this.$.inner.style.backgroundColor = 'green'
    } else if (this.hp < 0.25) {
      this.$.inner.style.backgroundColor = 'red'
    } else {
      this.$.inner.style.backgroundColor = 'orange'
    }
  }
}

window.customElements.define('hp-bar', HpBar);
