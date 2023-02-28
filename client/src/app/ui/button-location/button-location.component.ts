import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import spacetime, { Spacetime } from 'spacetime';
import { LinksService } from 'src/app/links.service';
import { FirebaseService } from 'src/app/service/firebase.service';
import { LocationService } from 'src/app/service/location.service';
import { Badge } from '../../../../../shared/src/badge3';
import { getMoonPhase, getTides, Globe, Location, MoonPhase, season, LocationId, Tides, WeatherType, iconMap } from '../../../../../shared/src/locations-list';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { MAGNETTRAIN_PASS } from '../../../../../shared/src/quests';
import randomItem from '../../../../../shared/src/random-item';
import { F, Users } from '../../../../../shared/src/server-types';
import { Swarms } from '../../../../../shared/src/swarms';
import { ENCOUNTER_CONDITION } from '../../../../../shared/src/encounter-map';
import { ItemId, PokeballId } from '../../../../../shared/src/items-list';
import { Events } from '../../../../../shared/src/events';
import { PokeballArr } from '../../../../../shared/src/type-item';


interface BinocularPokemon {
  id: PokemonId
  animation: string
}

const binocularAnimations = [
  'hop1', 'hop2', 'hop3',
  'wiggle1', 'wiggle2', 'wiggle3',
  'none',
]

const timeOfDay = (localDate: Spacetime) => {
  if (localDate.hour() > 6 && localDate.hour() <= 18) {
    return 'Day'
  }
  return 'Night'
}

const isDusk = (localDate: Spacetime) => {
  return localDate.hour() === 19 // 7pm
}

@Component({
  selector: 'button-location',
  templateUrl: './button-location.component.html',
  styleUrls: ['./button-location.component.css']
})
export class ButtonLocationComponent implements OnInit {
  @ViewChild('dialog') dialog: ElementRef
  @ViewChild('emap') dialogEMap: ElementRef
  user?: Users.Doc
  pickFlag: boolean = false
  locationLabels = Object.values(Globe).map(l => l.label)
  forecast?: WeatherType
  forecastIcon: string = "wb_sunny"

  current?: Location
  season?: string
  swarm?: string
  localTimeString?: string
  localTimeDay?: string
  moonPhase: MoonPhase
  tides: Tides

  nextLocation?: LocationId
  allLocations = Object.entries(Globe).map(([k, v]) => ({id: k, label: v.label}))

  locationFr?: string
  exec = {
    travel: false,
  }
  
  availablePokemon: Partial<Record<ItemId, BinocularPokemon[]>> = {}
  selected = 'pokeball'
  balls = PokeballArr

  get hasTransitPass() {
    return this.user?.hiddenItemsFound.includes(MAGNETTRAIN_PASS)
  }

  get tideSprite() {
    const path = this.tides === 'High Tide' ? 'high-tide' : 'low-tide'
    return `/images/sprites/icons/${path}.svg`
  }

  get moonSprite() {
    const path = {
      'New Moon': 'moon-new',
      'Waxing Crescent': 'moon-xc',
      'First Quarter': 'moon-1q',
      'Waxing Gibbous': 'moon-xg',
      'Full Moon': 'moon-full',
      'Waning Gibbous': 'moon-ng',
      'Last Quarter': 'moon-3q',
      'Waning Crescent': 'moon-nc',
    }[this.moonPhase || 'New Moon']
    return `/images/sprites/icons/${path}.svg`
  }

  get todSprite() {
    const path = {
      'Day': 'tod-day',
      'Dusk': 'tod-dusk',
      'Night': 'tod-night',
    }[this.localTimeDay || 'Day']
    return `/images/sprites/icons/${path}.svg`
  }

  get location() {
    if (!this.user) return Globe['US-MTV']
    return Globe[this.user.location]
  }

  get hasGoggles() {
    if (!this.user) return false
    return this.user.items.gogoggles > 0
  }

  constructor(
    private firebase: FirebaseService,
    private locations: LocationService,
    private links: LinksService,
    private snackbar: MatSnackBar,
  ) {}

  async ngOnInit() {
    await this.links.init()
    this.locationFr = this.links.templates.location
    this.firebase.subscribeUser(async user => {
      if (!user) return
      this.user = user
      this.pickFlag = user.settings.flagLocation2
      this.current = Globe[user.location]
      this.nextLocation = user.location
      const location = user.location
      const forecast = await this.locations.getForecast(location)
      this.forecast = forecast
      this.forecastIcon = iconMap[forecast]
      let loc = spacetime()
      loc = loc.goto(this.current.timezone)

      this.localTimeString = loc.format('{time}')
      this.localTimeDay = (() => {
        if (isDusk(loc)) {
          return 'Dusk'
        }
        return timeOfDay(loc)
      })()

      this.season = season(this.current, new Date())
      this.swarm = Badge.fromLegacy(Swarms[this.current.region]).toLabel()
      this.moonPhase = getMoonPhase()
      this.tides = getTides(user.location)
    })
  }

  show() {
    this.dialog!.nativeElement.showModal()
  }

  close() {
    this.dialog!.nativeElement.close()
  }

  travel() {
    if (!Globe[this.nextLocation] || this.pickFlag) {
      this.nextLocation = Object.entries(Globe)
        .filter(([_, value]) => value.label === this.nextLocation)[0][0] as LocationId
    }
    this.exec.travel = true
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec<F.UserLocation.Req, F.UserLocation.Res>('user_location', {location: this.nextLocation})
        this.firebase.refreshUser()
      } catch (e: any) {
        this.close()
        this.snackbar.open(e.message, '', {duration: 5000})
      } finally {
        setTimeout(() => {
          // Give time for UI to update
          this.exec.travel = false
        }, 1000)
      }
    })
  }

  openMap() {
    this.availablePokemon = {}
    for (const [key, methods] of Object.entries(ENCOUNTER_CONDITION)) {
      for (const method of methods) {
        // Same as encounter.ts
        const opts = method.method as any
        const willAdd = (() => {
          if (opts.gate && !this.user.hiddenItemsFound.includes(opts.gate)) {
            return false
          }
          if (opts.weather && this.location.forecast !== opts.weather) {
            return false
          }
          if (opts.terrain && this.location.terrain !== opts.terrain) {
            return false
          }
          if (opts.region && this.location.region !== opts.region) {
            return false
          }
          if (opts.event && !Events[opts.event].isActive(this.user as Users.Doc)) {
            return false
          }
          if (opts.time) {
            if (opts.time === 'Dusk' && !isDusk(spacetime())) {
              return false
            }
            if (opts.time !== timeOfDay(spacetime())) {
              return false
            }
          }
          if (opts.item) {
            for (const item of opts.item) {
              if (this.user.items[item] === undefined || this.user.items[item]! <= 0) {
                return false
              }
            }
          }
          if ('other' in opts || 'others' in opts) {
            return false
          }
          return true
        })()
        if (willAdd) {
          if (this.availablePokemon[method.item]) {
            this.availablePokemon[method.item].push({
              id: Badge.fromLegacy(key),
              animation: randomItem(binocularAnimations),
            })
          } else {
            this.availablePokemon[method.item] = [{
              id: Badge.fromLegacy(key),
              animation: randomItem(binocularAnimations),
            }]
          }
        }
      }
    }
    this.dialogEMap.nativeElement.showModal()
  }

  select(item: string) {
    this.selected = item
  }

  closeHelp() {
    this.dialogEMap.nativeElement.close()
  }
}
