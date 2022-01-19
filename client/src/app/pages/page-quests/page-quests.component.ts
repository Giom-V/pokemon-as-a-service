import { Component, OnInit } from '@angular/core';
import * as Q from '../../../../../shared/src/quests'
import * as Pkmn from '../../../../../shared/src/pokemon'
import { FirebaseService } from 'src/app/service/firebase.service';
import { quest } from '../../../../../shared/src/sprites';

interface DowsingBadge {
  src: string
  id: string
  key: boolean
}

@Component({
  selector: 'app-page-quests',
  templateUrl: './page-quests.component.html',
  styleUrls: ['./page-quests.component.css']
})
export class PageQuestsComponent implements OnInit {
  dowsingQuests?: DowsingBadge[]
  missingDowsing: number = 0
  keyItemQuests: Q.Quest[] = Q.KEY_ITEM_QUESTS
  dittoQuests: Q.Quest[]
  pokedexQuests: Q.Quest[] = Q.POKEDEX_QUESTS
  legendaryQuests: Q.Quest[] = Q.LEGENDARY_ITEM_QUESTS
  globalQuests: Q.GlobalQuest[] = Q.GLOBAL_QUESTS
  onepAchievements: Q.Medal[] = Q.ONEP_ACHIEVEMENTS
  communityAchievements: Q.Medal[] = Q.COMMUNITY_ACHIEVEMENTS

  constructor(
    private firebase: FirebaseService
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
  }

  async loadDowsingItems() {
    const res = await this.firebase.exec('user_dowsing')
    const items = res.data.data
      .filter((item: { badge: null; }) => item.badge !== null)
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
}
