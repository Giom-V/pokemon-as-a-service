import * as admin from 'firebase-admin'
import * as S from '../../shared/src/server-types'
import { Users } from './db-types'

export interface Notification {
  /**
   * General category. Can infer icon and other info.
   */
  category: S.NotificationType
  title: string
  /**
   * Image path for host
   */
  icon: string
  body: string
  link: string
}

export function sendNotification(user: Users.Doc, details: Notification) {
  if (!user.notifications) {
    user.notifications = []
  }
  const dbNotification: S.Notification = {
    msg: details.title,
    body: details.body,
    link: details.link,
    timestamp: Date.now(),
    cat: details.category,
    icon: details.icon,
  }
  // Inline update of user.notifications.
  // Still requires manual update on Firestore document.
  // if (user.settings.notification[details.category].inapp !== false) {
  //   user.notifications.push(dbNotification)
  // }
  user.notifications.push(dbNotification)
  
  // if (user.fcm && user.settings.notification[details.category].push !== false) {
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