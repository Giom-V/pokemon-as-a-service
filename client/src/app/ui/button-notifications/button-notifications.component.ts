import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FirebaseService } from 'src/app/service/firebase.service';
import { Notification, F } from '../../../../../shared/src/server-types';

@Component({
  selector: 'button-notifications',
  templateUrl: './button-notifications.component.html',
  styleUrls: ['./button-notifications.component.css']
})
export class ButtonNotificationsComponent implements OnInit {
  @ViewChild('dialog') dialog: ElementRef
  notifications: Notification[] = []
  ackedNotificationCount = 0
  notificationIcon = {
    GTS_COMPLETE: '/images/sprites/items/potw-item-linkingcord.png',
    RAID_RESET: '/images/sprites/items/potw-item-raidpass.png',
    RAID_COMPLETE: '/images/sprites/items/potw-item-raidpass.png',
    RAID_EXPIRE: '/images/sprites/items/potw-item-raidpass.png',
    VOYAGE_COMPLETE: '/images/sprites/items/potw-item-voyagepass.png',
    BATTLE_LEADERBOARD: '/images/sprites/items/potw-item-tm-Normal.png',
  }
  exec = false

  get newNotifications() {
    return this.notifications.length - this.ackedNotificationCount
  }

  constructor(
    private firebase: FirebaseService,
    private snackbar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.firebase.subscribeUser(user => {
      if (!user) return
      if (!user.notifications) return
      this.notifications = user.notifications
      if (this.ackedNotificationCount > this.notifications.length) {
        this.ackedNotificationCount = this.notifications.length
      }
      // Disable sending notifications in this manner
      // Use FCMs instead.
      // if (this.newNotifications) {
      //   const lastNotif = user.notifications[user.notifications.length - 1]
      //   const n = new Notification(lastNotif.msg, {
      //     timestamp: lastNotif.timestamp,
      //     icon: this.notificationIcon[lastNotif.cat],
      //     tag: lastNotif.cat,
      //   })
      //   n.onclick = () => {
      //     window.location.href = lastNotif.link
      //   }
      // }
    })
  }

  showNotifications() {
    this.dialog.nativeElement.showModal()
    this.ackedNotificationCount = this.notifications.length
    // Request permission to show notifications via platform
    Notification.requestPermission() // async
  }

  close() {
    this.dialog.nativeElement.close()
  }

  async clear(index?: number) {
    this.exec = true
    const data = (() => {
      if (index !== undefined) return {index}
      return {}
    })()
    try {
      // Directly refresh
      const res = await this.firebase.exec<F.NotificationsClear.Req, F.NotificationsClear.Res>('notifications_clear', data)
      this.notifications = res.data
    } catch (e: any) {
      this.snackbar.open(e.message, '', {duration: 5000})
    } finally {
      this.exec = false
      if (index === undefined) {
        // Clear All
        this.close()
      }
    }
  }
}
