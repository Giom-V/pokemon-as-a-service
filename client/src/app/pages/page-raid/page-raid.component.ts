import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FirebaseService } from 'src/app/service/firebase.service';
import { Badge } from '../../../../../shared/src/badge3';
import { BadgeId, PokemonId } from '../../../../../shared/src/pokemon/types';
import * as RB from '../../../../../shared/src/raid-bosses'
import * as Sprite from '../../../../../shared/src/sprites'
import * as Pkmn from '../../../../../shared/src/pokemon'
import { ObjectEntries } from '../../../../../shared/src/object-entries';
import { ITEMS } from '../../../../../shared/src/items-list';
import { BATTLE_TIERS } from '../../../../../shared/src/battle-tiers';
import { DialogItemsComponent } from 'src/app/dialogs/picker-items/picker-items.component';
import { PokemonDialogComponent } from 'src/app/dialogs/pokemon-dialog/pokemon-dialog.component';
import { Users } from '../../../../../shared/src/server-types';
import { ItemId } from '../../../../../shared/src/type-item';

const raidBattleSettings = [{
  cost: 0, wishes: 0,
}, {
  cost: 1, wishes: 1
}, {
  cost: 1, wishes: 2
}, {
  cost: 2, wishes: 3
}, {
  cost: 2, wishes: 4
}, {
  cost: 3, wishes: 5
},  {
  cost: 3, wishes: 5
}, {
  cost: 2, wishes: 2,
}, {
  cost: 2, wishes: 2
}]

interface Raid {
  state: number
  result: number
  log: string
  prizes: (ItemId | string)[]
}

interface ListedRaid {
  rating: number
  title: string
  boss: BadgeId
  id: string
  reason?: string
  players: number
  playerMax: number
}

interface Participant {
  key: string
  ldap?: string
  tank?: boolean
  ready: boolean
  species: PokemonId
  speciesImg: string
  item?: ItemId
  itemImg?: string
  hp?: number
  mine?: boolean
}

@Component({
  selector: 'app-page-raid',
  templateUrl: './page-raid.component.html',
  styleUrls: ['./page-raid.component.css']
})
export class PageRaidComponent implements OnInit {
  @ViewChild('bosses') bosses: ElementRef
  @ViewChild('items') items?: DialogItemsComponent
  @ViewChild('pokemon') pokemon?: PokemonDialogComponent
  raidFull = false
  raidBadId = false
  raid?: Raid
  user?: Users.Doc

  myRaids: ListedRaid[] = []
  joinedRaids: ListedRaid[] = []
  publicRaids: ListedRaid[] = []

  passPrice?: number
  passCount?: number
  passDebt?: number
  wishingpiece?: number
  needToBuyRaidPass = false

  boss?: BadgeId
  bossHp?: number
  host?: string
  bossSprite?: string
  expireDate?: string
  expireDateIso?: string
  types?: string
  rating?: number
  stars?: string
  locationKey?: string
  location?: string
  weather?: string
  playerArray?: Participant[]
  notInRaid = true
  hosting = false
  needClaim = false
  raidPlayers?:number
  raidMax?: number

  RB = RB
  bossList = (arr) => {
    return arr.map(x => x.species)
      .map(badgeId => Badge.fromLegacy(badgeId).toLabel())
      .join(', ')
  }

  get raidId() {
    if (!window.location.search) return undefined
    return window.location.search.substring(1,
      window.location.search.length - 1)
  }

  get lastRaidDate() {
    if (!this.user) return -1
    return this.user.lastRaidDate
  }

  constructor(
    private firebase: FirebaseService,
    private snackbar: MatSnackBar,
  ) { }

  ngOnInit(): void {
    this.firebase.dbListen(['raids', this.raidId], (doc => {
      if (!doc.exists()) {
        this.raidBadId = true
        return
      }
      const uid = this.firebase.getUid()
      const data = doc.data()
      this.raid = data as Raid
      this.boss = data.boss
      this.host = (() => {
        if (!data.players) {
          return undefined
        }
        if (!data.host) {
          return undefined
        }
        if (!data.players[data.host]) {
          return undefined
        }
        return data.players[data.host].ldap
      })()
      this.bossSprite = Sprite.pkmn(this.boss)
      const expirationDate = new Date(data.timestamp.toMillis() + 1000 * 60 * 60 * 24 * 3.25)
      this.expireDate = `${expirationDate.toLocaleString()} local time`
      this.expireDateIso = expirationDate.toISOString()
      if (data.state === 0 || data.state === 2 || data.state === 4) {
        const p = Pkmn.get(this.boss)
        this.types = `${p.type1} ${p.type2 ? ` / ${p.type2}` : ''}`
        this.rating = data.rating
        this.stars = '☆'.repeat(this.rating)

        this.locationKey = data.location
        this.location = data.locationLabel
        this.weather = data.locationWeather || 'Sunny'
        this.playerArray = ObjectEntries(data.players).map(([key, player]) => ({
          ...player,
          key,
          speciesImg: Sprite.pkmn(player.species),
          itemImg: Sprite.item(player.item),
        }))
        this.notInRaid = !data.players[uid]
        this.hosting = uid === data.host
        this.handlePasses()

        // Enforce species clause
        if (data.rating === 7) {
          // Enforce Tiny clause
          setTimeout(() => {
            // this.pokemon.match(BATTLE_TIERS['Tiny Cup'].eligible[0])
          }, 500)
        }

        // Check room capacity
        this.raidFull = false
        const capacity = [0, 4, 8, 12, 16, 20, 24, 4, 4][data.rating]
        if (!data.players[uid] &&
          data.host !== uid &&
          Object.values(data.players).length > capacity - 1) {
            this.raidFull = true
        }
        this.raidPlayers = Object.values(data.players).length
        this.raidMax = capacity
      } else if (data.state === 1) {
        setTimeout(() => {
          // this.$.results.querySelectorAll('hp-bar.secret').forEach(el => {
          //   el.classList.remove('secret')
          // })
        }, 3000)
        if (!data.log) {
          return // Exit listener now, wait for next cycle
        }
        this.bossHp = data.matchState.opponentHps[0]
        const players = [
          ...Object.keys(data.players).sort()
            .filter(key => data.players[key].tank),
          ...Object.keys(data.players).sort()
            .filter(key => !data.players[key].tank),
        ]
        this.playerArray = players.map((_, i) => ({
          key: players[i],
          ...data.players[players[i]],
          speciesImg: Sprite.pkmn(data.players[players[i]].species),
          hp: data.matchState.playerHps[i],
          mine: players[i] === uid,
        }))

        if (data.prizes) {
          if (data.prizes.includes('Prize allocation failed')) {
            this.needClaim = true
          }
        }
      } else if (data.state === 2) {
        console.warn('Raid already in progress')
      } else if (data.state === 3) {
        console.warn('Raid has expired')
      }
    }))

    this.firebase.subscribeUser().subscribe(user => {
      this.user = user
    })
  }

  openBosses() {
    this.bosses.nativeElement.showModal()
  }

  closeBosses() {
    this.bosses.nativeElement.close()
  }

  reset() {
    this.raid = undefined
  }

  clearAll() {
    this.snackbar.open('TODO', '', {duration: 5000})
  }

  clear(raidId: string) {
    this.snackbar.open('TODO', '', {duration: 5000})
  }

  tank(playerId: string) {
    this.snackbar.open('TODO', '', {duration: 5000})
  }

  raidWish() {
    this.snackbar.open('TODO', '', {duration: 5000})
  }

  raidJoin() {
    this.snackbar.open('TODO', '', {duration: 5000})
  }

  buyRaidPass() {
    this.snackbar.open('TODO', '', {duration: 5000})
  }

  raidStart() {
    this.snackbar.open('TODO', '', {duration: 5000})
  }

  raidPublish() {
    this.snackbar.open('TODO', '', {duration: 5000})
  }

  handlePasses() {
    if (!this.items) return
    this.passPrice = raidBattleSettings[this.rating].cost
    this.passCount = ('raidpass' in this.user.items) ? this.user.items['raidpass'] : 5
    this.passDebt = this.passPrice - this.passCount
    this.wishingpiece = this.user.items['wishingpiece'] || 0
    this.needToBuyRaidPass = this.passPrice > this.passCount
  }

  async claimPrizes() {
    try {
      await this.firebase.exec('raid_claim', {
        raidId: this.raidId
      })
    } catch (e: any) {
      this.snackbar.open(e.message, '', {duration: 5000})
    }
  }

  openItems() {
    this.items!.open()
    this.items!.filter('battle')
  }
}
