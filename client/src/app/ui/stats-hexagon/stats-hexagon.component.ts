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
    ctx.clearRect(0, 0, 75, 75);

    ctx.fillStyle = getComputedStyle(document.body)
      .getPropertyValue('--hexagon-bg-color')
    ctx.beginPath()
    ctx.moveTo(32, 5)
    ctx.lineTo(59, 20)
    ctx.lineTo(59, 50)
    ctx.lineTo(32, 65)
    ctx.lineTo(5, 50)
    ctx.lineTo(5, 20)
    ctx.lineTo(30, 5)
    ctx.closePath()
    ctx.fill()

    // Text
    ctx.fillStyle = getComputedStyle(document.body)
      .getPropertyValue('--hexagon-text-color')
    ctx.font = "7px monospace"
    ctx.fillText("HP", 28, 7)
    ctx.fillText(this.hp, 28, 14)
    ctx.fillText("ATK", 57, 15)
    ctx.fillText(this.attack, 57, 22)
    ctx.fillText("DEF", 57, 48)
    ctx.fillText(this.defense, 57, 55)
    ctx.fillText("SPA", 0, 15)
    ctx.fillText(this.spattack, 0, 22)
    ctx.fillText("SPD", 0, 48)
    ctx.fillText(this.spdefense, 0, 55)
    ctx.fillText("SPE", 25, 68)
    ctx.fillText(this.speed, 25, 75)

    // Smaller hexagon
    const divisor = 130
    const mult = 20
    const multStr = 30
    const hpp = Math.min(multStr * (parseInt(this.hp)/divisor), multStr)
    const attackp = Math.min(mult * (parseInt(this.attack)/divisor), mult)
    const defensep = Math.min(mult * (parseInt(this.defense)/divisor), mult)
    const spAttackp = Math.min(mult * (parseInt(this.spattack)/divisor), mult)
    const spDefensep = Math.min(mult * (parseInt(this.spdefense)/divisor), mult)
    const speedp = Math.min(multStr * (parseInt(this.speed)/divisor), multStr)
    ctx.fillStyle = '#09f';
    ctx.beginPath();
    ctx.moveTo(32, 35 - hpp);
    ctx.lineTo(32 + attackp, 35 - attackp);
    ctx.lineTo(32 + defensep, 35 + defensep);
    ctx.lineTo(32, 35 + speedp);
    ctx.lineTo(32 - spDefensep, 35 +  spDefensep);
    ctx.lineTo(32 - spAttackp, 35 - spAttackp);
    ctx.lineTo(32, 35 - hpp);
    ctx.closePath();
    ctx.fill();
  }
}
