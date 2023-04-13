import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { TPokemon } from '../../../../../shared/src/badge-inflate';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { SpritePokemonComponent } from 'src/app/ui/sprite-pokemon/sprite-pokemon.component';
import { PokedexDialog } from 'src/app/dialogs/pokedex/pokedex.component';
import { Subject } from 'rxjs';
import { Badge, MATCH_GTS, Tag } from '../../../../../shared/src/badge3';
import { PokemonEntries } from '../../../../../shared/src/pokemon-entries';
import { CelServiceService } from 'src/app/service/cel-service.service';
import { CelDialogComponent } from 'src/app/dialogs/cel-dialog/cel-dialog.component';
import { get, getAllEvolutions, getAllPreEvolutions } from '../../../../../shared/src/pokemon';

interface SelectionInternal {
  species: PokemonId
  index: number
}

@Component({
  selector: 'pokemon-picker',
  templateUrl: './picker-pokemon.component.html',
  styleUrls: ['./picker-pokemon.component.css']
})
export class PickerPokemonComponent implements OnInit, OnDestroy {
  @Input('multiple') multiple: boolean = false
  @Input('filterdefault') filterDefault = ''
  @Input('filtercel') filterCel = ''
  @ViewChild('cel') celDialog: CelDialogComponent
  readonly selection: Subject<PokemonId[]> = new Subject()
  useCel = false
  customTags: string[] = []
  entries: [PokemonId, number][] = []
  filteredEntries: [PokemonId, number][] = []
  filter?: string = ''
  _count: number = 0
  _selection: SelectionInternal[] = []
  celPct = 0
  exec = {
    runCel: false,
  }
  firebaseListener?: any

  get count() {
    if (this.filteredEntries.length === 0) return 0
    return Object.values(this.filteredEntries)
      .map(([_, n]) => n ?? 0)
      .filter(n => !isNaN(n))
      .reduce((p, c) => p + c)
      .toLocaleString()
  }

  get localStorageKey() {
    return `cel-filter.${window.location.pathname}`
  }

  array(count: number) {
    return Array(count).fill(0)
  }

  constructor(
    private firebase: FirebaseService,
    private cel: CelServiceService,
  ) {

  }

  ngOnInit(): void {
    this.firebaseListener = this.firebase.subscribeUser(user => {
      if (user) {
        this.entries = PokemonEntries(user.pokemon!) as [PokemonId, number][]
        this.customTags = user.customTags ?? []
        this.refilter()
        this.useCel = user.settings.flagSearch2
        if (this.filterDefault && !this.useCel) {
          this.filter = this.filterDefault
          this.refilter()
        }
        if (this.filterCel && this.useCel) {
          this.filter = this.filterCel
          this.runCel()
        }
        if (this.useCel && window.localStorage.getItem(this.localStorageKey)) {
          // Pre-load filter
          this.filter = window.localStorage.getItem(this.localStorageKey)
          this.runCel()
        }
      } else {
        this.entries = []
      }
    })
  }

  ngOnDestroy(): void {
    this.firebaseListener?.unsubscribe()
  }

  isSelected(species: PokemonId, index: number) {
    const isSelected = this._selection.findIndex(
      v => v.index === index && v.species === species
    )
    return isSelected
  }

  handle(species: PokemonId, index: number) {
    const isSelected = this.isSelected(species, index)
    if (isSelected > -1) {
      this._selection.splice(isSelected, 1)
    } else {
      this._selection.push({species, index})
    }
    this.selection.next(this._selection.map(v => v.species))
  }

  spriteClass(species: PokemonId, index: number) {
    if (this.isSelected(species, index) > -1) {
      return 'selected'
    }
    return ''
  }

  match(id: PokemonId) {
    this.filter = ''
    this.filteredEntries = this.entries.filter(([p, _]) => {
      const matcher = Badge.match(id, [p], MATCH_GTS)
      return matcher.match
    })
  }

  /**
   * General non-CEL filter
   */
  refilter() {
    this.filteredEntries = this.entries.filter(([p, _]) => {
      if (!this.filter) return true
      const badge = new Badge(p)
      const db = get(badge.toLegacyString())
      const label = badge.toLabel()
      // const family = [...getAllPreEvolutions(badge.toLegacyString()),
      //   ...getAllEvolutions(badge.toLegacyString()), badge.toLegacyString()]
      //   .map(x => get(x).species)

      // Perform filter ops
      const notHasName = !label.toLowerCase().includes(this.filter.toLowerCase())
      const notHasTag = !badge.defaultTags?.includes(this.filter.toUpperCase() as Tag)
      const notHasCustomTag = !badge.tags?.map(tag => this.customTags[tag]).includes(this.filter.toLowerCase())
      const notHasType = db.type1.toLowerCase() !== this.filter.toLowerCase() &&
          db.type2?.toLowerCase() !== this.filter.toLowerCase()
      const notIsShiny = this.filter.toLowerCase() !== 'shiny' || !badge.personality.shiny
      const notHasVar = !Number.isInteger(parseInt(this.filter)) || badge.personality.variant !== parseInt(this.filter)
      /**
       * nIF | !this.filter.includes('+') | true
       */
      // const notInFamily = /*!this.filter.includes('+') ||*/ !family.includes(db.species)
      // if (db.species === "Eevee" || db.species === "Vaporeon" || db.species === "Ditto") {
      //   console.debug(this.filter, db.species, family, notInFamily)
      // }
      if (notHasName && notHasTag && notHasCustomTag && notHasType && notIsShiny && notHasVar) {
        return false
      }
      return true
    })
  }

  async runCel() {
    this.exec.runCel = true
    window.localStorage.setItem(this.localStorageKey, this.filter)
    window.setTimeout(async () => {
      try {
        this.filteredEntries = []
        this.celPct = 0
        const subscriber = await this.cel.runAndSubscribe(this.entries, this.filter)
        subscriber.subscribe(event => {
          if (event.pokemon) {
            this.filteredEntries.push(event.pokemon)
          }
          if (event.pct > this.celPct || event.pct === 0) {
            this.celPct = Math.round(event.pct)
          }
        })
      } catch(e) {
        throw e
      } finally {
        this.exec.runCel = false
      }
    }, 15)
  }

  async cancelCel() {
    window.setTimeout(async () => {
      try {
        this.cel.stop()
        // Reset listings
        window.requestAnimationFrame(() => {
          this.filteredEntries = this.entries
        })
      } catch (e) {
        throw e
      } finally {
        this.exec.runCel = false
      }
    }, 15)
  }

  celDemo() {
    this.celDialog.open()
  }

  reset() {
    this._selection = []
  }
}
