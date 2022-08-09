import { ElementRef } from '@angular/core';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { getAllPokemon } from '../../../../../shared/src/badge-inflate';
import { Requirements } from '../../../../../shared/src/legendary-quests';
import { Globe } from '../../../../../shared/src/locations-list';
import { GlobalQuest, Medal, PokedexQuest, Quest } from '../../../../../shared/src/quests';
import { quest } from '../../../../../shared/src/sprites';
import { Users } from '../../../../../shared/src/server-types'
import { LocationId } from '../../../../../shared/src/type-location';
import { LocationService } from 'src/app/service/location.service';

interface SubMedal {
  description: string
  count: number
  sprite: string
}

interface SubLQuest {
  completedHints: string[]
  uncompletedHint?: string
  completed: boolean
}

@Component({
  selector: 'quest-medal',
  templateUrl: './quest-medal.component.html',
  styleUrls: ['./quest-medal.component.css']
})
export class QuestMedalComponent implements OnInit {
  @Input('medal') medal?: Medal
  @Input('quest') quest?: Quest | PokedexQuest | GlobalQuest
  @ViewChild('dialog') dialog?: ElementRef
  classList: string = ''
  src?: string
  stage?: SubMedal
  medalStage?: number
  counter?: number
  nextStage?: SubMedal
  gated: boolean = false

  subquest?: SubLQuest

  private user?: Users.Doc

  constructor(
    private firebase: FirebaseService,
    private locations: LocationService,
  ) {}

  ngOnInit(): void {
    this.firebase.subscribeUser(user => {
      if (user) {
        this.user = user
        if (this.medal) {
          this.updateCurrentStage()
        } else {
          this.updateQuest()
        }
      }
    })
  }

  open() {
    if (this.medal) {
      this.updateCurrentStage()
    } else {
      this.updateQuest()
    }
    this.dialog!.nativeElement.showModal()
  }

  close() {
    this.dialog!.nativeElement.close()
  }

  async getQuestArgs() {
    // const {lastPokeball} = this.user
    // const userJoin = (() => {
    //   if (lastPokeball['toMillis']) {
    //     return lastPokeball['toMillis']()
    //   }
    //   console.info(`lastPokeball not a timestamp: ${lastPokeball}`)
    //   return lastPokeball
    // })()
    let location = {...Globe[this.user.location]}
    const loc = await this.locations.getLocation(this.user.location)
    location = {...location, ...loc}

    const questArgs: Requirements = {
      battleStadiumRecord: this.user.battleStadiumRecord,
      currentBadges: getAllPokemon(this.user!),
      pokemon: this.user!.pokemon,
      hiddenItemsFound: this.user!.hiddenItemsFound,
      id: this.firebase.getUid(),
      items: this.user!.items,
      location,
      raidRecord: this.user.raidRecord,
      researchCompleted: this.user.researchCompleted,
      userJoinedDate: 0, // FIXME
      berryGrown: this.user.berryGrown,
      totalTrades: (this.user.trainersTraded ?? 0) + (this.user.gtsTraded ?? 0),
      pokedex: this.user.pokedex!,
      eggsLaid: this.user.eggsLaid,
      moveTutors: this.user.moveTutors,
      friendSafari: this.user.friendSafari ?? '',
      itemsCrafted: this.user.itemsCrafted ?? 0,
      voyagesCompleted: this.user.voyagesCompleted ?? 0,
    }
    return questArgs
  }

  async updateCurrentStage() {
    const args = await this.getQuestArgs()
    const counter = this.medal!.condition(args)
    const {medal, i} = (() => {
      let medal = this.medal!.hints[0];
      let i = 0
      for (i = 0; i < this.medal!.hints.length; i++) {
        const hint = this.medal!.hints[i]
        if (counter < hint.count) {
          break
        }
        medal = hint
      }
      return {medal, i}
    })()
    this.stage = medal
    this.counter = counter
    if (this.medal.hints.length > 1) {
      // Add this number to differentiate with increasing levels
      this.medalStage = i
    }
    this.nextStage = this.medal!.hints[i]
    this.src = quest(this.stage.sprite)
    if (counter < this.medal!.hints[0].count) {
      this.classList = 'unfound'
    }
  }

  async updateQuest() {
    this.classList = ''
    this.src = quest(this.quest!.badge)
    if (this.quest!.gate) {
      if (!this.user?.hiddenItemsFound.includes(this!.quest!.gate)) {
        this.gated = true
      }
    }
    if (this.quest!.quest) {
      let endOf = false
      const questArgs = await this.getQuestArgs()
      this.subquest = {
        completed: true,
        completedHints: [],
      }
      this.quest!.quest.hints.forEach(hint => {
        if (!this.subquest?.completed) return
        if (hint.completed(questArgs)) {
          this.subquest?.completedHints.push(hint.msg)
        } else {
          this.subquest.completed = false
          this.subquest.uncompletedHint = hint.msg
        }
      })
    }
    if ('boss' in this.quest!) {
      if (this.quest.docId !== 'available') {
        this.classList = 'unfound'
      }
    } else {
      if (!this.user!.hiddenItemsFound.includes(this.quest!.docId)) {
        this.classList = 'unfound'
      }
    }
  }
}
