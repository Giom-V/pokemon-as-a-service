import { Component, Input, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FirebaseService } from 'src/app/service/firebase.service';
import {ACTIVE_RESEARCH} from '../../../../../shared/src/research'

@Component({
  selector: 'research-task',
  templateUrl: './research-task.component.html',
  styleUrls: ['./research-task.component.css']
})
export class ResearchTaskComponent implements OnInit {
  @Input('id') researchId: string
  @Input('count') researchCount: number

  get research() {
    return ACTIVE_RESEARCH[this.researchId]
  }

  get isComplete() {
    return this.research.steps === this.researchCount
  }

  constructor(
    private firebase: FirebaseService,
    private snackbar: MatSnackBar,
  ) {}

  ngOnInit(): void {
  }

  async claim() {
    try {
      await this.firebase.exec('research_claim', {researchId: this.researchId})
      this.firebase.refreshUser()
    } catch (e: any) {
      this.snackbar.open(e.message, '', {duration: 5000})
    }
  }

  async remove() {
    try {
      await this.firebase.exec('research_get', {key: this.researchId})
      this.firebase.refreshUser()
    } catch (e: any) {
      this.snackbar.open(e.message, '', {duration: 5000})
    }
  }
}
