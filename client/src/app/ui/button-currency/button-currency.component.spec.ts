import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonCurrencyComponent } from './button-currency.component';

describe('ButtonCurrencyComponent', () => {
  let component: ButtonCurrencyComponent;
  let fixture: ComponentFixture<ButtonCurrencyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ButtonCurrencyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ButtonCurrencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
