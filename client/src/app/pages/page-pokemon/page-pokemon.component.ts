import { Component, OnInit } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { PokemonEntries } from '../../../../../shared/src/pokemon-entries';
import { PokemonId } from '../../../../../shared/src/pokemon/types';

@Component({
  selector: 'page-pokemon',
  templateUrl: './page-pokemon.component.html',
  styleUrls: ['./page-pokemon.component.css']
})
export class PagePokemonComponent {
  selectMultiple: boolean = false
  view: 'array' | 'map' = 'array'
  pokemon: [PokemonId, number][] = []

  get isHome() {
    return ['/', ''].includes(window.location.pathname)
  }

  constructor(private firebase: FirebaseService) { }

  deduplicate() {
    this.view = 'map'
    this.firebase.subscribeUser(user => {
      if (user) {
        this.pokemon = PokemonEntries(user.pokemon) as [PokemonId, number][]
      }
    })
  }
}
