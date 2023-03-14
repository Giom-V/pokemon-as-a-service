import { Component } from '@angular/core';
import { MoveId, MoveTypeMap } from '../../../../../shared/src/type-move-meta';
import { ManagerService } from '../manager.service';
import { zMovePower, zMoveMapping } from '../../../../../shared/src/zmoves'
import { FirebaseService } from 'src/app/service/firebase.service';

@Component({
  selector: 'dialog-movedex',
  templateUrl: './movedex.component.html',
  styleUrls: ['./movedex.component.css']
})
export class MovedexComponent {
  move?: MoveId
  attackKey?: string
  power?: string
  metadata?: any
  accuracy?: string
  showZMove = false
  firebaseListener: any

  get zpower() {
    const zpower = zMovePower(this.metadata?.power ?? 0)
    if (zpower) {
      return Math.round(zpower * 100 - 20)
    }
    return 0
  }

  get zmoveName() {
    if (!this.metadata) return 'Z-Null'
    if (this.metadata.power === 0) return `Z-${this.metadata.name}`
    return zMoveMapping[this.metadata.type]
  }

  get moveIcon() {
    if (!this.metadata) return ''
    if (!this.metadata.power) return 'pending'
    if (this.attackKey === 'Physical') return 'flare'
    return 'visibility'
  }

  constructor(
    private dialogs: ManagerService,
    private firebase: FirebaseService,
  ) { }

  openDialog(move: MoveId) {
    this.move = move
    this.metadata = MoveTypeMap[move]!
    this.attackKey = this.metadata.attackKey === 'attack' ?
      'Physical' :
      'Special'
    this.power = this.metadata.power === 0 ?
      '--' :
      Math.round(this.metadata.power * 100 - 20).toString()
    this.accuracy = this.metadata.accuracy === Infinity ?
      '--' :
      `${Math.round(this.metadata.accuracy * 100)}%`
    this.firebaseListener = this.firebase.subscribeUser(user => {
      if (!user) return
      if (user && user.items.zpowerring && !move.startsWith('G-Max') && !move.startsWith('Max ')) {
        this.showZMove = true
      }
    })
  }

  close() {
    this.dialogs.closeMovedex()
    this.firebaseListener?.unsubscribe()
  }
}
