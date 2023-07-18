import { ElementRef, OnDestroy } from '@angular/core';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import * as Pkmn from '../../../../../shared/src/pokemon';
import * as Sprite from '../../../../../shared/src/sprites';
import { Badge, DEFAULT_TAGS, MATCH_GTS, Tag } from '../../../../../shared/src/badge3';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { Subject } from 'rxjs';
import { PokemonEntries } from '../../../../../shared/src/pokemon-entries';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { AfterViewInit } from '@angular/core';
import { CelServiceService } from 'src/app/service/cel-service.service';
import { CelDialogComponent } from '../cel-dialog/cel-dialog.component';
import { get } from '../../../../../shared/src/pokemon';
import { MoveTypeMap } from '../../../../../shared/src/type-move-meta';

interface SelectionInternal {
  species: PokemonId
  index: number
}

type Event = 'CLOSE'

type Predicate = (pkmn: PokemonId) => boolean

/**
 * Resets and initializes hover fields
 * @returns Empty Hover object
 */
function getHover() {
  return {
    name: '',
    img: '',
    t1: '',
    type: [],
    hp: '0',
    attack: '0',
    defense: '0',
    spAttack: '0',
    spDefense: '0',
    speed: '0',
    moves: [],
    key: '',
    ball: '',
    location: '',
    nature: '',
  }
}

@Component({
  selector: 'pokemon-dialog',
  templateUrl: './pokemon-dialog.component.html',
  styleUrls: ['./pokemon-dialog.component.css']
})
export class PokemonDialogComponent implements OnInit, OnDestroy {
  @Input('show') show: string = 'true'
  @Input('max') max: number = 1000 // means no max
  @ViewChild('dialog') dialog?: ElementRef
  @ViewChild('paginator') paginator?: MatPaginator
  @ViewChild('cel') celDialog: CelDialogComponent
  useCel = false
  celError = ''
  duplicate = true
  entries: [PokemonId, number][] = []
  predicatedEntries: [PokemonId, number][] = []
  filteredEntries: [PokemonId, number][] = []
  filterPageBadges: [PokemonId, number][] = []
  /* Hover */
  hoverSelect = getHover()
  flagPickerPro = false
  filter: string = ''
  _selection: SelectionInternal[] = []
  celPct = 0
  readonly selection: Subject<PokemonId[]> = new Subject()
  readonly events: Subject<Event> = new Subject()
  exec = {
    runCel: false,
  }
  firebaseListener?: any

  constructor(
    private firebase: FirebaseService,
    private cel: CelServiceService
  ) {}

  get count() {
    if (this.duplicate) {
      if (this.filteredEntries.length === 0) return 0
      const total = Object.values(this.filteredEntries)
        .map(([_, n]) => n)
        .filter(n => !isNaN(n))
        .reduce((p, c) => p + c)
      return total
    } else {
      // Note: This is quite inefficient
      const legacySet = new Set()
      const uniqueLegacies = this.filteredEntries.filter(([key, value]) => {
        const legacy = new Badge(key).toLegacyString()
        if (legacySet.has(legacy)) return false
        legacySet.add(legacy)
        return [key, value]
      })
      return uniqueLegacies.length
    }
  }

  get countLabel() {
    return this.count.toLocaleString()
  }

  array(count: number) {
    return Array(count).fill(0)
  }

  get selectedLabel() {
    return this._selection.map(x => new Badge(x.species).toLabel())
  }

  get localStorageKey() {
    return `cel-filter.${window.location.pathname}`
  }

  dupCount(label: string) {
    if (!label || label === '') return 0
    if (this.entries.length === 0) return 0
    const array = Object.values(this.entries)
      .filter(([k, _]) => new Badge(k).toLabel() === label)
      .map(([_, n]) => n)
      .filter(n => !isNaN(n))
    if (!array || !array.length) return 0
    return array.reduce((p, c) => p + c)
  }

  ngOnInit(): void {
    this.firebaseListener = this.firebase.subscribeUser(user => {
      if (user) {
        this.useCel = user.settings.flagSearch2
        this.flagPickerPro = user.settings.flagPickerPro === true
        this.entries = PokemonEntries(user.pokemon!) as [PokemonId, number][]
        this.usePredicate(() => true)
        if (localStorage.getItem('pokemon-dialog.component.duplicate')) {
          this.duplicate = localStorage.getItem('pokemon-dialog.component.duplicate') === 'true'
        }
      } else {
        this.entries = []
      }
    })
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  open() {
    this.dialog!.nativeElement.showModal()

    if (this.useCel && window.localStorage.getItem(this.localStorageKey)) {
      // Pre-load filter
      this.filter = window.localStorage.getItem(this.localStorageKey)
      this.runCel()
    }
  }

  close() {
    this.dialog!.nativeElement.close()
    this.cancelCel() // Stop if we haven't already
    if (this._selection.length === 0) {
      // Clear all
      this.reset()
    }
    this.events.next('CLOSE')
  }

  hover(id: string) {
    const badge = new Badge(id)
    const pokemon = Pkmn.get(badge.toLegacyString())!
    this.hoverSelect = {
      name: badge.toLabel()!,
      img: Sprite.pkmn(badge.toSprite()),
      t1: pokemon.type1,
      type: [pokemon.type1],
      hp: pokemon.hp.toString(),
      attack: pokemon.attack.toString(),
      defense: pokemon.defense.toString(),
      spAttack: pokemon.spAttack.toString(),
      spDefense: pokemon.spDefense.toString(),
      speed: pokemon.speed.toString(),
      moves: [...pokemon.move].map(m => {
        const meta = MoveTypeMap[m]
        return {
          name: meta.name,
          type: meta.type,
        }
      }),
      key: id,
      ball: badge.personality.pokeball,
      location: badge.personality.location,
      nature: badge.personality.nature,
    }
    if (pokemon.type2) {
      this.hoverSelect.type[1] = pokemon.type2
    }
  }

  unhover() {
    this.hoverSelect = getHover()
  }

  /** A light reset */
  clearSelection(index?: number) {
    if (index !== undefined) {
      this._selection.splice(index, 1)
    } else {
      this._selection = []
    }
    this.selection.next(this._selection.map(x => x.species))
  }

  reset() {
    this.clearSelection()
    this.filter = ''
    this.usePredicate(() => true)
    this.paginator.pageIndex = 0
    this.unhover()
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
    } else if (this._selection.length < this.max) {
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
    this.filterPageBadges = this.predicatedEntries.filter(([p, _]) => {
      const matcher = Badge.match(id, [p], MATCH_GTS)
      return matcher.match
    })
  }

  /**
   * Runs a custom preciate for each entry to decide whether this Pokemon
   * should be filtered or not. This takes place before the user-facing
   * filter. This can be useful in contexts such as Move Deleter where the
   * Pokemon must be a variant but in a scalable way.
   *
   * @param fn The predicate function that takes in a Pokemon ID and must
   * return a boolean.
   */
  usePredicate(fn: Predicate) {
    this.predicatedEntries = this.entries.filter(([p, _]) => {
      return fn(p)
    })
    this.refilter()
  }

  /**
   * Runs the filter on our predicated entries based on a user-provided
   * text entry.
   */
  refilter() {
    this.filteredEntries = this.predicatedEntries.filter(([p, _]) => {
      if ((p as string) === 'aq#nU-Zt') {
        const vb = new Badge(p)
        console.log('Bad Vivillon!', p, vb)
        console.log('Bad Vivillon!', vb, vb.toLegacyString(), vb.toLabel(), get(vb.toLegacyString()))
      }
      if (!this.filter) return true
      const badge = new Badge(p)
      const db = get(badge.toLegacyString())
      const label = badge.toLabel()
      const notHasName = !label.toLowerCase().includes(this.filter.toLowerCase())
      const notHasTag = !badge.defaultTags?.includes(this.filter.toUpperCase() as Tag)
      // const notHasCustomTag = !badge.tags?.map(tag => this.customTags[tag]).includes(this.filter.toLowerCase())
      const notHasType = db.type1.toLowerCase() !== this.filter.toLowerCase() &&
        db.type2?.toLowerCase() !== this.filter.toLowerCase()
      const notIsShiny = this.filter.toLowerCase() !== 'shiny' || !badge.personality.shiny
      const notHasVar = !Number.isInteger(parseInt(this.filter)) || badge.personality.variant !== parseInt(this.filter)
      if (notHasName && notHasTag && notHasType && notIsShiny && notHasVar) {
        return false
      }
      return true
    })
    this.slice({pageIndex: 0, length: 1, pageSize: 1})
  }

  /**
   * Perform a "slice" on the larger filteredEntries array to
   * make it fit in the 30-entry page of the dialog
   * @param event Event or pseudo-event that occurs when paginator is clicked.
   */
  slice(event: PageEvent = {pageIndex: 0, length: 1, pageSize: 1}) {
    const pageIndex = event.pageIndex
    const min = pageIndex * 30 // eg. 0
    const max = (pageIndex + 1) * 30 // eg. 30
    const page = []
    let index = 0

    const map = {}
    localStorage.setItem('pokemon-dialog.component.duplicate', this.duplicate ? 'true' : 'false')
    if (this.duplicate) {
      this.filteredEntries.forEach(([key, value]) => {
        if (index > max) return
        for (let j = 0; j < value; j++) {
          index++
          if (index > min && index <= max) {
            page.push([key, 1])
          }
        }
      })
      // Reformat page to a map
      for (const [p, _] of page) {
        if (map[p]) map[p]++
        else map[p] = 1
      }
    } else {
      const legacySet = new Set()
      const uniqueLegacies = this.filteredEntries.filter(([key, value]) => {
        const legacy = new Badge(key).toLegacyString()
        if (legacySet.has(legacy)) return false
        legacySet.add(legacy)
        return [key, value]
      })
      uniqueLegacies.forEach(([key, _]) => {
        if (index > max) return
        // Fix to '1'
        for (let j = 0; j < 1; j++) {
          index++
          if (index > min && index <= max) {
            page.push([key, 1])
          }
        }
      })
      // Reformat page to a map
      for (const [p, _] of page) {
        if (map[p]) map[p]++
        else map[p] = 1
      }
    }
    this.filterPageBadges = Object.entries(map) as [PokemonId, number][]
  }

  resetDuplicate() {
    // Jump back to start.
    this.paginator!.pageIndex = 0
    this.slice() // Reset filterPageBadges
  }

  async runCel() {
    this.exec.runCel = true
    window.setTimeout(async () => {
      try {
        this.filteredEntries = []
        this.celPct = 0
        const subscriber = await this.cel.runAndSubscribe(this.predicatedEntries, this.filter)
        subscriber.subscribe(event => {
          if (event.pokemon) {
            this.filteredEntries.push(event.pokemon)
            // Reslice to a page
            this.slice()
          }
          if (event.pct > this.celPct || event.pct === 0) {
            this.celPct = Math.round(event.pct)
          }
        })
        // Save only if it worked
        window.localStorage.setItem(this.localStorageKey, this.filter)
      } catch (e) {
        this.celError = e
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
          this.slice()
        })
      } catch (e) {
        throw e
      } finally {
        this.exec.runCel = false
      }
    }, 15)
  }

  async clearCelError() {
    window.setTimeout(async () => {
      this.celError = ''
    }, 15)
  }

  celDemo() {
    this.celDialog.open()
  }
}
