import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { ObjectEntries } from '../../../../../shared/src/object-entries';
import { Users } from '../../../../../shared/src/server-types';
import { Event, Events } from '../../../../../shared/src/events';
import { Badge } from '../../../../../shared/src/badge3';
import { NgLocalization } from '@angular/common';
import { ITEMS } from '../../../../../shared/src/items-list';

@Component({
  selector: 'button-events',
  templateUrl: './button-events.component.html',
  styleUrls: ['./button-events.component.css']
})
export class ButtonEventsComponent implements OnInit {
  @ViewChild('list') list?: ElementRef
  @ViewChild('details') details?: ElementRef
  user?: Users.Doc
  selected?: Event

  get activeEvents() {
    return ObjectEntries(Events)
      .filter(([_, value]) => {
        return value.isActive(this.user)
      })
      .map(([key, value]) => {
        return {
          ...value, key
        }
      })
  }

  get activeEventsSize() {
    return this.activeEvents.length
  }

  get hideBadge() {
    return this.activeEventsSize === 0
  }

  get eventSpawns() {
    if (!this.selected) return ''
    return this.selected.frequentSpecies
      .map(x => new Badge(x).toLabel())
      .join(', ')
  }

  get itemSpawns() {
    if (!this.selected) return ''
    return this.selected.encounterHoldItems
      .map(x => ITEMS[x].label)
      .join(', ')
  }

  constructor(private firebase: FirebaseService) { }

  ngOnInit(): void {
    this.firebase.subscribeUser(user => {
      this.user = user
    })
  }

  show() {
    this.list.nativeElement.showModal()
  }

  closeList() {
    this.list.nativeElement.close()
  }

  showDetails(e: string) { /* TODO Use EventId */
    this.selected = Events[e]
    this.details.nativeElement.showModal()
  }

  closeDetails() {
    this.details.nativeElement.close()
  }
}
