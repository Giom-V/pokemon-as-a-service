import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonNotificationsComponent } from './button-notifications.component';

describe('ButtonNotificationsComponent', () => {
  let component: ButtonNotificationsComponent;
  let fixture: ComponentFixture<ButtonNotificationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ButtonNotificationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ButtonNotificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
