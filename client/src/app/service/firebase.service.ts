import config from './firebase.config'
import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, Firestore, onSnapshot, doc, getDoc, DocumentReference, Query, DocumentData, DocumentSnapshot, QuerySnapshot } from 'firebase/firestore'
import {getAuth, Auth, User, signOut, GoogleAuthProvider, signInWithPopup, onAuthStateChanged} from 'firebase/auth'
import {Subject} from 'rxjs'
import { DebugService } from '../debug.service';
import { getFunctions, Functions, httpsCallable, HttpsCallableResult, HttpsCallableOptions } from "firebase/functions";
import { Users } from '../../../../shared/src/server-types';

interface AuthData {
  user: User | null
}

type Snapshot = (snapshot: DocumentSnapshot<DocumentData>) => void

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private db?: Firestore
  private firestore?: Firestore
  private userData?: Users.Doc
  private userSubject: Subject<Users.Doc> = new Subject()
  
  private auth?: Auth
  private user?: User | null
  private authSubject: Subject<AuthData> = new Subject()

  private functions?: Functions

  constructor(private debug: DebugService) {}

  init() {
    initializeApp(config)
    this.db = getFirestore()
    this.firestore = getFirestore()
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

  subscribeUser(callback: (u: Users.Doc) => void) {
    this.userSubject.subscribe(callback)
    callback(this.userData)
  }

  async refreshUser() {
    const userDoc = await getDoc(doc(this.db!, 'users', this.user!.uid))
    const data = userDoc.data() as Users.Doc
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
      const data = doc.data() as Users.Doc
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

  async exec<T = any, U = any>(rpc: string, data: T = undefined, rpcParams: HttpsCallableOptions = {}): Promise<HttpsCallableResult<U>> {
    const caller = httpsCallable(this.functions!, rpc, rpcParams)
    return (await caller(data)) as unknown as HttpsCallableResult<U>
  }

  async dbGet(path: string[]) {
    const ref = doc(this.db!, path[0], ...path.slice(1))
    const document = await getDoc(ref)
    return document.data()
  }

  async dbListen(path: string[], callback: Snapshot) {
    const ref = doc(this.db!, path[0], ...path.slice(1)) as unknown as DocumentReference<DocumentData>
    return onSnapshot(ref, {
      next: callback
    })
  }

  getUid() {
    return this.auth.currentUser.uid
  }
}
