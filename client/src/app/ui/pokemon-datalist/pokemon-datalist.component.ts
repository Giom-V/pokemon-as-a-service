import { Component, Input, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { TeamsBadge } from '../../../../../shared/src/badge2';
import { Badge } from '../../../../../shared/src/badge3';
import * as Pkmn from '../../../../../shared/src/pokemon'
import { PokemonId } from '../../../../../shared/src/pokemon/types';

type Filter = 'common' | 'base' | 'evolved'

interface Listener {
  id: PokemonId
  label: string
}

@Component({
  selector: 'pokemon-datalist',
  templateUrl: './pokemon-datalist.component.html',
  styleUrls: ['./pokemon-datalist.component.css']
})
export class PokemonDatalistComponent implements OnInit {
  @Input('filter') filter?: Filter
  availablePokemonList: {
    id: string
    label: string
  }[] = []
  map: Record<string, string> = {}
  _value: string = ''
  listener: Subject<Listener> = new Subject()

  get value() {
    return this._value
  }

  constructor() {}

  ngOnInit(): void {
    const listobj = []
    const entries = (() => {
      const allEntries = Object.entries(Pkmn.datastore)
      if (this.filter === 'common') {
        // Pick those who release for a Poké Ball (with some exceptions).
        return allEntries.filter(x => x[1].release === undefined)
      }
      if (this.filter === 'evolved') {
        return allEntries.filter(x => x[1].rarity === undefined && x[1].levelTo === undefined && x[1].evolveTo === undefined)
      }
      return allEntries
    })()
    entries.forEach(([id, data]) => {
      const badge = new TeamsBadge(id)
      this.map[badge.toLabel()] = id
      listobj.push({
        id,
        label: badge.toLabel()
      })

      if (this.filter === undefined) {
        badge.shiny = true
        this.map[badge.toLabel()] = badge.toString()
        listobj.push({
          id: badge.toString(),
          label: badge.toLabel()
        })
      }
    })
    this.availablePokemonList = listobj
  }

  toId(label) {
    return this.map[label]
  }

  update() {
    const badge = Badge.fromLegacy(this.value)
    this.listener.next({
      id: badge.toString(),
      label: badge.toLabel(),
    })
  }
}
