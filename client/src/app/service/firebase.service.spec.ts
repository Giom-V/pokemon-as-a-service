import 'jasmine';

import { TestBed } from '@angular/core/testing';

import { FirebaseService } from './firebase.service';

describe('FirebaseService', () => {
  let service: FirebaseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FirebaseService);
  });

  it('should be created', () => {
    expect(service).toBeDefined();
  });

  describe('legacy patches', () => {
    let dbGet: jasmine.Spy;
    let exec: jasmine.Spy;
    beforeEach(() => {
      dbGet = spyOn(service, 'dbGet');
      exec = spyOn(service, 'exec');
    });

    it('collection.doc.get', async () => {
      dbGet.and.returnValue(Promise.resolve({items: {pokeball: 42}}));
      const doc =
          await service.firestore().collection('users').doc('admin').get();

      const count = await doc.get('items.pokeball');
      expect(dbGet).toHaveBeenCalledWith(['users', 'admin']);
      expect(count).toBe(42);
    });

    it('functions.httpsCallable', async () => {
      exec.and.returnValue(Promise.resolve({data: {badge: '1#Yf_4'}}));
      const response = await service.functions().httpsCallable(
          'throw', {timeout: 1000})({pokeball: 'greatball'});

      expect(exec).toHaveBeenCalledWith(
          'throw', {pokeball: 'greatball'}, {timeout: 1000});
      expect(response).toEqual({data: {badge: '1#Yf_4'}});
    });
  });
});
