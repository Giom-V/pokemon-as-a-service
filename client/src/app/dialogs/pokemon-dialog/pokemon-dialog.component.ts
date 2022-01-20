import { ElementRef } from '@angular/core';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import * as Pkmn from '../../../../../shared/src/pokemon';
import { Badge } from '../../../../../shared/src/badge3';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { Subject } from 'rxjs';

interface SelectionInternal {
  species: PokemonId
  index: number
}

type Event = 'CLOSE'

@Component({
  selector: 'pokemon-dialog',
  templateUrl: './pokemon-dialog.component.html',
  styleUrls: ['./pokemon-dialog.component.css']
})
export class PokemonDialogComponent implements OnInit {
  @Input('show') show: string = 'true'
  @ViewChild('dialog') dialog?: ElementRef
  entries: [PokemonId, number][] = []
  filterPageBadges: [PokemonId, number][] = []
  _count = -1
  /* Hover */
  hoverName: string = ''
  hoverImg: string = ''
  hoverType: string = ''
  hoverHp: string = '0'
  hoverAttack: string = '0'
  hoverDefense: string = '0'
  hoverSpAttack: string = '0'
  hoverSpDefense: string = '0'
  hoverSpeed: string = '0'
  hoverMoves: string = ''
  _selection: SelectionInternal[] = []
  readonly selection: Subject<PokemonId[]> = new Subject()
  readonly events: Subject<Event> = new Subject()

  constructor(
    private firebase: FirebaseService,
  ) {}

  get count() {
    return this._count.toLocaleString()
  }

  array(count: number) {
    return Array(count).fill(0)
  }

  get selectedLabel() {
    return this._selection.map(x => new Badge(x.species).toLabel())
  }

  ngOnInit(): void {
    this.firebase.subscribeUser().subscribe(user => {
      if (user) {
        this.entries = Object.entries(user.pokemon!) as [PokemonId, number][]
        this.filterPageBadges = this.entries
        this._count = Object.values(user.pokemon!).reduce((p, c) => p + c)
      } else {
        this.entries = []
        this._count = 0
      }
    })
  }

  open() {
    this.dialog!.nativeElement.showModal()
  }

  close() {
    this.dialog!.nativeElement.close()
    this.events.next('CLOSE')
  }

  hover(id: string) {
    const badge = new Badge(id)
    const pokemon = Pkmn.get(badge.toLegacyString())!
    this.hoverName = badge.toLabel()!
    this.hoverImg = badge.toSprite()
    this.hoverType = `${pokemon.type1}${pokemon.type2 ? ` / ${pokemon.type2}` : ``}`
    this.hoverHp = pokemon.hp.toString()
    this.hoverAttack = pokemon.attack.toString()
    this.hoverDefense = pokemon.defense.toString()
    this.hoverSpAttack = pokemon.spAttack.toString()
    this.hoverSpDefense = pokemon.spDefense.toString()
    this.hoverSpeed = pokemon.speed.toString()
    this.hoverMoves = [...pokemon.move].join('\n-')
  }

  unhover() {
    this.hoverImg = ''
    this.hoverName = ''
    this.hoverType = ''
    this.hoverHp = '0'
    this.hoverAttack = '0'
    this.hoverDefense = '0'
    this.hoverSpAttack = '0'
    this.hoverSpDefense = '0'
    this.hoverSpeed = '0'
    this.hoverMoves = ''
  }

  reset() {
    this._selection = []
    this.selection.next([])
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
}
