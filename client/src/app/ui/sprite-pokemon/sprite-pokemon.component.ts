import { OnChanges, ViewChild } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { SimpleChange } from '@angular/core';
import { Component, Input, OnInit } from '@angular/core';
import {BadgeId, PokemonId} from '../../../../../shared/src/pokemon/types'
import {Badge} from '../../../../../shared/src/badge3'
import {pkmn} from '../../../../../shared/src/sprites'
import * as P from '../../../../../shared/src/type-pokemon'
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { PokedexDialog } from 'src/app/dialogs/pokedex/pokedex.component';
import { ViewContainerRef } from '@angular/core';
import { NgModuleRef } from '@angular/core';
import { ManagerService } from 'src/app/dialogs/manager.service';
import { ElementRef } from '@angular/core';
import { ItemId } from '../../../../../shared/src/type-item';
import { ITEMS } from '../../../../../shared/src/items-list';

/**
 * A canonical list of all mega sprites I've added into the game.
 * Ideally this will include every mega at the end. Until then,
 * this will designate which sprites can be shown. Otherwise,
 * they will revert to the default Pokémon sprite rather than
 * showing undefined.
 */
const validMegas = [
  P.Venusaur,
  P.Charizard,
  P.Blastoise,
  // P.Beedrill,
  // P.Pidgeot,
  // P.Alakazam,
  // P.Gengar,
  // P.Gyarados,
  // P.Kangashkan,
  // P.Pinsir,
  // P.Aerodactyl,
  // P.Mewtwo,
  P.Ampharos,
  // P.Steelix,
  // P.Scizor,
  // P.Heracross,
  // P.Houndoom,
  // P.Tyranitar,
  // P.Sceptile,
  // P.Blaziken,
  // P.Swampert,
  // P.Gardevoir,
  // P.Medicham,
  // P.Aggron,
  // P.Sableye,
  // P.Mawile,
  P.Manectric,
  // P.Sharpedo,
  // P.Camerupt,
  // P.Altaria,
  // P.Banette,
  // P.Glalie,
  // P.Salamence,
  // P.Metagross,
  // P.Latios,
  // P.Latias,
  // P.Kyogre,
  // P.Groudon,
  // P.Rayquaza,
  // P.Lopunny,
  // P.Garchomp,
  // P.Abomasnow,
  // P.Gallade,
  // P.Audino,
  // P.Diancie,
]

@Component({
  selector: 'sprite-pokemon',
  templateUrl: './sprite-pokemon.component.html',
  styleUrls: ['./sprite-pokemon.component.css']
})
export class SpritePokemonComponent implements OnChanges {
  @Input('badge') badge?: PokemonId | string
  @Input('held') held?: ItemId | string
  @Input('dialog') showDialog = false
  @Input('tag') canTag = false
  @ViewChild('dialog') dialog?: ElementRef
  @ViewChild('ddex') ddex?: ElementRef<PokedexDialog>
  @ViewChild('img') img: ElementRef<HTMLImageElement>
  src?: string
  alt?: string
  var?: number
  classes?: string

  constructor(private dialogs: ManagerService) { }

  ngOnChanges(changes: SimpleChanges) {
    const newv = changes['badge'].currentValue
    if (newv !== undefined && newv !== "") {
      const pkmnBadge = new Badge(newv)
      const megaPath = this.isMegaEvolution()
      if (megaPath) {
        const path = pkmnBadge.toSprite()
        if (validMegas.includes(path)) {
          /**
           * Mega sprites have the `-mega` appended to the end.
           * Examples:
           *   'potw-003-mega'
           *   'potw-003-shiny-mega'
           *   'potw-006-megax'
           */
          this.src = pkmn(path  + megaPath as any)
        } else {
          this.src = pkmn(path)
        }
      } else {
        this.src = pkmn(pkmnBadge.toSprite())
      }
      this.alt = pkmnBadge.toLabel()
      this.var = pkmnBadge.personality.variant
      this.classes = `var${this.var}`
    } else {
      this.src = ''
      this.alt = 'N/A'
      this.var = 0
      this.classes = ''
    }
  }

  isMegaEvolution() {
    if (this.held && ITEMS[this.held] && ITEMS[this.held].category === 'megastone') {
      // Let's assume people are using the right megastone
      // This is for sprite rendering only, not having any backend effect
      if (this.held.endsWith('x')) return '-megax'
      if (this.held.endsWith('y')) return '-megay'
      return '-mega'
    }
    return false
  }

  openDialog() {
    if (this.showDialog) {
      this.dialogs.openPokedex({
        badge: this.badge as PokemonId,
      }, this.canTag)
    }
  }
}
