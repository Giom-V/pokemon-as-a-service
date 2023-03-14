import { Component, OnInit } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';

@Component({
  selector: 'app-page-admin',
  templateUrl: './page-admin.component.html',
  styleUrls: ['./page-admin.component.css']
})
export class PageAdminComponent implements OnInit {
  timingMap: any = {}

  constructor(private firebase: FirebaseService) {}

  get isAdmin() {
    return this.firebase.getUid() === 'veXJXuNwZ7RsUXV6tQqWjboQOy03'
  }

  get timingArray() {
    if (this.timingMap) {
      return Object.entries(this.timingMap)
        .map(([a, b]) => [a, new Date(b as number).toString()])
    }
    return []
  }

  ngOnInit() {
    this.firebase.subscribeAuth().subscribe(async user => {
      if (user) {
        this.timingMap = await this.firebase.dbGet(['admin', 'cron'])
      }
    })
  }
}
