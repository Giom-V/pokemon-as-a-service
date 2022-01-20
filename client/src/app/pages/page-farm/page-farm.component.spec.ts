import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageFarmComponent } from './page-farm.component';

describe('PageFarmComponent', () => {
  let component: PageFarmComponent;
  let fixture: ComponentFixture<PageFarmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageFarmComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageFarmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
