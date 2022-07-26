import { Component, OnInit, OnDestroy } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { BAZAAR } from '../../../../../shared/src/items-list';
import { ItemId } from '../../../../../shared/src/type-item';

interface Merchant {
  key: string
  name: string
  items: ItemId[]
  currency: ItemId
}

@Component({
  selector: 'app-page-bazaar',
  templateUrl: './page-bazaar.component.html',
  styleUrls: ['./page-bazaar.component.css']
})
export class PageBazaarComponent implements OnInit, OnDestroy {
  merchants: Merchant[] = []
  items: {[item in ItemId]?: number} = {}
  firebaseListener: any

  constructor(private firebase: FirebaseService) {
  }

  ngOnInit() {
    this.firebaseListener = this.firebase.subscribeUser(user => {
      if (user) {
        this.items = user.items
        this.refresh()
      }
    })
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  refresh() {
    const bazaarItems = Object.entries(BAZAAR)
      .filter(([_, merchant]) => !merchant.isOpen(Date.now(), this.items))
    this.merchants = bazaarItems.map(b => ({
      key: b[0],
      currency: b[1].currency,
      items: b[1].items.map(i => i.name),
      name: b[1].name
    }))
  }
}
