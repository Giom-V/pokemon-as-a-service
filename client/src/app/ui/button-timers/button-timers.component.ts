import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'button-timers',
  templateUrl: './button-timers.component.html',
  styleUrls: ['./button-timers.component.css']
})
export class ButtonTimersComponent implements OnInit {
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
