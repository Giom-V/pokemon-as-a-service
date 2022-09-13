import { Component, OnInit } from '@angular/core';
import { MoveId, MoveTypeMap } from '../../../../../shared/src/type-move-meta';
import { ManagerService } from '../manager.service';
import { zMovePower, zMoveMapping, specialZMoveMapping } from '../../../../../shared/src/zmoves'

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

  get zpower() {
    return zMovePower(this.metadata?.power ?? 0)
  }

  get zmoveName() {
    if (!this.metadata) return 'Z-Null'
    if (this.metadata.power === 0) return `Z-${this.metadata.name}`
    return zMoveMapping[this.metadata.type]
  }

  constructor(private dialogs: ManagerService) { }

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
  }

  close() {
    this.dialogs.closeMovedex()
  }
}
