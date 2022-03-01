import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'button-currency',
  templateUrl: './button-currency.component.html',
  styleUrls: ['./button-currency.component.css']
})
export class ButtonCurrencyComponent implements OnInit {
  @ViewChild('dialog') dialog: ElementRef

  constructor() { }

  ngOnInit(): void {
  }

  show() {
    this.dialog.nativeElement.showModal()
  }

  close() {
    this.dialog.nativeElement.close()
  }
}
