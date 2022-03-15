import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DialogItemsComponent } from 'src/app/dialogs/picker-items/picker-items.component';
import { PokemonDialogComponent } from 'src/app/dialogs/pokemon-dialog/pokemon-dialog.component';
import { FirebaseService } from 'src/app/service/firebase.service';
import { Badge, MATCH_GTS } from '../../../../../shared/src/badge3';
import { inflate, TPokemon } from '../../../../../shared/src/badge-inflate';
import { BadgeId, PokemonForm, pokemonForms, PokemonGender, PokemonId } from '../../../../../shared/src/pokemon/types';
import { ItemId } from '../../../../../shared/src/type-item';
import { ITEMS } from '../../../../../shared/src/items-list';

interface GtsEntry {
  heldItem: ItemId
  id: string
  legacySpeciesId: BadgeId
  lookingFor: string
  lookingForId: PokemonId
  lookingForItem?: ItemId
  noteworthy: boolean
  species: string
  speciesId: PokemonId
  user: string
  heldItemLabel?: string
  lookingForItemLabel?: string
}

interface GtsListing {
  speciesId: PokemonId,
  lookingForId: PokemonId
  heldItem?: ItemId
  lookingForItem?: ItemId
}

interface Search {
  id?: string
  shiny?: boolean
  gender?: PokemonGender
  form?: PokemonForm
  variant?: number | ''
  item?: string
}

interface Filters {
  offers?: string
  seeking?: string
  regex?: string
  seekingYouHave: boolean
  seekingDuplicates: boolean
  offeringNoHave: boolean
  holdingItem: boolean
  tradeEvo: boolean
}

@Component({
  selector: 'app-page-gts',
  templateUrl: './page-gts.component.html',
  styleUrls: ['./page-gts.component.css']
})
export class PageGtsComponent implements OnInit {
  @ViewChild('items') items: DialogItemsComponent
  @ViewChild('pokemon') pokemon: PokemonDialogComponent
  private userPokemon?: TPokemon
  availablePokemonFormList = pokemonForms
  myListings: GtsEntry[] = []
  publicListings: GtsEntry[] = []
  filterListings: GtsEntry[] = []
  search: Search = {}
  filter: Filters = {
    holdingItem: false,
    tradeEvo: false,
    seekingDuplicates: false,
    offeringNoHave: false,
    seekingYouHave: false,
  }

  get count() {
    return this.filterListings.length
  }

  get cols() {
    return Math.floor(window.innerWidth / 300)
  }

  constructor(
    private firebase: FirebaseService,
    private snackbar: MatSnackBar,
  ) { }

  ngOnInit(): void {
    this.firebase.subscribeUser(user => {
      if (user) {
        this.userPokemon = user.pokemon
      }
    })
  }

  openItems() {
    this.items!.open()
  }

  async postListing() {
    // Merge all form fields together
    const lookingForPokemon = Badge.fromLegacy(this.search.id)
    lookingForPokemon.personality.form = this.search.form
    lookingForPokemon.personality. gender = this.search.gender
    if (lookingForPokemon.personality.gender === '') {
      lookingForPokemon.personality.gender = undefined
    }
    if (this.search.variant !== '') {
      lookingForPokemon.personality.variant = this.search.variant
    }
    lookingForPokemon.personality.shiny = this.search.shiny
    // Update our variable
    const lookingForPokemonId = lookingForPokemon.toString()
    const searchId = this.pokemon._selection[0].species
    const heldItem = this.items._selection[0]?.item ?? undefined
    const msg = (() => {
      let out = `Trading your ${new Badge(searchId).toLabel()}`
      if (heldItem) {
        out += ` holding ${heldItem}`
      }
      out += ` and seeking ${lookingForPokemon.toString()}`
      if (this.search.item) {
        out += ` holding ${this.search.item}`
      }
      return out
    })()
    this.snackbar.open(msg, '', {
      duration: 3000,
    })
    // Send to GTS
    const listing: GtsListing = {
      speciesId: searchId,
      lookingForId: lookingForPokemonId
    };
    if (heldItem) {
      listing.heldItem = heldItem
    }
    if (this.search.item) {
      listing.lookingForItem = this.search.item as ItemId
    }
    try {
      await this.firebase.exec('gts_upload', listing)
      // Reset our globals
      this.pokemon.reset()
      this.items.reset()
      // this._loadGts();
      this.snackbar.open('Posting is now available!', '', {duration: 3000})
    } catch (e: any) {
      this.snackbar.open(e, '', { duration: 5000 })
    }
  }

  async loadListings() {
    try {
      const res = await this.firebase.exec('gts_query')
      this.publicListings = res.data.map(x => ({
        ...x,
        heldItemLabel: x.heldItem ? ITEMS[x.heldItem].label : undefined,
        lookingForItemLabel: x.lookingForItem ? ITEMS[x.lookingForItem].label : undefined,
      }))
      this.filterListings = this.publicListings
      this.refilter()
    } catch (e: any) {
      this.snackbar.open(e.message, '', {duration: 5000})
    }
  }

  async inquireListing(gtsEntry: GtsEntry) {
    this.pokemon.open()
    this.pokemon.match(gtsEntry.lookingForId)
    const subscription = this.pokemon.events.subscribe(async event => {
      if (event === 'CLOSE' && this.pokemon._selection.length === 1) {
        console.log(`Trade ${this.pokemon._selection[0].species} for ${gtsEntry.id}`)
        console.log(gtsEntry)
        this.snackbar.open(`Performing trade...`,
          '', {duration: 5000})
        try {
          const res = await this.firebase.exec('gts_trade', {
            tradeId: gtsEntry.id,
            tradeSpeciesId: this.pokemon._selection[0].species
          })
          this.snackbar.open(res.data.html, '', {duration: 3000})
        } catch (e: any) {
          this.snackbar.open(e.message, '', {duration: 3000})
        }
      } else {
        this.pokemon.reset()
        this.snackbar.open(`Wanted 1 selection, got ${this.pokemon._selection.length}`,
          '', {duration: 5000})
      }
      subscription.unsubscribe()
    })
  }

  refilter() {
    const pkmn = inflate(this.userPokemon)
    this.filterListings = this.publicListings.filter(listing => {
      const seekingMatch = Badge.match(listing.lookingForId, pkmn, MATCH_GTS)
      const offerMatch = Badge.match(listing.speciesId, pkmn, MATCH_GTS)
      if (!!this.filter.offers &&
          !listing.lookingFor.toLowerCase().includes(this.filter.offers.toLowerCase())) {
        return false
      }
      if (!!this.filter.seeking &&
          !listing.species.toLowerCase().includes(this.filter.seeking.toLowerCase())) {
        return false
      }
      if (!!this.filter.regex) {
        const filterString = `Offering ${listing.species} Seeking ` +
          `${listing.lookingFor} Holding ${listing.heldItemLabel} ` +
          `Seeking ${listing.lookingForItemLabel} from you!`
        const regex = new RegExp(this.filter.regex)
        if (!regex.test(filterString)) {
          return false
        }
      }
      if (this.filter.seekingYouHave && !seekingMatch.match) {
        return false
      }
      if (this.filter.seekingDuplicates && seekingMatch.count < 2) {
        return false
      }
      if (this.filter.offeringNoHave && offerMatch.count > 0) {
        return false
      }
      if (this.filter.holdingItem && !listing.heldItem) {
        return false
      }
      if (this.filter.tradeEvo && !listing.noteworthy) {
        return false
      }
      return true
    })
  }
}
