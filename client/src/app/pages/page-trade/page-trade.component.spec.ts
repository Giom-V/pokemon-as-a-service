import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageTradeComponent } from './page-trade.component';

describe('PageTradeComponent', () => {
  let component: PageTradeComponent;
  let fixture: ComponentFixture<PageTradeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageTradeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageTradeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
