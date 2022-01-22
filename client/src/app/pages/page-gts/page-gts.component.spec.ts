import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageGtsComponent } from './page-gts.component';

describe('PageGtsComponent', () => {
  let component: PageGtsComponent;
  let fixture: ComponentFixture<PageGtsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageGtsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageGtsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
