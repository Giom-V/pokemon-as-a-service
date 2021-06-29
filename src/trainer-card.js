/**
 * @license
 * Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
 */

import { PolymerElement, html } from '@polymer/polymer/polymer-element.js';
import './shared-styles.js';
import { getForecasts } from './utils.js';

const DEFAULT_LOCATION = 'US-MTV'

class TrainerCard extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        .badge {
          padding: 8px;
          cursor: pointer;
          display: inline-block;
        }

        paper-button {
          background-color: red;
          color: white;
          font-size: 10pt;
        }

        paper-button[disabled] {
          background-color: #999;
        }

        #trainer-classes > img.selected {
          border: solid 1px black;
        }

        #items-found img, #key-items-found img {
          width: 40px;
          height:40px;
          margin-right:24px;
          margin-top: 4px;
          image-rendering: pixelated;
        }

        paper-item-body > div[secondary] {
          font-size: small;
          color: #777;
          padding-bottom: 6px;
        }

        paper-dropdown-menu {
          width: 220px;
        }
      </style>

      <div class="card">
        <h1>Me</h1>
        <p>This is your Trainer Card. Here is where you can view and change settings.</p>

        <paper-dropdown-menu id="user-location" label="My location">
          <paper-listbox slot="dropdown-content" id="user-location-lb">
            <template is="dom-repeat" items="[[locations]]">
              <paper-item data-value$="[[item.key]]">
                <paper-item-body two-line>
                  <div>[[item.label]]</div>
                  <div secondary>[[item.key]]</div>
                </paper-item-body>
              </paper-item>
            </template>
          </paper-listbox>
        </paper-dropdown-menu>
        <span id="user-location-weather"></span>
        <br>
        <small id="user-location-fr"><a href$="{{locationFr}}" target="_blank">
          Add new location
        </a></small>

        <h2>Stats</h2>

        <template is="dom-if" if="{{battleBoxRecord}}">
          <span>Battle Box Record: {{battleBoxRecord}}</span>
          <br>
        </template>

        <template is="dom-if" if="{{battleStadiumRecord}}">
          <span>Battle Stadium Record: {{battleStadiumRecord}}</span>
          <br>
        </template>

        <template is="dom-if" if="{{raidRecord}}">
          <span>Raid Record: {{raidRecord}}</span>
          <br>
        </template>

        <span>
          Trainer doc size: ~{{docSize}} KB ({{docPercent}}% of limit)
        </span>

        <h2>Settings</h2>
        <paper-toggle-button id="union">Enable Mystery Gift</paper-toggle-button>
        <p>
          When this is enabled, you will earn badges each week from the mailing list in addition
          to the game.
        </p>

        <paper-toggle-button id="pokeindex">Sort by Pokédex number</paper-toggle-button>
        <p>Grids of your Pokemon will be sorted by Pokédex number instead of by date</p>

        <paper-toggle-button id="disableRealtime">Disable realtime updates</paper-toggle-button>
        <p>
          This app automatically updates when you get new Pokémon or items.
          Updates that happen too frequently can cause the game to slowdown
          or become unstable. By turning this on, data is only retrieved when
          the game first loads.
        </p>

        <paper-toggle-button id="disableSyncTeams">Disable badge sync to Teams</paper-toggle-button>
        <p>
          By default, collected Pokémon appear as badges to your Teams page.
          This setting will disable that. Note it may take a while for this change
          to be reflected.
        </p>

        <!-- <h2>Trainer Image</h2>
        <p>Select a trainer class. This will be displayed when interacting with other players.</p>
        <div id="trainer-classes"></div> -->
      </div>

      <div class="card">
        <h1>Feature Flags</h1>
        <p>
          Try out the latest features before they roll out to everyone.

          <paper-toggle-button id="flag-search2">
            Filter with Common Expression Language (Experimental)
          </paper-toggle-button>

          <paper-toggle-button id="flag-picker3">
            Use Dialog-based pickers for items and Pokémon (Alpha)
          </paper-toggle-button>

          <paper-dropdown-menu id="flag-theme" label="Theme">
            <paper-listbox slot="dropdown-content" id="theme-lb">
              <paper-item data-value="default">Browser Default</paper-item>
              <paper-item data-value="light">Light Theme</paper-item>
              <paper-item data-value="dark">Dark Theme</paper-item>
            </paper-listbox>
          </paper-dropdown-menu>
        </p>
      </div>

      <div class="card">
        <h1>Adventure Log</h1>
        <p>
        If something is behaving strangely you can delete your Adventure Log, a cloned version
        of user-generated activities. Once cleared, visiting certain pages will regenerate the
        data. For example, after clearing your trade history, visiting your trade history will
        grab the canonical list of trades and recreate the cache. Please use this sparingly,
        as regenerating these can quickly eat up database quota.
        </p>
        <paper-button id="al-battlebox">Regenerate Battle Box History</paper-button>
        <paper-button id="al-gts">Regenerate Trade History</paper-button>
        <paper-button id="al-itemhistory">Regenerate Item Usage History</paper-button>
        </div>

      <div class="card">
        <h1>Records</h1>
        <paper-button raised id="record-forbes">See wealthiest players</paper-button>
      </div>

      <div class="card">
        <p>
          You can close your account, removing you from the game. You will not be
          able to earn any more badges.
        </p>
        <paper-button id="new-game" raised>Close my account</paper-button>
      </div>
    `;
  }

  async updateSettings(data) {
    this.docSize = Math.ceil(JSON.stringify(data).length / 1024)
    this.docPercent = Math.ceil(this.docSize / 1024 * 100)
    this.settings = data.settings
    this.userLocation = data.location || DEFAULT_LOCATION

    // Populate dropdown menu
    if (!this.locations.length) {
      const locationsList = await getForecasts(firebase)
      this.locations = Object.entries(locationsList.forecasts)
        .map(([key, value]) => ({label: value.label, key}))
      this.season = locationsList.season
      this.eventsString = locationsList.eventsString
      // Populate user selection
      this.locations.forEach((loc, index) => {
        if (loc.key === this.userLocation) {
          this.$['user-location-lb'].selected = index
          this.showWeather()
        }
      })

      // Add handlers
      this.$['user-location-lb'].addEventListener('tap', () => {
        this.$['user-location-weather'].innerHTML = 'Traveling...'
        const location = this.$['user-location-lb'].selectedItem.dataset.value
        this.userLocation = location
        this.$['user-location'].disabled = true
        firebase.functions().httpsCallable('user_location')({ location })
          .then(() => {
            this.$['user-location'].disabled = false
            this.showWeather()
          })
          .catch(e => {
            this.$['user-location'].disabled = false
            this.$['user-location-weather'].innerHTML = `Error in transit: ${e}.`
          })
      })
    }

    if (!this.settings) return;

    if (this.settings.union) {
      this.$['union'].checked = this.settings.union
    }

    if (this.settings.pokeindex) {
      this.$['pokeindex'].checked = this.settings.pokeindex
    }

    if (this.settings.disableRealtime) {
      this.$['disableRealtime'].checked = this.settings.disableRealtime
    }

    if (this.settings.disableSyncTeams) {
      this.$['disableSyncTeams'].checked = this.settings.disableSyncTeams
    }

    if (this.settings.flagSearch2) {
      this.$['flag-search2'].checked = this.settings.flagSearch2
    }

    if (this.settings.flagPicker3) {
      this.$['flag-picker3'].checked = this.settings.flagPicker3
    }

    if (this.settings.theme) {
      this.$['flag-theme'].value = this.settings.theme
    }

    if (this.settings.trainerClass) {
      this.$['trainer-classes'].querySelector(`#trainer-${this.settings.trainerClass}`).classList.add('selected')
    }

    if (data.battleBoxRecord) {
      this.battleBoxRecord = data.battleBoxRecord[1] + "-" +
        data.battleBoxRecord[2] + "-" + data.battleBoxRecord[3];
    }

    if (data.battleStadiumRecord) {
      // Calculate level
      const level = (() => {
        const winTier = (tier) => {
          return 12 * (Math.pow(tier, 2) - tier + 6)
        }
        const w = data.battleStadiumRecord[1]
        if (w < 6) return '1'
        if (w < 24) return '2'
        let tier = 0
        while (true) {
          if (w < winTier(tier)) {
            return `${tier + 3}`
          }
          tier++
        }
      })()
      const {battleStadiumRecord} = data
      this.battleStadiumRecord = `${battleStadiumRecord[1]}-${battleStadiumRecord[2]}-${battleStadiumRecord[3]} (Level ${level})`
    }

    if (data.raidRecord) {
      this.raidRecord = data.raidRecord[1] + "-" +
        data.raidRecord[2] + "-" + data.raidRecord[3];
    }
  }

  populateTrainerClasses() {
    let html = ''
    const classes = [
      'beauty',
    ]

    for (const trainer of classes) {
      html += `<img src="${this.getTrainerSprite(trainer)}" data-trainer="${trainer}" id="trainer-${trainer}" />`
    }

    this.$['trainer-classes'].innerHTML = html
  }

  getTrainerSprite(trainerClass) {
    return `https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/` +
      `trainers%2Ftrainer-${trainerClass}.png?alt=media`
  }

  async showWeather() {
    if (!this.userLocation) {
      this.userLocation = DEFAULT_LOCATION
    }
    const locationList = await getForecasts(firebase)
    this.locationsForecast = locationList.forecasts[this.userLocation].forecast
    this.$['user-location-weather'].innerHTML = this.locationsForecast
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.locations = []

    this.$['new-game'].onclick = () => {
      if (confirm('Delete my account? This cannot be reverted.')) {
        if (confirm('Are you really sure you want to delete your account?')) {
          firebase.functions().httpsCallable('npc')()
            .then(_ => {
              // Okay.
              window.location.href = 'http://pokemon.com'
            }).catch(() => {
              console.error('Error')
              alert('Error')
            })
        }
      }
    }

    this.$['union'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          union: this.$['union'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

    this.$['pokeindex'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          pokeindex: this.$['pokeindex'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

    this.$['disableRealtime'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          disableRealtime: this.$['disableRealtime'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

    this.$['disableSyncTeams'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          disableSyncTeams: this.$['disableSyncTeams'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

    this.$['flag-search2'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          flagSearch2: this.$['flag-search2'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

    this.$['flag-picker3'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          flagPicker3: this.$['flag-picker3'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

    this.$['theme-lb'].addEventListener('tap', async () => {
      const themeValue = this.$['theme-lb'].selectedItem.dataset.value
      try {
        await firebase.functions().httpsCallable('settings')({
          theme: themeValue,
        })
      } catch (e) {
        console.error('Error')
      } finally {
        if (themeValue === 'dark' || window.matchMedia('(prefers-color-scheme: dark)').matches) {
          localStorage.setItem('darktheme', true)
          setDarkMode(true)
        } else if (themeValue === 'light' || window.matchMedia('(prefers-color-scheme: light)').matches) {
          localStorage.setItem('darktheme', false)
          setDarkMode(false)
        } else {
          localStorage.setItem('darktheme', window.matchMedia('(prefers-color-scheme: dark)').matches)
          setDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches)
        }
      }
    })

    this.$['al-battlebox'].onclick = async () => {
      this.$['al-battlebox'].disabled = true
      await firebase.functions().httpsCallable('user_adventurelog_clear')({
        field: 'battleBox'
      })
      this.$['al-battlebox'].disabled = false
    }

    this.$['al-gts'].onclick = async () => {
      this.$['al-gts'].disabled = true
      await firebase.functions().httpsCallable('user_adventurelog_clear')({
        field: 'gts'
      })
      this.$['al-gts'].disabled = false
    }

    this.$['al-itemhistory'].onclick = async () => {
      this.$['al-itemhistory'].disabled = true
      await firebase.functions().httpsCallable('user_adventurelog_clear')({
        field: 'itemHistory'
      })
      this.$['al-itemhistory'].disabled = false
    }

    this.$['record-forbes'].onclick = async () => {
      this.$['record-forbes'].disabled = true
      const doc = await firebase.firestore().collection('test').doc('forbes').get()
      const { peeps } = doc.data()
      let html = `<ul>`
      for (const peep of peeps) {
        html += `<li>${peep.ldap}@</li>`
      }
      html += `</ul>`
      document.querySelector('#forbes-list').innerHTML = html
      document.querySelector('#forbes-dialog').open()
    }

    const about = await firebase.functions().httpsCallable('about_info')()
    this.locationFr = about.data.templates.location

    // this.populateTrainerClasses()
    // this.$['trainer-classes'].querySelectorAll('img').forEach(element => {
    //   element.onclick = (ev) => {
    //     const trainerClass = ev.target.dataset.trainer;
    //     console.log(trainerClass);
    //     ev.target.classList.add('selected');
    //   }
    // })
  }
}

window.customElements.define('trainer-card', TrainerCard);
