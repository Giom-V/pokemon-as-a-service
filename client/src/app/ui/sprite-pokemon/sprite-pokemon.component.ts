import { OnChanges, ViewChild } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { Component, Input } from '@angular/core';
import { PokemonId } from '../../../../../shared/src/pokemon/types'
import {Badge} from '../../../../../shared/src/badge3'
import {pkmn} from '../../../../../shared/src/sprites'
import * as P from '../../../../../shared/src/type-pokemon'
import { PokedexDialog } from 'src/app/dialogs/pokedex/pokedex.component';
import { ManagerService } from 'src/app/dialogs/manager.service';
import { ElementRef } from '@angular/core';
import { ITEMS, ItemId } from '../../../../../shared/src/items-list';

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
  P.Beedrill,
  P.Pidgeot,
  P.Alakazam,
  P.Gengar,
  P.Kangaskhan,
  P.Pinsir,
  P.Gyarados,
  P.Aerodactyl,
  P.Mewtwo,
  P.Ampharos,
  P.Steelix,
  P.Scizor,
  P.Heracross,
  P.Houndoom,
  P.Tyranitar,
  P.Sceptile,
  P.Blaziken,
  P.Swampert,
  P.Gardevoir,
  P.Sableye,
  P.Mawile,
  P.Aggron,
  P.Medicham,
  P.Manectric,
  P.Sharpedo,
  P.Camerupt,
  P.Altaria,
  P.Banette,
  P.Glalie,
  P.Salamence,
  P.Metagross,
  P.Latias,
  P.Latios,
  P.Kyogre,
  P.Groudon,
  P.Rayquaza,
  P.Lopunny,
  P.Garchomp,
  P.Abomasnow,
  P.Gallade,
  P.Audino,
  P.Diancie,
]

// See https://msikma.github.io/pokesprite/overview/dex-gen8.html for more icons

@Component({
  selector: 'sprite-pokemon',
  templateUrl: './sprite-pokemon.component.html',
  styleUrls: ['./sprite-pokemon.component.css']
})
export class SpritePokemonComponent implements OnChanges {
  @Input('animate') animate?: boolean = false
  @Input('badge') badge?: PokemonId | string
  @Input('held') held?: ItemId | string
  @Input('dialog') showDialog = false
  @Input('uncaught') uncaught = false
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
        if (validMegas.includes(path.replace('-shiny', ''))) {
          /**
           * Mega sprites have the `-mega` appended to the end.
           * Examples:
           *   'potw-003-mega'
           *   'potw-003-shiny-mega'
           *   'potw-006-megax'
           */
          this.src = pkmn(path  + megaPath as any)
          console.debug(path, megaPath, this.src)
        } else {
          this.src = pkmn(path)
        }
      } else {
        this.src = pkmn(pkmnBadge.toSprite())
      }
      this.alt = pkmnBadge.toLabel()
      this.var = pkmnBadge.personality.variant
      this.classes = (() => {
        const clist = []
        if (this.var) {
          clist.push(`var${this.var}`)
        }
        if (pkmnBadge.personality.shiny) {
          clist.push('shiny')
        }
        // TODO: Merge into core badge file
        const {number1, number2, number3, number4} = pkmnBadge.personality.debug
        // Come up with a deterministic way* to get size
        // ID & PokeBall & gender & shiny & Location
        const sizeModifier = (pkmnBadge.id + (number1 & 31) + (number2 & 12) + (number2 & 2) + number4) % 64
        if (this.animate) {
          clist.push('animate')
        }
        if (sizeModifier === 62) {
          // console.debug(`${pkmnBadge.toLabel()} -> ${pkmnBadge.toString()} is XXS`)
          clist.push('xxs')
        }
        if (sizeModifier === 63) {
          // console.debug(`${pkmnBadge.toLabel()} -> ${pkmnBadge.toString()} is XXL`)
          clist.push('xxl')
        }
        return clist.join(' ')
      })()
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
      }, this.canTag, this.uncaught)
    }
  }
}
