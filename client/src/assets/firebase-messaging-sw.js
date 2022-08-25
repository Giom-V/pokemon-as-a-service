importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js');

// Initialize the Firebase app in the service worker by passing in
// your app's Firebase config object.
// https://firebase.google.com/docs/web/setup#config-object
firebase.initializeApp({
  apiKey: "AIzaSyCAPeTN9CswbiM6Ioide2QWxt5blz4B9KQ",
  authDomain: "pokemon-of-the-week.firebaseapp.com",
  databaseURL: "https://pokemon-of-the-week.firebaseio.com",
  projectId: "pokemon-of-the-week",
  storageBucket: "pokemon-of-the-week.appspot.com",
  messagingSenderId: "911249646526",
  appId: "1:911249646526:web:9ba43b7073cfe5c3f20fef",
});

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  console.debug('[firebase-messaging-sw.js] Received background message', payload);
  // self.registration.showNotification(payload.notification.title, {
  //   body: payload.notification.body,
  //   image: payload.notification.image,
  // })
});

console.debug('[firebase-messaging-sw.js] Init')