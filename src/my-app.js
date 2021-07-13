/**
 * @license
 * Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
 */

import { PolymerElement, html } from '@polymer/polymer/polymer-element.js';
import { setPassiveTouchGestures, setRootPath } from '@polymer/polymer/lib/utils/settings.js';
import '@polymer/app-layout/app-drawer/app-drawer.js';
import '@polymer/app-layout/app-drawer-layout/app-drawer-layout.js';
import '@polymer/app-layout/app-header/app-header.js';
import '@polymer/app-layout/app-header-layout/app-header-layout.js';
import '@polymer/app-layout/app-scroll-effects/app-scroll-effects.js';
import '@polymer/app-layout/app-toolbar/app-toolbar.js';
import '@polymer/app-route/app-location.js';
import '@polymer/app-route/app-route.js';
import '@polymer/iron-pages/iron-pages.js';
import '@polymer/iron-selector/iron-selector.js';
import '@polymer/paper-button/paper-button.js';
import '@polymer/paper-dialog/paper-dialog.js';
import '@polymer/paper-dropdown-menu/paper-dropdown-menu.js';
import '@polymer/paper-item/paper-item.js';
import '@polymer/paper-listbox/paper-listbox.js';
import '@polymer/paper-icon-button/paper-icon-button.js';
import '@polymer/paper-radio-button/paper-radio-button.js';
import '@polymer/paper-radio-group/paper-radio-group.js';
import '@polymer/paper-tabs/paper-tabs.js';
import '@polymer/paper-toggle-button/paper-toggle-button.js';

import './datalist-items'
import './datalist-pokemon'
import './my-icons.js';
import './pagination-container'
import './picker-items';
import './picker-items-dialog';
import './picker-pokemon';
import './picker-pokemon-dialog';
import './sprite-item';
import './sprite-pokemon';
import './stats-hexagon';
import { Globe } from './shared/locations-list.js';
import { getForecasts } from './utils.js';
// import { afterNextRender } from '@polymer/polymer/lib/utils/render-status';

// Gesture events like tap and track generated from touch will not be
// preventable, allowing for better scrolling performance.
setPassiveTouchGestures(true);

// Set Polymer's root path to the same value we passed to our service worker
// in `index.html`.
setRootPath(MyAppGlobals.rootPath);

class MyApp extends PolymerElement {
  static get template() {
    return html`
      <style>
        :host {
          --app-primary-color: #4285f4;
          --app-secondary-color: black;
          --app-text-color: #636363;
          --app-drawer-color: #fff;
          --paper-toggle-color: inherit;
          --h1-color: #212121;
          --input-bg: inherit;
          --plane-bg: #efefef;
          --link-color: blue;
          --link-color-visited: purple;

          display: block;
        }

        :host(.dark) {
          --app-primary-color: #212121;
          --app-secondary-color: #ccc;
          --app-text-color: #ccc;
          --app-drawer-color: #212121;
          --paper-toggle-color: #E0E0E0;
          --h1-color: #ccc;
          --input-bg: #212121;
          --primary-background-color: #424242;
          --primary-text-color: #ccc;
          --plane-bg: #424242;
          --link-color: #03A9F4;
          --link-color-visited: #83A9F4;
          --paper-toggle-button-unchecked-bar-color: #FFF;

          color: #ccc;
        }

        /*@media (prefers-color-scheme: dark) {
          :host {
            --app-primary-color: #111;
            --app-secondary-color: #ccc;
            --app-text-color: #ccc;
            --app-drawer-color: #111;
            --paper-toggle-color: white;
            --h1-color: #ccc;
            --input-bg: black;
            --primary-background-color: #555;
            --primary-text-color: #ccc;
  
            color: #ccc;
          }
  
          :host input {
            background-color: black;
          }
        }*/

        #drawer div {
          background-color: var(--app-drawer-color);
          color: var(--app-secondary-color);
        }

        app-drawer-layout [drawer-toggle] {
          display: none;
        }

        @media (max-width: 640px) {
          app-drawer-layout [drawer-toggle] {
            display: block;
          }
        }

        app-drawer {
          overflow-y: auto;
        }

        iron-selector {
          padding-bottom: 120px;
        }

        app-header {
          color: #fff;
          background-color: var(--app-primary-color);
        }

        app-header paper-icon-button {
          --paper-icon-button-ink-color: white;
        }
        
        #app-header-layout {
          overflow-y: auto; /* need this to scroll on mobile */
        }

        .drawer-list {
          margin: 0 20px;
        }

        .drawer-list a {
          display: block;
          padding: 0 16px;
          text-decoration: none;
          color: var(--app-secondary-color);
          line-height: 40px;
        }

        .drawer-list a.iron-selected {
          color: var(--app-secondary-color);
          font-weight: bold;
        }

        paper-button {
          font-size: 10pt;
          background-color: red;
        }

        #refresh[disabled] {
          color: #999;
        }
      </style>

      <app-location id="app-location" route="{{route}}" url-space-regex="^[[rootPath]]">
      </app-location>

      <app-route route="{{route}}" pattern="[[rootPath]]:page" data="{{routeData}}" tail="{{subroute}}">
      </app-route>

      <app-drawer-layout fullbleed="" narrow="{{narrow}}">
        <!-- Drawer content -->
        <app-drawer id="drawer" slot="drawer" swipe-open="[[narrow]]">
          <div style="height: 100%; overflow: auto;">
            <app-toolbar>Menu</app-toolbar>
            <iron-selector selected="[[page]]" attr-for-selected="name" class="drawer-list" role="navigation">
              <a name="box" href="[[rootPath]]box">Pokémon</a>
              <a name="box-release" href="[[rootPath]]box-release">&emsp;Release</a>
              <a name="pokedex" href="[[rootPath]]pokedex">Pokédex</a>
              <a name="bag" href="[[rootPath]]bag">Bag</a>
              <a name="mart" href="[[rootPath]]mart">Mart</a>
              <a name="encounters" href="[[rootPath]]encounters">Encounters</a>
              <a name="gts" href="[[rootPath]]gts">Global Trade System</a>
              <a name="lottery" href="[[rootPath]]lottery">Game Corner</a>
              <a name="daycare" href="[[rootPath]]daycare">Day Care</a>
              <a name="battle-stadium" href="[[rootPath]]battle-stadium">Battle Stadium</a>
              <a name="farm" href="[[rootPath]]farm">Berry Farm</a>
              <a name="raids" href="[[rootPath]]raids">Raids</a>
              <a name="quests" href="[[rootPath]]quests">Quests</a>
              <a name="trainer" href="[[rootPath]]trainer">Trainer Card</a>
              <!-- <a name="trainer-list" href="[[rootPath]]trainer-list">&emsp;Trainer List</a> -->
              <a name="about" href="[[rootPath]]about">About</a>
            </iron-selector>
          </div>
        </app-drawer>

        <!-- Main content -->
        <app-header-layout has-scrolling-region="" id="app-header-layout">

          <app-header slot="header" condenses="" reveals="" effects="waterfall">
            <app-toolbar>
              <paper-icon-button icon="my-icons:menu" drawer-toggle="drawer" id="dwr-btn"></paper-icon-button>
              <div main-title="">Pokémon of the Week</div>
              <paper-icon-button icon="my-icons:place" id="location"></paper-icon-button>
              <paper-icon-button icon="my-icons:notifications-none" id="notifications"></paper-icon-button>
              <paper-icon-button icon="my-icons:refresh" id="refresh"></paper-icon-button>
              &emsp;
              <paper-button id='btn-logout' raised>Logout</paper-button>
            </app-toolbar>
          </app-header>

          <iron-pages selected="[[page]]" attr-for-selected="name" role="main">
            <my-pokemon id="page-box" name="box"></my-pokemon>
            <my-pokemon-duplicates id="page-box-release" name="box-release"></my-pokemon-duplicates>
            <my-pokedex id="page-pokedex" name="pokedex"></my-pokedex>
            <my-bag id="page-bag" name="bag"></my-bag>
            <poke-mart id="page-mart" name="mart"></poke-mart>
            <poke-encounters id="page-encounters" name="encounters"></poke-encounters>
            <global-trade-system id="page-gts" name="gts" scroll-target="[[scrollTarget]]" user-data="[[userData]]">
            </global-trade-system>
            <global-trade-system-history id="page-gts-history" name="gts-history"></global-trade-system-history>
            <game-corner-lottery id="page-lottery" name="lottery"></game-corner-lottery>
            <battle-frontier-box id="page-battle-box" name="battle-box"></battle-frontier-box>
            <battle-stadium id="page-battle-stadium" name="battle-stadium"></battle-stadium>
            <battle-raids id="page-raids" name="raids"></battle-raids>
            <trainer-card id="page-trainer" name="trainer"></trainer-card>
            <trainer-list id="page-trainer-list" name="trainer-list"></trainer-list>
            <about-app name="about"></about-app>
            <dowsing-machine name="dowsing"></dowsing-machine>
            <day-care id="page-day-care" name="daycare"></day-care>
            <my-quests id="page-quests" name="quests"></my-quests>
            <trade-room id="page-trade-room" name="trade"></trade-room>
            <my-farm id="page-farm" name="farm"></my-farm>
            <my-view404 name="view404"></my-view404>
          </iron-pages>
        </app-header-layout>
      </app-drawer-layout>
    `;
  }

  static get properties() {
    return {
      page: {
        type: String,
        reflectToAttribute: true,
        observer: '_pageChanged'
      },
      routeData: Object,
      scrollTarget: HTMLElement,
      subroute: Object,
      userData: {
        type: Object,
      }
    };
  }

  static get observers() {
    return [
      '_routePageChanged(routeData.page)'
    ];
  }

  _routePageChanged(page) {
     // Show the corresponding page according to the route.
     //
     // If no page was found in the route data, page will be an empty string.
     // Show your 'box' in that case. And if the page doesn't exist, show 'view404'.
    if (!page) {
      this.page = 'box';
    } else if ([
        'box',
        'box-release',
        'bag',
        'mart',
        'encounters',
        'gts',
        'gts-history',
        'lottery',
        'battle-box',
        'battle-stadium',
        'pokedex',
        'trainer',
        'trainer-list',
        'about',
        'dowsing',
        'daycare',
        'raids',
        'quests',
        'trade',
        'farm',
      ].indexOf(page) !== -1) {
      this.page = page;
    } else if (!page.includes('__')) {
      console.warn(`Requested page '${page}' not found`);
      this.page = 'view404';
    }

    // Close a non-persistent drawer when the page & route are changed.
    if (!this.$.drawer.persistent) {
      this.$.drawer.close();
    }
  }

  _pageChanged(page) {
    // Import the page component on demand.
    //
    // Note: `polymer build` doesn't like string concatenation in the import
    // statement, so break it up.
    if (page.includes('#/')) {
      // '#/bag' => 'bag'
      page = page.substring(2)
    }
    switch (page) {
      case 'box':
        import('./my-pokemon.js');
        break;
      case 'box-release':
        import('./my-pokemon-duplicates.js');
        break;
      case 'bag':
        import('./my-bag.js');
        break;
      case 'mart':
        import('./poke-mart.js');
        break;
      case 'encounters':
        import('./poke-encounters.js');
        break;
      case 'gts':
        import('./global-trade-system.js');
        break;
      case 'gts-history':
        import('./global-trade-system-history.js');
        break;
      case 'lottery':
        import('./game-corner-lottery.js');
        break;
      case 'battle-box':
        import('./battle-hand.js');
        break;
      case 'battle-stadium':
        import('./battle-stadium.js');
        break;
      case 'raids':
        import('./battle-raids.js');
        break;
      case 'pokedex':
        import('./my-pokedex.js');
        break;
      case 'trainer':
        import('./trainer-card.js');
        break;
      case 'trainer-list':
        import('./trainer-list.js');
        break;
      case 'about':
        import('./about-app.js');
        break;
      case 'dowsing':
        import('./dowsing-machine.js');
        break;
      case 'daycare':
        import('./pokemon-daycare.js');
        break;
      case 'quests':
        import('./my-quests.js');
        break;
      case 'trade':
        import('./trade-room.js');
        break;
      case 'farm':
        import('./my-farm.js');
        break;
      case 'view404':
        import('./my-view404.js');
        break;
    }

    setTimeout(() => {
      this.rewriteUserData(this.userData);
    }, 100);
  }

  setupFirebaseListeners(userid, email) {
    // Check whether user exists already
    const usersRef = this.db.collection('users').doc(userid);
    usersRef.get().then(doc => {
      if (doc.exists) {
        // Cool
        console.info('Syncing user data');
        const unsubscribe = this.db.collection('users').doc(userid)
          .onSnapshot(doc => {
            const data = doc.data();
            if (window.debuggingLocally) {
              console.debug(data)
            }
            this.userData = data;
            this.rewriteUserData(data);
            if (data.settings.disableRealtime) {
              console.log('Unsubscribe')
              unsubscribe() // Read only the first time
              // Setup refresh
              this.$['refresh'].style.display = 'initial'
              this.$['refresh'].onclick = () => {
                this.$['refresh'].disabled = true
                this.db.collection('users').doc(userid).get()
                  .then(doc => {
                    this.$['refresh'].disabled = false
                    const data = doc.data();
                    this.userData = data;
                    this.rewriteUserData(data);
                  })
              }
            } else {
              this.$['refresh'].style.display = 'none'
            }
          });
      } else {
        // Create user
        this.createFirestoreUser(userid, email);
      }
    })
  }

  createFirestoreUser(userid, email) {
    // firebase.functions().httpsCallable('create_user')()
    //   .then(res => {
    //     console.log(res)
        document.getElementById('welcome-dialog').open()
        this.setupFirebaseListeners(userid);
      // }).catch(err => {
      //   console.error(err)
      // })
  }

  async rewriteUserData(data) {
    if (!data) return;
    if (this.$['page-box'].updatePokemon) {
      this.$['page-box'].updatePokemon(data);
    }
    if (this.$['page-box-release'].updatePokemon) {
      this.$['page-box-release'].updatePokemon(data);
    }
    if (this.$['page-gts'].updatePokemon) {
      this.$['page-gts'].updatePokemon(data);
    }
    if (this.$['page-bag'].updateBag) {
      this.$['page-bag'].updateBag(data);
    }
    if (this.$['page-mart'].updateBag) {
      this.$['page-mart'].updateBag(data);
    }
    if (this.$['page-encounters'].updateBag) {
      this.$['page-encounters'].updateBag(data);
      this.$['page-encounters'].updatePokemon(data);
    }
    if (this.$['page-trainer'].updateSettings) {
      this.$['page-trainer'].updateSettings(data)
    }
    if (this.$['page-pokedex'].updatePokemon) {
      this.$['page-pokedex'].updatePokemon(data);
    }
    if (this.$['page-battle-box'].updatePokemon) {
      this.$['page-battle-box'].updatePokemon(data);
    }
    if (this.$['page-battle-stadium'].updatePokemon) {
      this.$['page-battle-stadium'].updatePokemon(data);
    }
    if (this.$['page-raids'].updatePokemon) {
      this.$['page-raids'].updatePokemon(data);
    }
    if (this.$['page-day-care'].updatePokemon) {
      this.$['page-day-care'].updatePokemon(data);
    }
    if (this.$['page-quests'].updateData) {
      this.$['page-quests'].updateData(data);
    }
    if (this.$['page-trade-room'].updateData) {
      this.$['page-trade-room'].updateData(data);
    }
    if (this.$['page-farm'].updateBag) {
      this.$['page-farm'].updateBag(data);
    }
    if (data.notifications && data.notifications.length) {
      this.$.notifications.icon = "my-icons:notifications-active"

      // Post notification?
      const getLastNotification = data.notifications[data.notifications.length - 1]
      if (getLastNotification.timestamp && getLastNotification.timestamp > this.lastNotificationTime) {
        // v1
        new Notification(getLastNotification.msg, {
          timestamp: getLastNotification.timestamp,
        })
        this.lastNotificationTime = getLastNotification.timestamp
      }

      this.$.notifications.onclick = () => {
        this.$.notifications.icon = "my-icons:notifications"
        // Request permission to show notifications via platform
        Notification.requestPermission() // async
        // Handle Dialog
        const dialog = document.getElementById('notifications-dialog')
        const notificationsHtml = data.notifications.map(notify => {
          if (notify.msg) {
            // Is a v1 message
            const date = new Date(notify.timestamp).toLocaleString()
            return `<li><a href="${notify.link}"><strong>${notify.msg}</strong></a>
              <br>
              <small>${date}</small>
            </li>`
          }
          return `<li><strong>${notify}</strong></li>`
        }).join('')
        dialog.querySelector('#notifications-dialog-details').innerHTML =
          `<ul>${notificationsHtml}</ul>`
        dialog.open()
      }
    }
    const forecasts = await getForecasts(firebase)
    const {forecast} = forecasts.forecasts[data.location]
    const forecastIconMap = {
      Cloudy: 'wb-cloudy', // image:
      'Diamond Dust': 'flare', // image:
      Fog: 'reorder', // icons:
      'Heat Wave': 'whatshot', // social:
      Rain: 'invert-colors', // icons:
      Sandstorm: 'blur-on', // image:
      Snow: 'ac-unit', // place:
      Sunny: 'wb-sunny', // image:
      Thunderstorm: 'flash-on', // image:
      Windy: 'reply-all', // icons:
    }
    this.$.location.icon = `my-icons:${forecastIconMap[forecast]}`

    this.$.location.onclick = async () => {
      const dialog = document.getElementById('location-dialog')
      const mylocation = Globe[data.location]
      dialog.querySelector('#location-dialog-head').innerText = mylocation.label
      dialog.querySelector('#location-dialog-details').innerHTML = `
        <small>${data.location} -- ${mylocation.timezone}</small>
        <br><br>
        <b>Current Forecast:</b> ${forecast}<br>
        <b>Region:</b> ${mylocation.region}</br>
        <b>Terrain:</b> ${mylocation.terrain}</br>
        <b>Geolocation:</b> ${mylocation.hemiLat} / ${mylocation.hemiLong}<br>
        ${mylocation.magneticField ?
          `<i>This area seems to have an unusually strong magnetic field.</i><br>`
          : ''}
        ${mylocation.mossyRock ?
          `<i>The rocks nearby are covered in a thick moss.</i><br>`
          : ''}
        ${mylocation.icyRock ?
          `<i>This rocks nearby are covered in a thick layer of ice.</i><br>`
          : ''}
        <p>
          You can change your location by visiting your Trainer Card once you
          have obtained the transit pass.
        </p>
      `
      dialog.open()
    }
  }

  processDom() {
    console.info('App is starting');
    document.getElementById('btn-login').onclick = (event) => {
      console.log(event)
      // Login the user
      const provider = new firebase.auth.GoogleAuthProvider();

      firebase.auth().signInWithPopup(provider).then(function(result) {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const token = result.credential.accessToken;
        // The signed-in user info.
        const user = result.user;
        // ...
      }).catch(function(error) {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.email;
        // The firebase.auth.AuthCredential type that was used.
        const credential = error.credential;
        console.error(errorCode, errorMessage)
        // ...
      });

      event.preventDefault()
    }

    this.$['btn-logout'].onclick = () => {
      // Logout the user
      firebase.auth().signOut().then(function() {
        // Sign-out successful.
        window.location.reload();
      }).catch(function(error) {
        // An error happened.
        window.location.reload();
      });
    };

    const drawer = this.$['drawer'];
    this.$['dwr-btn'].onclick = () => {
      requestAnimationFrame(() => {
        drawer.open();
      })
    };

    // Reauthenticate a user
    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        // User is signed in.
        this.$['btn-logout'].innerText = `Logout`;
        this.$['btn-logout'].style.display = 'block';
        console.log('Logged in', user.email)
        document.getElementById('btn-login').style.display = 'none';

        // Setup Firestore listeners
        this.setupFirebaseListeners(user.uid, user.email);

        document.getElementById('splash').style.opacity = 0;
        setTimeout(() => {
          document.getElementById('splash').style.display = 'none';
        }, 500)
        // ...
      } else {
        // User is signed out.
        // ...
        document.getElementById('btn-login').style.display = 'block';
        this.$['btn-logout'].style.display = 'none';
      }
    });

    document.getElementById('notifications-clear').onclick = async () => {
      await firebase.functions().httpsCallable('notifications_clear')()
      document.getElementById('notifications-dialog').close()
      document.getElementById('notifications-dialog-details').innerHTML = 'No notifications.'
    }
  }

  ready() {
    super.ready();
    // Our app is ready to do things.
    // Initialize Firebase
    var config = {
      apiKey: "AIzaSyCAPeTN9CswbiM6Ioide2QWxt5blz4B9KQ",
      authDomain: "pokemon-of-the-week.firebaseapp.com",
      databaseURL: "https://pokemon-of-the-week.firebaseio.com",
      projectId: "pokemon-of-the-week",
      storageBucket: "pokemon-of-the-week.appspot.com",
      messagingSenderId: "911249646526"
    };
    firebase.initializeApp(config);
    this.db = firebase.firestore();
    if (location.hostname === 'localhost') {
      console.info('Looks like you are debugging locally')
      this.db.settings({
        host: 'localhost:8080',
        ssl: false
      });
      window.debuggingLocally = true
      firebase.functions().useFunctionsEmulator("http://localhost:5001")
    }

    // Immersive canvas
    // Register assistant canvas callbacks
    // while ()
    const myapp = this
    this.callbacks = {
      onUpdate(state) {
        console.log('onUpdate', JSON.stringify(state));
        if ('googleSigninToken' in state) {
          // Inject a sign-in token into the browser
          const credential = firebase.auth.GoogleAuthProvider.credential(
            state.googleSigninToken
          );
          try {
            window.localStorage
          } catch (e) {
            window.localStorageDisabled = true
          }
          // Override History and Local Storage on canvas
          window.history.pushState = (...args) => {
            console.warn('Browser does not have history.pushState')
            myapp.page = args[2].substring(44)
          }
          firebase.auth().signInWithCredential(credential)
        }
        if ('page' in state) {
          // New page
          myapp.page = state.page
          myapp._pageChanged(state.page)
          setTimeout(() => {
            myapp.rewriteUserData(myapp.userData);
          }, 500);
        }
        if ('pkmn' in state) {
          const pkmnOps = {
            box: () => {
              // Open Pokémon dialog
              const nodeList = myapp.$['page-box'].$['pokemon'].querySelectorAll('div > img').values()
              let v = {value: undefined, done: false}
              while (!v.done) {
                v = nodeList.next()
                if (v.value.alt.toLowerCase() === state.pkmn.toLowerCase()) {
                  v.value.click()
                }
              }
            },
            'box-release': () => {
              // Open Pokémon dialog
              const nodeList = myapp.$['page-box'].$['pokemon'].querySelectorAll('div > img').values()
              let v = {value: undefined, done: false}
              while (!v.done) {
                v = nodeList.next()
                if (v.value.alt.toLowerCase() === state.pkmn.toLowerCase()) {
                  v.value.click()
                }
              }
            },
            pokedex: () => {
              // Open Pokémon dialog
              const nodeList = myapp.$['page-pokedex'].$.card.querySelectorAll('.badge > img').values()
              let v = {value: undefined, done: false}
              while (!v.done) {
                v = nodeList.next()
                if (v.value.alt.toLowerCase() === state.pkmn.toLowerCase()) {
                  v.value.click()
                }
              }
            },
          }

          pkmnOps[myapp.page]()
        }
        if ('pokeball' in state) {
          myapp.page = 'encounters'
          myapp._pageChanged('encounters')
          setTimeout(() => {
            myapp.rewriteUserData(myapp.userData);
            myapp.$['page-encounters'].$[`item-icon-${state.pokeball}`].click()
            myapp.$['page-encounters'].$['btn-throw'].click()
          }, 500);
        }
        if ('action' in state) {
          switch (state.action) {
            case 'lottery':
              myapp.page = 'lottery'
              myapp.$['page-lottery'].$['draw'].click()
              break;
          }
        }
      },
    };
    this.scrollTarget = this.$['app-header-layout'].$['contentContainer'];

    // console.log('v1.0.9.4')
    assistantCanvas.ready(this.callbacks);
  }

  setKeyEvents() {
    document.addEventListener('keyup', ev => {
      // Get pressed key
      const {key} = ev
      if (key === 'Escape') {
        // Exit any dialogs, if any are open
        if (document.querySelector('#dex-dialog').opened) {
          document.querySelector('#dex-dialog').close()
        } else if (document.querySelector('#use-item-on').opened) {
          document.querySelector('#use-item-on').close()
        } else if (document.querySelector('#release-dialog').opened) {
          document.querySelector('#release-dialog').close()
        } else if (document.querySelector('#gts-dialog').opened) {
          document.querySelector('#gts-dialog').close()
        } else if (document.querySelector('#gts-disambiguation-dialog').opened) {
          document.querySelector('#gts-disambiguation-dialog').close()
        } else if (document.querySelector('#gts-stats').opened) {
          document.querySelector('#gts-stats').close()
        } else if (document.querySelector('#egg-dialog').opened) {
          document.querySelector('#egg-dialog').close()
        } else if (document.querySelector('#forbes-dialog').opened) {
          document.querySelector('#forbes-dialog').close()
        } else if (document.querySelector('#cel-dialog').opened) {
          document.querySelector('#cel-dialog').close()
        } else if (document.querySelector('#quest-dialog').opened) {
          document.querySelector('#quest-dialog').close()
        }
      } else if (key === 'Enter') {
        // Confirm dialogs
        if (document.querySelector('#dex-dialog').opened) {
          document.querySelector('#dex-dialog').close()
        } else if (document.querySelector('#use-item-on').opened) {
          // Use item
          document.querySelector('#use-item-on-button').click()
        } else if (document.querySelector('#release-dialog').opened) {
          // Release
          document.querySelector('#release-confirm').click()
        } else if (document.querySelector('#gts-dialog').opened) {
          document.querySelector('#gts-dialog').close()
        } else if (document.querySelector('#gts-disambiguation-dialog').opened) {
          document.querySelector('#gts-disambiguation-dialog').close()
        } else if (document.querySelector('#gts-stats').opened) {
          document.querySelector('#gts-stats').close()
        } else if (document.querySelector('#egg-dialog').opened) {
          document.querySelector('#egg-dialog').close()
        } else if (document.querySelector('#forbes-dialog').opened) {
          document.querySelector('#forbes-dialog').close()
        } else if (document.querySelector('#cel-dialog').opened) {
          document.querySelector('#cel-dialog').close()
        } else if (document.querySelector('#quest-dialog').opened) {
          document.querySelector('#quest-dialog').close()
        }
      }
    });
  }

  connectedCallback() {
    super.connectedCallback();
    this.processDom();
    this.setKeyEvents();
    this.lastNotificationTime = 0;
  }

  async localDatabasePopulate(style, key, data) {
    if (location.hostname !== 'localhost') {
      throw new Error('This function is only going to work locally, so do not bother.')
    }
    let payload = data
    const db = firebase.firestore()
    switch (style) {
      case 'location': {
        await db.collection('locations').doc('US-MTV').set({
          forecast: 'Sunny',
          feebas: true,
          regice: true,
          regirock: true,
          registeel: true,
        })
        await db.collection('locations').doc('_forecasts').set({
          'US-MTV': {
            forecast: 'Sunny',
          }
        })
        break;
      }
      case 'hiddenItem': {
        await db.collection('hiddenItems').doc(key).set(data)
        break;
      }
    }
    console.log('Data population for', style)
  }
}

window.customElements.define('my-app', MyApp);
