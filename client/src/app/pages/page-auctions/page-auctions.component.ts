import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { ITEMS, ItemId } from '../../../../../shared/src/items-list';
import { DialogItemsComponent } from 'src/app/dialogs/picker-items/picker-items.component';
import { FirebaseService } from 'src/app/service/firebase.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Users, F, PublicAuction } from '../../../../../shared/src/server-types';

@Component({
  selector: 'page-auctions',
  templateUrl: './page-auctions.component.html',
  styleUrl: './page-auctions.component.css'
})
export class PageAuctionsComponent implements AfterViewInit, OnInit {
  @ViewChild('items') items?: DialogItemsComponent

  bidQuantity = 0
  bidStart = 1
  bidItem?: ItemId
  user?: Users.Doc
  loadedAuctions = false
  listings: [string, any][]

  exec = {
    createBid: false,
    loadAuctions: false,
    placeBid: false,
  }

  get bidMessage() {
    if (this.disableBidReady) {
      return this.disableBidReady
    }
    const sell = ITEMS[this.bidItem].sell ?? 0
    if (this.bidStart < this.bidQuantity * sell) {
      return `You will be charged a fee to post this listing`
    }
    return `Ready to auction ${this.bidQuantity} ${ITEMS[this.bidItem].label}`
  }

  get disableBidReady() {
    if (!this.bidItem) {
      return ' '
    }
    if (this.bidQuantity < 1) {
      return 'You must have one or more items'
    }
    if (this.bidStart < 1) {
      return 'Your starting bid must be at least 1'
    }
    if (ITEMS[this.bidItem].category === 'key') {
      return 'You cannot auction a key item'
    }
    return false
  }

  constructor(
    readonly firebase: FirebaseService,
    private snackbar: MatSnackBar,
  ) {}

  ngOnInit() {
    this.firebase.subscribeUser(user => {
      this.user = user
    })
  }

  ngAfterViewInit() {
    this.items!.events.subscribe(ev => {
      console.log(this.items!._selection)
      if (ev == 'CLOSE') {
        if (this.items!._selection.length) {
          this.bidItem = this.items!._selection[0].item
        } else {
          this.bidItem = undefined
        }
      }
    })
  }

  openItems() {
    this.items!.open()
  }

  endsIn(end: number) {
    const duration = end - Date.now()
    const hours = Math.floor(duration / 1000 / 60 / 60)
    const minutes = Math.floor(duration / 1000 / 60) % (60)
    const seconds = Math.floor(duration / 1000) % (60)
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  isActive(end: number) {
    return end > Date.now()
  }

  createBid() {
    this.exec.createBid = true
    window.requestAnimationFrame(async () => {
      try {
        const res = await this.firebase.exec<F.AuctionCreate.Req, F.AuctionCreate.Res>('auction_create', {
          item: this.bidItem,
          startingBid: this.bidStart,
          count: this.bidQuantity,
        })
        this.snackbar.open('Your auction listing has been created!', '', {duration: 5000})
      } catch (e) {
        this.snackbar.open(e.message, '', {duration: 5000})
      } finally {
        this.exec.createBid = false
        this.bidQuantity = 0
      }
    })
  }

  loadAuctions() {
    this.exec.loadAuctions = true
    window.requestAnimationFrame(async () => {
      try {
        const listings = await this.firebase.dbGet(['auctions', '_public'])
        console.log(listings)
        this.loadedAuctions = true
        this.listings = Object.entries(listings)
        for (const l of this.listings) {
          l[1].label = `${ITEMS[l[1].item].label} ×${l[1].count}`
        }
      } catch (e) {
        this.snackbar.open(e.message, '', {duration: 5000})
      } finally {
        this.exec.loadAuctions = false
      }
    })
  }

  placeBid(auctionId: string, newBid: number) {
    this.exec.placeBid = true
    window.requestAnimationFrame(async () => {
      try {
        const res = await this.firebase.exec<F.AuctionBid.Req, F.AuctionBid.Res>('auction_bid', {
          auctionId,
          newBid,
        })
        this.snackbar.open('The current bid was risen!', '', {duration: 5000})
        this.listings.find(x => x[0] === auctionId)[1].currentBid = res.data.currentBid
      } catch (e) {
        this.snackbar.open(e.message, '', {duration: 5000})
      } finally {
        this.exec.placeBid = false
      }
    })
  }
}
