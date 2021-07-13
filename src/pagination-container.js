import { PolymerElement, html } from '@polymer/polymer/polymer-element.js';

class PaginationContainer extends PolymerElement {
  static get template() {
    return html`
      <style>
        span {
          cursor: pointer;
          user-select: none;
        }
      </style>
      <slot></slot>
      <br><br>
      <span on-tap="backward">◄</span>
      &emsp;
      <template is="dom-repeat" items="{{sizeArray}}">
      <template is="dom-if" if="[[_isCurrent(index, current)]]">
      ⁃
      </template>
      <template is="dom-if" if="[[_isNotCurrent(index, current)]]">
      •
      </template>
      </template>
      &emsp;
      <span on-tap="forward">►</span>
    `
  }

  static get properties() {
    return {
      _size: Number,
      sizeArray: Array,
      current: Number,
    }
  }

  set size(newSize) {
    this._size = newSize
    this._max = Math.min(newSize, 10) // No more visible dots
    // Re-layout
    this.set('sizeArray', Array(this._max).fill(0, 0, newSize))
  }

  _isCurrent(index, _) {
    return index === this.current;
  }

  _isNotCurrent(index, _) {
    return !this._isCurrent(index);
  }

  backward() {
    this.current = Math.max(this.current - 1, 0)
    this.set('sizeArray', Array(this._max).fill(this.current, 0, this._size))
    this.onPage(this.current) // Run listener
  }

  forward() {
    this.current = Math.min(this.current + 1, this._size - 1)
    this.set('sizeArray', Array(this._max).fill(this.current, 0, this._size))
    this.onPage(this.current) // Run listener
  }

  onPage(index) {
    // To be overridden
    console.warn(`Unhandled page ${index}`)
  }

  ready() {
    super.ready()
    this.size = 1
    this.current = 0
  }
}

window.customElements.define('pagination-container', PaginationContainer);
