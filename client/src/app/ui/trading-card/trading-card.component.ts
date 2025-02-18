import { Component, Input, HostListener, ElementRef, Renderer2, AfterViewInit, OnChanges, SimpleChanges, ViewChild } from '@angular/core';

/**
 * I want an angular component that resembles a trading card with a holofoil that pops over the main page. The user can use the mouse to rotate the card in different orientations to see the holofoil effect. The trading card should be able to be in a gold pattern or silver pattern. The trading card should have inputs to display a name at the top, space for a large image, and a body text that appears over the image.
 */

@Component({
  selector: 'app-trading-card',
  templateUrl: './trading-card.component.html',
  styleUrl: './trading-card.component.css'
})
export class TradingCardComponent implements AfterViewInit, OnChanges {
  @Input() name: string = '';
  @Input() subtitle: string = '';
  @Input() imageUrl: string = '';
  @Input() bodyText: string = '';
  @Input() color: 'gold' | 'silver' = 'silver'; // Default to silver
  @ViewChild('pop') pop: ElementRef;

  rotationX = 0;
  rotationY = 0;
  isDragging = false;
  initialX = 0;
  initialY = 0;
  cardElement: HTMLElement;

  rarity() {
    return this.color === 'silver' ? '🔷' : '⭐'
  }

  constructor(private el: ElementRef, private renderer: Renderer2) {
    this.cardElement = this.el.nativeElement;
  }
    
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['color']) {
      this.updateCardStyle();
    }
  }

  ngAfterViewInit() {
    this.findCardElement()
  }

  findCardElement() {
    this.cardElement = this.el.nativeElement.querySelector('dialog .card');
    this.updateCardStyle();  // Initial Style
    if (!this.cardElement) {
      console.error("Card element not found!");
      return;
    }
  }

  launchPop() {
    this.pop?.nativeElement.showModal()
    window.requestAnimationFrame(() => {
      this.findCardElement()
    })
  }

  updateCardStyle() {
    if (!this.cardElement) return;
    
    const baseColor = this.color === 'gold' ? 'gold' : '#C0C0C0'; // Silver Color
    let foilGradient = '';
    
    if(this.color === 'gold'){
      foilGradient = `radial-gradient(circle at ${this.rotationX + 50}% ${this.rotationY + 50}%, 
        rgba(255,215,0,.8), rgba(255,215,0,.6) 20%, rgba(255,255,255,0) 70%)`;
      this.renderer.setStyle(this.cardElement, 'borderColor', 'GoldenRod'); 
    } else {
          foilGradient = `radial-gradient(circle at ${this.rotationX + 50}% ${this.rotationY + 50}%, 
            rgba(205,205,205,.8), rgba(192,192,192,.6) 20%, rgba(255, 255, 255, 0) 70%)`;
    }

    this.renderer.setStyle(this.cardElement, 'background', `${baseColor}`);
    this.renderer.setStyle(this.cardElement.querySelector('.card-foil'), 'background', foilGradient);
  }

  @HostListener('mousedown', ['$event'])
  onMouseDown(event: MouseEvent) {
    this.isDragging = true;
    this.initialX = event.clientX - this.rotationY;
    this.initialY = event.clientY - this.rotationX;
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (!this.isDragging) return;

    this.rotationY = event.clientX - this.initialX;
    this.rotationX = event.clientY - this.initialY;

    this.updateCardTransform();
  }

  @HostListener('mouseup', ['$event'])
  @HostListener('mouseleave', ['$event'])
  onMouseUp() {
    this.isDragging = false;
  }

  @HostListener('window:resize', ['$event'])
  onResize(_) {
    this.updateCardTransform(); //Recalculate on resize for responsiveness
  }


  updateCardTransform() {
    if (!this.cardElement) return;

    // Clamp rotation values for stability.
    const clamp = 30
    const clampedRotationX = Math.max(-clamp, Math.min(clamp, this.rotationX)); // Limit vertical rotation
    const clampedRotationY = Math.max(-clamp, Math.min(clamp, this.rotationY));  // Limit horizontal rotation

    const transformStyle = `perspective(1000px) rotateX(${-clampedRotationX}deg) rotateY(${clampedRotationY}deg)`;
    this.renderer.setStyle(this.cardElement, 'transform', transformStyle);
    this.updateCardStyle();
  }
}
