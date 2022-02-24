import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FirebaseService } from 'src/app/service/firebase.service';
import * as Sprite from '../../../../../shared/src/sprites'

enum DowseType {
  PENDING = 0,
  POKEMON = 1,
  EGG     = 2,
  ITEM    = 3,
  LEGEND  = 4,
  RADIO   = 5,
  ERROR   = 9,
}

@Component({
  selector: 'app-page-dowse',
  templateUrl: './page-dowse.component.html',
  styleUrls: ['./page-dowse.component.css']
})
export class PageDowseComponent implements OnInit {
  DOWSING_MCHN = Sprite.DOWSING_MCHN
  dowseType: DowseType = DowseType.PENDING
  answer?: string
  textRes: string = ''

  constructor(
    private firebase: FirebaseService,
  ) {}

  ngOnInit(): void {
    this.firebase.subscribeUser(user => {
      if (user) {
        this.dowse()
      }
    })
  }

  async dowse() {
    const hiddenId = window.location.search.substring(1, window.location.search.length - 1)
    try {
      const res = await this.firebase.exec('dowse', {hiddenId})
      console.log(res)
    } catch (e: any) {
      this.dowseType = DowseType.ERROR
      this.textRes = e.message
    }
  }

  async submitAnswer(question) {
    const hiddenItem = window.location.search.substring(1, window.location.search.length - 1)
    try {
      const res = await this.firebase.exec('radio_quiz', {
        question,
        hiddenItem,
        answer: this.answer,
      })
    } catch (e: any) {
      this.dowseType = DowseType.ERROR
      this.textRes = e.message
    }
  }
}
