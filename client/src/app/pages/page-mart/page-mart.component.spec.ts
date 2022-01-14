import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageMartComponent } from './page-mart.component';

describe('PageMartComponent', () => {
  let component: PageMartComponent;
  let fixture: ComponentFixture<PageMartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageMartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageMartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
