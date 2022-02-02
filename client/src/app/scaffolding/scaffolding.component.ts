/**
 * @fileoverview Main Angular module laying out the content on the page.
 *
 * Equivalent to the earlier 'my-app.js'
 */
import { AfterViewInit } from '@angular/core';
import { ElementRef, ViewChild } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ManagerService } from '../dialogs/manager.service';
import { PokedexDialog } from '../dialogs/pokedex/pokedex.component';
import { FirebaseService } from '../service/firebase.service';

@Component({
  selector: 'app-scaffolding',
  templateUrl: './scaffolding.component.html',
  styleUrls: ['./scaffolding.component.css']
})
export class ScaffoldingComponent implements OnInit, AfterViewInit {
  @ViewChild('drawer') drawer?: ElementRef
  @ViewChild('refresh') refresh?: ElementRef
  @ViewChild('dialog') dialogPokedex?: ElementRef
  @ViewChild('ddex') ddex?: ElementRef
  @ViewChild('movedialog') movedialog?: ElementRef
  @ViewChild('dmove') dmove?: ElementRef
  firestoreManual: boolean = false
  forecastIcon: string = 'reply_all' // TODO Move to dedicated button

  constructor(
    private firebase: FirebaseService,
    private dialogs: ManagerService
  ) { }

  ngOnInit(): void {
    this.firebase.init()
    this.firebase.subscribeUser(user => {
      if (user) {
        this.firestoreManual = user.settings.disableRealtime
      } else {
        this.firestoreManual = false
      }
    })
  }

  ngAfterViewInit() {
    this.dialogs.init(
      this.dialogPokedex!,
      this.ddex!,
      this.movedialog!,
      this.dmove!,
    )
  }

  async refreshUser() {
    await this.firebase.refreshUser()
  }

  logout() {
    this.firebase.logout()
  }
}
