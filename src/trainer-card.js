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
import * as Sprite from './sprites.js';
import { getPokemonStorage } from './utils.js';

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
        <small id="user-location-fr"><a href="https://b.corp.google.com/issues/new?component=554511&template=1397489" target="_blank">
          Add new location
        </a></small>

        <h2>Items found this week</h2>
        <!--Use the dowsing machine to find things.-->

        <div id="items-found"></div>
        <div id="key-items-found"></div>
        <div id="items-found-note"></div>


        <h2>Stats</h2>

        <span>Battle Box Record: {{battleBoxRecord}}</span>

        <p></p>
        <span>Battle Stadium Record: {{battleStadiumRecord}}</span>

        <p></p>
        <span>Trainer doc size ~{{docSize}} KB ({{docPercent}}% of limit)</span>

        <h2>Settings</h2>
        <paper-toggle-button id="union">Enable Mystery Gift</paper-toggle-button>
        <p>
          When this is enabled, you will earn badges each week from the mailing list in addition
          to the game. <!-- All Pokemon that have previously been available through the mailing list will be
          added to your box. When this is disabled, those Pokemon will be removed from your box. -->
        </p>

        <paper-toggle-button id="pokeindex">Sort by Pokedex number</paper-toggle-button>
        <p>Grids of your Pokemon will be sorted by Pokedex number instead of by date</p>

        <!-- <h2>Trainer Image</h2>
        <p>Select a trainer class. This will be displayed when interacting with other players.</p>
        <div id="trainer-classes"></div> -->
      </div>

      <div class="card">
        <h1>Feature Flags</h1>
        <p>
          Try out the latest features before they roll out to everyone.

          <paper-toggle-button id="flag-reset">
            Reset button after using battle modes
          </paper-toggle-button>
          <paper-toggle-button id="flag-leaderboard2">
            Use Battle Leaderboard v2
          </paper-toggle-button>
          <paper-toggle-button id="flag-stadiumHistory">
            Button to show Battle Stadium history
          </paper-toggle-button>
          <paper-toggle-button id="flag-pokedex2">
            Use Pokedex v2
          </paper-toggle-button>
          <paper-toggle-button id="flag-realWorld">
            The Real World
          </paper-toggle-button>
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
        <paper-button id="al-pokemon">Regenerate local Pokemon database cache</paper-button>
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
    if (!this.settings) return;

    if (this.settings.union) {
      this.$['union'].checked = this.settings.union
    }

    if (this.settings.pokeindex) {
      this.$['pokeindex'].checked = this.settings.pokeindex
    }

    if (this.settings.flagReset) {
      this.$['flag-reset'].checked = this.settings.flagReset
    }

    if (this.settings.flagLeaderboard2) {
      this.$['flag-leaderboard2'].checked = this.settings.flagLeaderboard2
    }

    if (this.settings.flagStadiumHistory) {
      this.$['flag-stadiumHistory'].checked = this.settings.flagStadiumHistory
    }

    if (this.settings.flagPokedex2) {
      this.$['flag-pokedex2'].checked = this.settings.flagPokedex2
    }

    if (this.settings.flagRealWorld) {
      this.$['flag-realWorld'].checked = this.settings.flagRealWorld
      // Populate dropdown menu
      if (!this.locations.length) {
        firebase.functions().httpsCallable('location_list')()
          .then(res => {
            this.locations = res.data.locations
            this.season = res.data.season
            this.eventsString = Object.entries(res.data.events)
              .filter(([k, v]) => v)
              .map(([k, v]) => k)
              .join(', ')
            // Populate user selection
            this.locations.forEach((loc, index) => {
              if (loc.key === this.userLocation) {
                this.$['user-location-lb'].selected = index
                this.showWeather()
              }
            })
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
    } else {
      this.$['user-location'].style.display = 'none'
      this.$['user-location-weather'].style.display = 'none'
      this.$['user-location-fr'].style.display = 'none'
    }

    if (this.settings.trainerClass) {
      this.$['trainer-classes'].querySelector(`#trainer-${this.settings.trainerClass}`).classList.add('selected')
    }

    if (data.battleBoxRecord) {
      this.battleBoxRecord = data.battleBoxRecord[1] + "-" +
        data.battleBoxRecord[2] + "-" + data.battleBoxRecord[3];
    }

    if (data.battleStadiumRecord) {
      this.battleStadiumRecord = data.battleStadiumRecord[1] + "-" +
        data.battleStadiumRecord[2] + "-" + data.battleStadiumRecord[3];
    }

    try {
      const res = await firebase.functions().httpsCallable('user_dowsing')()
      this.$['items-found'].innerHTML = 'Found these items:<br>'
      this.$['key-items-found'].innerHTML = 'Key Items:<br>'
      const items = res.data.data
        .filter(item => item.badge !== null)
        .sort((itemA, itemB) => {
          return itemA.badge.localeCompare(itemB.badge)
        })
      items.forEach(hiddenItem => {
        const htmlOut = `<a href='/dowsing?${hiddenItem.id}'>` +
          `<img src='${Sprite.badge(hiddenItem.badge)}' />` +
          `</a>`
        if (hiddenItem.keyItem) {
          this.$['key-items-found'].innerHTML += htmlOut
        } else {
          this.$['items-found'].innerHTML += htmlOut
        }
      })

      if (res.data.data.length >= res.data.totalItemsCount) {
        this.$['items-found-note'].innerText = "Wow, you've found all of the hidden items this week."
      } else {
        this.$['items-found-note'].innerHTML = `You have not found ` +
          `<strong>${res.data.totalItemsCount - res.data.data.length}</strong> item(s).`
      }
    } catch(e) {
      this.$['items-found'].innerHTML = 'Error gathering hidden items.'
      console.error('Error', e)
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
    this.locations.forEach(loc => {
      if (loc.key === this.userLocation) {
        const {forecast} = loc
        // Show weather
        this.$['user-location-weather'].innerHTML = forecast
      }
    })
  }

  ready() {
    super.ready();
    this.db = firebase.firestore();
    this.locations = []

    this.$['new-game'].onclick = () => {
      if (confirm('Delete my account? This cannot be reverted.')) {
        if (confirm('Are you really sure you want to delete your account?')) {
          firebase.functions().httpsCallable('npc')()
            .then(_ => {
              // Okay.
              window.location.href = 'http://google.com'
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

    this.$['flag-reset'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          flagReset: this.$['flag-reset'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

    this.$['flag-leaderboard2'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          flagLeaderboard2: this.$['flag-leaderboard2'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

    this.$['flag-stadiumHistory'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          flagStadiumHistory: this.$['flag-stadiumHistory'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

    this.$['flag-pokedex2'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          flagPokedex2: this.$['flag-pokedex2'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

    this.$['flag-realWorld'].onclick = async () => {
      try {
        await firebase.functions().httpsCallable('settings')({
          flagRealWorld: this.$['flag-realWorld'].checked
        })
      } catch (e) {
        console.error('Error')
      }
    }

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

    this.$['al-pokemon'].onclick = async () => {
      this.$['al-itemhistory'].disabled = true
      localStorage.dbCache = 0 // Resets the last date, forcing a resync
      getPokemonStorage(this.db)
      setTimeout(() => {
        this.$['al-itemhistory'].disabled = false
      }, 500)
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
