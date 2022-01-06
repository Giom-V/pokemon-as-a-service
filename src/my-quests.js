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
import * as Sprite from './shared/sprites.js';
import * as Q from './shared/quests'
import * as Pkmn from './shared/pokemon'
import * as R from './shared/research'
import { getForecasts } from './utils'
import { Globe } from './shared/locations-list.js';
import { getAllPokemon } from './shared/badge-inflate.js';

class MyQuests extends PolymerElement {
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
          width: 40px;
          height: 40px;
          image-rendering: pixelated;
        }

        paper-button {
          background-color: red;
          color: white;
          font-size: 10pt;
        }

        paper-button[disabled] {
          background-color: #999;
        }

        #items-found img, #key-items-found img {
          width: 40px;
          height:40px;
          margin-right:24px;
          margin-top: 4px;
          image-rendering: pixelated;
        }

        img.unfound {
          filter: grayscale(100%);
          opacity: 0.5;
        }
        
        paper-input {
          width: 3em;
        }

        td {
          text-align: center;
        }

        td > paper-button {
          display: inline-block;
        }
      </style>

      <div class="card">
        <h1>My Quests</h1>
        <p>
          All your completed and incompleted quests will show up here.
        </p>
      </div>

      <div class="card">
        <h2>Dowsing Machine</h2>
        <p>
          Use the dowsing machine to find things. Many items change weekly.
        </p>

        <b>Items Found:</b>
        <div id="items-found"></div>
        <div id="items-found-note"></div>

        <h3>Key Items Found</h3>
        <div id="key-items-found"></div>

        <h3>Ditto Collector</h3>
        <div id="ditto-items-found"></div>
      </div>

      <div class="card">
        <h2>Research Tasks</h2>
        <p>Complete a rotating set of tasks for Professor Birch.</p>
        <p><strong>Research Level {{researchLevel}}</strong></p>

        <template is="dom-if" if="{{research}}">
          <table><tr>
            <template is="dom-repeat" items="{{research}}">
              <template is="dom-if" if="{{item.complete}}">
                <td>
                  <paper-button raised on-tap="researchClaim" data-research$="{{item.id}}">
                    <img src="{{item.icon}}" alt="Arbitrary research icon" />
                    <br>
                    <small>{{item.title}}</small>
                  </paper-button>
                </td>
              </template>
              <template is="dom-if" if="{{!item.complete}}">
                <td>
                  <paper-button disabled>
                    ({{item.step}} / {{item.steps}})
                    <br>
                    <small>{{item.title}}</small>
                  </paper-button>
                  <br>
                  <paper-button title="Remove task" raised data-key$="{{item.id}}" on-tap="researchRemove">
                  🗑️
                  </paper-button>
                </td>
                </template>
            </template>
          </tr></table>

          <!--<paper-button raised on-tap="researchGet">Get some</paper-button>-->
        </template>

        <template is="dom-if" if="{{!research}}">
          You have no quests assigned to you.

          <paper-button raised on-tap="researchGet">Get some</paper-button>
        </template>

      </div>

      <div class="card">
        <h2>Pokédex Quests</h2>
        <template is="dom-if" if="[[exampleLocation]]">
          <p>
            <small>
              Different Pokémon may appear in various locations based on weather.
            </small><br>
            <paper-icon-button icon="my-icons:refresh" id="refresh" on-tap="locationRefresh">
            </paper-icon-button>
            The weather is <b>[[locationForecast]]</b>
            in <b>[[locationLabel]]</b>.
          </p>
        </template>
        <div id="pokedex-items-found"></div>
      </div>

      <div class="card">
        <h2>Legendary Quests</h2>
        <div id="legendary-items-found"></div>
      </div>

      <div class="card">
        <h2>Global Quests</h2>
        <p>A single quest that requires group cooperation.</p>
        <div id="global-items-found"></div>
        <paper-button raised on-tap="donate" id="donate-button">
          <img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-pokeball.png?alt=media" />
          Donate
        </paper-button>
        <br>
        <paper-button raised on-tap="donateAnon" id="donate-anon-button">
          <img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-pokeball.png?alt=media" />
          Anonymous Donation
        </paper-button>
        <br>
        Donate how many?
        <paper-input id="donate-counter" min="1" type="number" value="1"></paper-input>
        <span id="donate-current"></span>
        &emsp;<span>You have [[_formatNumber(pokeball)]] Poké Balls.</span>
      </div>

      <div class="card">
        <h2>Achievements</h2>

        <div id="achievement-items-found"></div>

        <h3>Community Achievements</h3>
        <p>Many community-created achievements can be found here.</p><br>
        <small><a href$="{{achievementsFr}}" target="_blank">Request new community achievement</a></small><br>

        <div id="community-items-found"></div>
      </div>
    `;
  }

  _formatNumber(num) {
    return Number(num).toLocaleString();
  }

  async donate() {
    const donations = parseInt(this.$['donate-counter'].value)
    this.$['donate-button'].disabled = true
    try {
      const res = await firebase.functions().httpsCallable('quest_donate')({donations})
      this.$['donate-current'].innerText = `${(res.data.current || 0).toLocaleString()} donations`
      this.$['donate-counter'].value = '1'
      this.showDonationsDialog(res.data.list)
    } catch (e) {
      alert(e)
    }
    this.$['donate-button'].disabled = false
  }

  async donateAnon() {
    const donations = parseInt(this.$['donate-counter'].value)
    this.$['donate-anon-button'].disabled = true
    try {
      const res = await firebase.functions().httpsCallable('quest_donate')({donations, anonymous: true})
      this.$['donate-current'].innerText = `${(res.data.current || 0).toLocaleString()} donations`
      this.$['donate-counter'].value = '1'
      this.showDonationsDialog(res.data.list)
    } catch (e) {
      alert(e)
    }
    this.$['donate-anon-button'].disabled = false
  }

  showDonationsDialog(list) {
    // Reformat the list to be user-friendly
    const map = {}
    let i = 0
    list.forEach(donation => {
      const [ldap, value] = donation.split(' - ')
      if (value > 0) {
        if (ldap === 'Anonymous') {
          // Don't group all these together
          map[`Anonymous ${i}`] = Number(value)
        } else {
          if (map[ldap]) {
            map[ldap] += Number(value)
          } else {
            map[ldap] = Number(value)
          }
        }
      }
    })
    const details = Object.entries(map)
      .sort(([_, val1], [__, val2]) => {
        // Sort from most -> least
        return val2 - val1
      })
      .map(([ldap, value]) => {
        return `${ldap}: ${value}`
      }).join('<br>')
    document.getElementById('quest-dialog').open()
    document.getElementById('quest-dialog-head').innerText = 'Donations'
    document.getElementById('quest-dialog-details').innerHTML = details
  }

  generateQuestBadge(quest, complete) {
    const badge = document.createElement('img')
    badge.src = Sprite.quest(quest.badge)
    badge.title = quest.title
    badge.alt = `Badge icon for quest ${quest.title}`
    badge.classList.add('badge')

    if (!complete && quest.docId !== 'available') {
      badge.classList.add('unfound')
    }
    badge.onclick = () => {
      document.getElementById('quest-dialog').open()
      document.getElementById('quest-dialog-head').innerText = quest.title
      document.getElementById('quest-dialog-details').innerText = ''
      if (complete) {
        document.getElementById('quest-dialog-head').href = `/dowsing?${quest.docId}`
        document.getElementById('quest-dialog-details').innerHTML =
          '<b>QUEST COMPLETE!</b><br>'
      } else {
        document.getElementById('quest-dialog-head').href = '/quests'
      }
      document.getElementById('quest-dialog-details').innerHTML +=
        quest.hint.join('<br>')
    }
    return badge
  }

  generateQuestMedal(quest, {medal, counter, next}) {
    const badge = document.createElement('img')
    badge.src = Sprite.quest(medal.sprite)
    badge.title = quest.title
    badge.alt = `Badge icon for quest ${quest.title}`
    badge.classList.add('badge')

    if (counter < quest.hints[0].count) {
      badge.classList.add('unfound')
    }
    badge.onclick = () => {
      document.getElementById('quest-dialog').open()
      document.getElementById('quest-dialog-head').innerText = quest.title
      document.getElementById('quest-dialog-details').innerHTML =
        `${medal.description}<br><br>
        ${counter} / ${medal.count}`
      if (next) {
        // Show next level
        document.getElementById('quest-dialog-details').innerHTML +=
          `<br><br>Next: ${next.count}`
      }
      // Look up links
      if (this.questsLinks[quest.title]) {
        // Append quest hint with link
        document.getElementById('quest-dialog-details').innerHTML +=
          `<br><a target="_blank" href="${this.questsLinks[quest.title]}">Learn More</a>`
      }
    }
    return badge
  }

  generateLQuestBadge(quest, complete) {
    const badge = document.createElement('img')
    badge.src = Sprite.quest(quest.badge)
    badge.title = quest.title
    badge.alt = `Badge icon for quest ${quest.title}`
    badge.classList.add('badge')

    if (!complete && quest.docId !== 'available') {
      badge.classList.add('unfound')
    }
    badge.onclick = () => {
      document.getElementById('quest-dialog').open()
      document.getElementById('quest-dialog-head').innerText = quest.title
      document.getElementById('quest-dialog-details').innerText = ''
      const legendaryQuest = quest.quest

      document.getElementById('quest-dialog-head').href = `/dowsing?${quest.docId}`

      document.getElementById('quest-dialog-details').innerHTML +=
        `${quest.hint[0]}<br><br>`

      if (complete) {
        document.getElementById('quest-dialog-details').innerHTML +=
          '<b>QUEST COMPLETE!</b><br><br>'
        legendaryQuest.hints.forEach(hint => {
          document.getElementById('quest-dialog-details').innerHTML +=
            `<small>✔️ ${hint.msg}</small><br>`
        })
      } else {
        let endOf = false
        legendaryQuest.hints.forEach(hint => {
          if (endOf) return
          if (hint.completed(this.questArgs)) {
            document.getElementById('quest-dialog-details').innerHTML +=
              `<small>✔️ ${hint.msg}</small><br>`
          } else {
            endOf = true
            document.getElementById('quest-dialog-details').innerHTML +=
              `<small>☐ ${hint.msg}</small><br>`
          }
        })
        if (!endOf) {
          document.getElementById('quest-dialog-details').innerHTML +=
            `<a href="/dowsing?${quest.docId}">All tasks have been completed! Click here!</a>`
        }
      }
    }
    return badge
  }

  async postWeather() {
    const locationList = await getForecasts(firebase)
    this.interestingLocations = Object.entries(locationList.forecasts)
      .map(([locId, locData]) => ({...locData, label: Globe[locId].label}))
      .filter(location => location.forecast !== 'Sunny')
    this.locationRefresh()
  }

  locationRefresh() {
    if (this.interestingLocations.length) {
      const index = Math.floor(this.interestingLocations.length * Math.random())
      this.exampleLocation = this.interestingLocations[index]
      this.locationLabel = this.exampleLocation.label
      this.locationForecast = this.exampleLocation.forecast
    }
  }

  getMedalForQuest(quest, questArgs) {
    const counter = quest.condition(questArgs)
    const {medal, i} = (() => {
      let medal = quest.hints[0];
      let i = 0
      for (i = 0; i < quest.hints.length; i++) {
        const hint = quest.hints[i]
        if (counter < hint.count) {
          break
        }
        medal = hint
      }
      return {medal, i}
    })()
    return {medal, counter, next: quest.hints[i+1]}
  }

  async updateData(data) {
    this.userData = data
    const {hiddenItemsFound, researchCurrent, items} = data
    const location = data.location || 'US-MTV'
    const locationList = await getForecasts(firebase)
    const userLocation = Globe[location]
    userLocation.forecast = locationList.forecasts[location].forecast
    this.questArgs = {
      userJoinedDate: data.lastPokeball,
      location: userLocation, // No way to reliably get secret location data
      currentBadges: getAllPokemon(data),
      items: data.items,
      hiddenItemsFound: data.hiddenItemsFound,
      battleStadiumRecord: data.battleStadiumRecord,
      // id: hiddenItem,
      researchCompleted: data.researchCompleted,
      raidRecord: data.raidRecord,
      berryGrown: data.berryGrown,
      totalTrades: (data.trainersTraded || 0) + (data.gtsTraded || 0),
      pokedex: data.pokedex,
      eggsLaid: data.eggsLaid,
      moveTutors: data.moveTutors,
    }
    this.pokeball = items.pokeball

    const keyItemsDiv = this.$['key-items-found']
    keyItemsDiv.innerHTML = ''
    for (const quest of Q.KEY_ITEM_QUESTS) {
      if (quest.gate && !hiddenItemsFound.includes(quest.gate)) {
        continue // Do not show this in the list
      }
      if (quest.quest) {
        keyItemsDiv.appendChild(this.generateLQuestBadge(quest, hiddenItemsFound.includes(quest.docId)))
      } else {
        keyItemsDiv.appendChild(this.generateQuestBadge(quest, hiddenItemsFound.includes(quest.docId)))
      }
    }

    const dittoItemsDiv = this.$['ditto-items-found']
    dittoItemsDiv.innerHTML = ''
    for (const [docId, title] of Object.entries(Q.DITTOS)) {
      const badge = Object.entries(Pkmn.datastore).filter(([id, species]) => species.species === title)[0][0]
      const quest = {
        docId,
        badge: `${badge}-ditto`,
        title: `Capture ${title} Ditto`,
        hint: [`There is a ${title} that does not look like the others.`]
      }
      dittoItemsDiv.appendChild(this.generateQuestBadge(quest, hiddenItemsFound.includes(quest.docId)))
    }

    const pokedexItemsDiv = this.$['pokedex-items-found']
    this.postWeather()
    pokedexItemsDiv.innerHTML = ''
    for (const quest of Q.POKEDEX_QUESTS) {
      pokedexItemsDiv.appendChild(this.generateQuestBadge(quest, hiddenItemsFound.includes(quest.docId)))
    }

    const legendaryItemsDiv = this.$['legendary-items-found']
    legendaryItemsDiv.innerHTML = ''
    for (const quest of Q.LEGENDARY_ITEM_QUESTS) {
      if (quest.gate && !hiddenItemsFound.includes(quest.gate)) {
        continue // Do not show this in the list
      }
      if (quest.quest) {
        legendaryItemsDiv.appendChild(this.generateLQuestBadge(quest, hiddenItemsFound.includes(quest.docId)))
      } else {
        legendaryItemsDiv.appendChild(this.generateQuestBadge(quest, hiddenItemsFound.includes(quest.docId)))
      }
    }

    const globalItemsDiv = this.$['global-items-found']
    globalItemsDiv.innerHTML = ''
    for (const quest of Q.GLOBAL_QUESTS) {
      globalItemsDiv.appendChild(this.generateQuestBadge(quest, hiddenItemsFound.includes(quest.docId)))
    }

    if (researchCurrent) {
      const tempResearch = Object.entries(researchCurrent).map(([research, step]) => {
        const researchQuest = R.ACTIVE_RESEARCH[research]
        if (researchQuest === undefined) {
          console.error(`Research quest ${research} does not exist`)
          // Return placeholder to not break UI
          return {
            title: `Broken '${research}'. Please file bug.`,
            steps: 1,
            prizes: [],
            icon: Sprite.NULL,
            level: 1,
            active: false,
            completedStep: () => false,
            id: research,
            step: 0,
            complete: false,
          }
        }
        return {
          ...researchQuest,
          id: research,
          step,
          complete: step >= researchQuest.steps
        }
      })
      this.set('research', Object.keys(tempResearch).length ? tempResearch : false)
      this.set('researchLevel', Math.ceil(this.questArgs.researchCompleted/30))
    } else {
      this.set('research', false)
      this.set('researchLevel', 0)
    }

    try {
      const achievementItemsFound = this.$['achievement-items-found']
      achievementItemsFound.innerHTML = ''
      for (const quest of Q.ONEP_ACHIEVEMENTS) {
        const medal = this.getMedalForQuest(quest, this.questArgs)
        achievementItemsFound.appendChild(
          this.generateQuestMedal(quest, medal)
        )
      }

      const communityItemsDiv = this.$['community-items-found']
      communityItemsDiv.innerHTML = ''
      for (const quest of Q.COMMUNITY_ACHIEVEMENTS) {
        const medal = this.getMedalForQuest(quest, this.questArgs)
        communityItemsDiv.appendChild(
          this.generateQuestMedal(quest, medal)
        )
      }
    } catch (e) {
      console.error('Cannot get community achievements', e)
    }

    try {
      const res = await firebase.functions().httpsCallable('user_dowsing')()
      this.$['items-found'].innerHTML = 'Found these items:<br>'
      const items = res.data.data
        .filter(item => item.badge !== null)
        .sort((itemA, itemB) => {
          return itemA.badge.localeCompare(itemB.badge)
        })
      items.forEach(hiddenItem => {
        const htmlOut = `<a href='/dowsing?${hiddenItem.id}'>` +
          `<img src='${Sprite.quest(hiddenItem.badge)}' />` +
          `</a>`
        if (!hiddenItem.keyItem) {
          this.$['items-found'].innerHTML += htmlOut
        }
      })

      // FIXME this total may include key items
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

  async researchGet(ev) {
    ev.target.disabled = true
    try {
      await firebase.functions().httpsCallable('research_get')()
      alert('Thanks for helping with my research!')
    } catch (e) {
      alert(e)
    }
    ev.target.disabled = false
    // App should trigger a refresh
  }

  async researchClaim(ev) {
    ev.target.disabled = true
    const researchId = ev.path.filter(p =>
        p.dataset && p.dataset.research)[0].dataset.research
    try {
      await firebase.functions().httpsCallable('research_claim')({researchId})
    } catch (e) {
      alert(e)
    }
    ev.target.disabled = false
    // App should trigger a refresh
  }

  async researchRemove(ev) {
    const {target} = ev
    target.disabled = true
    const {key} = target.dataset
    try {
      // Pass in research key to replace it with something else
      await firebase.functions().httpsCallable('research_get')({key})
    } catch (e) {
      alert(e)
    }
    target.disabled = false
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();

    try {
      const global = await this.db.collection('test').doc('global').get()
      const quest = Q.GLOBAL_QUESTS[0].dbKey
      const current = global.data()[quest]
      this.$['donate-current'].innerText = `${current.toLocaleString()} donations`
    } catch (e) {
      console.error('Cannot fetch Global Quest data', e)
    }

    const about = await firebase.functions().httpsCallable('about_info')()
    this.achievementsFr = about.data.templates.achievements
    this.questsLinks = about.data.quests
  }
}

window.customElements.define('my-quests', MyQuests);
