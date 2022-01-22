import { ElementRef } from '@angular/core';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import * as Pkmn from '../../../../../shared/src/pokemon';
import * as Sprite from '../../../../../shared/src/sprites';
import { Badge, MATCH_GTS } from '../../../../../shared/src/badge3';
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
  filter?: string
  _selection: SelectionInternal[] = []
  readonly selection: Subject<PokemonId[]> = new Subject()
  readonly events: Subject<Event> = new Subject()

  constructor(
    private firebase: FirebaseService,
  ) {}

  get count() {
    if (this.filterPageBadges.length === 0) return 0
    return Object.values(this.filterPageBadges)
      .map(([_, n]) => n)
      .reduce((p, c) => p + c)
      .toLocaleString()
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
      } else {
        this.entries = []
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
    this.hoverImg = Sprite.pkmn(badge.toSprite())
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
    this.filter = ''
    this.filterPageBadges = this.entries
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
    this.filterPageBadges = this.entries.filter(([p, _]) => {
      const matcher = Badge.match(id, [p], MATCH_GTS)
      return matcher.match
    })
  }

  refilter() {
    this.filterPageBadges = this.entries.filter(([p, _]) => {
      const label = new Badge(p).toLabel()
      if (!label.toLowerCase().includes(this.filter.toLowerCase())) {
        return false
      }
      return true
    })
  }
}
