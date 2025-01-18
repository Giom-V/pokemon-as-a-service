import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Badge } from '../../../../../shared/src/badge3';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { FirebaseService } from 'src/app/service/firebase.service';
import { LocationService } from 'src/app/service/location.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Users, F } from '../../../../../shared/src/server-types';
import { Globe } from '../../../../../shared/src/locations-list';
import { DialogItemsComponent } from 'src/app/dialogs/picker-items/picker-items.component';
import { PokemonDialogComponent } from 'src/app/dialogs/pokemon-dialog/pokemon-dialog.component';
import { BattlePlayersComponent } from 'src/app/ui/battle-players/battle-players.component';

const STATE_INIT = 0
const STATE_PREMATCH = 1
const STATE_POSTMATCH = 2

interface BattleCategory {
  key: string
  label: string
}

@Component({
  selector: 'app-page-pwt',
  templateUrl: './page-pwt.component.html',
  styleUrl: './page-pwt.component.css'
})
export class PagePwtComponent implements OnInit, OnDestroy {
  @ViewChild('items') items?: DialogItemsComponent
  @ViewChild('pokemon') pokemon?: PokemonDialogComponent
  @ViewChild('battleui') battleUi?: BattlePlayersComponent
  state = STATE_INIT
  opponent = {
    sprite: '/images/sprites/pokemon/potw-006.png',
    quote: 'I am a charizard. roar.'
  }
  validCategories: BattleCategory[] = [{
    key: 'GYM_LEADER',
    label: 'Gym Leader',
  }, {
    key: 'KANTO',
    label: 'Kanto',
  }]
  exec = {
    initiateBattle: false,
    battle: false,
  }
  match = undefined
  shadowDebug = (() => {
    const b = Badge.fromLegacy('potw-006')
    b.ribbons = ['💔']
    return b.toString() as PokemonId
  })()
  user?: Users.Doc
    locationsLabel?: string = 'Placeholder'
  locationsForecast?: string = 'Weather'
  firebaseListener: any

    constructor(
      private firebase: FirebaseService,
      private location: LocationService,
      private snackbar: MatSnackBar
    ) { }

  ngOnInit(): void {
    this.firebaseListener = this.firebase.subscribeUser(async user => {
      if (user) {
        const userLoc = user.location
        this.locationsLabel = Globe[userLoc].label
        const forecast = await this.location.getForecast(userLoc)
        this.locationsForecast = forecast
        this.user = user
      }
    })
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  initiateBattle(key: string) {
    this.exec.initiateBattle = true
    window.requestAnimationFrame(async () => {
      this.exec.initiateBattle = false
    })
  }
 
  openItems() {}

  openPokemon() {}
}
