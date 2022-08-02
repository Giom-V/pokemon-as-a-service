import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { LinksService } from 'src/app/links.service';
import { FirebaseService } from 'src/app/service/firebase.service';
import { ITEMS } from '../../../../../shared/src/items-list';
import { ItemEntries } from '../../../../../shared/src/item-entries';
import * as Quests from '../../../../../shared/src/quests'
import * as L from '../../../../../shared/src/legendary-quests'
import * as Sprite from '../../../../../shared/src/sprites'
import { PokemonDialogComponent } from 'src/app/dialogs/pokemon-dialog/pokemon-dialog.component';
import { ItemId } from '../../../../../shared/src/type-item';
import { Availability, DirectMap, ItemAvailability } from '../../../../../shared/src/items-availablity';
import { Badge, MATCH_FILTER } from '../../../../../shared/src/badge3';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ElementRef } from '@angular/core';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { F } from '../../../../../shared/src/server-types';

declare var window;

interface Item {
  key: string
  label: string
  count: number
  description: string
  functional: 'functional' | ''
}

interface KeyItem {
  label: string
  badge: string
  src: string
}

const KeyItems = {
  [Quests.SQUIRTBOTTLE]: {
    label: 'Squirtbottle',
    badge: 'potw-item-squirtbottle',
  },
  [Quests.DEVONSCOPE]: {
    label: 'Devon Scope',
    badge: 'potw-item-devonscope',
  },
}

@Component({
  selector: 'app-page-bag',
  templateUrl: './page-bag.component.html',
  styleUrls: ['./page-bag.component.css']
})
export class PageBagComponent implements OnInit, OnDestroy {
  @ViewChild('dialog') dialog: ElementRef
  @ViewChild('pokemon') pokemon: PokemonDialogComponent
  movesFr: string = ''
  loaded: boolean = false
  bag: {
    balls: Item[]
    items: Item[]
    berry: Item[]
    fertilizer: Item[]
    hold: Item[]
    battle: Item[]
    treasure: Item[]
    key: Item[]
    tms: Item[]
    trs: Item[]
    megastone: Item[]
    fossil: Item[]
  } = {
    balls: [],
    items: [],
    berry: [],
    fertilizer: [],
    hold: [],
    battle: [],
    treasure: [],
    key: [],
    tms: [],
    trs: [],
    megastone: [],
    fossil: [],
  }
  keyItems: KeyItem[] = []
  itemUse?: F.UseItem.Res
  action: string
  /** Capture Gyroscope data for Inkay */
  gyroscope: any
  firebaseListener: any

  constructor(
    private firebase: FirebaseService,
    private links: LinksService,
    private snackbar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.links.init().then(() => {
      this.movesFr = this.links.templates!.moves
    })
    this.firebaseListener = this.firebase.subscribeUser(user => {
      if (user && !this.loaded) {
        this.loaded = true
        // Reset our UI
        // This will not auto-refresh
        this.bag = {
          balls: [],
          items: [],
          berry: [],
          fertilizer: [],
          hold: [],
          battle: [],
          treasure: [],
          key: [],
          tms: [],
          trs: [],
          megastone: [],
          fossil: [],
        }
        this.keyItems = []
        // Now repull
        const {items, hiddenItemsFound} = user
        for (const [key, count] of ItemEntries(items)) {
          if (count <= 0 || isNaN(count)) {
            continue;
          }
    
          if (items[key] && ITEMS[key]) {
            const {category, label, functional, direct} = ITEMS[key]
            // const id = key.replace(/ /g, '-')
            this.bag[category].push({
              count,
              key,
              label,
              description: ITEMS[key].description ?? '',
              functional: functional || direct ? 'functional' : '',
            })
          } else if (ITEMS[key]) {
            const {category, label, functional, direct} = ITEMS[key]
            if (!category) continue
            this.bag[category].push({
              count,
              key,
              label,
              description: ITEMS[key].description ?? '',
              functional: functional || direct ? 'functional' : '',
            })
          } else {
            console.warn('You have an item', key, 'that is not a canonical item')
          }
        }
    
        for (const [key, value] of Object.entries(KeyItems)) {
          if (hiddenItemsFound.includes(key)) {
            this.keyItems.push({
              ...value,
              src: Sprite.quest(value.badge)
            })
          }
        }
      }
    })

    if (!('Gyroscope' in window)) {
      console.warn('No gyroscope detected')
    } else {
      this.gyroscope = new window.Gyroscope({frequency: 5})
      this.gyroscope.addEventListener('reading', e => {
        console.debug('Started gyroscope', this.gyroscope.z)
      })
      this.gyroscope.addEventListener('error', e => {
        console.debug('Error loading gyroscope', e.error)
      })
      this.gyroscope.start()
    }
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  useItem(itemId: ItemId | string) {
    const availability = ItemAvailability[itemId as ItemId]
    const direct = DirectMap[itemId as ItemId]
    if (!availability && !direct) return // Nothing doing
    console.log('Open a picker for', itemId)
    if (availability) {
      this.useViaPicker(itemId as ItemId, availability)
    } else if (direct) {
      this.useDirect(itemId as ItemId)
    }
  }

  useViaPicker(itemId: ItemId, availability: Availability) {
    const filter = availability.filter.map(potw => Badge.fromLegacy(potw).toString())
    this.pokemon.usePredicate(x => {
      const {match} = Badge.match(x, filter, MATCH_FILTER)
      return match
    })
    this.pokemon.open()
    const subscription = this.pokemon.events.subscribe(async event => {
      if (event === 'CLOSE') {
        if (this.pokemon._selection.length === 1) {
          // Evolve or something
          try {
            this.snackbar.open('Giving item', '', {duration: 3000})
            this.itemUse = {
              target: this.pokemon._selection[0].species,
              changeType: undefined,
              species: undefined,
              transform: undefined,
              name2: undefined,
              html: undefined,
            }
            console.log(this.itemUse)
            this.dialog.nativeElement!.showModal()

            const res = await this.firebase.exec<F.UseItem.Req, F.UseItem.Res>('use_item', {
              item: itemId,
              target: this.pokemon._selection[0].species,
              hours: new Date().getHours(),
              gyroZ: this.gyroscope ? this.gyroscope.z : 0,
            })
            this.itemUse = res.data
            if (res.data.changeType === 'EVO') {
              this.action = 'evolved'
            } else if (res.data.changeType === 'FORM') {
              this.action = 'changed'
            } else if (res.data.changeType === 'RESTORED') {
              this.action = 'restored'
            }
            this.pokemon.reset()
          } catch (e: any) {
            this.dialog.nativeElement!.close()
            this.snackbar.open(e.message, '', {duration: 5000})
          }
        } else {
          this.pokemon.reset()
          this.snackbar.open('Need to only select one', '', {duration: 5000})
        }
        subscription.unsubscribe()
      }
    })
  }

  async useDirect(itemId: ItemId) {
    try {
      this.snackbar.open('Using item directly', '', {duration: 3000})
      this.itemUse = {
        target: undefined,
        changeType: undefined,
        species: undefined,
        transform: undefined,
        name2: undefined,
        html: undefined,
      }
      this.dialog.nativeElement!.showModal()

      const res = await this.firebase.exec<F.UseItem.Req, F.UseItem.Res>('use_item', {
        item: itemId,
        hours: new Date().getHours(),
        gyroZ: this.gyroscope ? this.gyroscope.z : 0,
      })
      this.itemUse = res.data
      if (res.data.changeType === 'EVO') {
        this.action = 'evolved'
      } else if (res.data.changeType === 'FORM') {
        this.action = 'changed'
      } else if (res.data.changeType === 'RESTORED') {
        this.action = 'restored'
      }
      this.dialog.nativeElement!.showModal()
    } catch (e: any) {
      this.dialog.nativeElement!.close()
      this.snackbar.open(e.message, '', {duration: 5000})
    }
  }

  close() {
    this.dialog.nativeElement!.close()
  }
}
