import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MartButtonComponent } from './mart-button.component';

describe('MartButtonComponent', () => {
  let component: MartButtonComponent;
  let fixture: ComponentFixture<MartButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MartButtonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MartButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
