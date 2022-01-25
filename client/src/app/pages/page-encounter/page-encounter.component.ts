import { Component, OnInit } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { LocationService } from 'src/app/service/location.service';
import { ITEMS } from '../../../../../shared/src/items-list';
import { Swarms } from '../../../../../shared/src/swarms';
import { Globe, WeatherType } from '../../../../../shared/src/locations-list';
import { ObjectEntries } from '../../../../../shared/src/object-entries';
import { get } from '../../../../../shared/src/pokemon';
import { CATCH_CHARM_BW, CATCH_CHARM_DPPT, CATCH_CHARM_GSC, CATCH_CHARM_RBY, CATCH_CHARM_RSE, SHINY_CHARM, SWARMS_UNLOCK } from '../../../../../shared/src/quests';
import { Users } from '../../../../../shared/src/server-types';
import { SHINY_LIST } from '../../../../../shared/src/shiny';
import { PokeballId } from '../../../../../shared/src/type-item';

@Component({
  selector: 'app-page-encounter',
  templateUrl: './page-encounter.component.html',
  styleUrls: ['./page-encounter.component.css']
})
export class PageEncounterComponent implements OnInit {
  user?: Users.Doc
  balls: PokeballId[] = []
  _events?: string
  _season?: string
  _forecast?: WeatherType

  get charms() {
    if (!this.user) {
      return {
        rby: false, gsc: false, rse: false, dppt: false, bw: false,
        shiny: false, swarm: false,
      }
    }
    return {
      rby: this.user.hiddenItemsFound.includes(CATCH_CHARM_RBY),
      gsc: this.user.hiddenItemsFound.includes(CATCH_CHARM_GSC),
      rse: this.user.hiddenItemsFound.includes(CATCH_CHARM_RSE),
      dppt: this.user.hiddenItemsFound.includes(CATCH_CHARM_DPPT),
      bw: this.user.hiddenItemsFound.includes(CATCH_CHARM_BW),
      shiny: this.user.hiddenItemsFound.includes(SHINY_CHARM),
      swarm: this.user.hiddenItemsFound.includes(SWARMS_UNLOCK)
    }
  }

  get shinys() {
    return SHINY_LIST.length
  }

  get currentSwarming() {
    if (!this.user) return ''
    if (!this.user.location) return ''
    const swarm = Swarms[Globe[this.user.location].region]
    if (!swarm) return ''
    return get(swarm).species
  }

  get events() {
    // TODO: Array?
    return this._events
  }

  get season() {
    return this._season
  }

  get forecast() {
    return this._forecast
  }

  get location() {
    if (!this.user) return Globe['US-MTV']
    return Globe[this.user.location]
  }

  constructor(
    private firebase: FirebaseService,
    private locations: LocationService,
  ) { }

  ngOnInit(): void {
    this.locations.getEvents()
      .then(events => this._events = events)
    this.locations.getSeason()
      .then(s => this._season = s)
    
    this.firebase.subscribeUser().subscribe(user => {
      if (user) {
        this.user = user
        this.locations.getForecast(this.user.location)
          .then(forecast => this._forecast = forecast)
        this.balls = Object.entries(ITEMS)
          .filter(([_, value]) => value.category === 'balls')
          .filter(([key, _]) => this.user.items[key] && this.user.items[key] > 0)
          .map(([key, _]) => key as PokeballId)
        console.log(this.balls)
      }
    })
  }
}
