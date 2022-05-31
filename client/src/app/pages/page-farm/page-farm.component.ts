import { Component, OnInit, ViewChild } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { Users, F } from '../../../../../shared/src/server-types';
import {getNextPlotCost, getTotalPlots, isBerryHarvestable} from '../../../../../shared/src/farming'
import { BerryId, FertilizerId, ItemId } from '../../../../../shared/src/type-item';
import * as Sprite from '../../../../../shared/src/sprites';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BadgeId, PokemonId } from '../../../../../shared/src/pokemon/types';
import { ElementRef } from '@angular/core';
import { ITEMS } from '../../../../../shared/src/items-list';
import { get } from '../../../../../shared/src/pokemon';
import { DialogItemsComponent } from 'src/app/dialogs/picker-items/picker-items.component';

interface Plot {
  berry?: BerryId
  fertilizer?: FertilizerId
  canFertilize: boolean
  empty: boolean
  ready: boolean
  /** Timestamp when planted */
  planted: number
  /** A frontend field to state whether an operation is running on this plot. */
  exec: boolean
}

interface Harvest {
  label: string
  yield: string
  weed?: ItemId
  weedLabel?: string
  pkmn?: PokemonId
  pkmnLabel?: string
}

const dancing: BerryId[] = [
  'aguav', 'apicot', 'aspear', 'babiri', 'belue',
  'bluk', 'charti', 'cheri', 'chesto', 'chilan',
  'chople', 'coba', 'colbur', 'cornn', 'cutsap',
  'durin', 'enigma', 'figy', 'ganlon', 'grepa',
  'haban', 'hondew', 'iapapa', 'jaboca', 'kasib',
]

@Component({
  selector: 'app-page-farm',
  templateUrl: './page-farm.component.html',
  styleUrls: ['./page-farm.component.css']
})
export class PageFarmComponent implements OnInit {
  @ViewChild('dialog') dialog?: ElementRef
  @ViewChild('items') items?: DialogItemsComponent
  private user?: Users.Doc
  plots?: Plot[] = []
  harvestRes?: Harvest
  exec = {
    expand: false
  }

  get berryGrown() {
    return this.user?.berryGrown?.toLocaleString() || '0'
  }

  get nextPlotCost() {
    return getNextPlotCost(this.user?.berryPlots || 0)
  }

  get plotNum() {
    return this.user?.berryPlots?.toLocaleString() || '0'
  }

  constructor(
    private firebase: FirebaseService,
    private snackbar: MatSnackBar,
  ) { }

  ngOnInit(): void {
    this.firebase.subscribeUser(user => {
      if (user) {
        this.user = user
        this.refreshPlots()
      }
    })
  }

  getBerrySprite(plot: Plot) {
    if (!plot.ready) {
      // First determine age in hours
      const age = (Date.now() - plot.planted) / 1000 / 60 / 60
      if (age < 12) {
        return '/images/sprites/farm/AllTreeSeedIII.png'
      } else if (age < 24) {
        return '/images/sprites/farm/AllTreeSprout.png'
      } else if (age < 36 && dancing.includes(plot.berry)) {
        // Use TreeTaller
        return `/images/sprites/farm/${plot.berry}TreeTaller.png`
      } else if (!plot.ready && dancing.includes(plot.berry)) {
        // Use TreeBloom
        return `/images/sprites/farm/${plot.berry}TreeBloom.png`
      }
    }
    // Use TreeBerry
    if (dancing.includes(plot.berry)) {
      return `/images/sprites/farm/${plot.berry}TreeBerry.png`
    }
    return Sprite.item(plot.berry)
  }

  /**
   * @param plot Berry plot
   * @returns Appropriate alt text
   */
  getBerryInfo(plot: Plot) {
    if (!plot.ready) {
      // First determine age in hours
      const age = (Date.now() - plot.planted) / 1000 / 60 / 60
      if (age < 12) {
        return `The ${plot.berry} seed has been planted.`
      } else if (age < 24) {
        return `There is something sprouting from the earth where you planted the ${plot.berry}.`
      } else if (age < 36) {
        return `The ${plot.berry} plant is coming up.`
      } else if (!plot.ready) {
        return `The ${plot.berry} is starting to bloom.`
      }
    }
    return `The ${plot.berry} has produced berries!`
  }

  async expand() {
    this.exec.expand = true
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec('berry_plot')
        this.snackbar.open('More land has been acquired!', '', {
          duration: 3000,
        })
        this.firebase.refreshUser()
      } catch (e: any) {
        this.snackbar.open(e.message, '', {
          duration: 5000,
        })
      } finally {
        this.exec.expand = false
      }
    })
  }

  async plant(index: number) {
    this.items!.open()
    this.items!.filter('berry')
    const subscription = this.items!.events.subscribe(async e => {
      if (e === 'CLOSE') {
        if (this.items!._selection.length) {
          const berry = this.items!._selection[0].item
          console.debug(`Plant ${berry} in plot ${index}`)
          this.plots[index].exec = true
          window.requestAnimationFrame(async () => {
            try {
              this.items!.reset()
              await this.firebase.exec('berry_plant', {
                berry,
                index,
              })
              this.snackbar.open('You dropped the seed in the empty hole.', '', {
                duration: 3000,
              })
              this.firebase.refreshUser()
            } catch (e: any) {
              this.snackbar.open(e.message, '', {
                duration: 5000,
              })
            } finally {
              this.plots[index].exec = false
            }  
          })
        }
        subscription.unsubscribe()
      }
    })
  }

  async fertilize(index: number) {
    this.items!.open()
    this.items!.filter('fertilizer')
    const subscription = this.items!.events.subscribe(async e => {
      if (e === 'CLOSE') {
        if (this.items!._selection.length) {
          const fertilizer = this.items!._selection[0].item
          console.log(`Fertilize ${fertilizer} in plot ${index}`)
          this.plots[index].exec = true
          window.requestAnimationFrame(async () => {
            try {
              await this.firebase.exec('berry_fertilize', {
                fertilizer,
                index,
              })
              this.snackbar.open('You sprinkled the fertilizer on your plant.', '', {
                duration: 3000,
              })
              this.firebase.refreshUser()
            } catch (e: any) {
              this.snackbar.open(e.message, '', {
                duration: 5000,
              })
            } finally {
              this.items!.reset()
              this.plots[index].exec = false
            }
          })
        }
        subscription.unsubscribe()
      }
    })
  }

  async harvest(index: number) {
    this.plots[index].exec = true
    window.requestAnimationFrame(async () => {
      try {
        const res = await this.firebase.exec<F.BerryHarvest.Req, F.BerryHarvest.Res>('berry_harvest', {index})
        this.dialog!.nativeElement.showModal()
        const {badge, species, berry, berryYield, weed} = res.data
        // Although we can return an array of elements, the client only shows
        // the first. People may write scripts to run things quicker, but the
        // client only works one at a time.
        this.harvestRes = {
          label: ITEMS[berry[0]].label,
          weed: weed[0],
          weedLabel: weed[0] ? ITEMS[weed[0]].label : undefined,
          pkmn: species[0],
          pkmnLabel: species[0] ? get(badge[0])?.species : undefined,
          yield: berryYield[0].toLocaleString(),
        }
        this.firebase.refreshUser()
      } catch (e: any) {
        this.snackbar.open(e.message, '', {
          duration: 5000,
        })
      } finally {
        this.plots[index].exec = false
      }
    })
  }

  close() {
    this.dialog!.nativeElement.close()
    this.harvestRes = undefined
  }

  refreshPlots() {
    const {berryPlots, berryPlanted} = this.user!
    const plots = getTotalPlots(berryPlots) || 0
    const array: Plot[] = []
    for (let i = 0; i < plots; i++) {
      if (berryPlanted && berryPlanted[i] && JSON.stringify(berryPlanted[i]) !== "{}") {
        // Parse entry
        const entries = Object.entries(berryPlanted[i]!)
        let berry: BerryId
        let harvest: number = -1;
        let fertilizer: FertilizerId | undefined = undefined
        for (const entry of entries) {
          if (entry[0] === 'fertilizer') {
            fertilizer = entry[1] as FertilizerId
          } else {
            berry = entry[0] as BerryId
            harvest = entry[1] as number
          }
        }
        array.push({
          berry: berry!,
          fertilizer: fertilizer,
          canFertilize: fertilizer === undefined,
          empty: false,
          ready: isBerryHarvestable(berry!, harvest, fertilizer),
          exec: false,
          planted: harvest,
        })
      } else {
        array.push({ empty: true, ready: false, canFertilize: false, exec: false, planted: -1 })
      }
    }
    this.plots = array
  }
}
