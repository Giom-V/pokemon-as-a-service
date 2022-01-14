import config from './firebase.config'
import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, Firestore, onSnapshot, doc, getDoc } from 'firebase/firestore'
import {getAuth, Auth, User, signOut, GoogleAuthProvider, signInWithPopup, onAuthStateChanged} from 'firebase/auth'
import {Subject} from 'rxjs'
import { DebugService } from '../debug.service';
import { TPokemon } from '../../../../shared/src/badge-inflate';
import { getFunctions, Functions, httpsCallable, HttpsCallableResult } from "firebase/functions";
import { BadgeId } from '../../../../shared/src/pokemon/types';
import { ItemId } from '../../../../shared/src/type-item';

interface AuthData {
  user: User | null
}

export type PotwUserEgg = {
  hatch?: number
  laid?: number
  species: BadgeId // FIXME
}[]

// TODO: Sync with db-types.ts
interface PotwUser {
  eggs: PotwUserEgg
  items: {[item in ItemId]?: number}
  hiddenItemsFound: string[]
  pokemon: TPokemon
  settings: {
    pokeindex: boolean
    union: boolean
    disableRealtime: boolean
    disableSyncTeams: boolean
    theme: 'light' | 'dark' | 'default'
  }
}

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private db?: Firestore
  private userData?: PotwUser
  private userSubject: Subject<PotwUser> = new Subject()
  
  private auth?: Auth
  private user?: User | null
  private authSubject: Subject<AuthData> = new Subject()

  private functions?: Functions

  constructor(private debug: DebugService) {}

  init() {
    initializeApp(config)
    this.db = getFirestore()
    this.initializeAuth()
    this.functions = getFunctions()
    console.log('App initialized')
  }

  subscribeAuth() {
    window.requestAnimationFrame(() => {
      this.authSubject.next({user: this.user!})
    })
    return this.authSubject
  }

  subscribeUser() {
    window.requestAnimationFrame(() => {
      // this.userSubject.next(this.userData!)
    })
    return this.userSubject
  }

  async refreshUser() {
    const userDoc = await getDoc(doc(this.db!, 'users', this.user!.uid))
    const data = userDoc.data() as PotwUser
    this.userData = data;
    this.userSubject.next(this.userData)
  }

  private initializeAuth()  {
    this.auth = getAuth()
    onAuthStateChanged(this.auth, (user) => {
      if (user) {
        console.log('Logged in as', user.email)
        this.initializeFirestore(user)
      }
      this.user = user
      this.authSubject.next({user})
    })
  }

  private initializeFirestore(user: User) {
    const userRef = doc(this.db!, 'users', user.uid)
    const unsubscribe = onSnapshot(userRef, doc => {
      const data = doc.data() as PotwUser
      if (this.debug.isLocal) {
        console.debug(data)
      }
      this.userData = data
      this.userSubject.next(data)
      if (data.settings.disableRealtime) {
        console.log('Unsubscribe from realtime updates')
        unsubscribe()
      }
    })
  }

  async login() {
    const provider = new GoogleAuthProvider();
    try {
      const res = await signInWithPopup(this.auth!, provider)
      console.log('Obtained', res.user.email)
    } catch (err) {
      console.error(err)
    }
  }

  async logout() {
    try {
      await signOut(this.auth!)
    } catch(error) {
      console.error('Cannot logout', error)
    };
  }

  async exec(rpc: string, data: any = {}): Promise<HttpsCallableResult<any>> {
    const caller = httpsCallable(this.functions!, rpc)
    return await caller(data)
  }
}
