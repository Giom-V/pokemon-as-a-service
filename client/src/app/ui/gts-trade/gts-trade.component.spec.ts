import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GtsTradeComponent } from './gts-trade.component';

describe('GtsTradeComponent', () => {
  let component: GtsTradeComponent;
  let fixture: ComponentFixture<GtsTradeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GtsTradeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GtsTradeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
