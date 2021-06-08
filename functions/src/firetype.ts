/**
 * @fileoverview Firestore APIs but they are now generic-typed for better type-safety
 * using interfaces instead of potentially more onerous than converters.
 * See https://github.com/googleapis/nodejs-firestore/issues/1231
 */

import * as admin from 'firebase-admin'

// interface 2Firestore {
//   collection: {
//     doc: {
//       get<T>: () => Promise<Firedoc<T>>
//     }
//   }
// }

class FirestoreType {
  private db: FirebaseFirestore.Firestore

  constructor(firestore: FirebaseFirestore.Firestore) {
    this.db = firestore
  }

  collection(collectionName: string) {
    return new FireCollection(this.db.collection(collectionName))
  }

  async runTransaction(updateFunction: (transaction: FireTransactionRef) => Promise<unknown>) {
    return await this.db.runTransaction(async t => {
      return await updateFunction(new FireTransactionRef(t))
    })
  }
}

type ForEach<T> = (value: FireQueryDocSnapshot<T>, index: number, array: FireQueryDocSnapshot<T>[]) => void

class FireCollection {
  private collection: FirebaseFirestore.CollectionReference
  private query: FirebaseFirestore.Query

  constructor(collection: FirebaseFirestore.CollectionReference) {
    this.collection = collection
    this.query = this.collection
  }

  async add<T>(data: T) {
    return this.collection.add(data)
  }

  limit(count: number) {
    this.query = this.query.limit(count)
    return this
  }

  startAfter(doc: string) {
    this.query = this.query.startAfter(doc)
    return this
  }

  where(fieldPath: string | FirebaseFirestore.FieldPath, opStr: FirebaseFirestore.WhereFilterOp, value: any) {
    this.query = this.query.where(fieldPath, opStr, value)
    return this
  }

  async get<T>() {
    const snapshot = await this.collection.get()
    const clone = {...snapshot,
      docs: [] as FireQueryDocSnapshot<T>[],
      forEach: (callback: ForEach<T>) => {}
    }
    clone.forEach = (callback: ForEach<T>) => {
      clone.docs.forEach(callback)
    }
    clone.docs = snapshot.docs.map(d => new FireQueryDocSnapshot<T>(d))
    return clone
  }

  doc(docName: string) {
    return new FireRef(this.collection.doc(docName))
  }
}

export class FireRef {
  private ref: FirebaseFirestore.DocumentReference<FirebaseFirestore.DocumentData>

  constructor(ref: FirebaseFirestore.DocumentReference<FirebaseFirestore.DocumentData>) {
    this.ref = ref
  }

  get id() {
    return this.ref.id
  }

  get _raw() {
    return this.ref
  }

  collection(subCollection: string) {
    return new FireCollection(this.ref.collection(subCollection))
  }

  async create<T>(data: T): Promise<FireSnapshot<T>> {
    return this.create(data)
  }

  async get<T>(): Promise<FireSnapshot<T>> {
    const doc = await this.ref.get()
    return new FireSnapshot(doc)
  }

  async set<T>(data: T): Promise<unknown> {
    return await this.ref.set(data)
  }

  async update<T>(data: Partial<T>): Promise<unknown> {
    return await this.ref.update(data)
  }
}

class FireTransactionRef {
  private txn: FirebaseFirestore.Transaction

  constructor(txn: FirebaseFirestore.Transaction) {
    this.txn = txn
  }

  getAll() {
    throw new Error('Unimplemented')
  }

  delete() {
    throw new Error('Unimplemented')
  }

  async create<T>(data: T): Promise<FireSnapshot<T>> {
    return this.create(data)
  }

  async get<T>(ref: FirebaseFirestore.DocumentReference): Promise<FireSnapshot<T>> {
    const doc = await this.txn.get(ref)
    return new FireSnapshot(doc)
  }

  async set<T>(ref: FirebaseFirestore.DocumentReference, data: T): Promise<unknown> {
    return await this.txn.set(ref, data)
  }

  async update<T>(ref: FirebaseFirestore.DocumentReference, data: Partial<T>): Promise<unknown> {
    return await this.txn.update(ref, data)
  }
}

class FireQueryDocSnapshot<T> {
  private snapshot: FirebaseFirestore.QueryDocumentSnapshot<FirebaseFirestore.DocumentData>

  constructor(snapshot: FirebaseFirestore.QueryDocumentSnapshot<FirebaseFirestore.DocumentData>) {
    this.snapshot = snapshot
  }

  get createTime() {
    return this.snapshot.createTime
  }

  get exists() {
    return this.snapshot.exists
  }

  isEqual(comparable) {
    return this.snapshot.isEqual(comparable)
  }

  get(fieldPath: string) {
    return this.snapshot.get(fieldPath) as T
  }

  get id() {
    return this.snapshot.id
  }

  get readTime() {
    return this.snapshot.readTime
  }

  get ref() {
    return this.snapshot.ref
  }

  get updateTime() {
    return this.snapshot.updateTime
  }

  data() {
    return this.snapshot.data() as T
  }
}

class FireSnapshot<T> {
  private snapshot: FirebaseFirestore.DocumentSnapshot<FirebaseFirestore.DocumentData>

  constructor(snapshot: FirebaseFirestore.DocumentSnapshot<FirebaseFirestore.DocumentData>) {
    this.snapshot = snapshot
  }

  get id() {
    return this.snapshot.id
  }

  get exists() {
    return this.exists
  }

  get ref() {
    return this.snapshot.ref
  }

  data() {
    return this.snapshot.data() as T
  }
}

export function firestoreTyped(db?: FirebaseFirestore.Firestore) {
  return new FirestoreType(db || admin.firestore())
}

/**
 * An interface that should only exist for the demo function.
 */
interface DemoInterface {
  required: boolean
  optional?: boolean
}

/**
 * We should never run this function, but should ensure it compiles.
 */
async function demo() {
  const db = firestoreTyped()
  const users = db.collection('users')
  const ref = users.doc('fleker')
  const doc = await ref.get<DemoInterface>()
  const data = doc.data()
  console.log(data.required, data.optional)
  await ref.set<DemoInterface>({
    required: false,
  })
  await ref.update<DemoInterface>({})

  const search = await users.where('field', '==', 'query').get()
  const first = new FireQueryDocSnapshot<DemoInterface>(search.docs[0])
  console.log(first.data().required)
}
