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
          float: right;
          background: none;
          border: none;
        }

        #cardToggle, h1 {
          cursor: pointer;
        }

        .card {
          min-height: 14px;
        }

        h1 {
          transition-duration: 0.5s;
        }

        button[aria-expanded="false"] ~ h1 {
          margin-top: -4px;
          margin-bottom: -4px;
        }

        button[aria-expanded="true"] ~ h1 {
          display: block;
          margin-top: 16px;
          margin-bottom: 16px;
        }

        button[aria-expanded="false"] ~ #body {
          display: none;
        }

        button[aria-expanded="true"] ~ #body {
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
        <h1 id="title"><slot name="title"></slot></h1>
        <div id="body"><slot></slot></div>
      </div>
      `
  }

  toggle() {
    this.collapsed = !this.collapsed
    if (this.collapsed) {
      this.$.cardToggle.setAttribute('aria-label', 'Show card')
      this.$.cardToggle.setAttribute('aria-expanded', false)
    } else {
      this.$.cardToggle.setAttribute('aria-label', 'Hide card')
      this.$.cardToggle.setAttribute('aria-expanded', true)
    }
  }

  connectedCallback() {
    super.connectedCallback()
    this.collapsed = false
    this.$.cardToggle.onclick = this.toggle.bind(this)
    this.$.title.onclick = this.toggle.bind(this)
  }
}

window.customElements.define('collapsible-card', CollapsibleCard);
