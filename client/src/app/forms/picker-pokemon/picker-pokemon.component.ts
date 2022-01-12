import { Component, Input, OnInit } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { TPokemon } from '../../../../../shared/src/badge-inflate';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { SpritePokemonComponent } from 'src/app/ui/sprite-pokemon/sprite-pokemon.component';
import { PokedexDialog } from 'src/app/dialogs/pokedex/pokedex.component';
import { Subject } from 'rxjs';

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
  _count: number = 0
  _selection: SelectionInternal[] = []

  get count() {
    return this._count.toLocaleString()
  }

  array(count: number) {
    return Array(count).fill(0)
  }

  constructor(private firebase: FirebaseService) { }

  ngOnInit(): void {
    this.firebase.subscribeUser().subscribe(user => {
      if (user) {
        this.entries = Object.entries(user.pokemon!) as [PokemonId, number][]
        this._count = Object.values(user.pokemon!).reduce((p, c) => p + c)
      } else {
        this.entries = []
        this._count = 0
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
}
