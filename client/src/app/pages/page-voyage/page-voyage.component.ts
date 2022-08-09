import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FirebaseService } from 'src/app/service/firebase.service';
import { getAllPokemon } from '../../../../../shared/src/badge-inflate';
import { Badge } from '../../../../../shared/src/badge3';
import { Requirements } from '../../../../../shared/src/legendary-quests';
import { Globe } from '../../../../../shared/src/locations-list';
import { Users, F } from '../../../../../shared/src/server-types';
import { VoyageId } from '../../../../../shared/src/type-voyages';
import { Doc, Voyage, Voyages } from '../../../../../shared/src/voyages';

@Component({
  selector: 'app-page-voyage',
  templateUrl: './page-voyage.component.html',
  styleUrls: ['./page-voyage.component.css']
})
export class PageVoyageComponent implements OnInit, OnDestroy {
  @ViewChild('create') create?: ElementRef
  @ViewChild('expect') expect?: ElementRef
  @ViewChild('error') error?: ElementRef
  availableVoyages: Voyage[] = []
  unavailableVoyages: Voyage[] = []
  reasons: Partial<Record<VoyageId, string>> = {}
  errorMsg: string = ''
  user: Users.Doc
  firebaseListener: any
  inVoyage = false
  voyageBadId = false
  voyage?: Voyage
  selectedVoyage?: Voyage
  voyageDoc?: Doc
  exec = {
    confirmCreation: false,
  }

  constructor(
    private firebase: FirebaseService,
    private snackbar: MatSnackBar,
  ) { }

  get voyageId() {
    if (!window.location.search) return undefined
    return window.location.search
      .replace('web%2Bvoyage:', '')
      .replace('?', '')
      .replace('=', '')
  }

  get isHost() {
    if (!this.voyageDoc) return false
    return this.voyageDoc.host === this.firebase.getUid()
  }

  get playerInVoyage() {
    if (!this.voyageDoc) return false
    return this.voyageDoc.playerList.includes(this.firebase.getUid())
  }

  get voyageListPkmn() {
    if (!this.voyage) return []
    const s = new Set()
    this.voyage.pokemon.forEach(arr => {
      arr.forEach(p => {
        s.add(Badge.fromLegacy(p).toString())
      })
    })
    return [...s]
  }

  get voyageListPkmn2() {
    if (!this.voyage) return []
    const s = new Set()
    Object.values(this.voyage.weatherPokemon).forEach(arr => {
      arr.forEach(p => {
        s.add(Badge.fromLegacy(p).toString())
      })
    })
    return [...s]
  }

  get voyageListPkmn3() {
    if (!this.voyage) return []
    const s = new Set()
    this.voyage.bosses.forEach(arr => {
      arr.forEach(p => {
        s.add(Badge.fromLegacy(p).toString())
      })
    })
    return [...s]
  }

  get voyageListItems() {
    if (!this.voyage) return []
    const s = new Set()
    Object.values(this.voyage.items).forEach(arr => {
      arr.forEach(i => {
        s.add(i)
      })
    })
    return [...s]
  }

  get voyageListItems2() {
    if (!this.voyage) return []
    const s = new Set()
    Object.values(this.voyage.rareitems).forEach(arr => {
      arr.forEach(i => {
        s.add(i)
      })
    })
    return [...s]
  }

  ngOnInit(): void {
    this.firebaseListener = this.firebase.subscribeUser(async user => {
      if (!user) return
      this.user = user
      const args = await this.getQuestArgs()
      this.availableVoyages = []
      this.unavailableVoyages = []
      Object.entries(Voyages).forEach(([key, value]) => {
        const available = this.isAvailable(value, args)
        if (available === true) {
          this.availableVoyages.push(value)
        } else {
          this.unavailableVoyages.push(value)
          this.reasons[value.label] = available // Returns unlock msg 
        }
      })
    })

    if (this.voyageId) {
      console.log('listen to ', this.voyageId)
      this.inVoyage = true
      this.listenToVoyage()
    }
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  listenToVoyage() {
    this.firebase.dbListen(['voyages', this.voyageId], (doc => {
      if (!doc.exists()) {
        this.voyageBadId = true
        this.voyage = undefined
        return
      }
      this.voyageDoc = doc.data() as Doc
      this.voyage = Voyages[this.voyageDoc.vid]
    }))
  }

  async getQuestArgs() {
    let location = {...Globe[this.user.location]}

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

  isAvailable(voyage: Voyage, args: Requirements) {
    for (const hint of voyage.unlocked.hints) {
      if (!hint.completed(args)) return hint.msg
    }
    return true
  }

  openVoyageDialog(voyage: Voyage) {
    this.selectedVoyage = voyage
    this.create.nativeElement.showModal()
  }

  confirmCreation() {
    this.exec.confirmCreation = true
    console.debug(`Creating voyage ${this.selectedVoyage.label}`)
    const vid = Object.entries(Voyages)
      .find(([key, value]) => value.label === this.selectedVoyage.label)[0] as VoyageId
    window.requestAnimationFrame(async () => {
      try {
        const res = await this.firebase.exec<F.VoyageCreate.Req, F.VoyageCreate.Res>('voyage_create', {
          voyage: vid
        })
        const docId = res.data.docId
        window.location.search = docId
      } catch (e) {
        this.snackbar.open(e, '', { duration: 5000 })
      } finally {
        this.close()
      }
    })
  }

  updatePath(legIndex: number, legType: number) {
    this.voyageDoc.legs[legIndex] = legType
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec<F.VoyagePath.Req, F.VoyagePath.Res>('voyage_path', {
          voyageId: this.voyageId,
          legs: this.voyageDoc.legs,
        })
      } catch (e) {
        this.snackbar.open(e, '', { duration: 5000 })
      }
    })
  }

  joinVoyage() {
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec<F.VoyageSelect.Req, F.VoyageSelect.Res>('voyage_select', {
          voyageId: this.voyageId,
          ready: false,
          species: 'first'
        })
      } catch (e) {
        this.snackbar.open(e, '', { duration: 5000 })
      }
    })
  }

  expectDialog() {
    this.expect.nativeElement.showModal()
  }

  reportError(voyage: Voyage) {
    this.errorMsg = this.reasons[voyage.label] ?? 'No error found'
    this.error.nativeElement.showModal()
  }

  /** Close all dialogs on this page. */
  close() {
    this.create.nativeElement.close()
    this.expect.nativeElement.close()
    this.error.nativeElement.close()
  }
}
