import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

const STAR_SMALL = 3
const STAR_LARGE = 6

@Component({
  selector: 'app-constellation',
  templateUrl: './constellation.component.html',
  styleUrls: ['./constellation.component.css']
})
export class ConstellationComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvas: ElementRef<HTMLCanvasElement>
  flicker?: any

  ngAfterViewInit() {
    let frame = 0
    this.flicker = setInterval(() => {
      this.drawConstellationArceus(++frame)
    }, 150)
  }

  ngOnDestroy(): void {
    clearInterval(this.flicker)
  }

  getRadius(offset: number, frame: number) {
    const modulus = (STAR_LARGE - STAR_SMALL)
    const mod2 = modulus * 2
    const starFrame = (offset + frame) % mod2
    if (starFrame > modulus) {
      return STAR_LARGE - ((offset + frame) % modulus)
    } else {
      return STAR_SMALL + starFrame
    }
  }

  star(ctx: CanvasRenderingContext2D, x: number, y: number, offset: number, frame: number) {
    const rad = this.getRadius(offset, frame)
    ctx.beginPath()
    ctx.ellipse(x, y, rad, rad, 0, 0, 360)
    ctx.closePath()
    ctx.fill()
  }

  drawConstellationArceus(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(298, 21)
    ctx.lineTo(235, 45)
    ctx.lineTo(174, 120)
    ctx.lineTo(173, 79)
    ctx.moveTo(174, 120)
    ctx.lineTo(149, 76)
    ctx.moveTo(174, 120)
    ctx.lineTo(133, 130)
    ctx.moveTo(174, 120)
    ctx.lineTo(185, 148)
    ctx.lineTo(156, 211)
    ctx.lineTo(118, 263)
    ctx.lineTo(71, 316)
    ctx.lineTo(169, 400)
    ctx.moveTo(118, 263)
    ctx.lineTo(89, 381)
    ctx.moveTo(118, 263)
    ctx.lineTo(197, 260)
    ctx.lineTo(223, 275)
    ctx.lineTo(241, 212)
    ctx.moveTo(223, 275)
    ctx.lineTo(300, 227)
    ctx.moveTo(223, 275)
    ctx.lineTo(191, 344)
    ctx.moveTo(223, 275)
    ctx.lineTo(258, 368)
    ctx.moveTo(223, 275)
    ctx.lineTo(272, 289)
    ctx.lineTo(222, 455)
    ctx.moveTo(265, 469)
    ctx.lineTo(336, 344)
    ctx.lineTo(272, 289)
    ctx.lineTo(405, 238)
    ctx.stroke()
    ctx.closePath()

    this.star(ctx, 298, 21, 1, frame)
    this.star(ctx, 235, 45, 3, frame)
    this.star(ctx, 174, 120, 5, frame)
    this.star(ctx, 173, 79, 7, frame)
    this.star(ctx, 146, 76, 9, frame)
    this.star(ctx, 133, 130, 2, frame)
    this.star(ctx, 185, 148, 4, frame)
    this.star(ctx, 156, 211, 6, frame)
    this.star(ctx, 118, 263, 8, frame)
    this.star(ctx, 71, 316, 1, frame)
    this.star(ctx, 169, 400, 3, frame)
    this.star(ctx, 89, 381, 5, frame)
    this.star(ctx, 197, 260, 7, frame)
    this.star(ctx, 223, 275, 9, frame)
    this.star(ctx, 241, 212, 1, frame)
    this.star(ctx, 300, 227, 3, frame)
    this.star(ctx, 191, 344, 5, frame)
    this.star(ctx, 258, 368, 7, frame)
    this.star(ctx, 272, 289, 9, frame)
    this.star(ctx, 222, 455, 2, frame)
    this.star(ctx, 336, 344, 4, frame)
    this.star(ctx, 272, 289, 6, frame)
    this.star(ctx, 405, 238, 8, frame)
    this.star(ctx, 265, 469, 1, frame)
  }
}
