import { Component, OnInit } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { TPokemon } from '../../../../../shared/src/badge-inflate';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { SpritePokemonComponent } from 'src/app/ui/sprite-pokemon/sprite-pokemon.component';
import { PokedexDialog } from 'src/app/dialogs/pokedex/pokedex.component';

@Component({
  selector: 'pokemon-picker',
  templateUrl: './picker-pokemon.component.html',
  styleUrls: ['./picker-pokemon.component.css']
})
export class PickerPokemonComponent implements OnInit {
  useCel = false
  entries: [PokemonId, number][] = []
  _count: number = 0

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

  handle(badge: PokemonId) {
    // Clicked
  }
}
