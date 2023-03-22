import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import spacetime, { Spacetime } from 'spacetime';
import { LinksService } from 'src/app/links.service';
import { FirebaseService } from 'src/app/service/firebase.service';
import { LocationService } from 'src/app/service/location.service';
import { Badge } from '../../../../../shared/src/badge3';
import { getMoonPhase, getTides, Globe, Location, MoonPhase, season, LocationId, Tides, WeatherType, iconMap, RegionType } from '../../../../../shared/src/locations-list';
import { BadgeId, PokemonForm, PokemonId } from '../../../../../shared/src/pokemon/types';
import { MAGNETTRAIN_PASS } from '../../../../../shared/src/quests';
import randomItem from '../../../../../shared/src/random-item';
import { F, Users } from '../../../../../shared/src/server-types';
import { Swarms } from '../../../../../shared/src/swarms';
import { ENCOUNTER_CONDITION } from '../../../../../shared/src/encounter-map';
import { ItemId, PokeballId } from '../../../../../shared/src/items-list';
import { Events } from '../../../../../shared/src/events';
import { PokeballArr } from '../../../../../shared/src/type-item';
import { pkmn } from '../../../../../shared/src/sprites';
import { get } from '../../../../../shared/src/pokemon';

declare var window: any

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

const VivillonMap: Partial<Record<PokemonForm, any>> = {
  archipelago: '/images/sprites/icons/viv-archipelago.png',
  continental: '/images/sprites/icons/viv-continental.png',
  elegant: '/images/sprites/icons/viv-elegant.png',
  fancy: '/images/sprites/icons/viv-fancy.png',
  garden: '/images/sprites/icons/viv-garden.png',
  highplains: '/images/sprites/icons/viv-highplains.png',
  icysnow: '/images/sprites/icons/viv-icysnow.png',
  jungle: '/images/sprites/icons/viv-jungle.png',
  marine: '/images/sprites/icons/viv-marine.png',
  meadow: '/images/sprites/icons/viv-meadow.png',
  modern: '/images/sprites/icons/viv-modern.png',
  monsoon: '/images/sprites/icons/viv-monsoon.png',
  ocean: '/images/sprites/icons/viv-ocean.png',
  pokeball: '/images/sprites/icons/viv-pokeball.png',
  polar: '/images/sprites/icons/viv-polar.png',
  river: '/images/sprites/icons/viv-river.png',
  sandstorm: '/images/sprites/icons/viv-sandstorm.png',
  savanna: '/images/sprites/icons/viv-savanna.png',
  sun: '/images/sprites/icons/viv-sun.png',
  tundra: '/images/sprites/icons/viv-tundra.png',
}

@Component({
  selector: 'button-location',
  templateUrl: './button-location.component.html',
  styleUrls: ['./button-location.component.css']
})
export class ButtonLocationComponent implements OnInit {
  @ViewChild('dialog') dialog: ElementRef
  @ViewChild('pokearth') dialogPokearth: ElementRef
  @ViewChild('emap') dialogEMap: ElementRef
  @ViewChild('earth') earth: ElementRef
  user?: Users.Doc
  pickFlag: boolean = false
  locationLabels = Object.values(Globe).map(l => l.label)
  forecast?: WeatherType
  forecastIcon: string = "wb_sunny"

  current?: Location
  vivillon?: {
    sprite: string,
    caught: string,
  }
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

  get hasTownMap() {
    if (!this.user) return false
    return this.user.ldap === 'fleker'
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
      this.vivillon = {
        sprite: VivillonMap[this.current.vivillon],
        caught: (() => {
          for (const [k, v] of Object.entries(this.user.pokemon)) {
            const badge = new Badge(k)
            if (badge.id !== 666) continue;
            if (badge.personality.form === this.current.vivillon) {
              return ''
            }
          }
          return 'uncaught'
        })()
      }
    })
  }

  show() {
    this.dialog!.nativeElement.showModal()
  }

  close() {
    this.dialog!.nativeElement.close()
  }

  openEarth() {
    const {L} = window
    this.dialogPokearth!.nativeElement.showModal()
    window.travelQueue = []
    window.requestAnimationFrame(async () => {
      // Define base layer
      const base = window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 17,
          attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      })
      // Define iconsets: https://leafletjs.com/examples/custom-icons/
      const SvgLeafIcon = L.Icon.extend({
        options: {
            iconSize:     [24, 24],
            iconAnchor:   [22, 22],
            popupAnchor:  [-3, -22],
            className: 'icon',
        }
      });
      const PngLeafIcon = L.Icon.extend({
        options: {
            iconSize:     [30, 30],
            iconAnchor:   [22, 22],
            popupAnchor:  [-3, -22],
            className: '',
        }
      });
      const Icons: Record<WeatherType, any> = {
        Cloudy: new SvgLeafIcon({iconUrl: '/images/sprites/icons/weather-cloudy.svg'}),
        'Diamond Dust': new SvgLeafIcon({iconUrl: '/images/sprites/icons/weather-diamonddust.svg'}),
        Fog: new SvgLeafIcon({iconUrl: '/images/sprites/icons/weather-fog.svg'}),
        Sunny: new SvgLeafIcon({iconUrl: '/images/sprites/icons/weather-sunny.svg'}),
        Windy: new SvgLeafIcon({iconUrl: '/images/sprites/icons/weather-windy.svg'}),
        'Heat Wave': new SvgLeafIcon({iconUrl: '/images/sprites/icons/weather-heatwave.svg'}),
        Rain: new SvgLeafIcon({iconUrl: '/images/sprites/icons/weather-rainy.svg'}),
        Thunderstorm: new SvgLeafIcon({iconUrl: '/images/sprites/icons/weather-thunderstorm.svg'}),
        Sandstorm: new SvgLeafIcon({iconUrl: '/images/sprites/icons/weather-sandstorm.svg'}),
        Snow: new SvgLeafIcon({iconUrl: '/images/sprites/icons/weather-snow.svg'}),
      }
      const MiscIcons: Record<string, any> = {
        Flower: new SvgLeafIcon({iconUrl: '/images/sprites/icons/map-flower.svg'}),
        Mossy: new SvgLeafIcon({iconUrl: '/images/sprites/icons/map-moss.svg'}),
        Icy: new SvgLeafIcon({iconUrl: '/images/sprites/icons/map-icy.svg'}),
        Magnetic: new SvgLeafIcon({iconUrl: '/images/sprites/icons/map-magnetic.svg'}),
        Meteor: new SvgLeafIcon({iconUrl: '/images/sprites/icons/map-meteor.svg'}),
        Day: new SvgLeafIcon({iconUrl: '/images/sprites/icons/tod-day.svg'}),
        Dusk: new SvgLeafIcon({iconUrl: '/images/sprites/icons/tod-dusk.svg'}),
        Night: new SvgLeafIcon({iconUrl: '/images/sprites/icons/tod-night.svg'}),
        'High Tide': new SvgLeafIcon({iconUrl: '/images/sprites/icons/high-tide.svg'}),
        'Low Tide': new SvgLeafIcon({iconUrl: '/images/sprites/icons/low-tide.svg'}),
      }
      const Vivillon: Partial<Record<PokemonForm, any>> = {
        archipelago: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-archipelago.png'}),
        continental: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-continental.png'}),
        elegant: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-elegant.png'}),
        fancy: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-fancy.png'}),
        garden: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-garden.png'}),
        highplains: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-highplains.png'}),
        icysnow: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-icysnow.png'}),
        jungle: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-jungle.png'}),
        marine: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-marine.png'}),
        meadow: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-meadow.png'}),
        modern: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-modern.png'}),
        monsoon: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-monsoon.png'}),
        ocean: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-ocean.png'}),
        pokeball: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-pokeball.png'}),
        polar: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-polar.png'}),
        river: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-river.png'}),
        sandstorm: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-sandstorm.png'}),
        savanna: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-savanna.png'}),
        sun: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-sun.png'}),
        tundra: new PngLeafIcon({iconUrl: '/images/sprites/icons/viv-tundra.png'}),
      }
      const SwarmIcons: Partial<Record<RegionType, any>> = {}
      const SwarmLabels: Partial<Record<RegionType, string>> = {}
      for (const [r, pk] of Object.entries(Swarms)) {
        SwarmIcons[r] = new PngLeafIcon({iconUrl: pkmn(pk)})
        SwarmLabels[r] = get(pk).species
      }
      // Load our layers: https://leafletjs.com/examples/layers-control/
      const locations = await this.locations.getAllForecasts()
      console.debug(locations)
      const citiesLayerGroup = []
      const vivillonLayerGroup = []
      const swarmsLayerGroup = []
      const worldFeaturesLayerGroup = []
      const clockLayerGroup = []
      const tidesLayerGroup = []
      let loc = spacetime()

      for (const [key, value] of Object.entries(locations)) {
        const entry = Globe[key] as Location
        if (entry.latitude) {
          console.log(key, entry.latitude, entry.longitude)
          const popupLabel = `<b>${entry.flag} ${entry.label}</b><br><em>${key}</em><br>${entry.terrain}` 
          const popupBtn = `<button mat-button onclick="window.travelQueue.push('${key}')">Go Here</button>`

          const city = L.marker([entry.latitude, entry.longitude], {icon: Icons[value.forecast]})
            .bindPopup(`${popupLabel}<br><br>${value.forecast}<br><br>${popupBtn}`)
          citiesLayerGroup.push(city)

          const vivillon = L.marker([entry.latitude, entry.longitude], {icon: Vivillon[entry.vivillon]})
            .bindPopup(`${popupLabel}<br><br>${entry.vivillon} Vivillon<br><br>${popupBtn}`)
          vivillonLayerGroup.push(vivillon)

          const swarm = L.marker([entry.latitude, entry.longitude], {icon: SwarmIcons[entry.region]})
            .bindPopup(`${popupLabel}<br><br>There is a mass outbreak of ${SwarmLabels[entry.region]}!<br><br>${popupBtn}`)
          swarmsLayerGroup.push(swarm)

          loc = loc.goto(entry.timezone)
          const todStr = (() => {
            if (isDusk(loc)) {
              return 'Dusk'
            }
            return timeOfDay(loc)
          })()
          const localTimeString = loc.format('{time}')
          const tod = L.marker([entry.latitude + 0.1, entry.longitude + 0.1], {icon: MiscIcons[todStr]})
            .bindPopup(`${popupLabel}<br><br>${localTimeString}<br><br>${popupBtn}`)
          clockLayerGroup.push(tod)

          const tideStr = getTides(key as LocationId)
          const tide = L.marker([entry.latitude - 0.1, entry.longitude - 0.1], {icon: MiscIcons[tideStr]})
            .bindPopup(`${popupLabel}<br><br>It is currently ${tideStr}<br><br>${popupBtn}`)
          tidesLayerGroup.push(tide)

          if (entry.flower) {
            const flower = L.marker([entry.latitude, entry.longitude], {icon: MiscIcons.Flower})
              .bindPopup(`${popupLabel}<br><br>${entry.flower} flowers<br><br>${popupBtn}`)
            worldFeaturesLayerGroup.push(flower)
          }
          if (entry.icyRock) {
            const flower = L.marker([entry.latitude, entry.longitude], {icon: MiscIcons.Icy})
              .bindPopup(`${popupLabel}<br><br>Icy Rocks<br><br>${popupBtn}`)
            worldFeaturesLayerGroup.push(flower)
          }
          if (entry.mossyRock) {
            const flower = L.marker([entry.latitude, entry.longitude], {icon: MiscIcons.Mossy})
              .bindPopup(`${popupLabel}<br><br>Mossy Rocks<br><br>${popupBtn}`)
            worldFeaturesLayerGroup.push(flower)
          }
          if (entry.magneticField) {
            const flower = L.marker([entry.latitude + 0.1, entry.longitude + 0.1], {icon: MiscIcons.Magnetic})
              .bindPopup(`${popupLabel}<br><br>Magnetic Field<br><br>${popupBtn}`)
            worldFeaturesLayerGroup.push(flower)
          }
          if (entry.meteor) {
            const flower = L.marker([entry.latitude - 0.1, entry.longitude - 0.1], {icon: MiscIcons.Meteor})
              .bindPopup(`${popupLabel}<br><br>${entry.meteor} meteor shards<br><br>${popupBtn}`)
            worldFeaturesLayerGroup.push(flower)
          }
        }
      }
      const cities = window.L.layerGroup(citiesLayerGroup)
      const vivillon = window.L.layerGroup(vivillonLayerGroup)
      const swarms = window.L.layerGroup(swarmsLayerGroup)
      const clock = window.L.layerGroup(clockLayerGroup)
      const tides = window.L.layerGroup(tidesLayerGroup)
      const worldFeatures = window.L.layerGroup(worldFeaturesLayerGroup)
  
      // Load map with default layers
      var map = window.L.map(this.earth!.nativeElement, {layers: [base, cities]})
        .setView([51.505, -0.09], 1);
      map.on('click', (e) => {
        console.debug('leaflett', e)
      })
  
      // Populate layers
      L.control.layers({'World': base}, {
        "Weather": cities,
        'Vivillon': vivillon,
        'Mass Outbreaks': swarms,
        'World Clock': clock,
        'Tides': tides,
        'Landmarks': worldFeatures,
      })
      .addTo(map);
    })

    // We should fix this somehow
    setInterval(() => {
      if (window.travelQueue.length) {
        const pop = window.travelQueue.pop() as LocationId
        this.travelx(pop)
      }
    }, 100)
  }

  travelx(location: LocationId) {
    this.exec.travel = true
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec<F.UserLocation.Req, F.UserLocation.Res>('user_location', {location})
        this.firebase.refreshUser()
      } catch (e: any) {
        this.close()
        this.snackbar.open(e.message, '', {duration: 5000})
      } finally {
        this.exec.travel = false
      }
    })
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
