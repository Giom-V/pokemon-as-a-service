import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Badge } from '../../../../../shared/src/badge3';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { FirebaseService } from 'src/app/service/firebase.service';
import { LocationService } from 'src/app/service/location.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Users, F } from '../../../../../shared/src/server-types';
import { Globe } from '../../../../../shared/src/locations-list';
import { DialogItemsComponent } from 'src/app/dialogs/picker-items/picker-items.component';
import { PokemonDialogComponent } from 'src/app/dialogs/pokemon-dialog/pokemon-dialog.component';
import { BattlePlayersComponent } from 'src/app/ui/battle-players/battle-players.component';
import { PwtTrainer, PwtDialog, PwtTrainerClass, PwtSelections } from '../../../../../shared/src/pwt';
import { ITEMS } from '../../../../../shared/src/items-list';
import { BadgeId } from '../../../../../shared/src/pokemon/types';
import { TradingCardRegistry, PwtBattles } from '../../../../../shared/src/pwt';

const STATE_INIT = 0
const STATE_PREMATCH = 1
const STATE_POSTMATCH = 2

interface BattleCategory {
  key: string
  label: string
}

interface BattleResult {
  match: {
    result: number
    msg: string[]
    playerHps: number[]
    opponentHps: number[]
  }
  species?: PokemonId[]
  opponent?: PokemonId[]
  record: string
  prize?: F.BattlePwt.Prize
  prizeLabel?: string
}

interface AppTradingCard {
  name: string
  subtitle: string
  body: string
  color: 'gold' | 'silver'
  // 285x392px
  image: string
}

@Component({
  selector: 'app-page-pwt',
  templateUrl: './page-pwt.component.html',
  styleUrl: './page-pwt.component.css'
})
export class PagePwtComponent implements OnInit, OnDestroy {
  @ViewChild('items') items?: DialogItemsComponent
  @ViewChild('pokemon') pokemon?: PokemonDialogComponent
  @ViewChild('battleui') battleUi?: BattlePlayersComponent
  state = STATE_INIT
  opponent = {
    sprite: '/images/sprites/pokemon/potw-006.png',
    quote: 'I am a charizard. roar.'
  }
  validCategories: BattleCategory[] = [{
    key: 'GYM_LEADER',
    label: 'Gym Leader',
  }, {
    key: 'ELITE_FOUR',
    label: 'Elite Four',
  }, {
    key: 'RIVAL',
    label: 'Rival',
  }, {
    key: 'RISING_TRAINER',
    label: 'Rising Trainer',
  }, {
    key: 'ACE_TRAINER',
    label: 'Ace Trainer',
  }, {
    key: 'HERO',
    label: 'Hero',
  }, {
    key: 'KANTO',
    label: 'From Kanto',
  }, {
    key: 'JOHTO',
    label: 'From Johto',
  }, {
    key: 'HOENN',
    label: 'From Hoenn',
  }, {
    key: 'SINNOH',
    label: 'From Sinnoh',
  }, {
    key: 'UNOVA',
    label: 'From Unova',
  }, {
    key: 'KALOS',
    label: 'From Kalos',
  }, {
    key: 'ALOLA',
    label: 'From Alola',
  }, {
    key: 'GALAR',
    label: 'From Galar',
  }, {
    key: 'HISUI',
    label: 'From Hisui',
  }, {
    key: 'PALDEA',
    label: 'From Paldea',
  }, {
    key: 'LUMIOSE',
    label: 'From Lumiose City',
  }, {
    key: 'VILLAIN',
    label: 'Villain',
  }, {
    key: 'ELITE_VILLAIN',
    label: 'The Boss',
  }]
  exec = {
    initiateBattle: false,
    battle: false,
  }
  battleResult?: BattleResult
  shadowDebug = (() => {
    const b = Badge.fromLegacy('potw-006')
    b.ribbons = ['💔']
    return b.toString() as PokemonId
  })()
  user?: Users.Doc
  locationsLabel?: string = 'Placeholder'
  locationsForecast?: string = 'Weather'
  firebaseListener: any
  battleStadiumId?: string
  dialogs?: PwtDialog
  pwt?: PwtTrainer
  cards: AppTradingCard[] = []
  cheatMode = false
  cardProgress = false
  cardSetProgress: [string, number, number][] = []
  hasGoldCard = false
  showOpponentPokemon = false
  opponentPokemon: PokemonId[] = []

  get battleInfo() {
    if (!this.pokemon) return ''
    const out: string[] = []
    this.pokemon._selection.forEach((p, i) => {
      let res = new Badge(p.species).toLabel()!
      if (this.items?._selection[i]) {
        res += ` holding ${ITEMS[this.items!._selection[i].item].label}`
      }
      out.push(res)
    })
    return out
  }

  constructor(
      private firebase: FirebaseService,
      private location: LocationService,
      private snackbar: MatSnackBar
    ) { }

  ngOnInit(): void {
    this.firebaseListener = this.firebase.subscribeUser(async user => {
      if (user) {
        const userLoc = user.location
        this.locationsLabel = Globe[userLoc].label
        const forecast = await this.location.getForecast(userLoc)
        this.locationsForecast = forecast
        this.user = user

        this.cards = []
        for (const key of Object.keys(TradingCardRegistry)) {
          if (user.hiddenItemsFound.includes(key) || this.cheatMode) {
            const v = TradingCardRegistry[key]
            this.cards.push(v)
          }
        }
        // this.cards.push(TradingCardRegistry['PKGR_BROCK'])
        // this.cards.push(TradingCardRegistry['PKGR_BROCK_GOLD'])
      }
    })
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  initiateBattle(key: string) {
    this.exec.initiateBattle = true
    this.hasGoldCard = false; // Reset on new battle
    this.showOpponentPokemon = false; // Reset on new battle
    this.opponentPokemon = []; // Reset on new battle
    window.requestAnimationFrame(async () => {
      try {
        const res = await this.firebase.exec<F.BattlePwt.Req, F.BattlePwt.Res>('battle_pwt', {
          category: key as PwtTrainerClass,
        })
        console.log('pwt res', res.data)
        this.battleStadiumId = res.data.battleStadiumDoc
        this.dialogs = res.data.dialogs
        this.pwt = res.data.pwt
        this.state = STATE_PREMATCH
        this.opponent.quote = res.data.dialogs.intro
        this.opponent.sprite = `/images/sprites/trainers/${res.data.pwt}.png`

        if (this.pwt && this.user) {
          const goldCardId = Object.keys(TradingCardRegistry).find(id =>
            id.endsWith('_GOLD') && TradingCardRegistry[id].name === this.pwt
          );
          if (goldCardId && this.user.hiddenItemsFound.includes(goldCardId)) {
            this.hasGoldCard = true;
            if (PwtBattles[this.pwt] && PwtBattles[this.pwt].allPokemon) {
              this.opponentPokemon = PwtBattles[this.pwt].allPokemon.map(p => new Badge(p.species).toString());
            }
          }
        }
      } catch (e) {
        this.snackbar.open(e.message, '', { duration: 5000 })
      } finally {
        this.exec.initiateBattle = false
      }
    })
  }
 
  openItems() {
    this.items!.open()
    this.items!.filter('battle')
  }

  openPokemon() {
    this.pokemon.open()
  }

  async startBattle() {
    this.exec.battle = true
    // Grab now, since this element will disappear
    const heldItems = this.items!._selection?.map(i => i.item)
    // Show card now
    this.battleResult = {
      match: undefined,
      record: undefined,
      prize: undefined,
    }

    this.state = STATE_POSTMATCH
    window.requestAnimationFrame(async () => {
      this.battleUi.players = this.pokemon!._selection.map(p => p.species)
      this.battleUi.playerItems = heldItems
      this.battleUi.tier = 'Pwt'
      this.battleUi.beforeMatch()
      try {
        const res = await this.firebase.exec<F.BattlePwt.Req, F.BattlePwt.Res>('battle_pwt', {
          species: this.pokemon!._selection.map(p => p.species),
          heldItems,
          docId: this.battleStadiumId,
          category: 'GYM_LEADER', // Should this be optional?
        })
        const battle = res.data.battle
        this.battleResult = {
          match: battle.match,
          record: battle.record,
          prize: res.data.prize,
        }
        if (res.data.prize?.prize && ITEMS[res.data.prize?.prize]) {
          this.battleResult!.prizeLabel = ITEMS[res.data.prize.prize].label
        }
        /// TODO: more prize cases
        this.battleResult!.species = battle.species
          .map((x: BadgeId) => Badge.fromLegacy(x).toString())
        this.battleResult!.opponent = battle.opponent
          .map((x: BadgeId) => Badge.fromLegacy(x).toString())

        this.battleUi.players = this.battleResult!.species
        this.battleUi.playerItems = battle.heldItems
        this.battleUi.playerHps = this.battleResult!.match.playerHps
        this.battleUi.opponents = this.battleResult!.opponent
        this.battleUi.opponentItems = battle.opponentHeldItems
        this.battleUi.opponentHps = this.battleResult!.match.opponentHps
        console.log(this.battleUi.playerItems, this.battleUi.opponentItems)
        this.battleUi.afterMatch()

        if (battle.match.result === 1) {
          this.opponent.quote = this.dialogs.defeat
        } else {
          this.opponent.quote = this.dialogs.victory
        }

        setTimeout(() => {
          this.firebase.refreshUser()
        }, 1000)
      } catch (e) {
        this.snackbar.open(e.message, '', {
          duration: 5000,
        })
      } finally {
        this.exec.battle = false
      }
    })
  }

  cardPrize() {
    if (!this.battleResult?.prize?.pokegearId) return null
    const pid = this.battleResult?.prize?.pokegearId
    const card = TradingCardRegistry[pid]
    return card
  }

  runSort(kind: 'name' | 'generation') {
    if (kind === 'name') {
      this.cards.sort(this.sortCardsByName)
    } else {
      this.cards = []
      for (const key of Object.keys(TradingCardRegistry)) {
        if (this.user?.hiddenItemsFound.includes(key) || this.cheatMode) {
          const v = TradingCardRegistry[key]
          this.cards.push(v)
        }
      }
    }
  }

  toggleOpponentPokemon() {
    this.showOpponentPokemon = !this.showOpponentPokemon;
  }


  sortCardsByName(a: AppTradingCard, b: AppTradingCard) {
    return a.name.localeCompare(b.name)
  }

  toggleCardProgress() {
    this.cardProgress = !this.cardProgress
    // Good time to re-calculate progress
    const cardProgressMap: Record<string, [number, number]> = {
      'Silver Cards': [0,0],
      'Gold Cards': [0,0],
    }

    for (const key of Object.keys(TradingCardRegistry)) {
      const v = TradingCardRegistry[key]
      const name = v.name
      const classification = PwtSelections[name]
      const hasCard = this.user?.hiddenItemsFound.includes(key) || this.cheatMode
      console.log(name, classification, hasCard)
      classification.trainerClass.forEach(tc => {
        if (!cardProgressMap[tc]) {
          cardProgressMap[tc] = [0, 0]
        }
        if (hasCard) {
          cardProgressMap[tc][0]++
        }
        cardProgressMap[tc][1]++
      })
      if (key.includes('_GOLD') && key !== 'PKGR_GOLD') {
        if (hasCard) {
          cardProgressMap['Gold Cards'][0]++
        }
        cardProgressMap['Gold Cards'][1]++
      } else {
        if (hasCard) {
          cardProgressMap['Silver Cards'][0]++
        }
        cardProgressMap['Silver Cards'][1]++
      }
    }

    this.cardSetProgress = Object.entries(cardProgressMap)
      .map(([key, value]) => [key, value[0], value[1]])
  }

  get shadowPokemonSprite() {
    if (this.battleResult?.prize?.shadowPokemon) {
      return Badge.fromLegacy(this.battleResult?.prize?.shadowPokemon).toString()
    }
    return undefined
  }
}
