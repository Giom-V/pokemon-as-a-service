import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { PickerPokemonComponent } from 'src/app/forms/picker-pokemon/picker-pokemon.component';
import { FirebaseService } from 'src/app/service/firebase.service';
import { PokemonEntries } from '../../../../../shared/src/pokemon-entries';
import { PokemonId } from '../../../../../shared/src/pokemon/types';
import { MatChipInputEvent } from '@angular/material/chips';
import {MatAutocompleteSelectedEvent} from '@angular/material/autocomplete'
import { Badge, DEFAULT_TAGS } from '../../../../../shared/src/badge3';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs';
import {COMMA, ENTER} from '@angular/cdk/keycodes'
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'page-pokemon',
  templateUrl: './page-pokemon.component.html',
  styleUrls: ['./page-pokemon.component.css']
})
export class PagePokemonComponent {
  @ViewChild('picker') picker?: PickerPokemonComponent
  @ViewChild('tagger') tagger?: ElementRef
  @ViewChild('tagInput') tagInput?: ElementRef<HTMLInputElement>
  separatorKeysCodes: number[] = [ENTER, COMMA]
  selectMultiple: boolean = false
  enableTag = false
  view: 'array' | 'map' = 'array'
  viewMap: boolean = false
  pokemon: [PokemonId, number][] = []
  tags: string[] = []
  filteredTags: Observable<string[]>
  tagCtrl = new FormControl()
  exec = {
    applyTags: false
  }
  locationBroken = false

  get isHome() {
    return ['/', ''].includes(window.location.pathname)
  }

  get selection() {
    return this.picker?._selection || []
  }

  constructor(
    private firebase: FirebaseService,
    private snackbar: MatSnackBar,
  ) {
    this.filteredTags = this.tagCtrl.valueChanges.pipe(
      startWith(null),
      map((tag: string | null) => (tag ? this._filter(tag) : DEFAULT_TAGS.slice())),
    );
    this.firebase.subscribeUser(user => {
      if (user) {
        this.enableTag = user.settings.flagTag
        // This should never happen, but it might.
        // The lack of a location may cause NPEs throughout the app.
        // This can be added manually.
        this.locationBroken = user.location === undefined
        // For Map view
        this.pokemon = PokemonEntries(user.pokemon) as [PokemonId, number][]
        // Quick compute sum
        const sum = this.pokemon.map(([_, value]) => value).reduce((prev, curr) => prev + curr)
        if (sum > 10_000 && localStorage['page-pokemon.viewMap'] !== 'false') {
          // For people with a LOT of Pokemon, just don't bother inflating them
          this.viewMap = true
        }
        if (localStorage['page-pokemon.viewMap'] === 'true') {
          this.viewMap = true
        }
      }
    })
  }

  getLabel(pkmn: PokemonId) {
    return new Badge(pkmn).toLabel()
  }

  updateSettings() {
    setTimeout(() => {
      localStorage['page-pokemon.viewMap'] = this.viewMap
    }, 33)
  }

  tag() {
    this.tagger.nativeElement.show()
    if (this.picker._selection.length === 1) {
      const selection = new Badge(this.picker._selection[0].species)
      this.tags = [...selection.defaultTags]
    }
  }

  async clearTags() {
    const selection = new Badge(this.picker._selection[0].species)
    this.tags = [...selection.defaultTags]
    await this.applyTags(false)
  }

  async applyTags(shouldTag: boolean) {
    console.log('Setting tags', this.picker._selection, this.tags)
    this.snackbar.open('Tagging...', '', {duration: 3000})
    
    this.exec.applyTags = true
    window.requestAnimationFrame(async () => {
      try {
        const tagOps = this.picker._selection.map(v => {
          return {
            species: v.species,
            shouldTag,
            tags: this.tags
          }
        })
        await this.firebase.exec('tag', {
          operations: [...tagOps]
        })
        this.firebase.refreshUser()
      } catch (e) {
        this.snackbar.open(e.message, '', {duration: 5000})
      } finally {
        this.tags = []
        this.close()
        this.reset()
        this.exec.applyTags = false
      }
    })
  }

  close() {
    this.tagger.nativeElement.close()
  }

  reset() {
    this.picker.reset()
  }

  remove(tag: string): void {
    const index = this.tags.indexOf(tag);

    if (index >= 0) {
      this.tags.splice(index, 1);
    }
  }

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    // Add our tag
    if (value) {
      this.tags.push(value);
    }

    // Clear the input value
    event.chipInput!.clear();

    this.tagCtrl.setValue(null);
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    this.tags.push(event.option.viewValue);
    this.tagInput.nativeElement.value = '';
    this.tagCtrl.setValue(null);
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return DEFAULT_TAGS.filter(tag => tag.toLowerCase().includes(filterValue));
  }
}
