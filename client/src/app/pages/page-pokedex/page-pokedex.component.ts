import { Component, OnInit, OnDestroy } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import {Region, regions} from '../../../../../shared/src/pokedex'
import {Pokemon, Badge, MATCH_REQS} from '../../../../../shared/src/badge3'
import { BadgeId, PokemonGender, PokemonId } from '../../../../../shared/src/pokemon/types';
import * as Pkmn from '../../../../../shared/src/pokemon';
import {TPokemon} from '../../../../../shared/src/badge-inflate';
import {ObjectEntries} from '../../../../../shared/src/object-entries';
import { LinksService } from 'src/app/links.service';
import { MoveId, MoveTypeMap } from '../../../../../shared/src/type-move-meta';
import { CATCH_CHARM_BW } from '../../../../../shared/src/quests';
import { BerryId, ItemId } from '../../../../../shared/src/type-item';
import { ITEMS } from '../../../../../shared/src/items-list';
import { MatTabChangeEvent } from '@angular/material/tabs';

interface DexRegion {
  label: string
  total: number
  count: number
  sprites: Sprite[]
  emoji: string
}

interface Sprite {
  badge: PokemonId
  registered: boolean
}

interface MoveDex {
  name: string
  registered: boolean
}

interface BerryDex {
  name: string
  label: string
  registered: boolean
}

interface Gate {
  movedex: boolean
  berrydex: boolean
}

const LAZY_LOAD_MS = 500

@Component({
  selector: 'app-page-pokedex',
  templateUrl: './page-pokedex.component.html',
  styleUrls: ['./page-pokedex.component.css']
})
export class PagePokedexComponent implements OnInit, OnDestroy {
  pokedexBadges: number[] = []
  registered: DexRegion[] = []
  living: DexRegion[] = []
  shiny: DexRegion[] = []
  unown: DexRegion = {
    count: -1,
    label: '',
    sprites: [],
    total: 0,
    emoji: '',
  }
  variants: DexRegion = {
    count: -1,
    label: '',
    sprites: [],
    total: 0,
    emoji: '',
  }
  variantsFr: string = ''
  userPokemon?: TPokemon
  userItems?: Record<ItemId, number>
  moves: MoveDex[] = Object.keys(MoveTypeMap)
    .map(name => ({name, registered: false}))
  berries: BerryDex[] = Object.entries(ITEMS)
    .filter(([_, value]) => value.category === 'berry')
    .map(([key, v]) => ({name: key, registered: false, label: v.label}))
  gate: Gate = {
    movedex: false,
    berrydex: false,
  }
  loaded: boolean = false
  firebaseListener: any

  get registeredMoves() {
    return this.moves.filter(m => m.registered).length
  }

  get registeredBerries() {
    return this.berries.filter(m => m.registered).length
  }

  constructor(private firebase: FirebaseService, private links: LinksService) { }

  ngOnInit(): void {
    this.links.init().then(() => {
      this.variantsFr = this.links.templates!.variants
    })
    this.firebaseListener = this.firebase.subscribeUser(async user => {
      if (user && !this.loaded) {
        this.loaded = true
        this.loadRegisteredDex() // Run in parallel

        this.userPokemon = user.pokemon
        this.userItems = user.items as unknown as Record<ItemId, number>
        this.gate.movedex = user.hiddenItemsFound.includes(CATCH_CHARM_BW)
        this.gate.berrydex = user.berryGrown > 200
      }
    })
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  getRegionEmoji(r: Region, curr: number) {
    if (r.total === curr) {
      return '🎉' // Is complete
    }
    if (r.total * 0.4 <= curr) {
      return '🎈' // Catching charm worthy
    }
    return '' // Nothing yet
  }

  async loadRegisteredDex() {
    await this.pullPokedexSprites()
    this.registered = regions.slice(1, 7).map(r => {
      const sprites = this.getPokedexSprites(r.range, r.key)
      return {
        label: r.label,
        total: r.total,
        count: sprites.filter(r => r.registered).length,
        sprites,
        emoji: this.getRegionEmoji(r, sprites.filter(r => r.registered).length)
      }
    })
  }

  lazyLoad(event: MatTabChangeEvent) {
    console.debug('Load', event.index)
    switch (event.index) {
      case 1: // Living Dex
        if (this.living.length > 0) return // Already done
        setTimeout(() => {
          this.living = regions.slice(1, 7).map(r => {
            const sprites = this.getSprites(r.range, 'living', this.userPokemon)
            return {
              label: r.label,
              total: r.total,
              count: sprites.filter(r => r.registered).length,
              sprites,
              emoji: this.getRegionEmoji(r, sprites.filter(r => r.registered).length)
            }
          })
        }, LAZY_LOAD_MS) // Jump to tab, then run.
        break;
      case 2: // Shiny Dex
        if (this.shiny.length > 0) return // Already done
        setTimeout(() => {
          this.shiny = regions.slice(1, 7).map(r => {
            const sprites = this.getSprites(r.range, 'shiny', this.userPokemon)
            return {
              label: r.label,
              total: r.total,
              count: sprites.filter(r => r.registered).length,
              sprites,
              emoji: this.getRegionEmoji(r, sprites.filter(r => r.registered).length)
            }
          })
        }, LAZY_LOAD_MS)
        break;
      case 3: // Unown
        if (this.unown.sprites.length > 0) return // Already done
        setTimeout(() => {
          const unownSprites = this.getUnownSprites(this.userPokemon)
          this.unown = {
            label: 'Unown',
            total: 28,
            count: unownSprites.filter(r => r.registered).length,
            sprites: unownSprites,
            emoji: ''
          }
        }, LAZY_LOAD_MS)
        break;
      case 4: // Variants
        if (this.variants.sprites.length > 0) return // Already done
        setTimeout(() => {
          const variantSprites = this.getVariantSprites(this.userPokemon)
          this.variants = {
            label: 'Variants',
            total: variantSprites.length,
            count: variantSprites.filter(r => r.registered).length,
            sprites: variantSprites,
            emoji: '',
          }
        }, LAZY_LOAD_MS)
        break;
      case 5: // Moves
        this.hasMoves()
        break;
      case 6: // Berries
        this.hasBerries()
        break;
    }
  }

  async pullPokedexSprites() {
    if (this.pokedexBadges.length) return this.pokedexBadges // Cache!
    const res = await this.firebase.exec('user_pokedex')
    this.pokedexBadges = [...Object.values(res.data).flat()] as number[]
    return []
  }

  getPokedexSprites(range: [number, number], region: string) {
    const sprites: Sprite[] = []
    for (let i = range[0]; i <= range[1]; i++) {
      sprites.push({
        badge: Pokemon(i),
        registered: this.pokedexBadges.includes(i),
      })
    }
    return sprites
  }

  getSprites(range: [number, number], filter: 'living' | 'shiny', pokemon: TPokemon) {
    const sprites: Sprite[] = []
    const keys = Object.keys(pokemon) as PokemonId[]

    for (let i = range[0]; i <= range[1]; i++) {
      let registered = false
      const badge = new Badge(Pokemon(i))
      if (filter === 'living') {
        registered = Badge.match(Pokemon(i), keys, MATCH_REQS).match
      } else if (filter === 'shiny') {
        badge.personality.shiny = true
        registered = Badge.match(Pokemon(i, {shiny: true}), keys, MATCH_REQS).match
      }
      sprites.push({
        badge: badge.toString(),
        registered,
      })
    }
    return sprites
  }

  getUnownSprites(pokemon: TPokemon) {
    const forms = Pkmn.get('potw-201')!.syncableForms!.slice(0, 28)
    const keys = Object.keys(pokemon) as PokemonId[]
    const sprites: Sprite[] = []
    forms!.forEach(form => {
      const badge = Pokemon(201, {form})
      sprites.push({
        badge,
        registered: Badge.match(badge, keys, MATCH_REQS).match
      })
    })
    return sprites
  }

  processVariantSprite(sprites: Sprite[], keys: PokemonId[], badge: PokemonId) {
    const registered = Badge.match(badge, keys, MATCH_REQS).match
    sprites.push({badge, registered})
  }

  getVariantSprites(pokemon: TPokemon) {
    const sprites: Sprite[] = []
    const keys = Object.keys(pokemon) as PokemonId[]

    for (const [badgeId, pokemon] of ObjectEntries(Pkmn.datastore)) {
      if (!pokemon.novelMoves || !pokemon.novelMoves.length) continue;
      // Skip var0 Pokémon
      for (let i = 1; i < pokemon.novelMoves.length; i++) {
        const id = parseInt(badgeId.substring(5))
        let badge;
        if (pokemon.gender) {
          for (const gender of new Set(pokemon.gender)) {
            badge = Pokemon(id, {gender: gender as PokemonGender, variant: i})
            this.processVariantSprite(sprites, keys, badge)
            // badge = Pokemon(id, {gender: gender as PokemonGender, variant: i, shiny: true})
            // this.processVariantSprite(sprites, keys, badge)
          }
        } else if (pokemon.syncableForms) {
          for (const form of pokemon.syncableForms) {
            badge = Pokemon(id, {form, variant: i})
            this.processVariantSprite(sprites, keys, badge)
            // badge = Pokemon(id, {form, variant: i, shiny: true})
            // this.processVariantSprite(sprites, keys, badge)
          }
        } else {
          badge = Pokemon(id, {variant: i})
          this.processVariantSprite(sprites, keys, badge)
          // badge = Pokemon(id, {variant: i, shiny: true})
          // this.processVariantSprite(sprites, keys, badge)
        }
      }
    }

    return sprites
  }

  hasMoves() {
    if (!this.userPokemon) return
    for (let i = 0; i < this.moves.length; i++) {
      this.moves[i].registered = false
      for (const [key, value] of Object.entries(this.userPokemon)) {
        const badge = new Badge(key)
        const pkmn = Pkmn.get(badge.toLegacyString())
        if (pkmn.move.includes(this.moves[i].name as MoveId)) {
          this.moves[i].registered = true
        }
      }
    }
  }

  hasBerries() {
    if (!this.userItems) return
    for (let i = 0; i < this.berries.length; i++) {
      const {name} = this.berries[i]
      if (this.userItems[name]) {
        this.berries[i].registered = true
      }
    }
  }
}
