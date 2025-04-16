import { Component, OnInit, OnDestroy } from '@angular/core';
import { FirebaseService, FirebaseListener } from 'src/app/service/firebase.service';
import {Users, F, Chamber, PurificationChamber} from '../../../../../shared/src/server-types'
import {getNextPlotCost} from '../../../../../shared/src/farming'
import { Pokemon } from '../../../../../shared/src/badge3';
import { rank } from '../../../../../shared/src/purification';

@Component({
  selector: 'app-purification',
  templateUrl: './page-purification.component.html',
  styleUrl: './page-purification.component.css'
})
export class PagePurificationComponent implements OnInit, OnDestroy {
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

  get nextChamberCost() {
    return getNextPlotCost(this.chamberCount)
  }

  constructor(
    private firebase: FirebaseService,
  ) {}

  ngOnInit() {
    this.firebaseListener = this.firebase.subscribeUser(user => {
      this.chamberCount = user.purificationChambers ?? 0
      this.purificationCount = user.purified ?? 0
      // TODO: Fetch chambers document
    })
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  isReady(c: Chamber) {
    return c.timestampReady < Date.now()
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

  getPulseSize(chamber: Chamber) {
    const radius = Math.min(2, rank(chamber))
    return `${radius}px`
  }
}
