import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageBazaarComponent } from './page-bazaar.component';

describe('PageBazaarComponent', () => {
  let component: PageBazaarComponent;
  let fixture: ComponentFixture<PageBazaarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageBazaarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageBazaarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
