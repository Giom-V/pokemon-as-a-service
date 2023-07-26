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
import { Predicate, SelectionInternal, PickerPokemonComponent } from 'src/app/forms/picker-pokemon/picker-pokemon.component';
import { HoverSelection } from 'src/app/ui/info-card/info-card.component';

type Event = 'CLOSE'

@Component({
  selector: 'pokemon-dialog',
  templateUrl: './pokemon-dialog.component.html',
  styleUrls: ['./pokemon-dialog.component.css']
})
export class PokemonDialogComponent implements OnInit, OnDestroy {
  @Input('show') show: string = 'true'
  @Input('max') max: number = 1000 // means no max
  @ViewChild('dialog') dialog?: ElementRef
  @ViewChild('picker') picker?: PickerPokemonComponent
  flagPickerPro = false
  duplicate = false
  _selection: SelectionInternal[] = []
  celPct = 0
  readonly events: Subject<Event> = new Subject()
  hoverSelect: HoverSelection;
  exec = {
    runCel: false,
  }
  firebaseListener?: any

  get selectedLabel() {
    return this._selection.map(x => new Badge(x.species).toLabel())
  }

  get selection() {
    if (this.picker) return this.picker.selection
    return undefined
  }

  constructor(
    private firebase: FirebaseService,
  ) {}

  ngOnInit(): void {
    this.firebaseListener = this.firebase.subscribeUser(user => {
      if (user) {
        this.flagPickerPro = user.settings.flagPickerPro === true
        if (localStorage.getItem('pokemon-picker.component.duplicate')) {
          this.duplicate = localStorage.getItem('pokemon-picker.component.duplicate') === 'true'
        }
      }
    })
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  open() {
    this.dialog!.nativeElement.showModal()
    this._selection = this.picker._selection

    if (this.picker.useCel && window.localStorage.getItem(this.picker.localStorageKey)) {
      // Pre-load filter
      this.picker.filter = window.localStorage.getItem(this.picker.localStorageKey)
      this.picker.runCel()
    }
  }

  close() {
    this.dialog!.nativeElement.close()
    this.picker.cancelCel() // Stop if we haven't already
    if (this._selection.length === 0) {
      // Clear all
      this.picker.reset()
    }
    this.events.next('CLOSE')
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

  isSelected(species: PokemonId, index: number) {
    const isSelected = this._selection.findIndex(
      v => v.index === index && v.species === species
    )
    return isSelected
  }

  reset() {
    this.picker.reset()
  }

  usePredicate(fn: Predicate) {
    this.picker.usePredicate(fn)
  }

  match(id: PokemonId) {
    return this.picker.match(id)
  }

  peek(event: HoverSelection) {
    this.hoverSelect = event
  }

  toggleDup(event: boolean) {
    this.duplicate = event
  }
}
