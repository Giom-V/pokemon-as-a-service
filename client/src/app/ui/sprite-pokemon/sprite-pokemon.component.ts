import { OnChanges, ViewChild } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { SimpleChange } from '@angular/core';
import { Component, Input, OnInit } from '@angular/core';
import {PokemonId} from '../../../../../shared/src/pokemon/types'
import {Badge} from '../../../../../shared/src/badge3'
import {pkmn} from '../../../../../shared/src/sprites'
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { PokedexDialog } from 'src/app/dialogs/pokedex/pokedex.component';
import { ViewContainerRef } from '@angular/core';
import { NgModuleRef } from '@angular/core';
import { ManagerService } from 'src/app/dialogs/manager.service';
import { ElementRef } from '@angular/core';

@Component({
  selector: 'sprite-pokemon',
  templateUrl: './sprite-pokemon.component.html',
  styleUrls: ['./sprite-pokemon.component.css']
})
export class SpritePokemonComponent implements OnChanges {
  @Input('badge') badge?: PokemonId | string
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
      this.src = pkmn(pkmnBadge.toSprite())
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

  load() {
    // this.img!.nativeElement.classList.add('loaded')
  }

  openDialog() {
    if (this.showDialog) {
      this.dialogs.openPokedex({
        badge: this.badge as PokemonId,
      }, this.canTag)
    }
  }
}
