import { Component, OnInit, OnChanges, Input, SimpleChanges } from '@angular/core';
import { BattleTier, BATTLE_TIERS, Tier } from '../../../../../shared/src/battle-tiers';
import { BadgeId, PokemonId } from '../../../../../shared/src/pokemon/types';
import { ITEMS } from '../../../../../shared/src/items-list';
import { ItemId } from '../../../../../shared/src/type-item';
import { Badge } from '../../../../../shared/src/badge3';

@Component({
  selector: 'battle-players',
  templateUrl: './battle-players.component.html',
  styleUrls: ['./battle-players.component.css']
})
export class BattlePlayersComponent implements OnInit, OnChanges {
  @Input('tier') tier: string /* BattleTier */
  @Input('players') players: PokemonId[]
  playerPokeballs: ItemId[]
  @Input('playeritems') playerItems: ItemId[] = []
  @Input('playerhps') playerHps: number[] = []
  @Input('opponents') opponents: PokemonId[] = []
  opponentPokeballs: ItemId[]
  @Input('opponentitems') opponentItems: ItemId[] = []
  @Input('opponenthps') opponentHps: number[] = []

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['tier']?.currentValue) {
      // Prepopulate all the Pokémon
      const slots = BATTLE_TIERS[this.tier].rules.slots
      if (!this.players || !this.players.length) {
        this.playerPokeballs = Array(slots).fill('pokeball')
      }
    }
    console.log('bp', this.players, this.playerHps)
  }

  beforeMatch() {
    // Match in-progress
    const slots = BATTLE_TIERS[this.tier].rules.slots
    this.playerPokeballs = this.players.slice(0, slots).map(badge =>
      new Badge(badge).personality.pokeball)
    this.opponentPokeballs = Array(slots).fill('pokeball')
    // this.players = this.players.slice(0, slots) // For practice
    this.players = []

    this.playerHps = Array(slots).fill(1)
    this.opponentHps = Array(slots).fill(1)
    console.log(this.playerItems, this.opponentItems)
  }

  afterMatch() {
    const slots = BATTLE_TIERS[this.tier].rules.slots
    // Match is done
    this.playerPokeballs = []
    this.opponentPokeballs = []
    if (!this.playerItems) {
      this.playerItems = Array(slots).fill('oran')
    }
    if (!this.opponentItems) {
      this.opponentItems = Array(slots).fill('oran')
    }
    console.log(this.playerItems, this.opponentItems)

  }
}
