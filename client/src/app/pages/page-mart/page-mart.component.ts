import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MartButtonComponent } from 'src/app/ui/mart-button/mart-button.component';
import { Category, ITEMS } from '../../../../../shared/src/items-list';
import { ItemId } from '../../../../../shared/src/type-item';

interface Mart {
  [category: string]: string[]
}

@Component({
  selector: 'app-page-mart',
  templateUrl: './page-mart.component.html',
  styleUrls: ['./page-mart.component.css']
})
export class PageMartComponent {
  @ViewChild('buybtn') buyBtn?: MartButtonComponent
  @ViewChild('buytxt') buyTxt?: ElementRef<HTMLSpanElement>
  @ViewChild('sellbtn') sellBtn?: MartButtonComponent
  @ViewChild('selltxt') sellTxt?: ElementRef<HTMLSpanElement>

  buy: Mart = {}
  sell: Mart = {}
  categories: {[c in Category]?: string} = {
    'balls': 'Poké Balls',
    'items': 'Other Items',
    hold: 'Hold Items',
    berry: 'Berries',
    fertilizer: 'Fertilizers',
    battle: 'Battle Items',
    tms: 'TMs',
    trs: 'TRs',
    treasure: 'Treasure',
  }
  buyCategories: Category[] = [
    'balls', 'items', 'hold', 'berry', 'fertilizer', 'battle', 'tms', 'trs',
  ]
  sellCategories: Category[] = [
    'balls', 'items', 'hold', 'berry', 'fertilizer', 'battle', 'tms', 'trs',
    'treasure', 'megastone',
  ]

  constructor() {
    for (const [key, value] of Object.entries(ITEMS)) {
      const {category, buy, sell} = value
      if (buy > 0) {
        if (this.buy[category]) {
          this.buy[category].push(key)
        } else {
          this.buy[category] = [key]
        }
      }
      if (sell > 0) {
        if (this.sell[category]) {
          this.sell[category].push(key)
        } else {
          this.sell[category] = [key]
        }
      }
    }
  }

  hover(i: ItemId | string, mode: 'buy' | 'sell') {
    const {label} = ITEMS[i]
    if (mode === 'buy') {
      this.buyTxt!.nativeElement.innerText = label
    } else {
      this.sellTxt!.nativeElement.innerText = label
    }
  }

  click(i: ItemId | string, mode: 'buy' | 'sell') {
    if (mode === 'buy') {
      this.buyBtn!.item = i
      this.buyBtn!.update()
    } else {
      this.sellBtn!.item = i
      this.sellBtn!.update()
    }
  }
}