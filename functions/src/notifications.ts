import * as admin from 'firebase-admin'
import { Users } from './db-types'

export interface Notification {
  /**
   * General category. Can infer icon and other info.
   */
  category: 'RAID'
  title: string
  /**
   * Image path for host
   */
  icon: string
  body: string
}

export function sendNotification(user: Users.Doc, details: Notification) {
  if (user.fcm) {
    return admin.messaging().sendToDevice(user.fcm, {
      notification: {
        title: details.title,
        tag: details.category,
        icon: `https://pokemon-of-the-week.firebaseapp.com/${details.icon}`,
        body: details.body,
      }
    })
  }
  return false
}