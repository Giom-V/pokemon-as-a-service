import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MartSectionComponent } from './mart-section.component';

describe('MartSectionComponent', () => {
  let component: MartSectionComponent;
  let fixture: ComponentFixture<MartSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MartSectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MartSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
