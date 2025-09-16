import { AfterViewInit, Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { FirebaseService, FirebaseListener } from 'src/app/service/firebase.service';
import {Users, F, Chamber, PurificationChamber} from '../../../../../shared/src/server-types'
import {getNextPlotCost} from '../../../../../shared/src/farming'
import { Pokemon } from '../../../../../shared/src/badge3';
import { rank } from '../../../../../shared/src/purification';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BadgeId, PokemonId, Type } from '../../../../../shared/src/pokemon/types';
import { PokemonDialogComponent } from 'src/app/dialogs/pokemon-dialog/pokemon-dialog.component';
import { Badge, MATCH_FILTER, MATCH_REQS } from '../../../../../shared/src/badge3';

@Component({
  selector: 'app-purification',
  templateUrl: './page-purification.component.html',
  styleUrl: './page-purification.component.css'
})
export class PagePurificationComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('pokemon') pokemon?: PokemonDialogComponent
  chamberCount = -1
  purificationCount = -1
  chambers: Chamber[] = [{
    timestampReady: 1,
    species: [
      Pokemon(9),
      Pokemon(3),
      Pokemon(6),
    ],
    center: Pokemon(10, {}, [], [], ['💔']),
  }]
  firebaseListener: FirebaseListener
  firebaseChambersListener: any
  exec = {
    purchase: false,
    chamber: false,
  }
  _selection: PokemonId[] = []
  selection?: string
  pickEvent: 'PERIMETER' | 'CENTER' = 'CENTER'
  pickChamber = -1
  pickIndex = -1

  get nextChamberCost() {
    return getNextPlotCost(this.chamberCount)
  }

  constructor(
    private firebase: FirebaseService,
    private snackbar: MatSnackBar,
  ) {}

  ngOnInit() {
    this.firebaseListener = this.firebase.subscribeUser(user => {
      this.chamberCount = user.purificationChambers ?? 0
      this.purificationCount = user.purified ?? 0
      if (this.firebaseChambersListener === undefined) {
        // Fetch chambers document
        this.firebaseChambersListener = this.firebase.dbListen(['purification', this.firebase.getUid()], (doc) => {
          console.log('user chambers: ', this.chamberCount)
          if (!doc.exists()) {
            this.chambers = Array(this.chamberCount ?? 0).fill({
              timestampReady: Date.now() + 1000 * 60 * 60 * 24 * 10,
              species: [],
            })
            return;
          }
          const data = doc.data() as PurificationChamber
          this.chambers = Object.values(data.chambers)
          for (let i = 0; i < this.chambers.length; i++) {
            if (this.chambers[i].species === undefined) {
              this.chambers[i].species = []
            }
          }
          console.debug(this.chambers)
          while (this.chambers.length < this.chamberCount) {
            this.chambers.push({
              timestampReady: Date.now() + 1000 * 60 * 60 * 24 * 10,
              species: [],
            })
          }
        })
      }
    })
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
    this.firebaseChambersListener?.()
  }

  ngAfterViewInit() {
    this.pokemon!.selection.subscribe(pkmn => {
      this._selection = pkmn.slice(0, 1)
      this.selection = this._selection.map(x => new Badge(x).toLabel()).join(', ')
    })
    this.pokemon!.events.subscribe(event => {
      if (event === 'CLOSE') {
        if (!this.selection.length) return
        if (this.pickEvent === 'PERIMETER') {
          if (this.chambers[this.pickChamber].species[this.pickIndex]) {
            const approve = confirm(`Withdraw ${this.selection} from this chamber?`)
            if (approve) {
              this.withdrawFromChamberPerimeter(this._selection[0])
            }  
          } else {
            const approve = confirm(`Place ${this.selection} into this chamber?`)
            if (approve) {
              this.insertIntoChamberPerimeter(this._selection[0])
            }
          }
        } else if (this.pickEvent === 'CENTER') {
          if (this.pickIndex === -1) {
            const approve = confirm(`Withdraw ${this.selection} into this chamber?`)
            if (approve) {
              this.withdrawFromChamberCenter(this._selection[0])
            }
          } else {
            const approve = confirm(`Place ${this.selection} into this chamber?`)
            if (approve) {
              this.insertIntoChamberCenter(this._selection[0])
            }
          }
        }
        this.pokemon!.clearSelection()
      }
    })
  }

  isReady(c: Chamber) {
    return c.timestampReady < Date.now() && c.center !== undefined
  }

  debug(c: Chamber) {
    return `
      ${c.center}: ${c.species}

      ${new Date(c.timestampReady).toString()} -> ${new Date().toString()}

      Rank: ${rank(c)}
    `
  }

  speciesTransform(index: number, count: number) {
    const speciesOrbitRadius = 200;
    // Calculate angle for even distribution
    // Offset by -90 degrees ( -PI/2 radians) to start from the top
    const angleRad = (index / count) * 2 * Math.PI - (Math.PI / 2);

    // Calculate position relative to the center
    // Use speciesOrbitRadius for positioning the species themselves
    const x = speciesOrbitRadius * Math.cos(angleRad);
    const y = speciesOrbitRadius * Math.sin(angleRad);

    // Create the transform style
    // We position the element absolutely at 50% 50%, then translate it
    // Need to translate by x, y AND offset by -50% of sprite size to center the sprite *itself*
    // However, a simpler way is often to use absolute positioning top/left directly
    // Let's try the transform approach first for potentially smoother animations if radius changes
    // The transform below moves the *center* of the sprite to the calculated (x, y) offset from the container center
    return `translate(${x}px, ${y}px)`;
  }

  getPulseSize(chamber?: Chamber) {
    if (chamber === undefined || chamber.species === undefined) {
      return '0px'
    }
    if (chamber.species.length === 0) {
      return '0px'
    }
    const radius = Math.min(2, rank(chamber))
    return `${radius}px`
  }

  purchase() {
    this.exec.purchase = true
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec<unknown, F.PurificationPurchase.Res>('purification_purchase', {})
      } catch (e) {
        this.snackbar.open(e.message, '', {
          duration: 5000,
        })
      } finally {
        this.exec.purchase = false
      }
    })
  }

  selectPerimeter(chamber: number, index?: number) {
    this.pickEvent = 'PERIMETER'
    this.pickChamber = chamber
    this.pickIndex = index ?? this.chambers[this.pickChamber].species?.length ?? 0
    this.pokemon!.usePredicate(x => {
      return !new Badge(x).isShadow
    })
    this.pokemon!.open()
  }

  selectCenter(chamber: number) {
    this.pickEvent = 'CENTER'
    this.pickChamber = chamber
    this.pickIndex = 0
    this.pokemon!.usePredicate(x => {
      return new Badge(x).isShadow
    })
    this.pokemon!.open()
  }

  withdrawCenter(chamber: number) {
    const approve = confirm('Withdraw this Pokémon?')
    if (!approve) return
    this.pickEvent = 'CENTER'
    this.pickChamber = chamber
    this.pickIndex = -1
    this.withdrawFromChamberCenter(this.chambers[this.pickChamber].center)
  }

  async insertIntoChamberPerimeter(pokemon: PokemonId) {
    this.exec.chamber = true
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec<F.PurificationUpdate.Req, F.PurificationUpdate.Res>('purification_update', {
          confirmWithdrawl: false,
          chamberIndex: this.pickChamber,
          index: this.pickIndex,
          species: pokemon,
          setOrRemove: true,
        })
      } catch (e) {
        this.snackbar.open(e.message, '', {
          duration: 5000,
        })
      } finally {
        this.exec.chamber = false
      }
    })
  }

  async insertIntoChamberCenter(pokemon: PokemonId) {
    this.exec.chamber = true
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec<F.PurificationUpdate.Req, F.PurificationUpdate.Res>('purification_update', {
          confirmWithdrawl: false,
          chamberIndex: this.pickChamber,
          center: pokemon,
          setOrRemove: true,
        })
      } catch (e) {
        this.snackbar.open(e.message, '', {
          duration: 5000,
        })
      } finally {
        this.exec.chamber = false
      }
    })
  }

  async withdrawFromChamberPerimeter(pokemon: PokemonId) {
    this.exec.chamber = true
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec<F.PurificationUpdate.Req, F.PurificationUpdate.Res>('purification_update', {
          confirmWithdrawl: true,
          chamberIndex: this.pickChamber,
          index: this.pickIndex,
          species: pokemon,
          setOrRemove: false,
        })
        this.snackbar.open('Removed this Pokémon', '', {
          duration: 3000,
        })
        this.firebase.refreshUser()
      } catch (e) {
        this.snackbar.open(e.message, '', {
          duration: 5000,
        })
      } finally {
        this.exec.chamber = false
      }
    })
  }

  async withdrawFromChamberCenter(pokemon: PokemonId) {
    this.exec.chamber = true
    window.requestAnimationFrame(async () => {
      try {
        const {data} = await this.firebase.exec<F.PurificationUpdate.Req, F.PurificationUpdate.Res>('purification_update', {
          confirmWithdrawl: true,
          chamberIndex: this.pickChamber,
          center: pokemon,
          setOrRemove: false,
        })
        if (data.purified) {
          this.snackbar.open("You purified this Pokémon's heart", '', {
            duration: 3000,
          })
        } else {
          this.snackbar.open('Withdrew this Pokémon', '', {
            duration: 3000,
          })
        }
      } catch (e) {
        this.snackbar.open(e.message, '', {
          duration: 5000,
        })
      } finally {
        this.exec.chamber = false
      }
    })
  }
}
