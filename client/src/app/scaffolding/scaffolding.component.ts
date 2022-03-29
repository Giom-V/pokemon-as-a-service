/**
 * @fileoverview Main Angular module laying out the content on the page.
 *
 * Equivalent to the earlier 'my-app.js'
 */
import { AfterViewInit } from '@angular/core';
import { ElementRef, ViewChild } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Badge } from '../../../../shared/src/badge3';
import { CATCH_CHARM_DPPT, CATCH_CHARM_GSC, CATCH_CHARM_RBY, CATCH_CHARM_RSE, POKEDOLL } from '../../../../shared/src/quests';
import { ManagerService } from '../dialogs/manager.service';
import { PokedexDialog } from '../dialogs/pokedex/pokedex.component';
import { FirebaseService } from '../service/firebase.service';

interface Gate {
  kanto: boolean
  johto: boolean
  hoenn: boolean
  sinnoh: boolean
  bank: boolean
  eggs: boolean
  raids: boolean
}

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
  gate: Gate = {
    kanto: false,
    johto: false,
    hoenn: false,
    sinnoh: false,
    bank: false,
    eggs: false,
    raids: false,
  }

  get questLabel() {
    if (new Date().getDate() === 1) return 'NFTs' // April Fools!
    return 'Quests'
  }

  constructor(
    private firebase: FirebaseService,
    private dialogs: ManagerService,
  ) {}

  ngOnInit(): void {
    /* For scripting convenience */
    window['firebase'] = this.firebase
    window['badge'] = Badge
    this.firebase.init()
    this.firebase.subscribeUser(user => {
      if (user) {
        this.firestoreManual = user.settings.disableRealtime
        this.gate.kanto = user.hiddenItemsFound.includes(CATCH_CHARM_RBY)
        this.gate.johto = user.hiddenItemsFound.includes(CATCH_CHARM_GSC)
        this.gate.hoenn = user.hiddenItemsFound.includes(CATCH_CHARM_RSE)
        this.gate.sinnoh = user.hiddenItemsFound.includes(CATCH_CHARM_DPPT)
        this.gate.bank = user.items['pokemonboxlink'] > 0
        this.gate.eggs = user.hiddenItemsFound.includes(CATCH_CHARM_GSC) || user.eggs.length > 0
        this.gate.raids = user.hiddenItemsFound.includes(POKEDOLL)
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
