import { PolymerElement, html } from "@polymer/polymer";
import { Globe, season } from "./shared/locations-list";
import { Swarms } from './shared/swarms'
import * as Pkmn from './shared/pokemon'
import './shared-styles.js';
import { getForecasts } from './utils.js';

const timeOfDay = (localDate) => {
  if (localDate.hour() > 6 && localDate.hour() <= 18) {
    return 'Day'
  }
  return 'Night'
}

const isDusk = (localDate) => {
  return localDate.hour() === 19 // 7pm
}

class DialogLocation extends PolymerElement {
  static get template() {
    return html`
    <style>
      :host {
        width: 100vw;
        height: 100vh;
      }

      paper-dialog {
        min-width: 400px;
        border-radius: 16px;
      }

      div[secondary] {
        font-size: x-small;
      }
    </style>

    <paper-dialog id="dialog" modal>
      <h1>
        <a id="head">
          {{current.flag}} {{current.label}}
        </a>
      </h1>
      <div id="details">
        <small>{{currentId}} -- {{current.timezone}}</small>
      <br><br>

      <b>Current Forecast:</b>
        <paper-icon-button icon="my-icons:place" id="forecast">
        </paper-icon-button>
        {{current.forecast}}
        <br>

      <b>Region:</b> {{current.region}}
      <br>

      <b>Terrain:</b> {{current.terrain}}
      <br>

      <b>Geolocation:</b> {{current.hemiLat}} / {{current.hemiLong}}<br>

      <!-- Season -->
      <span>
        It is currently <i>{{season}}</i>.
      </span>
      <br>

      <!-- Time of day -->
      <b>Local Time:</b> {{localTimeString}} ({{localTimeDay}})
      <br>

      <!-- Swarms -->
      <span>
        There are swarms of <strong>{{swarm}}</strong> around.
      </span>
      <br>

      <!-- Events -->
      <template is="dom-if" if="[[eventsString]]">
        <small>There are some events nearby: <i>[[eventsString]]</i></small> 
      </template>
      <br>

      <!-- Special Location Info -->
      <template is="dom-if" if="{{current.magneticField}}">
        <i>This area seems to have an unusually strong magnetic field.</i><br>
      </template>
      <template is="dom-if" if="{{current.mossyRock}}">
        <i>The rocks nearby are covered in a thick moss.</i><br>
      </template>
      <template is="dom-if" if="{{current.icyRock}}">
        <i>This rocks nearby are covered in a thick layer of ice.</i><br>
      </template>

      <!-- Location Selection -->
      <template is="dom-if" if="{{needTransitPass}}">
        <p>
          You can change your location by visiting once you
          have obtained the <strong>Magnet Train Pass</strong>.
        </p>
      </template>
      <template is="dom-if" if="{{hasTransitPass}}">
        <paper-dropdown-menu id="user-location" label="My location">
          <paper-listbox slot="dropdown-content" id="user-location-lb">
            <template is="dom-repeat" items="{{locations}}">
              <paper-item data-value$="[[item.key]]">
                <paper-item-body two-line>
                  <div>[[item.label]]</div>
                  <div secondary>[[item.key]]</div>
                </paper-item-body>
              </paper-item>
            </template>
          </paper-listbox>
        </paper-dropdown-menu>
        <br>
        <span id="user-location-weather"></span>
        <small id="user-location-fr">
          <a href$="{{locationFr}}" target="_blank">
            Add new location
          </a>
        </small>

        <br><br><br>
        <paper-button dialog-dismiss>Close</paper-button>
      </template>
    `
  }

  static get properties() {
    return {
      current: String,
      currentId: String,
      needTransitPass: Boolean,
      hasTransitPass: Boolean,
      locationFr: String,
      swarm: String,
    }
  }

  query(selector) {
    return this.$.dialog.querySelector(selector)
  }

  // Lazy-load
  async prepareDialog() {
    if (this.prepared) return
    if (!this.query('#user-location-lb')) {
      console.warn('The dialog is not ready yet!')
      return
    }

    const about = await firebase.functions().httpsCallable('about_info')()
    this.set('locationFr', about.data.templates.location)
    await this.updateInfoFromLocation(this.currentId)

    // Add handlers
    this.query('#user-location-lb').addEventListener('tap', () => {
      this.query('#user-location-weather').innerHTML = 'Traveling...'
      const location = this.query('#user-location-lb').selectedItem.dataset.value
      this.currentId = location
      this.query('#user-location').disabled = true
      firebase.functions().httpsCallable('user_location')({ location })
        .then(() => {
          this.query('#user-location').disabled = false
          this.updateInfoFromLocation(location)
          this.query('#user-location-weather').innerHTML = ''
        })
        .catch(e => {
          this.query('#user-location').disabled = false
          this.query('#user-location-weather').innerHTML = `Error in transit: ${e}.`
        })
    })

    this.prepared = true
  }

  async open() {
    await this.prepareDialog()
    this.updateTime()
    this.$.dialog.open()
  }

  close() {
    this.$.dialog.close()
  }

  updateTime() {
    const currentLocation = Globe[this.currentId]
    let loc = spacetime()
    loc = loc.goto(currentLocation.timezone)

    this.localTimeString = loc.format('{time}')
    this.localTimeDay = (() => {
      if (isDusk(loc)) {
        return 'Dusk'
      }
      return timeOfDay(loc)
    })()
  }

  async updateInfoFromLocation() {
    const currentLocation = Globe[this.currentId]
    try {
      const forecasts = await getForecasts(firebase)
      const {forecast} = forecasts.forecasts[this.currentId]
      const forecastIconMap = {
        Cloudy: 'wb-cloudy', // image:
        'Diamond Dust': 'flare', // image:
        Fog: 'reorder', // icons:
        'Heat Wave': 'whatshot', // social:
        Rain: 'invert-colors', // icons:
        Sandstorm: 'blur-on', // image:
        Snow: 'ac-unit', // place:
        Sunny: 'wb-sunny', // image:
        Thunderstorm: 'flash-on', // image:
        Windy: 'reply-all', // icons:
      }
      this.$.forecast.icon = `my-icons:${forecastIconMap[forecast]}`

      // Fetch dynamically for {NOW}
      this.season = season(currentLocation, new Date())
      this.eventsString = forecasts.eventsString
      currentLocation.forecast = forecast
    } catch (e) {
      console.error('Cannot grab forecasts', e)
    }
    
    this.set('current', currentLocation)
    this.set('swarm', Pkmn.get(Swarms[Globe[this.currentId].region]).species)
  }

  async connectedCallback() {
    super.connectedCallback()

    this.set('locations', Object.entries(Globe)
        .map(([key, value]) => ({label: value.label, key})))

    // Populate user selection
    this.locations.forEach((loc, index) => {
      if (loc.key === this.userLocation) {
        this.$['user-location-lb'].selected = index
      }
    })
  }
}

window.customElements.define('dialog-location', DialogLocation);
