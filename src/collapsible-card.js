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

        /*button[aria-expanded="false"] ~ slot[name="content"] {
          display: none;
        }

        button[aria-expanded="true"] ~ slot[name="content"] {
          display: block;
        }*/

        button[aria-expanded="false"] ~ slot {
          display: none;
        }

        button[aria-expanded="true"] ~ slot {
          display: block;
        }

        button[aria-expanded="true"]::before {
          content: "▲";
          color: var(--primary-text-color);
        }
        
        button[aria-expanded="false"]::before {
          content: "▼";
          color: var(--primary-text-color);
        }
      </style>

      <div class="card">
        <button id="cardToggle"
            aria-controls="content"
            aria-label="Hide card"
            aria-expanded="true">
        </button>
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
        this.$.cardToggle.setAttribute('aria-label', 'Show card')
        this.$.cardToggle.setAttribute('aria-expanded', false)
      } else {
        this.$.cardToggle.setAttribute('aria-label', 'Hide card')
        this.$.cardToggle.setAttribute('aria-expanded', true)
      }
    }
  }
}

window.customElements.define('collapsible-card', CollapsibleCard);
