import { Component, ElementRef, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FirebaseService } from 'src/app/service/firebase.service';
import { LocationService } from 'src/app/service/location.service';
import { getAllPokemon } from '../../../../../shared/src/badge-inflate';
import { Recipe, Recipes } from '../../../../../shared/src/crafting';
import { Requirements } from '../../../../../shared/src/legendary-quests';
import { Globe } from '../../../../../shared/src/locations-list';
import { Users, F } from '../../../../../shared/src/server-types';
import { ItemId } from '../../../../../shared/src/type-item';
import { RecipeId } from '../../../../../shared/src/type-recipes';

@Component({
  selector: 'page-craft',
  templateUrl: './page-craft.component.html',
  styleUrls: ['./page-craft.component.css']
})
export class PageCraftComponent implements OnInit, OnDestroy {
  @ViewChild('crafting') crafting?: ElementRef
  @ViewChild('error') error?: ElementRef
  user: Users.Doc
  availableRecipes: Recipe[] = []
  unavailableRecipes: Recipe[] = []
  selected?: Recipe
  reasons: Partial<Record<ItemId, string>> = {}
  errorMsg: string = ''
  craftCount: number = 1
  exec = {
    craft: false,
  }
  firebaseListener: any

  constructor(
    private firebase: FirebaseService,
    private locations: LocationService,
    private snackbar: MatSnackBar,
  ) {}

  getInventoryCount(item: string) {
    return this.user.items[item as ItemId] ?? 0
  }

  ineligible() {
    if (!this.selected) return true
    for (const [key, value] of Object.entries(this.selected?.input)) {
      if (!this.user.items[key]) {
        return true
      }
      if (value * this.craftCount > this.user.items[key]) {
        return true
      }
    }
    return false
  }

  async getQuestArgs() {
    let location = {...Globe[this.user.location]}
    const loc = await this.locations.getLocation(this.user.location)
    location = {...location, ...loc}

    const questArgs: Requirements = {
      battleStadiumRecord: this.user.battleStadiumRecord,
      currentBadges: getAllPokemon(this.user!),
      pokemon: this.user!.pokemon,
      hiddenItemsFound: this.user!.hiddenItemsFound,
      id: this.firebase.getUid(),
      items: this.user!.items,
      location,
      raidRecord: this.user.raidRecord,
      researchCompleted: this.user.researchCompleted,
      userJoinedDate: 0, // FIXME
      berryGrown: this.user.berryGrown,
      totalTrades: (this.user.trainersTraded ?? 0) + (this.user.gtsTraded ?? 0),
      pokedex: this.user.pokedex!,
      eggsLaid: this.user.eggsLaid,
      moveTutors: this.user.moveTutors,
      friendSafari: this.user.friendSafari,
      itemsCrafted: this.user.itemsCrafted ?? 0,
      voyagesCompleted: this.user.voyagesCompleted ?? 0,
    }
    return questArgs
  }

  isAvailable(recipe: Recipe, args: Requirements) {
    for (const hint of recipe.unlocked.hints) {
      if (!hint.completed(args)) return hint.msg
    }
    return true
  }

  ngOnInit(): void {
    this.firebaseListener = this.firebase.subscribeUser(async user => {
      if (!user) return
      this.user = user
      const args = await this.getQuestArgs()
      this.availableRecipes = []
      this.unavailableRecipes = []
      Object.entries(Recipes).forEach(([key, value]) => {
        const available = this.isAvailable(value, args)
        if (available === true) {
          this.availableRecipes.push(value)
        } else {
          this.unavailableRecipes.push(value)
          this.reasons[value.output] = available // Returns unlock msg 
        }
      })
    })
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  openCraftingDialog(item: ItemId) {
    this.selected = Recipes[item]
    this.crafting.nativeElement.showModal()
  }
  
  reportError(item: ItemId) {
    this.errorMsg = this.reasons[item] ?? 'No error found'
    this.error.nativeElement.showModal()
  }

  async craft() {
    this.exec.craft = true
    window.requestAnimationFrame(async () => {
      try {
        const res = await this.firebase.exec<F.CraftItem.Req, F.CraftItem.Res>('craft_item', {
          craft: [{
            item: this.selected.output as RecipeId,
            count: this.craftCount,
          }]
        })
        this.snackbar.open(`You have crafted ${this.craftCount} ${this.selected.output}`, '', { duration: 5000 })
        this.firebase.refreshUser()
      } catch (e) {
        this.snackbar.open(e, '', { duration: 5000 })
      } finally {
        this.close()
      }
    })    
  }

  /** Close all dialogs on this page. */
  close() {
    this.crafting.nativeElement.close()
    this.error.nativeElement.close()
  }
}
