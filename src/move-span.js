import { PolymerElement, html } from "@polymer/polymer";
import {MoveTypeMap} from './shared/type-move-meta'
import './shared-styles.js';

class SpanMove extends PolymerElement {
  static get template() {
    return html`
    <style include="shared-styles">
      :host {
        cursor: pointer;
      }
    </style>

    <span on-tap="openDialog" class$="type {{type}}">
      {{move}}
    </span>
    `
  }

  static get properties() {
    return {
      move: {
        type: String,
        reflectToAttribute: true,
        observer: '_moveChanged',
      }
    }
  }

  openDialog(ev) {
    const metadata = MoveTypeMap[this.move]
    const attackKey = metadata.attackKey === 'attack' ? 'Physical' : 'Special'
    const power = metadata.power === 0 ?
      '--' : metadata.power * 100 - 20
    const accuracy = metadata.accuracy === Infinity ?
      '--' : `${metadata.accuracy * 100}%`
    document.getElementById('quest-dialog-head').innerText = this.move
    document.getElementById('quest-dialog-details').innerHTML = `
      <span class="type ${metadata.type}"></span><br>
      ${attackKey} Move<br>
      <strong>Power:</strong> ${power}<br>
      <strong>Accuracy:</strong> ${accuracy}<br>
      <br>
      ${metadata.flavor}
    `
    console.log(`
    <span class="type ${metadata.type}></span><br>
    ${attackKey} Move<br>
    <strong>Power:</strong>${power}<br>
    <strong>Accuracy:</strong>${accuracy}<br>
    <br>
    ${metadata.flavor}
  `)
    document.getElementById('quest-dialog').open()
  }

  _moveChanged(move) {
    this.type = MoveTypeMap[move].type
  }

  async connectedCallback() {
    super.connectedCallback()
    this._moveChanged(this.move)
  }
}

window.customElements.define('move-span', SpanMove);
