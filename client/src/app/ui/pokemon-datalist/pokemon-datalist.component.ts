import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { TeamsBadge } from '../../../../../shared/src/badge2';
import { Badge } from '../../../../../shared/src/badge3';
import * as Pkmn from '../../../../../shared/src/pokemon'
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import * as P from '../../../../../shared/src/gen/type-pokemon';
import daycare from '../../../../../shared/src/platform/recommended-options.json'
import { Users } from '../../../../../shared/src/server-types';
import { FirebaseService } from '../../service/firebase.service';

/**
 * A filter will produce a subset of all Pokémon IDs
 */
type Filter =
  /** Only Pokémon who release for a PokéBall (with only a few exceptions). */
  'common' |
  /** Every Pokémon ID listed in datastore */
  'base' |
  /** Only fully-evolved Pokémon */
  'evolved' |
  /** Only Pokémon with base IDs */
  'simple' |
  /** Via recommended-options.tsv */
  'daycare'

const recommendedOptionsTmp: string[] = daycare.map(x => x.pollText)

interface Listener {
  id: PokemonId
  label: string
}

@Component({
  selector: 'pokemon-datalist',
  templateUrl: './pokemon-datalist.component.html',
  styleUrls: ['./pokemon-datalist.component.css']
})
export class PokemonDatalistComponent implements OnInit, OnDestroy {
  @Input('filter') filter?: Filter
  availablePokemonList: {
    id: string // TeamsBadge
    badge?: string // Badge3
    label: string
  }[] = []
  map: Record<string, string> = {}
  _value: string = ''
  listener: Subject<Listener> = new Subject()

  // For the select experiment
  user?: Users.Doc
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  firebaseListener?: any

  get value() {
    return this._value
  }

  get useExperiment() {
    return this.user?.settings?.flagSelectList === true
  }

  constructor(private firebase: FirebaseService) {}

  ngOnInit(): void {
    this.firebaseListener = this.firebase.subscribeUser(async user => {
      this.user = user
    })

    const listobj = []
    if (this.filter === 'daycare') {
      this.availablePokemonList = recommendedOptionsTmp.map(x => ({ id: x, badge: undefined, label: x }))
      return
    }
    const entries = (() => {
      const allEntries = Object.entries(Pkmn.datastore)
      if (this.filter === 'common') {
        // Pick those who release for a Poké Ball (with some exceptions).
        return allEntries.filter(x => x[1].release === undefined)
      }
      if (this.filter === 'evolved') {
        return allEntries.filter(x => x[1].rarity === undefined && x[1].levelTo === undefined && x[1].evolveTo === undefined)
      }
      if (this.filter === 'simple') {
        return allEntries.filter(x => x[0].split('-').length === 2) // potw-XXX
      }
      return allEntries
    })()
    entries.forEach(([id, data]) => {
      const badge = Badge.fromLegacy(id)
      this.map[badge.toLabel()] = id
      listobj.push({
        id: badge.toLegacyString(),
        badge: badge.toString(),
        label: badge.toLabel()
      })

      if (this.filter === undefined) {
        badge.personality.shiny = true
        this.map[badge.toLabel()] = badge.toString()
        listobj.push({
          id: badge.toLegacyString(),
          badge: badge.toString(),
          label: badge.toLabel()
        })
      }
    })
    this.availablePokemonList = listobj
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  toId(label) {
    return this.map[label]
  }

  update() {
    window.requestAnimationFrame(() => {
      const badge = Badge.fromLegacy(this.value)
      this.listener.next({
        id: badge.toString(),
        label: badge.toLabel(),
      })
      console.debug(`Selected ${this.value}`)
    })
  }
}
