import { Component, Input, OnInit } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { TPokemon } from '../../../../../shared/src/badge-inflate';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { SpritePokemonComponent } from 'src/app/ui/sprite-pokemon/sprite-pokemon.component';
import { PokedexDialog } from 'src/app/dialogs/pokedex/pokedex.component';
import { Subject } from 'rxjs';
import { Badge, MATCH_GTS } from '../../../../../shared/src/badge3';
import { PokemonEntries } from '../../../../../shared/src/pokemon-entries';

interface SelectionInternal {
  species: PokemonId
  index: number
}

@Component({
  selector: 'pokemon-picker',
  templateUrl: './picker-pokemon.component.html',
  styleUrls: ['./picker-pokemon.component.css']
})
export class PickerPokemonComponent implements OnInit {
  @Input('multiple') multiple: string = 'false'
  readonly selection: Subject<PokemonId[]> = new Subject()
  useCel = false
  entries: [PokemonId, number][] = []
  filteredEntries: [PokemonId, number][] = []
  filter?: string = ''
  _count: number = 0
  _selection: SelectionInternal[] = []

  get count() {
    if (this.filteredEntries.length === 0) return 0
    return Object.values(this.filteredEntries)
      .map(([_, n]) => n)
      .reduce((p, c) => p + c)
      .toLocaleString()
  }

  array(count: number) {
    return Array(count).fill(0)
  }

  constructor(private firebase: FirebaseService) { }

  ngOnInit(): void {
    this.firebase.subscribeUser(user => {
      if (user) {
        this.entries = PokemonEntries(user.pokemon!) as [PokemonId, number][]
        console.log(user.pokemon!, this.entries)
        this.refilter()
      } else {
        this.entries = []
      }
    })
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

  refilter() {
    this.filteredEntries = this.entries.filter(([p, _]) => {
      const label = new Badge(p).toLabel()
      if (!label.toLowerCase().includes(this.filter.toLowerCase())) {
        return false
      }
      return true
    })
  }
}
