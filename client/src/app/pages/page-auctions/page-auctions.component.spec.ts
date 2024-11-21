import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageAuctionsComponent } from './page-auctions.component';

describe('PageAuctionsComponent', () => {
  let component: PageAuctionsComponent;
  let fixture: ComponentFixture<PageAuctionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageAuctionsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PageAuctionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
