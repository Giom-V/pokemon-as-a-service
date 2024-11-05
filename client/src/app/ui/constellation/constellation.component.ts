import { AfterViewInit, Component, ElementRef, Input, OnDestroy, ViewChild } from '@angular/core';

const STAR_SMALL = 3
const STAR_LARGE = 6

interface Star {
  x: number
  y: number
  length: number
  speed: number
  opacity: 1
}

@Component({
  selector: 'app-constellation',
  templateUrl: './constellation.component.html',
  styleUrls: ['./constellation.component.css']
})
export class ConstellationComponent implements AfterViewInit, OnDestroy {
  @Input('uid') uid?: string
  @ViewChild('canvas') canvas: ElementRef<HTMLCanvasElement>
  @ViewChild('flickers') flickers: ElementRef<HTMLDivElement>
  flicker?: any
  shootingStars: Star[] = []

  ngAfterViewInit() {
    let frame = 0
    this.shootingStars.push({
      x: 400,
      y: 0,
      length: 30,
      speed: 12,
      opacity: 1,
    }, {
      x: 300,
      y: -200,
      length: 34,
      speed: 14,
      opacity: 1,
    }, {
      x: 500,
      y: -170,
      length: 28,
      speed: 10,
      opacity: 1,
    })
    this.drawStarsExeggutor()
    this.flicker = setInterval(() => {
      this.drawConstellationExeggutor()
      this.dotUserStars(this.uid, frame)
      for (let i = 0; i < this.shootingStars.length; i++) {
        const star = this.shootingStars[i]
        this.drawShootingStar(star);
        star.x -= star.speed
        star.y += star.speed;
        star.opacity -= 0.01; // Fade out

        // if (star.opacity <= 0 || star.y > 480) {
          // We're done
        // }
      }
    }, 67)
  }

  ngOnDestroy(): void {
    clearInterval(this.flicker)
  }

  // getRadius(offset: number, frame: number) {
  //   const modulus = (STAR_LARGE - STAR_SMALL)
  //   const mod2 = modulus * 2
  //   const starFrame = (offset + frame) % mod2
  //   if (starFrame > modulus) {
  //     return STAR_LARGE - ((offset + frame) % modulus)
  //   } else {
  //     return STAR_SMALL + starFrame
  //   }
  // }

  star(x: number, y: number, offset: number) {
    const star = document.createElement('div')
    star.classList.add('star')
    star.style.top = `${y}px`
    star.style.left = `${x}px`
    star.style.position = 'absolute'
    star.style.backgroundColor = '#ccc'
    star.style.width = '9px'
    star.style.height = '9px'
    // Offset the star's own sizing
    // star.style.marginRight = '-6px'
    // star.style.marginBottom = '-6px'
    star.style.borderRadius = '100%'
    star.style.animation = '1000ms infinite forwards flicker'
    star.style.animationDelay = `${offset}00ms`
    this.flickers!.nativeElement.appendChild(star)
  }

  /**
   * Add stars in the background of the constellation based on the user ID.
   * Every user will have a slightly different constellation.
   */
  dotUserStars(uid: string = '', frame: number) {
    let row = 0
    let col = 0
    // Firebase UIDs have 64 possibilities
    const firebaseUids = 'abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-_'
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    let opacity = '9F'
    if (frame < 15) {
      opacity = [
        '09', '0F', '19', '1F',
        '29', '2F', '39', '3F',
        '49', '4F', '59', '5F',
        '6F', '7F', '8F',
      ][frame]
    }

    for (const char of uid) {
      // Iterate through each character
      const offset = firebaseUids.indexOf(char)
      const radius = offset % 3 + 1

      ctx.fillStyle = `#ffffff${opacity}`
      ctx.strokeStyle = `#ffffff${opacity}`
      ctx.beginPath()
      ctx.ellipse(Math.min(col * 64 + offset, 477), row * 120 + offset * 2, radius, radius, 0, 0, 360)
      ctx.closePath()
      ctx.fill()
      // See 'veXJXuNwZ7RsUXV6tQqWjboQOy03'
      //     ^--- 28 characters
      //     4 rows of 7
      //     480/7 ~= 64
      //     480/4 = 120
      if (col >= 7 /* 64 * 7 = 448 */) {
        col = 0
        row++
      } else {
        col++
      }
    }
  }

  drawShootingStar(star: Star) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    ctx.beginPath();
    ctx.moveTo(star.x, star.y);
    ctx.lineTo(star.x + star.length, star.y - star.length); 
    ctx.strokeStyle = `rgba(255, 255, 255, ${star.opacity})`;
    // White with varying opacity
    ctx.stroke();
  }

  drawStarsExeggutor() {
    this.star(191, 100, 1)
    this.star(213, 91, 3)
    this.star(228, 92, 5)
    this.star(234, 99, 7)
    this.star(269, 106, 9)
  }

  drawConstellationExeggutor() {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()

    ctx.moveTo(208, 0)
    ctx.lineTo(220, 53)
    ctx.lineTo(153, 8)
    ctx.lineTo(207, 65)
    ctx.lineTo(128, 48)
    ctx.lineTo(187, 71)
    ctx.lineTo(146, 71)
    ctx.lineTo(175, 78)
    ctx.lineTo(114, 118)
    ctx.lineTo(181, 95)
    ctx.lineTo(139, 154)
    ctx.lineTo(184, 120)
    ctx.lineTo(181, 156)
    ctx.lineTo(201, 132)
    ctx.lineTo(212, 149)
    ctx.lineTo(212, 350)
    ctx.lineTo(200, 404)
    ctx.lineTo(196, 419)
    ctx.lineTo(190, 438)
    ctx.lineTo(193, 453)
    ctx.lineTo(181, 471)
    ctx.lineTo(219, 469)
    ctx.lineTo(217, 445)
    ctx.lineTo(234, 448)
    ctx.lineTo(233, 470)
    ctx.lineTo(266, 471)
    ctx.lineTo(260, 444)
    ctx.lineTo(300, 430)
    ctx.lineTo(320, 405)
    ctx.lineTo(335, 410)
    ctx.lineTo(343, 392)
    ctx.lineTo(328, 378) //
    ctx.lineTo(358, 370)
    ctx.lineTo(342, 364)
    ctx.lineTo(328, 378)
    ctx.lineTo(308, 369)
    ctx.lineTo(297, 383)
    ctx.lineTo(328, 378)
    ctx.lineTo(294, 414)
    ctx.lineTo(260, 417)
    ctx.lineTo(239, 354)
    ctx.lineTo(234, 151)
    ctx.lineTo(247, 131)
    ctx.lineTo(269, 157)
    ctx.lineTo(268, 127)
    ctx.lineTo(287, 143)
    ctx.lineTo(273, 115)
    ctx.lineTo(269, 103)
    ctx.lineTo(324, 127)
    ctx.lineTo(292, 93)
    ctx.lineTo(260, 88)
    ctx.lineTo(347, 84)
    ctx.lineTo(303, 59)
    ctx.lineTo(271, 63)
    ctx.lineTo(301, 50)
    ctx.lineTo(260, 58)
    ctx.lineTo(323, 31)
    ctx.lineTo(237, 55)
    ctx.lineTo(257, 27)
    ctx.lineTo(231, 56)
    ctx.lineTo(208, 0)

    ctx.stroke()
    ctx.closePath()
  }

  drawStarsJigglypuff() {
    this.star(281, 84, 1)
    this.star(215, 92, 3)
    this.star(133, 37, 5)
    this.star(101, 151, 7)
    this.star(64, 271, 9)
    this.star(25, 279, 2)
    this.star(78, 321, 4)
    this.star(111, 372, 6)
    this.star(73, 413, 8)
    this.star(153, 401, 1)
    this.star(212, 415, 3)
    this.star(336, 434, 5)
    this.star(314, 394, 7)
    this.star(384, 268, 9)
    this.star(455, 181, 2)
    this.star(348, 150, 4)

    this.star(146, 219, 6)
    this.star(299, 271, 6)
  }

  drawConstellationJigglypuff() {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()

    ctx.moveTo(281, 84)
    ctx.lineTo(215, 92)
    ctx.lineTo(133, 37)
    ctx.lineTo(101, 151)
    ctx.lineTo(64, 271)
    ctx.lineTo(25, 279)
    ctx.lineTo(78, 321)
    ctx.lineTo(111, 372)
    ctx.lineTo(73, 413)
    ctx.lineTo(153, 401)
    ctx.lineTo(212, 415)
    ctx.lineTo(336, 434)
    ctx.lineTo(314, 394)
    ctx.lineTo(384, 268)
    ctx.lineTo(455, 181)
    ctx.lineTo(348, 150)
    ctx.lineTo(281, 84)
    ctx.lineTo(177, 189)
    ctx.lineTo(219, 232)
    ctx.lineTo(268, 201)
    ctx.lineTo(255, 179)

    ctx.moveTo(174, 280)
    ctx.lineTo(197, 300)
    ctx.lineTo(221, 297)

    ctx.stroke()
    ctx.closePath()
  }

  drawStarsDusknoir() {
    this.star(246, 196, 1)

    this.star(221, 80, 3)
    this.star(194, 92, 3)
    this.star(212, 100, 3)
    this.star(208, 111, 5)
    this.star(197, 113, 5)
    this.star(196, 145, 5)
    this.star(144, 117, 5)
    this.star(143, 128, 7)
    this.star(124, 131, 7)
    this.star(138, 174, 7)
    this.star(122, 193, 9)
    this.star(33, 307, 9)
    this.star(43, 387, 9)
    this.star(82, 347, 2)
    this.star(65, 307, 2)
    this.star(112, 323, 2)
    this.star(110, 282, 4)
    this.star(135, 323, 4)
    this.star(121, 333, 4)
    this.star(159, 381, 6)
    this.star(134, 387, 6)
    this.star(199, 397, 6)
    this.star(189, 377, 8)
    this.star(247, 368, 8)
    this.star(230, 341, 8)
    this.star(286, 281, 1)
    this.star(282, 233, 1)
    this.star(348, 282, 1)
    this.star(361, 301, 3)
    this.star(377, 270, 3)
    this.star(412, 281, 3)
    this.star(436, 298, 5)
    this.star(419, 269, 5)
    this.star(452, 261, 5)
    this.star(414, 249, 7)
    this.star(450, 228, 7)
    this.star(401, 236, 7)
    this.star(421, 199, 9)
    this.star(390, 216, 9)
    this.star(296, 183, 9)
    this.star(314, 168, 2)
    this.star(298, 147, 2)
    this.star(318, 137, 2)
    this.star(287, 109, 4)
    this.star(276, 127, 4)
    this.star(255, 117, 4)
    this.star(239, 103, 6)
    this.star(231, 95, 6)
    this.star(244, 89, 6)
  }

  drawConstellationDusknoir(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()

    ctx.moveTo(221, 80)
    ctx.lineTo(194, 92)
    ctx.lineTo(212, 100)
    ctx.lineTo(208, 111)
    ctx.lineTo(197, 113)
    ctx.lineTo(196, 145)
    ctx.lineTo(144, 117)
    ctx.lineTo(143, 128)
    ctx.lineTo(124, 131)
    ctx.lineTo(138, 174)
    ctx.lineTo(122, 193)
    ctx.lineTo(33, 307)
    ctx.lineTo(43, 387)
    ctx.lineTo(82, 347)
    ctx.lineTo(65, 307)
    ctx.lineTo(112, 323)
    ctx.lineTo(110, 282)
    ctx.lineTo(135, 323)
    ctx.lineTo(121, 333)
    ctx.lineTo(159, 381)
    ctx.lineTo(134, 387)
    ctx.lineTo(199, 397)
    ctx.lineTo(189, 377)
    ctx.lineTo(247, 368)
    ctx.lineTo(230, 341)
    ctx.lineTo(286, 281)
    ctx.lineTo(282, 233)
    ctx.lineTo(348, 282)
    ctx.lineTo(361, 301)
    ctx.lineTo(377, 270)
    ctx.lineTo(412, 281)
    ctx.lineTo(436, 298)
    ctx.lineTo(419, 269)
    ctx.lineTo(452, 261)
    ctx.lineTo(414, 249)
    ctx.lineTo(450, 228)
    ctx.lineTo(401, 236)
    ctx.lineTo(421, 199)
    ctx.lineTo(390, 216)
    ctx.lineTo(296, 183)
    ctx.lineTo(314, 168)
    ctx.lineTo(298, 147)
    ctx.lineTo(318, 137)
    ctx.lineTo(287, 109)
    ctx.lineTo(276, 127)
    ctx.lineTo(255, 117)
    ctx.lineTo(239, 103)
    ctx.lineTo(231, 95)
    ctx.lineTo(244, 89)
    ctx.lineTo(221, 80)

    ctx.stroke()
    ctx.closePath()
  }

  drawStarsClefable() {
    this.star(205, 174, 1)
    this.star(254, 179, 1)
    this.star(38, 221, 3)
    this.star(99, 342, 5)
    this.star(175, 445, 7)
    this.star(424, 261, 2)
    this.star(449, 206, 4)
    this.star(439, 144, 6)
    this.star(248, 443, 8)
    this.star(26, 152, 1)
    this.star(38, 221, 3)
    this.star(45, 96, 5)
    this.star(69, 28, 7)
    this.star(345, 347, 2)
    this.star(442,79, 4)
  }

  drawConstellationClefable(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    
    ctx.moveTo(69, 28)
    ctx.lineTo(141,152)
    ctx.lineTo(45,96)
    ctx.lineTo(125,179)
    ctx.lineTo(26,152)
    ctx.lineTo(113,212)
    ctx.lineTo(38,221)
    ctx.lineTo(102,245)
    ctx.lineTo(99,342)
    ctx.lineTo(143,440)
    ctx.lineTo(175,445)
    ctx.lineTo(198,395)
    ctx.lineTo(237,398)
    ctx.lineTo(248,443)
    ctx.lineTo(298,442)
    ctx.lineTo(345,347)
    ctx.lineTo(345,269)
    ctx.lineTo(424,261)
    ctx.lineTo(348, 240)
    ctx.lineTo(449,206)
    ctx.lineTo(344,211)
    ctx.lineTo(439,144)
    ctx.lineTo(333,180)
    ctx.lineTo(442,79)
    ctx.lineTo(300,102)
    ctx.lineTo(241,69)
    ctx.lineTo(192,92)
    ctx.lineTo(69,28)

    ctx.stroke()
    ctx.closePath()
  }

  drawConstellationTurtonator(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    
    ctx.moveTo(379, 19)
    ctx.lineTo(331, 28)
    ctx.lineTo(304, 21)
    ctx.lineTo(305, 31)
    ctx.lineTo(263, 36)
    ctx.lineTo(310, 58)
    ctx.lineTo(305, 73)
    ctx.lineTo(271, 119)
    ctx.lineTo(242, 49)
    ctx.lineTo(178, 78)
    ctx.lineTo(125, 50)
    ctx.lineTo(94, 118)
    ctx.lineTo(45, 160)
    ctx.lineTo(62, 220)
    ctx.lineTo(44, 297)
    ctx.lineTo(100, 315)
    ctx.lineTo(130, 377)
    ctx.lineTo(106, 370)
    ctx.lineTo(109, 394)
    ctx.lineTo(60, 404)
    ctx.lineTo(60, 464)
    ctx.lineTo(140, 461)
    ctx.lineTo(136, 419)
    ctx.lineTo(169, 418)
    ctx.lineTo(171, 390)
    ctx.lineTo(215, 388)
    ctx.lineTo(187, 358)
    ctx.lineTo(240, 395)
    ctx.lineTo(265, 313)
    ctx.lineTo(318, 289)
    ctx.lineTo(300, 218)
    ctx.lineTo(331, 146)
    ctx.lineTo(367, 115)
    ctx.lineTo(383, 137)
    ctx.lineTo(417, 101)
    ctx.lineTo(448, 100)
    ctx.lineTo(439, 78)
    ctx.lineTo(461, 74)
    ctx.lineTo(431, 54)
    ctx.lineTo(428, 41)
    ctx.lineTo(411, 40)
    ctx.lineTo(379, 19)

    ctx.moveTo(318, 289)
    ctx.lineTo(323, 336)
    ctx.lineTo(341, 368)
    ctx.lineTo(330, 381)
    ctx.lineTo(330, 403)
    ctx.lineTo(292, 392)
    ctx.lineTo(261, 403)
    ctx.lineTo(252, 385)

    ctx.stroke()
    ctx.closePath()
  }

  drawConstellationTyranitar(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    
    ctx.moveTo(71, 43)
    ctx.lineTo(102,105)
    ctx.lineTo(122,126)
    ctx.lineTo(116,171)
    ctx.lineTo(42,216)
    ctx.lineTo(26,225)
    ctx.lineTo(35, 233)
    ctx.lineTo(33,244)
    ctx.lineTo(45,241)
    ctx.lineTo(109,235)
    ctx.lineTo(108,329)
    ctx.lineTo(103,367)
    ctx.lineTo(144,416)
    ctx.lineTo(176,435)
    ctx.lineTo(142,452)
    ctx.lineTo(149,460)
    ctx.lineTo(176,458)
    ctx.lineTo(177, 469)
    ctx.lineTo(218,468)
    ctx.lineTo(220,474)
    ctx.lineTo(247,469)
    ctx.lineTo(289,464)
    ctx.lineTo(268,441)
    ctx.lineTo(268,428)
    ctx.lineTo(368,437)
    ctx.lineTo(415,453)
    ctx.lineTo(403,432)
    ctx.lineTo(441,408)
    ctx.lineTo(450,390)
    ctx.lineTo(407,385)
    ctx.lineTo(414,368)
    ctx.lineTo(377,383)
    ctx.lineTo(318,349)
    ctx.lineTo(290,271)
    ctx.lineTo(278,221)
    ctx.lineTo(292,207)
    ctx.lineTo(292,186)
    ctx.lineTo(313,169)
    ctx.lineTo(281,167)
    ctx.lineTo(330,124)
    ctx.lineTo(260,137)
    ctx.lineTo(282,100)
    ctx.lineTo(232,117)
    ctx.lineTo(300,113)
    ctx.lineTo(209,79)
    ctx.lineTo(270,76)
    ctx.lineTo(185,46)
    ctx.lineTo(180,39)
    ctx.lineTo(217,21)
    ctx.lineTo(71,43)

    ctx.moveTo(109,235)
    ctx.lineTo(134,182)
    ctx.lineTo(187,247)
    ctx.lineTo(137,336)
    ctx.lineTo(109,235)
    ctx.stroke()
    ctx.closePath()
  }

  drawConstellationHeracross(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    
    ctx.moveTo(190, 81)
    ctx.lineTo(170, 25)
    ctx.lineTo(154, 75)
    ctx.lineTo(146, 87)
    ctx.lineTo(181, 106)
    ctx.lineTo(190, 179)
    ctx.lineTo(175, 162)
    ctx.lineTo(176, 142)
    ctx.lineTo(157, 140)
    ctx.lineTo(154, 159)
    ctx.lineTo(168, 165)
    ctx.lineTo(181, 187)
    ctx.lineTo(170, 245)
    ctx.lineTo(145, 284)
    ctx.lineTo(123, 296)
    ctx.lineTo(49, 317)
    ctx.lineTo(43, 341)
    ctx.lineTo(27, 357)
    ctx.lineTo(46, 389)
    ctx.lineTo(47, 379)
    ctx.lineTo(56, 381)
    ctx.lineTo(62, 356)
    ctx.lineTo(75, 372)
    ctx.lineTo(100, 343)
    ctx.lineTo(107, 359)
    ctx.lineTo(138, 305)
    ctx.lineTo(155, 292)
    ctx.lineTo(181, 290)
    ctx.lineTo(192, 322)
    ctx.lineTo(175, 334)
    ctx.lineTo(167, 318)
    ctx.lineTo(158, 353)
    ctx.lineTo(159, 381)
    ctx.lineTo(129, 416)
    ctx.lineTo(201, 395)
    ctx.lineTo(197, 383)
    ctx.lineTo(216, 371)
    ctx.lineTo(258, 386)
    ctx.lineTo(307, 381)
    ctx.lineTo(342, 395)
    ctx.lineTo(348, 419)
    ctx.lineTo(374, 436)
    ctx.lineTo(404, 452)
    ctx.lineTo(400, 432)
    ctx.lineTo(376, 403)
    ctx.lineTo(369, 361)
    ctx.lineTo(366, 320)
    ctx.lineTo(338, 325)
    ctx.lineTo(331, 286)
    ctx.lineTo(354, 294)
    ctx.lineTo(373, 305)
    ctx.lineTo(388, 381)
    ctx.lineTo(398, 392)
    ctx.lineTo(397, 413)
    ctx.lineTo(415, 403)
    ctx.lineTo(417, 420)
    ctx.lineTo(432, 397)
    ctx.lineTo(437, 384)
    ctx.lineTo(451, 378)
    ctx.lineTo(429, 352)
    ctx.lineTo(439, 346)
    ctx.lineTo(402, 306)
    ctx.lineTo(377, 295)
    ctx.lineTo(367, 281)
    ctx.lineTo(325, 233)
    ctx.lineTo(283, 163)
    ctx.lineTo(296, 146)
    ctx.lineTo(284, 129)
    ctx.lineTo(270, 143)
    ctx.lineTo(271, 155)
    ctx.lineTo(216, 162)
    ctx.lineTo(204, 101)
    ctx.lineTo(240, 102)
    ctx.lineTo(237, 66)
    ctx.lineTo(238, 22)

    ctx.lineTo(190, 81)
    ctx.stroke()
    ctx.closePath()
  }

  drawConstellationPidgey(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()

    ctx.moveTo(161, 3)
    ctx.lineTo(100, 43)
    ctx.lineTo(103, 24)
    ctx.lineTo(82, 49)
    ctx.lineTo(84, 30)
    ctx.lineTo(63, 89)
    ctx.lineTo(28, 109)
    ctx.lineTo(63, 139)
    ctx.lineTo(47, 164)
    ctx.lineTo(69, 171)
    ctx.lineTo(37, 261)
    ctx.lineTo(44, 317)
    ctx.lineTo(153, 388)
    ctx.lineTo(115, 404)
    ctx.lineTo(55, 432)
    ctx.lineTo(90, 441)
    ctx.lineTo(94, 442)
    ctx.lineTo(136, 429)
    ctx.lineTo(120, 465)
    ctx.lineTo(156, 448)
    ctx.lineTo(154, 475)
    ctx.lineTo(210, 459)
    ctx.lineTo(232, 438)
    ctx.lineTo(287, 441)
    ctx.lineTo(238, 412)
    ctx.lineTo(237, 399)
    ctx.lineTo(283, 378)
    ctx.lineTo(345, 402)
    ctx.lineTo(353, 367)
    ctx.lineTo(347, 313)
    ctx.lineTo(467, 291)
    ctx.lineTo(454, 266)
    ctx.lineTo(473, 265)
    ctx.lineTo(394, 228)
    ctx.lineTo(361, 255)
    ctx.lineTo(331, 262)
    ctx.lineTo(310, 230)
    ctx.lineTo(231, 175)
    ctx.lineTo(203, 92)
    ctx.lineTo(232, 95)
    ctx.lineTo(194, 61)
    ctx.lineTo(204, 49)
    ctx.lineTo(172, 47)
    ctx.lineTo(190, 22)
    ctx.lineTo(150, 28)
    ctx.lineTo(161, 3)
    ctx.stroke()
    ctx.closePath()
  }

  drawConstellationLuvdisc(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return    

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()

    ctx.moveTo(289, 9)
    ctx.lineTo(219, 53)
    ctx.lineTo(167, 165)
    ctx.lineTo(146, 224)
    ctx.lineTo(118, 255)
    ctx.lineTo(151, 250)
    ctx.lineTo(118, 255)
    ctx.lineTo(143, 296)
    ctx.lineTo(171, 354)
    ctx.lineTo(223, 452)
    ctx.lineTo(283, 472)
    ctx.lineTo(346, 421)
    ctx.lineTo(350, 312)
    ctx.lineTo(337, 247)
    ctx.lineTo(353, 196)
    ctx.lineTo(363, 79)
    ctx.lineTo(289, 9)

    // Mouth
    ctx.moveTo(118, 255)
    ctx.lineTo(151, 250)
    ctx.moveTo(118, 255)
    ctx.lineTo(146, 224)
    ctx.lineTo(190, 255)
    ctx.lineTo(143, 296)

    // Eye
    ctx.moveTo(237, 187)
    ctx.lineTo(255, 215)
    ctx.lineTo(237, 250)
    ctx.lineTo(218, 215)
    ctx.lineTo(237, 187)
    ctx.stroke()
    ctx.closePath()
  }

  drawConstellationCalyrex(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return    

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(208, 8)
    ctx.lineTo(190, 31)
    ctx.lineTo(208, 52)
    ctx.lineTo(193, 68)
    ctx.lineTo(148, 81)
    ctx.lineTo(126, 108)
    ctx.lineTo(43, 158)
    ctx.lineTo(56, 236)
    ctx.lineTo(97, 279)
    ctx.lineTo(72, 274)
    ctx.lineTo(47, 254)
    ctx.lineTo(57, 286)
    ctx.lineTo(118, 324)
    ctx.lineTo(172, 329)
    ctx.lineTo(157, 347)
    ctx.lineTo(160, 378)
    ctx.lineTo(189, 385)
    ctx.lineTo(196, 395)
    ctx.lineTo(216, 395)
    ctx.lineTo(225, 385)
    ctx.lineTo(243, 378)
    ctx.lineTo(259, 347)
    ctx.lineTo(240, 324)
    ctx.lineTo(298, 320)
    ctx.lineTo(360, 279)
    ctx.lineTo(372, 254)
    ctx.lineTo(346, 272)
    ctx.lineTo(308, 291)
    ctx.lineTo(361, 239)
    ctx.lineTo(381, 177)
    ctx.lineTo(356, 130)
    ctx.lineTo(292, 107)
    ctx.lineTo(270, 83)
    ctx.lineTo(224, 68)
    ctx.lineTo(208, 52)
    ctx.lineTo(228, 31)
    ctx.lineTo(208, 8)
    ctx.stroke()
    ctx.closePath()
  }

  drawConstellationEternatus(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return    

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(304, 303)
    ctx.lineTo(300, 260)
    ctx.lineTo(391, 164)
    ctx.lineTo(255, 233)
    ctx.lineTo(228, 212)
    ctx.lineTo(132, 89)
    ctx.lineTo(183, 229)
    ctx.lineTo(17, 224)
    ctx.lineTo(160, 261)
    ctx.lineTo(153, 293)
    ctx.lineTo(32, 356)
    ctx.lineTo(162, 329)
    ctx.lineTo(184, 324)
    ctx.lineTo(196, 350)
    ctx.lineTo(211, 330)
    ctx.lineTo(266, 340)
    ctx.lineTo(372, 428)
    ctx.lineTo(289, 315)
    ctx.lineTo(291, 303) //
    ctx.lineTo(304, 303)
    ctx.lineTo(403, 332) //
    ctx.lineTo(459, 366)
    ctx.lineTo(422, 253)
    ctx.lineTo(352, 265) //
    ctx.lineTo(248, 198)
    ctx.lineTo(325, 184) //
    ctx.lineTo(424, 196) //
    ctx.lineTo(454, 213)
    ctx.lineTo(427, 236)
    ctx.lineTo(373, 244)
    ctx.lineTo(334, 240)

    ctx.stroke()
    ctx.closePath()
  }

  drawConstellationPumpkaboo(frame: number) {
    if (!this.canvas) return
    const ctx = this.canvas!.nativeElement.getContext('2d')
    if (ctx === null) return    

    ctx.clearRect(0, 0, 480, 480)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(190, 51)
    ctx.lineTo(217, 72)
    ctx.lineTo(239, 39)
    ctx.lineTo(209, 13)
    ctx.lineTo(153, 50)
    ctx.lineTo(184, 130)
    ctx.lineTo(142, 94)
    ctx.moveTo(184, 130)
    ctx.lineTo(258, 102)
    ctx.moveTo(142, 94)
    ctx.lineTo(114, 175)
    ctx.lineTo(24, 170)
    ctx.lineTo(68, 270)
    ctx.lineTo(63, 324)
    ctx.lineTo(136, 391)
    ctx.lineTo(168, 376)
    ctx.lineTo(213, 393)
    ctx.lineTo(302, 344)
    ctx.lineTo(317, 282)
    ctx.lineTo(375, 172)
    ctx.lineTo(261, 168)
    ctx.lineTo(258, 102)
    // Mouth
    ctx.moveTo(141, 209)
    ctx.lineTo(159, 195)
    ctx.lineTo(182, 211)
    ctx.stroke()
    ctx.closePath()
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
  }
}
