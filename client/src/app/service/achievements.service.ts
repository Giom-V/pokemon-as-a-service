import { ElementRef, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { getAllPokemon } from '../../../../shared/src/badge-inflate';
import { Requirements } from '../../../../shared/src/legendary-quests';
import { Globe } from '../../../../shared/src/locations-list';
import { COMMUNITY_ACHIEVEMENTS, KEY_ITEM_QUESTS, LEGENDARY_ITEM_QUESTS, Medal, ONEP_ACHIEVEMENTS, POKEDEX_QUESTS, Quest } from '../../../../shared/src/quests';
import { ACTIVE_RESEARCH } from '../../../../shared/src/research';
import { Users } from '../../../../shared/src/server-types';
import { FirebaseService } from './firebase.service';
import { LocationService } from './location.service';

@Injectable({
  providedIn: 'root'
})
export class AchievementsService {
  timer: any
  user: Users.Doc
  currentStats: Record<string, number> = {}
  toast?: ElementRef<HTMLDivElement>

  constructor(
    private firebase: FirebaseService,
    private locations: LocationService,
  ) {
    this.firebase.subscribeUser(async user => {
      if (!user) return
      if (user.settings.flagAchievementService) return // Turn off
      this.user = user
      const r = await this.getQuestArgs()
      const progress = []

      // RESEARCH
      for (const [research, steps] of Object.entries(this.user.researchCurrent)) {
        const rquest = ACTIVE_RESEARCH[research]
        if (this.currentStats[research]) {
          if (this.currentStats[research] < steps) {
            if (steps === rquest.steps) {
              progress.push(`${rquest.title}: Completed!`)
            } else {
              progress.push(`${rquest.title}: (${steps}/${rquest.steps})`)
            }
          }
        }
        this.currentStats[research] = steps
      }

      // QUESTS
      for (const lquest of KEY_ITEM_QUESTS) {
        if (this.user.hiddenItemsFound.includes(lquest.docId)) continue // Already done
        const stats = await this.getCompletedSteps(lquest, r)
        if (this.currentStats[lquest.badge]) {
          if (this.currentStats[lquest.badge] < stats.steps) {
            if (stats.completed) {
              progress.push(`${lquest.title}: Completed!`)
            } else {
              progress.push(`${lquest.title}: (${stats.steps}/${lquest.quest.hints.length})`)
            }
          }
        }
        this.currentStats[lquest.badge] = stats.steps
      }

      for (const lquest of LEGENDARY_ITEM_QUESTS) {
        if (this.user.hiddenItemsFound.includes(lquest.docId)) continue // Already done
        const stats = await this.getCompletedSteps(lquest, r)
        if (this.currentStats[lquest.badge]) {
          if (this.currentStats[lquest.badge] < stats.steps) {
            if (stats.completed) {
              progress.push(`${lquest.title}: Completed!`)
            } else {
              progress.push(`${lquest.title}: (${stats.steps}/${lquest.quest.hints.length})`)
            }
          }
        }
        this.currentStats[lquest.badge] = stats.steps
      }

      // ONEP_ACHIEVEMENTS
      for (const onep of ONEP_ACHIEVEMENTS) {
        const nextVal = onep.condition(r)
        if (this.currentStats[onep.badge]) {
          if (this.currentStats[onep.badge] < nextVal) {
            const ns = this.getCurrentStage(onep, nextVal).nextStage
            if (ns && ns.count) {
              const nsc = ns.count
              progress.push(`${onep.title}: (${nextVal}/${nsc})`)
            } /*else { // Already done with this quest. No more progress can be made.
              progress.push(`${onep.title}: (${nextVal})`)
            }*/
          }
        }
        this.currentStats[onep.badge] = nextVal
      }

      for (const medal of COMMUNITY_ACHIEVEMENTS) {
        const nextVal = medal.condition(r)
        if (this.currentStats[medal.badge]) {
          if (this.currentStats[medal.badge] < nextVal) {
            const ns =  this.getCurrentStage(medal, nextVal).nextStage
            if (ns && ns.count) {
              const nsc = ns.count
              progress.push(`${medal.title}: (${nextVal}/${nsc})`)
            } /*else {
              progress.push(`${medal.title}: (${nextVal})`)
            }*/
          }
        }
        this.currentStats[medal.badge] = nextVal
      }

      console.debug('Achievements Service', progress.length, progress)
      const msg = (() => {
        if (progress.length === 1) {
          return `Progress! ${progress[0]}`
        } else if (progress.length > 1) {
          return `Progress! ${progress[0]} + ${progress.length - 1} more!`
        }
        return ''
      })()
      if (progress.length) {
        this.toast.nativeElement.innerText = msg
        this.toast.nativeElement.classList.add('show')
        clearTimeout(this.timer) // Cancel previous hides
        this.timer = setTimeout(() => {
          this.toast.nativeElement.classList.remove('show')
        }, 5000)
      }
    })
  }

  private getCurrentStage(medal: Medal, counter: number) {
    const {stage, i} = (() => {
      let stage = medal.hints[0];
      let i = 0
      for (i = 0; i < medal.hints.length; i++) {
        const hint = medal.hints[i]
        if (counter < hint.count) {
          break
        }
        stage = hint
      }
      return {stage, i}
    })()
    return {
      currentStage: stage,
      nextStage: medal.hints[i],
    }
  }

  // Copied from quest-medal
  private async getQuestArgs() {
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
      friendSafari: this.user.friendSafari,
      itemsCrafted: this.user.itemsCrafted ?? 0,
      voyagesCompleted: this.user.voyagesCompleted ?? 0,
    }
    return questArgs
  }

  // Modified from quest-medal
  private async getCompletedSteps(quest: Quest, r: Requirements) {
    const res = {
      completed: true,
      steps: 0,
    }
    if (!quest.quest) return res
    quest.quest.hints.forEach(hint => {
      if (!res.completed) return
      if (hint.completed(r)) {
        res.steps++
      } else {
        res.completed = false
      }
    })
    return res
  }

  attach(toast: ElementRef<HTMLDivElement>) {
    this.toast = toast
  }
}
