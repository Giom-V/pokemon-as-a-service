import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageDaycareComponent } from './page-daycare.component';

describe('PageDaycareComponent', () => {
  let component: PageDaycareComponent;
  let fixture: ComponentFixture<PageDaycareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageDaycareComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageDaycareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
