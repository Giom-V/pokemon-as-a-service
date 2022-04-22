import { SimpleChanges, ViewChild } from '@angular/core';
import { AfterViewInit } from '@angular/core';
import { ElementRef } from '@angular/core';
import { OnChanges } from '@angular/core';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'stats-hexagon',
  templateUrl: './stats-hexagon.component.html',
  styleUrls: ['./stats-hexagon.component.css']
})
export class StatsHexagonComponent implements OnChanges, AfterViewInit {
  @Input('hp') hp: string = ''
  @Input('attack') attack: string = ''
  @Input('defense') defense: string = ''
  @Input('spattack') spattack: string = ''
  @Input('spdefense') spdefense: string = ''
  @Input('speed') speed: string = ''
  @ViewChild('hexagon') hexagon?: ElementRef<HTMLCanvasElement>
  statsLabel: string = ''

  constructor() { }

  ngOnChanges(changes: SimpleChanges) {
    this.statsLabel = [
      this.hp, this.attack, this.defense, this.spattack, this.spdefense, this.speed,
    ].join(' | ')
    console.log('Rebuild hexagon')
    this.rebuildHexagon()
  }

  ngAfterViewInit() {
    this.rebuildHexagon()
  }  

  rebuildHexagon() {
    if (!this.hexagon) return
    const ctx = this.hexagon!.nativeElement.getContext('2d')
    if (ctx === null) return
    // Clear
    ctx.restore()
    ctx.save()
    ctx.fillStyle = getComputedStyle(document.body)
      .getPropertyValue('--hexagon-bg-color')
    ctx.beginPath()
    ctx.moveTo(15, 0)
    ctx.lineTo(45, 0)
    ctx.lineTo(60, 25)
    ctx.lineTo(45, 50)
    ctx.lineTo(15, 50)
    ctx.lineTo(0, 25)
    ctx.lineTo(15, 0)
    ctx.closePath()
    ctx.fill()

    // Text
    ctx.fillStyle = getComputedStyle(document.body)
      .getPropertyValue('--hexagon-text-color')
    ctx.font = "7px monospace"
    ctx.fillText("ATK", 4, 6)
    ctx.fillText("DEF", 45, 6)
    ctx.fillText("HP", 0, 28)
    ctx.fillText("SPE", 48, 28)
    ctx.fillText("SPA", 4, 55)
    ctx.fillText("SPD", 45, 55)

    // Smaller hexagon
    const divisor = 180
    const hpp = Math.min(15 * (parseInt(this.hp)/divisor), 15)
    const attackp = Math.min(15 * (parseInt(this.attack)/divisor), 15)
    const defensep = Math.min(15 * (parseInt(this.defense)/divisor), 15)
    const spAttackp = Math.min(15 * (parseInt(this.spattack)/divisor), 15)
    const spDefensep = Math.min(15 * (parseInt(this.spdefense)/divisor), 15)
    const speedp = Math.min(15 * (parseInt(this.speed)/divisor), 15)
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
