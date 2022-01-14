import { Component, OnInit } from '@angular/core';
import { LinksService } from 'src/app/links.service';
import { FirebaseService } from 'src/app/service/firebase.service';
import { ITEMS } from '../../../../../shared/src/items-list';
import { ItemEntries } from '../../../../../shared/src/item-entries';
import * as Quests from '../../../../../shared/src/quests'
import * as L from '../../../../../shared/src/legendary-quests'
import * as Sprite from '../../../../../shared/src/sprites'

// TODO: Use items

interface Item {
  key: string
  label: string
  count: number
  description: string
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
  [L.RED_ORB]: {
    label: 'Red Orb',
    badge: 'potw-item-redorb'
  },
  [L.BLUE_ORB]: {
    label: 'Blue Orb',
    badge: 'potw-item-blueorb'
  }
}

@Component({
  selector: 'app-page-bag',
  templateUrl: './page-bag.component.html',
  styleUrls: ['./page-bag.component.css']
})
export class PageBagComponent implements OnInit {
  movesFr: string = ''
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
  }
  keyItems: KeyItem[] = []

  constructor(
    private firebase: FirebaseService,
    private links: LinksService,
  ) {}

  ngOnInit(): void {
    this.links.init().then(() => {
      this.movesFr = this.links.templates!.moves
    })
    this.firebase.subscribeUser().subscribe(user => {
      if (user) {
        // Reset our UI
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
        }
        this.keyItems = []
        // Now repull
        const {items, hiddenItemsFound} = user
        for (const [key, count] of ItemEntries(items)) {
          if (count <= 0 || isNaN(count)) {
            continue;
          }
    
          if (items[key] && ITEMS[key]) {
            const {category, label} = ITEMS[key]
            const id = key.replace(/ /g, '-')
            this.bag[category].push({
              count,
              key,
              label,
              description: ITEMS[key].description ?? ''
            })
          } else if (ITEMS[key]) {
            const {category, label} = ITEMS[key]
            if (!category) continue
            this.bag[category].push({
              count,
              key,
              label,
              description: ITEMS[key].description ?? ''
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
  }
}
