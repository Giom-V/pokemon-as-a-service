import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonTimersComponent } from './button-timers.component';

describe('ButtonTimersComponent', () => {
  let component: ButtonTimersComponent;
  let fixture: ComponentFixture<ButtonTimersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ButtonTimersComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ButtonTimersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
