import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageBagComponent } from './page-bag.component';

describe('PageBagComponent', () => {
  let component: PageBagComponent;
  let fixture: ComponentFixture<PageBagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageBagComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageBagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
