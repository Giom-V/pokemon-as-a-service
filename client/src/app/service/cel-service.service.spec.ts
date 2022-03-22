import { TestBed } from '@angular/core/testing';

import { CelServiceService } from './cel-service.service';

describe('CelServiceService', () => {
  let service: CelServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CelServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
