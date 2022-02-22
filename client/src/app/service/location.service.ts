import { Injectable } from '@angular/core';
import { Location, Season, WeatherType } from '../../../../shared/src/locations-list';
import { LocationId } from '../../../../shared/src/type-location';
import { FirebaseService } from './firebase.service';

const DAY = 1000 * 60 * 60 * 24

const lastDayTimestamp = () => {
  return Date.now() - Date.now() % DAY
}

interface Cache {
  lastDay: number
  forecasts?: Record<LocationId, Location>
  eventsString: string
  season: Season
}

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private locationCache: Cache = {
    lastDay: 0,
    eventsString: '',
    season: 'Spring'
  }

  constructor(private firbase: FirebaseService) {}

  private async fetchForecastsOrCache() {
    if (this.locationCache.lastDay === lastDayTimestamp()) {
      if (this.locationCache) {
        return // Already obtained
      }
    }
    // Refresh cached data
    const res = await this.firbase.exec('location_list')
    const {locations, season, events} = res.data
    this.locationCache.forecasts = locations
    if (false) {
      Object.entries(this.locationCache.forecasts).forEach(([key, v]) => {
        if (v.feebas) console.log('Feebas', key)
        if (v.regice) console.log('Regice', key)
        if (v.regirock) console.log('Regirock', key)
        if (v.registeel) console.log('Registeel', key)
      })
    }
    this.locationCache.season = season
    this.locationCache.eventsString = Object.entries(events)
      .filter(([k, v]) => v)
      .map(([k, v]) => k)
      .join(', ')
    this.locationCache.lastDay = lastDayTimestamp()
  }

  async getForecast(location: LocationId) {
    await this.fetchForecastsOrCache()
    return this.locationCache.forecasts![location].forecast
  }

  async getLocation(location: LocationId) {
    await this.fetchForecastsOrCache()
    return this.locationCache.forecasts![location]
  }

  async getAllForecasts() {
    await this.fetchForecastsOrCache()
    return this.locationCache.forecasts!
  }

  async getEvents() {
    await this.fetchForecastsOrCache()
    return this.locationCache.eventsString
  }

  async getSeason() {
    await this.fetchForecastsOrCache()
    return this.locationCache.season
  }
}
