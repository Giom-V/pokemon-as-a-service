import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { Users } from '../../../../../shared/src/server-types';

type Timeable = 'battle' | 'daycare' | 'privateDaycare' | 'research'

@Component({
  selector: 'button-timers',
  templateUrl: './button-timers.component.html',
  styleUrls: ['./button-timers.component.css']
})
export class ButtonTimersComponent implements OnInit {
  @ViewChild('dialog') dialog: ElementRef
  notify: boolean = false
  user?: Users.Doc
  notifications: Record<Timeable, boolean> = {
    battle: false, daycare: false, privateDaycare: false, research: false,
  }
  releaser?: any

  get timeUntil(): Record<Timeable, number> {
    return {
      battle: this.toUntil(60, this.user?.lastBattleStadiumDate, 'battle'),
      daycare: this.toUntil(60, this.user?.lastDayCareDate, 'daycare'),
      privateDaycare: this.toUntil(60, this.user?.lastDayCareDate, 'privateDaycare'),
      research: this.toUntil(60, this.user?.researchLastClaim, 'research'),
      // release: this.toUntil(60, this.releaser?.releasedTime)
    }
  }

  constructor(private firebase: FirebaseService) {}

  ngOnInit(): void {
    this.firebase.subscribeUser(user => {
      this.user = user
    })
    this.firebase.subscribeAuth().subscribe(user => {
      if (!user) return
      // this.firebase.dbListen(['users', user.user.uid, 'adventureLog', 'released'], (doc => {
      //   this.releaser = doc.data()
      // }))
    })
  }

  toMinutes(ms: number) {
    return Math.ceil(ms / 1000 / 60)
  }
  
  toUntil(num: number, field: number, key: Timeable) {
    const now = Date.now()
    const until = num - this.toMinutes(now - field || 0)
    if (until <= 0) {
      if (this.notify && !this.notifications[key]) {
        new Notification(`You can now use the ${key}.`, {
          timestamp: Date.now(),
          icon: '/images/null.png',
          tag: 'timer',
        })
      }
      this.notifications[key] = true
    } else {
      this.notifications[key] = false
    }
    return Math.max(until, 0)
  }

  show() {
    this.dialog.nativeElement.showModal()
  }

  close() {
    this.dialog.nativeElement.close()
  }
}
