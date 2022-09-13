import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import spacetime, { Spacetime } from 'spacetime';
import { LinksService } from 'src/app/links.service';
import { FirebaseService } from 'src/app/service/firebase.service';
import { LocationService } from 'src/app/service/location.service';
import { Badge } from '../../../../../shared/src/badge3';
import { getMoonPhase, getTides, Globe, Location, MoonPhase, season, LocationId, Tides, WeatherType } from '../../../../../shared/src/locations-list';
import { MAGNETTRAIN_PASS } from '../../../../../shared/src/quests';
import { F, Users } from '../../../../../shared/src/server-types';
import { Swarms } from '../../../../../shared/src/swarms';

const iconMap: Record<WeatherType, string> = {
  Cloudy: 'wb_cloudy',
  'Diamond Dust': 'flare',
  Fog: 'reorder',
  'Heat Wave': 'whatshot',
  Rain: 'invert_colors',
  Sandstorm: 'blur_on',
  Snow: 'ac_unit',
  Sunny: 'wb_sunny',
  Thunderstorm: 'flash_on',
  Windy: 'reply_all',
}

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
}
