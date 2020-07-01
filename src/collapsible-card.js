import { PolymerElement, html } from "@polymer/polymer";
import './shared-styles.js';

class CollapsibleCard extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        span#cardToggle {
          font-size: 10pt;
          font-family: monospace;
          margin-left: 24px;
          cursor: pointer;
          float: right;
        }

        .card {
          min-height: 14px;
        }
      </style>

      <div class="card">
        <span id="cardToggle">▲</span>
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
      } else {
        this.$.slot.style.display = 'initial'
        this.$.cardToggle.innerText = '▲'
      }
    }
  }
}

window.customElements.define('collapsible-card', CollapsibleCard);
