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
import {getNextPlotCost, getTotalPlots, isBerryHarvestable} from './shared/farming'
import { TeamsBadge } from './shared/badge2';
import { ITEMS } from './shared/items-list.js';

class MyFarm extends PolymerElement {
  static get template() {
    return html`
      <style include="shared-styles">
        :host {
          display: block;
          padding: 10px;
        }

        .item {
          font-size: 10pt;
        }

        .item-icon {
          padding-right: 8px;
        }

        #items-items .item-icon, #items-berry .item-icon {
          cursor: pointer;
        }

        .card i {
          font-size: small;
        }

        div.plot {
          background-color: brown;
          width: 96px;
          height: 96px;
          display: inline-block;
          color: #efefef;
          margin-bottom: 24px;
          padding-left: 4px;
          padding-top: 4px;
          text-align: center;
        }
      </style>

      <collapsible-card>
        <span slot="title">Berry Farm</span>
        <p>
            You can manage a set of plots with which to grow berries.
            After some time you can harvest them. Sometimes Pokémon will
            be attracted to the fruit.
        </p>
        <p>
            You have harvested
            <strong>[[_formatNumber(berryGrown)]] berries</strong>.
        </p>
      </collapsible-card>

      <template is="dom-if" if="{{noPlots}}">
        <div class="card">
          <p>
              You currently do not have any plots. You will need to
              purchase a plot of land first. It will cost <b>50 Pokéballs</b>.
          </p>
          <paper-button raised on-tap="expand">Purchase Plot of Land</paper-button>
        </div>
      </template>

      <template is="dom-if" if="{{!noPlots}}">
        <collapsible-card>
          <p>
            Want to grow more berries? You can add six additional plots to your
            farm. It will cost <b>[[_formatNumber(nextPlotCost)]] Pokéballs</b>.
          </p>
          <paper-button raised on-tap="expand">Expand Land</paper-button>
        </collapsible-card>
      </template>

      <template is="dom-repeat" items="{{plots}}">
        <div class="plot">
          <template is="dom-if" if="{{item.empty}}">
            <paper-button raised data-index="{{index}}" on-tap="plant">
              Plant Here
            </paper-button>
          </template>
          <template is="dom-if" if="{{!item.empty}}">
            <template is="dom-if" if="{{item.ready}}">
              <paper-button raised data-index="{{index}}" on-tap="harvest">
              <sprite-item item="{{item.berry}}"></sprite-item>
              </paper-button>
            </template>
            <template is="dom-if" if="{{!item.ready}}">
              <sprite-item item="{{item.berry}}" style="opacity:0.7"></sprite-item>
              <template is="dom-if" if="{{item.canFertilize}}">
                <br>
                <paper-button raised data-index="{{index}}" on-tap="fertilize">
                  Add Fertilizer
                </paper-button>
              </template>
            </template>
          </template>
        </div>
      </template>

      <item-dialog id="items" hidebutton="true"></item-dialog>
    `;
  }

  static get properties() {}

  async updateBag(userData) {
    const {berryPlanted, berryPlots, berryGrown} = userData
    this.$['items'].update(userData)
    this.set('plots', (() => {
      const plots = getTotalPlots(berryPlots) || 0
      const array = []
      for (let i = 0; i < plots; i++) {
        if (berryPlanted && berryPlanted[i] && JSON.stringify(berryPlanted[i]) !== "{}") {
          // Parse entry
          const entries = Object.entries(berryPlanted[i])
          let berry, harvest, fertilizer
          for (const entry of entries) {
            if (entry[0] === 'fertilizer') {
              fertilizer = entry[1]
            } else {
              berry = entry[0]
              harvest = entry[1]
            }
          }
          array.push({
            berry,
            sprite: Sprite.item(berry),
            fertilizer,
            canFertilize: fertilizer === undefined,
            empty: false,
            ready: isBerryHarvestable(berry, harvest, fertilizer),
          })
        } else {
          array.push({ empty: true })
        }
      }
      return array
    })())
    this.set('plants', berryPlanted) // Update plots
    this.set('noPlots', berryPlots === undefined || berryPlots === 0)
    this.set('berryGrown', berryGrown || 0)
    this.set('nextPlotCost', getNextPlotCost(berryPlots || 0))
  }

  async ready() {
    super.ready();
    this.db = firebase.firestore();
    this.storage = firebase.storage();
  }

  async expand(ev) {
    const button = ev.path[0]
    button.disabled = true
    try {
      // Make API call
      await firebase.functions().httpsCallable('berry_plot')()
    } catch (e) {
      alert(e)
    } finally {
      button.disabled = false
    }
  }

  _formatNumber(num) {
    return Number(num).toLocaleString();
  }

  parseEvent(ev) {
    let button, index
    for (let i = 0; i < ev.path.length; i++) {
      if (ev.path[i].dataIndex !== undefined) {
        button = ev.path[i]
        index = ev.path[i].dataIndex
      }
    }
    if (button === undefined) {
      // Hacky error message
      throw new Error('Cannot find button nor index from', ev)
    }
    return {button, index}
  }

  plant(ev) {
    const {button, index} = this.parseEvent(ev)
    button.disabled = true
    this.$['items'].filter('berry')
    this.$['items'].openDialog()
    this.$['items'].onConfirm = async (berry) => {
      if (berry) {
        console.log(`Plant ${berry} in plot ${index}`)
        button.disabled = true
        try {
          await firebase.functions().httpsCallable('berry_plant')({
            berry,
            index
          })
        } catch (e) {
          alert(e)
        } finally {
          button.disabled = false
        }
      }
      this.$['items'].reset()
    }
    button.disabled = false
  }

  fertilize(ev) {
    const {button, index} = this.parseEvent(ev)
    button.disabled = true
    this.$['items'].filter('fertilizer')
    this.$['items'].openDialog()
    this.$['items'].onConfirm = async (fertilizer) => {
      if (fertilizer) {
        console.log(`Fertilize ${fertilizer} in plot ${index}`)
        button.disabled = true
        try {
          await firebase.functions().httpsCallable('berry_fertilize')({
            fertilizer,
            index
          })
        } catch (e) {
          alert(e)
        } finally {
          this.$['items'].reset()
          button.disabled = false
        }
      }
    }
    button.disabled = false
  }

  async harvest(ev) {
    const {button, index} = this.parseEvent(ev)
    button.disabled = true
    try {
      const res = await firebase.functions().httpsCallable('berry_harvest')({ index })
      const {badge, berry, berryYield, weed} = res.data
      const berryLabel = ITEMS[berry].label.split(' ')[0]
      document.getElementById('quest-dialog-head').innerText = `You plucked some ${berryLabel} berries`
      let msg = `You received <b>${berryYield.toLocaleString()} ${berryLabel}</b> berries from the plot. `
      if (weed) {
        const weedLabel = ITEMS[weed].label
        msg += `<br><br>There were some weeds growing. You pulled them out and obtained a <b>${weedLabel}</b>. `
      }
      if (badge) {
        const label = new TeamsBadge(badge).toLabel()
        msg += `<br><br>A wild ${label} was attracted to the berries. It's decided to stay with you.
          <br><br><sprite-pokemon badge="${badge}"></sprite-pokemon>`
      }
      document.getElementById('quest-dialog-details').innerHTML = msg
      document.getElementById('quest-dialog').open()
    } catch (e) {
      alert(e)
    } finally {
      button.disabled = false
    }
  }
}

window.customElements.define('my-farm', MyFarm);
