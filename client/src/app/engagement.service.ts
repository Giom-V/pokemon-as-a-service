import { Injectable } from '@angular/core';
import { isBerryHarvestable, parsePlot } from '../../../shared/src/farming';
import { OVALCHARM } from '../../../shared/src/quests';
import { Users, BerryPlot } from '../../../shared/src/server-types';
import { FirebaseService } from './service/firebase.service';

export type Timeable = 'battle' | 'daycare' | 'privateDaycare' | 'research' | 'release' | 'raid'

@Injectable({
  providedIn: 'root'
})
export class EngagementService {
  user?: Users.Doc
  hasEggCharm: boolean = false
  releaser?: any

  constructor(private firebase: FirebaseService) {
    this.firebase.subscribeUser(user => {
      if (user) {
        this.user = user
        this.hasEggCharm = user.hiddenItemsFound.includes(OVALCHARM)
      }
    })
    this.firebase.subscribeAuth().subscribe(user => {
      if (!user || !user.user) return
      this.firebase.dbListen(['users', user.user.uid, 'adventureLog', 'released'], (doc => {
        this.releaser = doc.data()
      }))
    })
  }

  get timeUntil(): Record<Timeable, number> {
    const privateDaycareTime = this.hasEggCharm ? 30 : 60
    return {
      battle: this.toUntil(60, this.user?.lastBattleStadiumDate, 'battle'),
      daycare: this.toUntil(60, this.user?.lastDayCareDate, 'daycare'),
      privateDaycare: this.toUntil(privateDaycareTime, this.user?.lastDayCareDate, 'privateDaycare'),
      research: this.toUntil(60, this.user?.researchLastClaim, 'research'),
      release: this.toUntil(60, this.releaser?.releasedTime, 'release'),
      raid: this.toUntil(30, this.user?.lastRaidDate, 'raid'),
    }
  }

  get eggsToHatch(): number {
    if (!this.user) return 0
    return this.user.eggs.filter(egg => {
      // Don't support `egg.laid`
      if (egg.hatch) {
        return Math.floor((Date.now()/1000)) > egg.hatch
      }
      return false
    }).length
  }

  get berriesToPlot(): number {
    if (!this.user) return 0
    return this.user.berryPlanted?.filter(bp => {
      const parsedPlot = parsePlot(bp as BerryPlot)
      if (!parsedPlot) return false
      if (!parsedPlot.item) return false
      if (isBerryHarvestable(parsedPlot.item, parsedPlot.harvest, parsedPlot.fertilizer)) {
        return true
      }
      return false
    }).length
  }

  toMinutes(ms: number) {
    return Math.floor(ms / 1000 / 60)
  }
  
  toUntil(num: number, field: number, key: Timeable) {
    const now = Date.now()
    const until = num - this.toMinutes(now - field || 0)
    return Math.max(until, 0)
  }

  get isNextUi() {
    return [
      'localhost:4200',
      'next-pokemon-of-the-week.web.app',
      'next-pokemon-of-the-week.firebaseapp.com',
    ].includes(window.location.host)
  }
}
