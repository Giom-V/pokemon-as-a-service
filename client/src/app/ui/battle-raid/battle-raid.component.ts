import { Component, OnInit } from '@angular/core';
import { BadgeId, PokemonId } from '../../../../../shared/src/pokemon/types';
import { ItemId } from '../../../../../shared/src/type-item';
import { ITEMS } from '../../../../../shared/src/items-list';


interface Raid {
  state: number
  result: number
  log: string
  prizes: (ItemId | string)[]
  boss: BadgeId
}

interface Participant {
  key: string
  ldap?: string
  tank?: boolean
  ready: boolean
  species: PokemonId
  item?: ItemId
  hp?: number
  mine?: boolean
}


@Component({
  selector: 'battle-raid',
  templateUrl: './battle-raid.component.html',
  styleUrls: ['./battle-raid.component.css']
})
export class BattleRaidComponent implements OnInit {
  playerArray?: Participant[]
  raid?: Raid
  resultClass = 'secret'
  ITEMS = ITEMS
  prizes?: ItemId[]
  needClaim = false
  boss?: PokemonId
  bossItem?: ItemId
  bossHp?: number
  notInRaid = true

  constructor() { }

  ngOnInit(): void {
    setTimeout(() => {
      this.resultClass = ''
    }, 3500)
  }
}
