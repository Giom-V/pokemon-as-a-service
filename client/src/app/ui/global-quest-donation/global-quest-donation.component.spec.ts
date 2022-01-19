import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GlobalQuestDonationComponent } from './global-quest-donation.component';

describe('GlobalQuestDonationComponent', () => {
  let component: GlobalQuestDonationComponent;
  let fixture: ComponentFixture<GlobalQuestDonationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GlobalQuestDonationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GlobalQuestDonationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
