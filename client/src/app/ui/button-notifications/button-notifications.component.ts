import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import { Notification } from '../../../../../shared/src/server-types';

@Component({
  selector: 'button-notifications',
  templateUrl: './button-notifications.component.html',
  styleUrls: ['./button-notifications.component.css']
})
export class ButtonNotificationsComponent implements OnInit {
  @ViewChild('dialog') dialog: ElementRef
  notifications: Notification[] = []
  ackedNotificationCount = 0

  get newNotifications() {
    return this.notifications.length - this.ackedNotificationCount
  }

  constructor(private firebase: FirebaseService) {}

  ngOnInit(): void {
    this.firebase.subscribeUser(user => {
      this.notifications = user.notifications
      if (this.ackedNotificationCount > this.notifications.length) {
        this.ackedNotificationCount = this.notifications.length
      }
      console.log(this.notifications)
    })
  }

  showNotifications() {
    this.dialog.nativeElement.showModal()
    this.ackedNotificationCount = this.notifications.length
  }

  close() {
    this.dialog.nativeElement.close()
  }
}
