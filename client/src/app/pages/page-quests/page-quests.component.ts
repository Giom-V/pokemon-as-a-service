import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import * as Q from '../../../../../shared/src/quests'
import * as Pkmn from '../../../../../shared/src/pokemon'
import { FirebaseService } from 'src/app/service/firebase.service';
import { quest } from '../../../../../shared/src/sprites';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Globe, WeatherType } from '../../../../../shared/src/locations-list';
import { LocationService } from 'src/app/service/location.service';
import { ObjectEntries } from '../../../../../shared/src/object-entries';
import { F } from '../../../../../shared/src/server-types';

interface DowsingBadge {
  src: string
  id: string
  key: boolean
}

interface NovelLocation {
  forecast: WeatherType
  label: string
}

@Component({
  selector: 'app-page-quests',
  templateUrl: './page-quests.component.html',
  styleUrls: ['./page-quests.component.css']
})
export class PageQuestsComponent implements OnInit, OnDestroy {
  @ViewChild('tutorial') tutorial?: ElementRef
  dowsingQuests?: DowsingBadge[]
  missingDowsing: number = 0
  keyItemQuests: Q.Quest[] = Q.KEY_ITEM_QUESTS
  dittoQuests: Q.Quest[]
  pokedexQuests: Q.Quest[] = Q.POKEDEX_QUESTS
  legendaryQuests: Q.Quest[] = Q.LEGENDARY_ITEM_QUESTS
  globalQuests: Q.GlobalQuest[] = Q.GLOBAL_QUESTS
  onepAchievements: Q.Medal[] = Q.ONEP_ACHIEVEMENTS
  communityAchievements: Q.Medal[] = Q.COMMUNITY_ACHIEVEMENTS
  researchCompleted: number = -1
  research: [string, number][] = []
  novelLocation?: NovelLocation
  /** Locale-Formatted number */
  globalQuestDonations: string = '-1'
  exec = {
    researchGet: false
  }
  firebaseListener: any

  get researchLevel() {
    return Math.ceil(this.researchCompleted/30)
  }

  constructor(
    private firebase: FirebaseService,
    private snackbar: MatSnackBar,
    private locations: LocationService,
  ) {
    this.dittoQuests = []
    for (const [docId, title] of Object.entries(Q.DITTOS)) {
      const badge = Object.entries(Pkmn.datastore)
        .filter(([_, species]) => species.species === title)[0][0]
      const quest = {
        docId,
        badge: `${badge}-ditto`,
        title: `Capture ${title} Ditto`,
        hint: [`There is a ${title} that does not look like the others.`]
      }
      this.dittoQuests.push(quest)
    }
  }

  ngOnInit(): void {
    this.loadDowsingItems()
    this.firebaseListener = this.firebase.subscribeUser(user => {
      if (user) {
        this.research = ObjectEntries(user.researchCurrent) as [string, number][]
        this.researchCompleted = user.researchCompleted
      }
    })
    this.fetchNovelLocation()
    this.fetchGlobalQuestDonations()
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  async loadDowsingItems() {
    const res = await this.firebase.exec<F.UserDowsing.Req, F.UserDowsing.Res>('user_dowsing')
    const items = res.data.data
      .filter((item) => item.badge !== null)
      .sort((itemA: { badge: string; }, itemB: { badge: any; }) => {
        return itemA.badge.localeCompare(itemB.badge)
      })
    this.dowsingQuests = items.map((item: any) => ({
      id: item.id,
      src: quest(item.badge),
      key: item.keyItem
    }))
    this.missingDowsing = res.data.totalItemsCount - res.data.data.length
  }

  async researchGet() {
    this.exec.researchGet = true
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec<F.ResearchGet.Req, F.ResearchGet.Res>('research_get')
        this.snackbar.open('Here are five tasks. Thanks for helping!', '',
          {duration: 3000})
      } catch (e: any) {
        this.snackbar.open(e.message, '', {duration: 5000})
      } finally {
        this.exec.researchGet = false
      }
    })
  }

  async fetchNovelLocation() {
    const forecasts = await this.locations.getAllForecasts()
    const interestingLocations = Object.entries(forecasts)
      .map(([locId, locData]) => ({...locData, label: Globe[locId].label}))
      .filter(location => location.forecast !== 'Sunny')
    if (interestingLocations.length) {
      const index = Math.floor(interestingLocations.length * Math.random())
      this.novelLocation = {
        forecast: interestingLocations[index].forecast,
        label: interestingLocations[index].label,
      }
    }
  }

  async fetchGlobalQuestDonations() {
    try {
      const global = await this.firebase.dbGet(['test', 'global'])
      const quest = Q.GLOBAL_QUESTS[0].dbKey
      const current = global[quest]
      this.globalQuestDonations = current.toLocaleString()
    } catch (e) {
      console.error('Cannot fetch Global Quest data', e)
    }
  }

  tutorialOpen() {
    this.tutorial!.nativeElement.showModal()
  }

  tutorialClose() {
    this.tutorial!.nativeElement.close()
  }
}
