import { PolymerElement, html } from '@polymer/polymer/polymer-element.js';

class StatsHexagon extends PolymerElement {
  static get template() {
    return html`
      <canvas id="hexagon" width="60" height="60"
          title="{{statsLabel}}" alt="{{statsLabel}}">
      </canvas>
    `
  }

  static get properties() {
    return {
      hp: {
        type: Number,
        reflectToAttribute: true,
        observer: 'statsChanged',
      },
      attack: {
        type: Number,
        reflectToAttribute: true,
        observer: 'statsChanged',
      },
      defense: {
        type: Number,
        reflectToAttribute: true,
        observer: 'statsChanged',
      },
      spattack: {
        type: Number,
        reflectToAttribute: true,
        observer: 'statsChanged',
      },
      spdefense: {
        type: Number,
        reflectToAttribute: true,
        observer: 'statsChanged',
      },
      speed: {
        type: Number,
        reflectToAttribute: true,
        observer: 'statsChanged',
      },
      statsLabel: {
        type: String,
      },
    }
  }

  statsChanged() {
    this.statsLabel = [
      this.hp, this.attack, this.defense, this.spattack, this.spdefense, this.speed,
    ].join(' | ')

    const ctx = this.$['hexagon'].getContext('2d');
    ctx.fillStyle = getComputedStyle(document.body)
      .getPropertyValue('--app-red-stats');
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(45, 0);
    ctx.lineTo(60, 25);
    ctx.lineTo(45, 50);
    ctx.lineTo(15, 50);
    ctx.lineTo(0, 25);
    ctx.lineTo(15, 0);
    ctx.closePath();
    ctx.fill();

    // Text
    ctx.fillStyle = getComputedStyle(document.body)
      .getPropertyValue('--primary-text-color');
    ctx.font = "6px monospace";
    ctx.fillText("ATK", 4, 6);
    ctx.fillText("DEF", 45, 6);
    ctx.fillText("HP", 0, 28);
    ctx.fillText("SPE", 48, 28);
    ctx.fillText("SPA", 4, 55);
    ctx.fillText("SPD", 45, 55);

    // Smaller hexagon
    const divisor = 180
    const hpp = Math.min(15 * (this.hp/divisor), 15)
    const attackp = Math.min(15 * (this.attack/divisor), 15)
    const defensep = Math.min(15 * (this.defense/divisor), 15)
    const spAttackp = Math.min(15 * (this.spattack/divisor), 15)
    const spDefensep = Math.min(15 * (this.spdefense/divisor), 15)
    const speedp = Math.min(15 * (this.speed/divisor), 15)
    ctx.fillStyle = '#09f';
    ctx.beginPath();
    ctx.moveTo(30 - attackp, 15 - attackp);
    ctx.lineTo(30 + defensep, 15 - defensep);
    ctx.lineTo(45 + speedp, 25);
    ctx.lineTo(30 + spDefensep, 35 + spDefensep);
    ctx.lineTo(30 - spAttackp, 35 + spAttackp);
    ctx.lineTo(15 - hpp, 25);
    ctx.lineTo(30 - attackp, 15 - attackp);
    ctx.closePath();
    ctx.fill();
  }
}

window.customElements.define('stats-hexagon', StatsHexagon)
