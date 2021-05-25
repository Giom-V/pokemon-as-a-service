import { PolymerElement, html } from "@polymer/polymer";
import './shared-styles.js';

class CollapsibleCard extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        #cardToggle {
          font-size: 10pt;
          font-family: monospace;
          margin-left: 24px;
          cursor: pointer;
          float: right;
          background: none;
          border: none;
        }

        .card {
          min-height: 14px;
        }

        /*
        slot[aria-expanded] {
          display: initial;
        }

        slot:not([aria-expanded]) {
          display: none;
        }
        */
      </style>

      <div class="card">
        <button id="cardToggle" aria-label="Toggle expanded card">▲</button>
        <slot id="slot"></slot>
      </div>
      `
  }

  connectedCallback() {
    super.connectedCallback()
    this.collapsed = false
    this.$.cardToggle.onclick = () => {
      this.collapsed = !this.collapsed
      if (this.collapsed) {
        this.$.slot.style.display = 'none'
        
        this.$.cardToggle.innerText = '▼'
        this.$.cardToggle.setAttribute('aria-label', 'Show card')
        this.$.slot.setAttribute('aria-expanded', false)
      } else {
        this.$.slot.style.display = 'initial'
        
        this.$.cardToggle.innerText = '▲'
        this.$.cardToggle.setAttribute('aria-label', 'Hide card')
        this.$.slot.setAttribute('aria-expanded', true)
      }
    }
  }
}

window.customElements.define('collapsible-card', CollapsibleCard);
