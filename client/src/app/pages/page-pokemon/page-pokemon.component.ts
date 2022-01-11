import { Component, OnInit } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { TPokemon } from '../../../../../shared/src/badge-inflate';
import { PokemonId } from '../../../../../shared/src/pokemon/types';

@Component({
  selector: 'page-pokemon',
  templateUrl: './page-pokemon.component.html',
  styleUrls: ['./page-pokemon.component.css']
})
export class PagePokemonComponent {
  view: 'array' | 'map' = 'array'
  pokemon: [PokemonId, number][] = []

  constructor(private firebase: FirebaseService) { }

  deduplicate() {
    this.view = 'map'
    this.firebase.subscribeUser().subscribe(user => {
      if (user) {
        this.pokemon = Object.entries(user.pokemon) as [PokemonId, number][]
      }
    })
  }
}
